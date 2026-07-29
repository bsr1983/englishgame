<template>
  <view class="grammar-page">
    <view class="mode-panel">
      <view class="mode-row">
        <text class="mode-label">难度</text>
        <view class="mode-options">
          <text
            v-for="item in difficultyOptions"
            :key="item.value"
            :class="['mode-chip', { active: difficulty === item.value }]"
            @tap="selectDifficulty(item.value)"
          >
            {{ item.label }}
          </text>
        </view>
      </view>
      <view class="mode-row">
        <text class="mode-label">练习模式</text>
        <view class="mode-options">
          <text :class="['mode-chip', { active: !wrongOnly }]" @tap="setWrongOnly(false)">普通</text>
          <text :class="['mode-chip', { active: wrongOnly }]" @tap="setWrongOnly(true)">只刷错题</text>
        </view>
      </view>
    </view>

    <view class="top-bar">
      <text class="level">语法第{{ grammarLevel }}关</text>
      <text class="progress">{{ currentIndex + 1 }} / {{ questions.length }}</text>
      <text class="score">得分 {{ score }}</text>
      <text class="coins">金币 {{ coins }}</text>
    </view>

    <view class="mode-badge-row">
      <text class="mode-badge">当前模式：{{ modeBadgeText }}</text>
    </view>

    <view v-if="currentQuestion && !finished" class="card">
      <text class="tag">{{ currentQuestion.tag }}</text>
      <text class="stem">{{ currentQuestion.stem }}</text>

      <view class="options">
        <view
          v-for="(opt, idx) in currentQuestion.options"
          :key="idx"
          :class="['option', optionClass(opt)]"
          @tap="selectOption(opt)"
        >
          <text class="letter">{{ ['A', 'B', 'C', 'D'][idx] }}</text>
          <text class="opt-text">{{ opt }}</text>
        </view>
      </view>

      <view v-if="showFeedback" :class="['feedback', isCorrect ? 'ok' : 'bad']">
        <text>{{ isCorrect ? '回答正确 +10分' : `正确答案：${currentQuestion.answer}` }}</text>
        <text class="exp">{{ currentQuestion.explanation }}</text>
        <text class="source-note">{{ getFeedbackSourceNote() }}</text>
      </view>

      <view class="action-row">
        <button class="btn hint" @tap="useHint">提示(-1金币)</button>
        <button class="btn next" :disabled="!showFeedback" @tap="nextQuestion">下一题</button>
      </view>
    </view>

    <view v-if="!currentQuestion && !finished" class="result-card">
      <text class="title">暂无可练习题目</text>
      <text class="line">请切换难度或关闭“只刷错题”模式</text>
      <view class="action-row">
        <button class="btn next" @tap="setWrongOnly(false)">切回普通模式</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import type { GrammarDifficulty } from '../../types'
import {
  getGrammarQuestionSourceNote,
  pickGrammarQuestionsByDifficulty,
  pickGrammarQuestionsForLevel,
  pickGrammarWrongQuestions,
} from '../../data/grammar'
import {
  addGrammarWrongRecord,
  clearGrammarWrongRecord,
  getGrammarDifficultyPreference,
  getGrammarLastResult,
  getGrammarProgress,
  getGrammarWrongOnlyPreference,
  getGrammarWrongRecords,
  saveGrammarDifficultyPreference,
  saveGrammarLastResult,
  saveGrammarProgress,
  saveGrammarWrongOnlyPreference,
  updateStreak,
} from '../../utils/db'
import { calculateStars } from '../../utils/quiz'

const questions = ref(pickGrammarQuestionsByDifficulty(10, 'all', 'mixed'))
const currentIndex = ref(0)
const selected = ref<string | null>(null)
const showFeedback = ref(false)
const isCorrect = ref(false)
const score = ref(0)
const coins = ref(3)
const correctCount = ref(0)
const finished = ref(false)
const difficulty = ref<GrammarDifficulty>('mixed')
const wrongOnly = ref(false)
const grammarLevel = ref(1)
const totalPerLevel = ref(10)

