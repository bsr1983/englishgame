<template>
  <view class="quiz-page">
    <!-- 顶部状态栏 -->
    <view v-if="questions.length > 0" class="quiz-header">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      </view>
      <view class="header-info">
        <text class="question-count">{{ currentIndex + 1 }} / {{ questions.length }}</text>
        <view class="lives">
          <text v-for="i in 3" :key="i" :class="['heart', { lost: i > lives }]">❤️</text>
        </view>
      </view>
    </view>

    <view v-if="questions.length === 0 && !finished" class="empty-state">
      <text>暂无可用题目</text>
      <view class="next-btn" @tap="backToLevels"><text>返回关卡列表</text></view>
    </view>

    <view v-if="questions.length > 0 && !finished" class="leave-btn" @tap="leaveSession">
      <text>退出本轮（将放弃进度）</text>
    </view>

    <!-- 答题区域 -->
    <view v-if="currentQuestion && !finished" class="question-area">
      <!-- 题目 -->
      <view class="question-card">
        <text class="question-type-label">{{ questionTypeLabel }}</text>
        <text class="question-text">{{ questionDisplay }}</text>
        <text v-if="currentQuestion.word.phonetic && currentQuestion.type === 'en2cn'" class="phonetic">
          {{ currentQuestion.word.phonetic }}
        </text>
        <view class="play-btn" @tap="playWord">
          <text class="play-icon">🔊</text>
          <text class="play-label">播放发音</text>
        </view>
      </view>

      <!-- 选项 -->
      <view class="options">
        <view
          v-for="(option, idx) in currentQuestion.options"
          :key="idx"
          :class="['option-item', optionState(option)]"
          @tap="selectOption(option)"
        >
          <text class="option-letter">{{ ['A', 'B', 'C', 'D'][idx] }}</text>
          <text class="option-text">{{ option }}</text>
        </view>
      </view>

      <!-- 答案反馈 -->
      <view v-if="showFeedback" class="feedback" :class="lastCorrect ? 'correct' : 'wrong'">
        <text class="feedback-icon">{{ lastCorrect ? '✓' : '✗' }}</text>
        <text class="feedback-text">{{ lastCorrect ? '正确!' : '错误' }}</text>
        <text v-if="!lastCorrect" class="feedback-answer">
          正确答案: {{ currentQuestion.correctAnswer }}
        </text>
        <text class="feedback-detail">{{ currentQuestion.word.phonetic }}  {{ currentQuestion.word.meaning }}</text>
        <text class="feedback-example">{{ currentQuestion.word.example }}</text>
      </view>
    </view>

    <!-- 下一题按钮 -->
    <view v-if="showFeedback && !finished" class="next-btn" @tap="nextQuestion">
      <text>下一题 →</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { onLoad, onBackPress } from '@dcloudio/uni-app'
import type { QuizQuestion } from '../../types'
import { getLevelById } from '../../data/levels'
import { generateQuestions, calculateStars } from '../../utils/quiz'
import { saveProgress, saveCompletedResult, updateStreak, updateWordMemory, addVocabWrongRecord, clearVocabWrongRecord, getSession, saveSession, removeSession, SESSION_KEYS, type SessionSnapshot } from '../../utils/db'
import { safeRedirectTo, safeSwitchTab } from '../../utils/navigation'
import { speak } from '../../utils/tts'

const SESSION_MAX_AGE = 24 * 60 * 60 * 1000
const SESSION_FUTURE_TOLERANCE = 5 * 60 * 1000
const levelId = ref(0)
const questions = ref<QuizQuestion[]>([])
const currentIndex = ref(0)
const lives = ref(3)
const correctCount = ref(0)
const selectedAnswer = ref<string | null>(null)
const showFeedback = ref(false)
const lastCorrect = ref(false)
const finished = ref(false)
const wrongWords = ref<number[]>([])
let finishTimer: ReturnType<typeof setTimeout> | null = null
let isFinishing = false
let leaving = false

const currentQuestion = computed(() => questions.value[currentIndex.value])
const progressPercent = computed(() => questions.value.length ? Math.min(100, (currentIndex.value / questions.value.length) * 100) : 0)
const questionTypeLabel = computed(() => currentQuestion.value?.type === 'en2cn' ? '选出正确的中文释义' : currentQuestion.value ? '选出对应的英文单词' : '')
const questionDisplay = computed(() => currentQuestion.value?.type === 'en2cn' ? currentQuestion.value.word.word : currentQuestion.value?.word.meaning || '')

onLoad((options) => {
  const requested = Number(options?.levelId)
  levelId.value = Number.isInteger(requested) && requested > 0 ? requested : 0
  startQuiz()
})

