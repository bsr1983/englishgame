<template>
  <view class="spell-page">
    <view class="top-row">
      <text class="timer">剩余 {{ remainSeconds }}s</text>
      <text class="combo">连击 {{ combo }}</text>
      <text class="progress">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <view v-if="currentWord && !finished" class="question-card">
      <text class="label">根据中文拼写英文</text>
      <text class="meaning">{{ currentWord.meaning }}</text>
      <text class="example">{{ currentWord.example }}</text>
      <view class="play-btn" @tap="playCurrentWord">
        <text>🔊 听发音</text>
      </view>
      <text class="hint">提示：{{ hintText }}</text>
    </view>

    <view v-if="currentWord && !finished" class="input-box">
      <input
        v-model="answer"
        class="answer-input"
        placeholder="请输入英文单词"
        confirm-type="done"
        @confirm="submitAnswer"
      />
    </view>

    <view v-if="currentWord && !finished" class="actions">
      <button class="btn secondary" @tap="useHint">使用提示</button>
      <button class="btn primary" @tap="submitAnswer">提交</button>
    </view>

    <view v-if="showFeedback && !finished" :class="['feedback', isLastCorrect ? 'ok' : 'bad']">
      <text>{{ isLastCorrect ? '回答正确' : `正确答案：${currentWord?.word || ''}` }}</text>
    </view>

    <view v-if="finished" class="result-card">
      <text class="result-title">拼写挑战完成</text>
      <text class="result-line">正确：{{ correctCount }} / {{ questions.length }}</text>
      <text class="result-line">正确率：{{ accuracy }}%</text>
      <text class="result-line">最高连击：{{ bestCombo }}</text>
      <view class="actions">
        <button class="btn primary" @tap="restart">再来一轮</button>
        <button class="btn secondary" @tap="backHome">返回首页</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getWords } from '../../data/words'
import { updateStreak, updateWordMemory } from '../../utils/db'
import { speak } from '../../utils/tts'
import type { Word } from '../../types'

const DAILY_SIZE = 10
const QUESTION_SECONDS = 20

const questions = ref<Word[]>([])
const currentIndex = ref(0)
const answer = ref('')
const hintLevel = ref(0)
const combo = ref(0)
const bestCombo = ref(0)
const correctCount = ref(0)
const isLastCorrect = ref(false)
const showFeedback = ref(false)
const finished = ref(false)
const remainSeconds = ref(QUESTION_SECONDS)

let timer: ReturnType<typeof setInterval> | null = null

const currentWord = computed(() => questions.value[currentIndex.value])
const accuracy = computed(() => {
  if (!questions.value.length) return 0
  return Math.round((correctCount.value / questions.value.length) * 100)
})

const hintText = computed(() => {
  const word = currentWord.value?.word || ''
  if (!word) return ''
  if (hintLevel.value <= 0) return '点击“使用提示”获取首字母'
  if (hintLevel.value === 1) return `首字母：${word.slice(0, 1)}`
  if (hintLevel.value === 2) return `前两字母：${word.slice(0, 2)}`

  const vowelPattern = word
    .split('')
    .map(ch => ('aeiou'.includes(ch.toLowerCase()) ? ch : '_'))
    .join('')
  return `元音位置：${vowelPattern}`
})

onLoad(() => {
  initDailyQuestions()
  startTimer()
})

onUnmounted(() => {
  stopTimer()
})

function initDailyQuestions() {
  const all = getWords()
  const shuffled = [...all].sort(() => Math.random() - 0.5)
  questions.value = shuffled.slice(0, Math.min(DAILY_SIZE, shuffled.length))
  currentIndex.value = 0
  answer.value = ''
  hintLevel.value = 0
  combo.value = 0
  bestCombo.value = 0
  correctCount.value = 0
  finished.value = false
  showFeedback.value = false
  remainSeconds.value = QUESTION_SECONDS
}