const difficultyOptions: Array<{ label: string; value: GrammarDifficulty }> = [
  { label: '混合', value: 'mixed' },
  { label: '基础', value: 'easy' },
  { label: '进阶', value: 'medium' },
  { label: '冲刺', value: 'hard' },
]

const currentQuestion = computed(() => questions.value[currentIndex.value])

const difficultyLabelMap = computed(() => {
  const map: Record<GrammarDifficulty, string> = {
    mixed: '混合',
    easy: '基础',
    medium: '进阶',
    hard: '冲刺',
  }
  return map
})

const modeBadgeText = computed(() => {
  const difficultyText = difficultyLabelMap.value[difficulty.value] || '混合'
  const practiceText = wrongOnly.value ? '只刷错题' : '普通'
  return `${difficultyText} · ${practiceText}`
})

onLoad((options) => {
  const gp = getGrammarProgress()
  const requested = Number(options?.level || 0)
  grammarLevel.value = requested > 0 ? requested : (gp.currentLevel || 1)

  const requestedDifficulty = String(options?.difficulty || '') as GrammarDifficulty
  if (difficultyOptions.some(item => item.value === requestedDifficulty)) {
    difficulty.value = requestedDifficulty
  } else {
    difficulty.value = getGrammarDifficultyPreference()
  }

  const requestedWrongOnly = String(options?.wrongOnly || '')
  if (requestedWrongOnly === '1' || requestedWrongOnly === '0') {
    wrongOnly.value = requestedWrongOnly === '1'
  } else {
    wrongOnly.value = getGrammarWrongOnlyPreference()
  }

  const last = getGrammarLastResult()
  if (last.total > 0) {
    uni.showToast({
      title: `上次语法正确率 ${last.accuracy}%`,
      icon: 'none',
      duration: 1200,
    })
  }
  restart()
})

function selectOption(option: string) {
  if (showFeedback.value || !currentQuestion.value) return
  selected.value = option
  isCorrect.value = option === currentQuestion.value.answer
  showFeedback.value = true

  if (isCorrect.value) {
    score.value += 10
    correctCount.value += 1
    clearGrammarWrongRecord(currentQuestion.value.id)
  } else {
    addGrammarWrongRecord(currentQuestion.value.id)
  }
}

function nextQuestion() {
  if (!showFeedback.value) return
  if (currentIndex.value >= questions.value.length - 1) {
    finishChallenge()
    return
  }
  currentIndex.value += 1
  selected.value = null
  showFeedback.value = false
}

function finishChallenge() {
  finished.value = true
  updateStreak()
  const total = questions.value.length
  const stars = calculateStars(correctCount.value, total)
  const accuracy = total > 0 ? Math.round((correctCount.value / total) * 100) : 0

  const progress = getGrammarProgress()
  const key = String(grammarLevel.value)
  const prevStars = progress.levelStars[key] || 0
  if (stars > prevStars) {
    progress.levelStars[key] = stars
  }
  if (stars > 0) {
    progress.currentLevel = Math.max(progress.currentLevel, grammarLevel.value + 1)
  }
  saveGrammarProgress(progress)
  saveGrammarLastResult({ correct: correctCount.value, total, accuracy })

  const modeText = wrongOnly.value ? 'wrong' : difficulty.value
  uni.redirectTo({
    url: `/pages/result/index?mode=grammar&correct=${correctCount.value}&total=${total}&stars=${stars}&score=${score.value}&difficulty=${modeText}&grammarLevel=${grammarLevel.value}`,
  })
}

function useHint() {
  if (!currentQuestion.value || showFeedback.value) return
  if (coins.value <= 0) {
    uni.showToast({ title: '金币不足', icon: 'none' })
    return
  }
  coins.value -= 1
  uni.showToast({
    title: `提示：正确答案首字母 ${currentQuestion.value.answer.slice(0, 1).toUpperCase()}`,
    icon: 'none',
    duration: 1800,
  })
}

function optionClass(option: string) {
  if (!showFeedback.value || !currentQuestion.value) return ''
  if (option === currentQuestion.value.answer) return 'right'
  if (option === selected.value && !isCorrect.value) return 'wrong'
  return 'dimmed'
}