onBackPress(() => {
  leaveSession()
  return true
})

onUnmounted(() => {
  clearFinishTimer()
})

function clearFinishTimer() {
  if (finishTimer) clearTimeout(finishTimer)
  finishTimer = null
}

function isValidSnapshot(value: SessionSnapshot): value is SessionSnapshot & { levelId: number; questions: QuizQuestion[] } {
  const snapshot = value as SessionSnapshot & { levelId?: unknown; questions?: unknown }
  return snapshot.modeKey === `quiz:${levelId.value}` && Number.isInteger(snapshot.levelId) &&
    snapshot.levelId === levelId.value && Array.isArray(snapshot.questions) && snapshot.questions.length > 0 &&
    snapshot.questions.every(question => question && ['en2cn', 'cn2en'].includes(question.type) && question.word && Array.isArray(question.options) && question.options.includes(question.correctAnswer))
}

function restoreSession(): boolean {
  const snapshot = getSession(SESSION_KEYS.quiz, isValidSnapshot)
  if (!snapshot) return false
  const age = Date.now() - snapshot.updatedAt
  if (age < -SESSION_FUTURE_TOLERANCE || age > SESSION_MAX_AGE) {
    removeSession(SESSION_KEYS.quiz)
    return false
  }
  const data = snapshot as SessionSnapshot & { questions: QuizQuestion[]; currentIndex?: number; lives?: number; correctCount?: number; selectedAnswer?: string | null; showFeedback?: boolean; lastCorrect?: boolean; wrongWords?: number[] }
  questions.value = data.questions
  currentIndex.value = Number.isInteger(data.currentIndex) ? Math.min(Math.max(0, data.currentIndex!), data.questions.length - 1) : 0
  lives.value = Number.isInteger(data.lives) ? Math.min(3, Math.max(0, data.lives!)) : 3
  correctCount.value = Number.isInteger(data.correctCount) ? Math.min(data.questions.length, Math.max(0, data.correctCount!)) : 0
  selectedAnswer.value = typeof data.selectedAnswer === 'string' ? data.selectedAnswer : null
  showFeedback.value = data.showFeedback === true
  lastCorrect.value = data.lastCorrect === true
  wrongWords.value = Array.isArray(data.wrongWords) ? data.wrongWords.filter(id => Number.isInteger(id)) : []
  return true
}

function persistSession() {
  if (!questions.value.length || finished.value || leaving) return
  saveSession(SESSION_KEYS.quiz, {
    version: 1,
    modeKey: `quiz:${levelId.value}`,
    updatedAt: Date.now(),
    status: 'active',
    levelId: levelId.value,
    questions: questions.value,
    currentIndex: currentIndex.value,
    lives: lives.value,
    correctCount: correctCount.value,
    selectedAnswer: selectedAnswer.value,
    showFeedback: showFeedback.value,
    lastCorrect: lastCorrect.value,
    wrongWords: wrongWords.value,
  })
}

function startQuiz() {
  const level = getLevelById(levelId.value)
  if (!level) return
  if (restoreSession()) return
  questions.value = generateQuestions(level.wordIds)
  currentIndex.value = 0
  lives.value = 3
  correctCount.value = 0
  selectedAnswer.value = null
  showFeedback.value = false
  finished.value = false
  wrongWords.value = []
  persistSession()
}

function selectOption(option: string) {
  const question = currentQuestion.value
  if (!question || showFeedback.value || finished.value || !question.options.includes(option)) return
  selectedAnswer.value = option
  const isCorrect = option === question.correctAnswer
  lastCorrect.value = isCorrect
  showFeedback.value = true
  if (isCorrect) {
    correctCount.value++
    clearVocabWrongRecord(question.word.id)
    updateWordMemory({ wordId: question.word.id, stage: 'short', nextReviewTime: Date.now() + 4 * 3600 * 1000, correctCount: 1, wrongCount: 0, lastReviewTime: Date.now() })
  } else {
    lives.value = Math.max(0, lives.value - 1)
    wrongWords.value.push(question.word.id)
    addVocabWrongRecord(question.word.id)
    updateWordMemory({ wordId: question.word.id, stage: 'new', nextReviewTime: Date.now() + 600 * 1000, correctCount: 0, wrongCount: 1, lastReviewTime: Date.now() })
  }
  persistSession()
  if (lives.value <= 0) {
    clearFinishTimer()
    finishTimer = setTimeout(() => finishQuiz(), 1000)
  }
}

function nextQuestion() {
  if (!showFeedback.value || finished.value) return
  if (currentIndex.value >= questions.value.length - 1) {
    finishQuiz()
    return
  }
  currentIndex.value++
  selectedAnswer.value = null
  showFeedback.value = false
  persistSession()
}