function startTimer() {
  stopTimer()
  timer = setInterval(() => {
    if (finished.value) return
    remainSeconds.value -= 1
    if (remainSeconds.value <= 0) {
      handleWrong()
      moveNextWithDelay()
    }
  }, 1000)
}

function stopTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function useHint() {
  if (hintLevel.value < 3) {
    hintLevel.value += 1
  }
}

function submitAnswer() {
  if (finished.value || !currentWord.value) return
  const input = answer.value.trim().toLowerCase()
  const target = currentWord.value.word.trim().toLowerCase()

  if (input && input === target) {
    handleCorrect()
  } else {
    handleWrong()
  }
  moveNextWithDelay()
}

function handleCorrect() {
  isLastCorrect.value = true
  showFeedback.value = true
  correctCount.value += 1
  combo.value += 1
  bestCombo.value = Math.max(bestCombo.value, combo.value)

  updateWordMemory({
    wordId: currentWord.value!.id,
    stage: 'long',
    nextReviewTime: Date.now() + 24 * 3600 * 1000,
    correctCount: 1,
    wrongCount: 0,
    lastReviewTime: Date.now(),
  })
}

function handleWrong() {
  isLastCorrect.value = false
  showFeedback.value = true
  combo.value = 0

  if (currentWord.value) {
    updateWordMemory({
      wordId: currentWord.value.id,
      stage: 'new',
      nextReviewTime: Date.now() + 2 * 3600 * 1000,
      correctCount: 0,
      wrongCount: 1,
      lastReviewTime: Date.now(),
    })
  }
}

function moveNextWithDelay() {
  setTimeout(() => {
    if (currentIndex.value >= questions.value.length - 1) {
      finishChallenge()
      return
    }

    currentIndex.value += 1
    answer.value = ''
    hintLevel.value = 0
    showFeedback.value = false
    remainSeconds.value = QUESTION_SECONDS
  }, 600)
}

function finishChallenge() {
  finished.value = true
  showFeedback.value = false
  stopTimer()
  updateStreak()
}

function restart() {
  initDailyQuestions()
  startTimer()
}

function playCurrentWord() {
  if (currentWord.value) speak(currentWord.value.word)
}

function backHome() {
  uni.switchTab({ url: '/pages/home/index' })
}
</script>

<style scoped>
.spell-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20rpx;
}

.top-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
  color: #666;
  font-size: 24rpx;
}

.question-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.label {
  display: block;
  color: #999;
  font-size: 24rpx;
}

.meaning {
  display: block;
  color: #333;
  font-size: 40rpx;
  font-weight: bold;
  margin-top: 12rpx;
}

.example {
  display: block;
  color: #666;
  font-size: 24rpx;
  margin-top: 16rpx;
}

.play-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 16rpx;
  padding: 10rpx 24rpx;
  background: #eef5ff;
  border-radius: 999rpx;
  font-size: 24rpx;
  color: #4A90D9;
}

.hint {
  display: block;
  color: #4A90D9;
  font-size: 24rpx;
  margin-top: 16rpx;
}

.input-box {
  background: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
}

.answer-input {
  height: 80rpx;
  font-size: 30rpx;
}

.actions {
  display: flex;
  gap: 16rpx;
  margin-top: 20rpx;
}

.btn {
  flex: 1;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.btn.primary {
  background: #4A90D9;
  color: #fff;
}

.btn.secondary {
  background: #fff;
  color: #4A90D9;
  border: 2rpx solid #4A90D9;
}

.feedback {
  margin-top: 16rpx;
  border-radius: 12rpx;
  padding: 18rpx;
  text-align: center;
  font-size: 26rpx;
}

.feedback.ok {
  background: #e8f8e8;
  color: #1f8a1f;
}

.feedback.bad {
  background: #fff0f0;
  color: #c0392b;
}

.result-card {
  margin-top: 100rpx;
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.result-title {
  display: block;
  text-align: center;
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.result-line {
  display: block;
  text-align: center;
  color: #666;
  font-size: 28rpx;
  margin-bottom: 10rpx;
}
</style>