function getFeedbackSourceNote() {
  if (!currentQuestion.value) return ''
  return getGrammarQuestionSourceNote(currentQuestion.value)
}

function restart() {
  if (wrongOnly.value) {
    const wrongInfo = getGrammarWrongRecords()
    questions.value = pickGrammarWrongQuestions(totalPerLevel.value, wrongInfo)
  } else {
    questions.value = pickGrammarQuestionsForLevel(totalPerLevel.value, grammarLevel.value, difficulty.value)
    if (questions.value.length === 0) {
      questions.value = pickGrammarQuestionsByDifficulty(totalPerLevel.value, 'all', difficulty.value)
    }
  }
  currentIndex.value = 0
  selected.value = null
  showFeedback.value = false
  isCorrect.value = false
  score.value = 0
  coins.value = 3
  correctCount.value = 0
  finished.value = false
}

function selectDifficulty(next: GrammarDifficulty) {
  difficulty.value = next
  saveGrammarDifficultyPreference(next)
  restart()
}

function setWrongOnly(next: boolean) {
  wrongOnly.value = next
  saveGrammarWrongOnlyPreference(next)
  restart()
}

function backHome() {
  uni.switchTab({ url: '/pages/home/index' })
}
</script>

<style scoped>
.grammar-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20rpx;
}

.mode-panel {
  background: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.mode-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.mode-row:last-child {
  margin-bottom: 0;
}

.mode-label {
  width: 120rpx;
  color: #666;
  font-size: 24rpx;
}

.mode-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}

.mode-chip {
  padding: 8rpx 18rpx;
  border-radius: 26rpx;
  font-size: 22rpx;
  background: #f1f3f5;
  color: #666;
}

.mode-chip.active {
  background: #4A90D9;
  color: #fff;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
  color: #666;
  font-size: 24rpx;
}

.mode-badge-row {
  margin-bottom: 18rpx;
}

.mode-badge {
  display: inline-block;
  background: #e8f2ff;
  color: #1f5b95;
  border: 2rpx solid #a8c9ea;
  border-radius: 999rpx;
  padding: 8rpx 18rpx;
  font-size: 22rpx;
  font-weight: bold;
}

.card,
.result-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
}

.tag {
  color: #4A90D9;
  font-size: 24rpx;
}

.stem {
  display: block;
  margin-top: 10rpx;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.options {
  margin-top: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.option {
  border: 2rpx solid #e8e8e8;
  border-radius: 12rpx;
  padding: 20rpx;
  display: flex;
  align-items: center;
}

.option.right {
  background: #e8f8e8;
  border-color: #52c41a;
}

.option.wrong {
  background: #fff0f0;
  border-color: #ff4d4f;
}

.option.dimmed {
  opacity: 0.6;
}

.letter {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  color: #666;
  font-size: 22rpx;
}

.opt-text {
  font-size: 28rpx;
  color: #333;
}

.feedback {
  margin-top: 16rpx;
  border-radius: 10rpx;
  padding: 16rpx;
}

.feedback.ok {
  background: #e8f8e8;
  color: #1f8a1f;
}

.feedback.bad {
  background: #fff0f0;
  color: #c0392b;
}

.exp {
  display: block;
  margin-top: 8rpx;
  color: #666;
  font-size: 24rpx;
}

.source-note {
  display: block;
  margin-top: 6rpx;
  color: #6f7d8c;
  font-size: 22rpx;
}

.source-note {
  display: block;
  margin-top: 6rpx;
  color: #6f7d8c;
  font-size: 22rpx;
}

.action-row {
  margin-top: 20rpx;
  display: flex;
  gap: 12rpx;
}

.btn {
  flex: 1;
  border-radius: 40rpx;
  font-size: 26rpx;
}

.btn.hint {
  background: #fff;
  color: #4A90D9;
  border: 2rpx solid #4A90D9;
}

.btn.next {
  background: #4A90D9;
  color: #fff;
}

.title {
  display: block;
  text-align: center;
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 16rpx;
}

.line {
  display: block;
  text-align: center;
  color: #666;
  font-size: 28rpx;
  margin-bottom: 8rpx;
}
</style>