function finishQuiz() {
  if (isFinishing || finished.value || questions.value.length === 0) return
  isFinishing = true
  clearFinishTimer()
  finished.value = true
  const total = lives.value <= 0 ? currentIndex.value + 1 : questions.value.length
  const safeTotal = Math.max(1, Math.min(questions.value.length, total))
  const safeCorrect = Math.min(safeTotal, Math.max(0, correctCount.value))
  const stars = calculateStars(safeCorrect, safeTotal)
  saveProgress({ levelId: levelId.value, stars, completed: stars > 0, bestScore: safeCorrect })
  saveCompletedResult({ mode: 'quiz', levelId: levelId.value, correct: safeCorrect, total: safeTotal, stars })
  updateStreak()
  removeSession(SESSION_KEYS.quiz)
  safeRedirectTo(`/pages/result/index?mode=quiz&levelId=${levelId.value}&correct=${safeCorrect}&total=${safeTotal}&stars=${stars}`)
}

function optionState(option: string): string {
  const question = currentQuestion.value
  if (!showFeedback.value || !question) return ''
  if (option === question.correctAnswer) return 'correct'
  if (option === selectedAnswer.value && !lastCorrect.value) return 'wrong'
  return 'dimmed'
}

function playWord() {
  if (!currentQuestion.value) return
  void speak(currentQuestion.value.word.word).then(ok => { if (!ok) uni.showToast({ title: '发音暂不可用', icon: 'none' }) })
}

function leaveSession() {
  if (leaving) return
  leaving = true
  clearFinishTimer()
  removeSession(SESSION_KEYS.quiz)
  safeSwitchTab('/pages/levels/index')
}

function backToLevels() { safeSwitchTab('/pages/levels/index') }
</script>

<style scoped>
.quiz-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

.quiz-header {
  margin-bottom: 30rpx;
}

.progress-bar {
  height: 8rpx;
  background: #e0e0e0;
  border-radius: 4rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
}

.progress-fill {
  height: 100%;
  background: #4A90D9;
  border-radius: 4rpx;
  transition: width 0.3s;
}

.header-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.question-count {
  font-size: 26rpx;
  color: #666;
}

.lives {
  display: flex;
  gap: 4rpx;
}

.heart {
  font-size: 28rpx;
}

.heart.lost {
  opacity: 0.2;
}

.question-area {
  flex: 1;
}

.question-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.question-type-label {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 20rpx;
  display: block;
}

.question-text {
  font-size: 44rpx;
  font-weight: bold;
  color: #333;
  display: block;
}

.phonetic {
  font-size: 26rpx;
  color: #999;
  margin-top: 12rpx;
  display: block;
}

.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  margin-top: 20rpx;
  padding: 12rpx 24rpx;
  background: #eef5ff;
  border-radius: 999rpx;
  align-self: center;
}

.play-icon {
  font-size: 32rpx;
}

.play-label {
  font-size: 24rpx;
  color: #4A90D9;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.option-item {
  background: #fff;
  border: 2rpx solid #e8e8e8;
  border-radius: 16rpx;
  padding: 28rpx;
  display: flex;
  align-items: center;
  transition: all 0.2s;
}

.option-item.correct {
  background: #e8f8e8;
  border-color: #52c41a;
}

.option-item.wrong {
  background: #fff0f0;
  border-color: #ff4d4f;
}

.option-item.dimmed {
  opacity: 0.5;
}

.option-letter {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  font-weight: bold;
  color: #666;
  margin-right: 20rpx;
}

.option-text {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.feedback {
  margin-top: 24rpx;
  padding: 20rpx;
  border-radius: 12rpx;
  text-align: center;
}

.feedback.correct {
  background: #e8f8e8;
}

.feedback.wrong {
  background: #fff0f0;
}

.feedback-icon {
  font-size: 36rpx;
  font-weight: bold;
  display: block;
}

.feedback-text {
  font-size: 28rpx;
  font-weight: bold;
  display: block;
  margin-top: 8rpx;
}

.feedback-answer {
  font-size: 24rpx;
  color: #666;
  margin-top: 8rpx;
  display: block;
}

.feedback-detail {
  font-size: 24rpx;
  color: #555;
  margin-top: 12rpx;
  display: block;
}

.feedback-example {
  font-size: 22rpx;
  color: #888;
  font-style: italic;
  margin-top: 6rpx;
  display: block;
}

.next-btn {
  background: #4A90D9;
  color: #fff;
  border-radius: 40rpx;
  padding: 24rpx;
  text-align: center;
  font-size: 30rpx;
  font-weight: bold;
  margin-top: 20rpx;
}
</style>
