<template>
  <view class="quiz-page">
    <!-- 顶部状态栏 -->
    <view class="quiz-header">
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
import { ref, computed, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import type { QuizQuestion } from '../../types'
import { getLevelById } from '../../data/levels'
import { generateQuestions, calculateStars } from '../../utils/quiz'
import { saveProgress, updateStreak, updateWordMemory, addVocabWrongRecord, clearVocabWrongRecord } from '../../utils/db'
import { speak } from '../../utils/tts'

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

const currentQuestion = computed(() => questions.value[currentIndex.value])
const progressPercent = computed(() => ((currentIndex.value) / questions.value.length) * 100)

const questionTypeLabel = computed(() => {
  if (!currentQuestion.value) return ''
  switch (currentQuestion.value.type) {
    case 'en2cn': return '选出正确的中文释义'
    case 'cn2en': return '选出对应的英文单词'
    case 'spell': return '拼写单词'
    default: return ''
  }
})

const questionDisplay = computed(() => {
  if (!currentQuestion.value) return ''
  switch (currentQuestion.value.type) {
    case 'en2cn': return currentQuestion.value.word.word
    case 'cn2en': return currentQuestion.value.word.meaning
    default: return currentQuestion.value.word.meaning
  }
})

onLoad((options) => {
  levelId.value = Number(options?.levelId || 1)
  startQuiz()
})

function startQuiz() {
  const level = getLevelById(levelId.value)
  if (!level) {
    uni.showToast({ title: '关卡不存在', icon: 'none' })
    return
  }
  questions.value = generateQuestions(level.wordIds)
  currentIndex.value = 0
  lives.value = 3
  correctCount.value = 0
  selectedAnswer.value = null
  showFeedback.value = false
  finished.value = false
  wrongWords.value = []
}

function selectOption(option: string) {
  if (showFeedback.value) return // 已选过

  selectedAnswer.value = option
  const isCorrect = option === currentQuestion.value.correctAnswer
  lastCorrect.value = isCorrect
  showFeedback.value = true

  if (isCorrect) {
    correctCount.value++
    clearVocabWrongRecord(currentQuestion.value.word.id)
    // 更新记忆状态
    updateWordMemory({
      wordId: currentQuestion.value.word.id,
      stage: 'short',
      nextReviewTime: Date.now() + 4 * 3600 * 1000, // 4小时后复习
      correctCount: 1,
      wrongCount: 0,
      lastReviewTime: Date.now(),
    })
  } else {
    lives.value--
    wrongWords.value.push(currentQuestion.value.word.id)
    addVocabWrongRecord(currentQuestion.value.word.id)
    updateWordMemory({
      wordId: currentQuestion.value.word.id,
      stage: 'new',
      nextReviewTime: Date.now() + 600 * 1000, // 10分钟后复习
      correctCount: 0,
      wrongCount: 1,
      lastReviewTime: Date.now(),
    })
  }

  // 生命耗尽 → 结算
  if (lives.value <= 0) {
    setTimeout(() => finishQuiz(), 1000)
  }
}

function nextQuestion() {
  if (currentIndex.value >= questions.value.length - 1) {
    finishQuiz()
    return
  }
  currentIndex.value++
  selectedAnswer.value = null
  showFeedback.value = false
}

function finishQuiz() {
  finished.value = true
  const stars = calculateStars(correctCount.value, questions.value.length)

  saveProgress({
    levelId: levelId.value,
    stars,
    completed: stars > 0,
    bestScore: correctCount.value,
  })

  updateStreak()

  // 跳转结算页
  uni.redirectTo({
    url: `/pages/result/index?levelId=${levelId.value}&correct=${correctCount.value}&total=${questions.value.length}&stars=${stars}`,
  })
}

function optionState(option: string): string {
  if (!showFeedback.value) return ''
  if (option === currentQuestion.value.correctAnswer) return 'correct'
  if (option === selectedAnswer.value && !lastCorrect.value) return 'wrong'
  return 'dimmed'
}

function playWord() {
  if (!currentQuestion.value) return
  speak(currentQuestion.value.word.word)
}
</script>

<style scoped>
.quiz-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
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
