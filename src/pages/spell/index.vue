<template>
  <view class="spell-page">
    <view v-if="questions.length > 0" class="top-row">
      <text class="timer">剩余 {{ remainSeconds }}s</text>
      <text class="combo">连击 {{ combo }}</text>
      <text class="progress">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <view v-if="currentWord && !finished" class="question-card">
      <text class="label">根据中文拼写英文</text>
      <text class="meaning">{{ currentWord.meaning }}</text>
      <text class="example">{{ currentWord.example }}</text>
      <view class="play-btn" @tap="playCurrentWord"><text>🔊 听发音</text></view>
      <text class="hint">提示：{{ hintText }}</text>
    </view>

    <view v-if="currentWord && !finished" class="input-box">
      <input v-model="answer" class="answer-input" placeholder="请输入英文单词" confirm-type="done" @confirm="submitAnswer" />
    </view>

    <view v-if="currentWord && !finished" class="actions">
      <button class="btn secondary" @tap="useHint">使用提示</button>
      <button class="btn primary" @tap="submitAnswer">提交</button>
    </view>

    <view v-if="showFeedback && !finished" :class="['feedback', isLastCorrect ? 'ok' : 'bad']">
      <text>{{ isLastCorrect ? '回答正确' : `正确答案：${currentWord?.word || ''}` }}</text>
    </view>

    <view v-if="questions.length > 0 && !finished" class="leave-btn" @tap="leaveSession"><text>退出本轮（将放弃进度）</text></view>

    <view v-if="questions.length === 0 && !finished" class="result-card">
      <text class="result-title">暂无可用单词</text>
      <text class="result-line">请稍后重试或返回首页</text>
      <view class="actions"><button class="btn primary" @tap="restart">重试</button><button class="btn secondary" @tap="backHome">返回首页</button></view>
    </view>

    <view v-if="finished" class="result-card">
      <text class="result-title">拼写挑战完成</text>
      <text class="result-line">正确：{{ correctCount }} / {{ questions.length }}</text>
      <text class="result-line">正确率：{{ accuracy }}%</text>
      <text class="result-line">最高连击：{{ bestCombo }}</text>
      <view class="actions"><button class="btn primary" @tap="restart">再来一轮</button><button class="btn secondary" @tap="backHome">返回首页</button></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { onLoad, onBackPress } from '@dcloudio/uni-app'
import { getWords } from '../../data/words'
import { updateStreak, updateWordMemory, getSession, saveSession, removeSession, SESSION_KEYS, type SessionSnapshot } from '../../utils/db'
import { safeSwitchTab } from '../../utils/navigation'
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
const answeredCount = ref(0)
const isLastCorrect = ref(false)
const showFeedback = ref(false)
const finished = ref(false)
const remainSeconds = ref(QUESTION_SECONDS)
let timer: ReturnType<typeof setInterval> | null = null
let advanceTimer: ReturnType<typeof setTimeout> | null = null
let questionStartedAt = Date.now()
let questionToken = 0
let leaving = false
let finishing = false

const currentWord = computed(() => questions.value[currentIndex.value])
const accuracy = computed(() => questions.value.length ? Math.round((correctCount.value / questions.value.length) * 100) : 0)
const hintText = computed(() => {
  const word = currentWord.value?.word || ''
  if (!word) return ''
  if (hintLevel.value <= 0) return '点击“使用提示”获取首字母'
  if (hintLevel.value === 1) return `首字母：${word.slice(0, 1)}`
  if (hintLevel.value === 2) return `前两字母：${word.slice(0, 2)}`
  return `元音位置：${word.split('').map(ch => ('aeiou'.includes(ch.toLowerCase()) ? ch : '_')).join('')}`
})

onLoad(() => {
  const restored = restoreSession()
  if (!restored) initDailyQuestions()
  if (questions.value.length) {
    startTimer()
    updateRemainingTime()
    if (restored && showFeedback.value) scheduleAdvance()
  }
})
onBackPress(() => { leaveSession(); return true })
onUnmounted(() => { stopTimers() })

function isValidSnapshot(value: SessionSnapshot): value is SessionSnapshot & { questionIds: number[] } {
  const snapshot = value as SessionSnapshot & { questionIds?: unknown }
  return snapshot.modeKey === 'spell' && Array.isArray(snapshot.questionIds) && snapshot.questionIds.length > 0 && snapshot.questionIds.every(id => Number.isInteger(id) && id > 0)
}

function restoreSession(): boolean {
  const snapshot = getSession(SESSION_KEYS.spell, isValidSnapshot)
  if (!snapshot || Date.now() - snapshot.updatedAt < -5 * 60 * 1000 || Date.now() - snapshot.updatedAt > 24 * 60 * 60 * 1000) {
    if (snapshot) removeSession(SESSION_KEYS.spell)
    return false
  }
  const data = snapshot as SessionSnapshot & { questionIds: number[]; currentIndex?: number; answer?: string; hintLevel?: number; combo?: number; bestCombo?: number; correctCount?: number; answeredCount?: number; remainSeconds?: number; questionStartedAt?: number; showFeedback?: boolean; isLastCorrect?: boolean }
  const byId = new Map(getWords().map(word => [word.id, word]))
  const restored = data.questionIds.map(id => byId.get(id)).filter((word): word is Word => Boolean(word))
  if (!restored.length) return false
  questions.value = restored
  currentIndex.value = Math.min(Math.max(0, data.currentIndex || 0), restored.length - 1)
  answer.value = typeof data.answer === 'string' ? data.answer : ''
  hintLevel.value = Math.max(0, Math.min(3, data.hintLevel || 0))
  combo.value = Math.max(0, data.combo || 0)
  bestCombo.value = Math.max(0, data.bestCombo || 0)
  correctCount.value = Math.max(0, Math.min(restored.length, data.correctCount || 0))
  answeredCount.value = Math.max(0, Math.min(restored.length, data.answeredCount || 0))
  questionStartedAt = Number.isFinite(data.questionStartedAt) ? data.questionStartedAt! : Date.now()
  remainSeconds.value = Math.max(0, Math.min(QUESTION_SECONDS, data.remainSeconds ?? QUESTION_SECONDS))
  showFeedback.value = data.showFeedback === true
  isLastCorrect.value = data.isLastCorrect === true
  return true
}

function persistSession() {
  if (!questions.value.length || finished.value || leaving) return
  saveSession(SESSION_KEYS.spell, { version: 1, modeKey: 'spell', updatedAt: Date.now(), status: 'active', questionIds: questions.value.map(word => word.id), currentIndex: currentIndex.value, answeredCount: answeredCount.value, correctCount: correctCount.value, combo: combo.value, bestCombo: bestCombo.value, answer: answer.value, hintLevel: hintLevel.value, showFeedback: showFeedback.value, isLastCorrect: isLastCorrect.value, remainSeconds: remainSeconds.value, questionStartedAt })
}

function initDailyQuestions() {
  const shuffled = [...getWords()].sort(() => Math.random() - 0.5)
  questions.value = shuffled.slice(0, Math.min(DAILY_SIZE, shuffled.length))
  currentIndex.value = 0; answer.value = ''; hintLevel.value = 0; combo.value = 0; bestCombo.value = 0; correctCount.value = 0; answeredCount.value = 0; finished.value = false; showFeedback.value = false; remainSeconds.value = QUESTION_SECONDS; questionStartedAt = Date.now(); questionToken++
  removeSession(SESSION_KEYS.spell)
  persistSession()
}

function updateRemainingTime() {
  if (!currentWord.value || showFeedback.value) return
  remainSeconds.value = Math.max(0, QUESTION_SECONDS - Math.floor((Date.now() - questionStartedAt) / 1000))
}
function startTimer() {
  stopTimer()
  timer = setInterval(() => {
    if (finished.value || showFeedback.value) return
    updateRemainingTime()
    if (remainSeconds.value <= 0) answerCurrent('timeout')
  }, 1000)
}
function stopTimer() { if (timer) clearInterval(timer); timer = null }
function stopTimers() { stopTimer(); if (advanceTimer) clearTimeout(advanceTimer); advanceTimer = null; questionToken++ }

function useHint() {
  if (!currentWord.value || showFeedback.value || finished.value) return
  if (hintLevel.value >= 3) return
  hintLevel.value++
  persistSession()
}
function submitAnswer() {
  if (!currentWord.value || finished.value || showFeedback.value) return
  if (!answer.value.trim()) { uni.showToast({ title: '请输入答案', icon: 'none' }); return }
  answerCurrent('answer')
}
function answerCurrent(reason: 'answer' | 'timeout') {
  if (!currentWord.value || finished.value || showFeedback.value) return
  showFeedback.value = true
  const isCorrect = reason === 'answer' && answer.value.trim().toLowerCase() === currentWord.value.word.trim().toLowerCase()
  isLastCorrect.value = isCorrect
  answeredCount.value++
  if (isCorrect) {
    correctCount.value++; combo.value++; bestCombo.value = Math.max(bestCombo.value, combo.value)
    updateWordMemory({ wordId: currentWord.value.id, stage: 'long', nextReviewTime: Date.now() + 24 * 3600 * 1000, correctCount: 1, wrongCount: 0, lastReviewTime: Date.now() })
  } else {
    combo.value = 0
    updateWordMemory({ wordId: currentWord.value.id, stage: 'new', nextReviewTime: Date.now() + 2 * 3600 * 1000, correctCount: 0, wrongCount: 1, lastReviewTime: Date.now() })
  }
  persistSession()
  scheduleAdvance()
}
function scheduleAdvance() {
  if (advanceTimer) clearTimeout(advanceTimer)
  const token = questionToken
  advanceTimer = setTimeout(() => {
    advanceTimer = null
    if (token !== questionToken) return
    moveNext()
  }, 600)
}
function moveNext() {
  if (currentIndex.value >= questions.value.length - 1) { finishChallenge(); return }
  currentIndex.value++; answer.value = ''; hintLevel.value = 0; showFeedback.value = false; remainSeconds.value = QUESTION_SECONDS; questionStartedAt = Date.now(); questionToken++; persistSession()
}
function finishChallenge() {
  if (finishing || finished.value) return
  finishing = true; finished.value = true; stopTimers(); updateStreak(); removeSession(SESSION_KEYS.spell)
}
function restart() { stopTimers(); finishing = false; leaving = false; initDailyQuestions(); startTimer() }
function playCurrentWord() { if (currentWord.value) void speak(currentWord.value.word).then(ok => { if (!ok) uni.showToast({ title: '发音暂不可用', icon: 'none' }) }) }
function leaveSession() { if (leaving) return; leaving = true; stopTimers(); removeSession(SESSION_KEYS.spell); safeSwitchTab('/pages/home/index') }
function backHome() { safeSwitchTab('/pages/home/index') }
</script>

<style scoped>
.spell-page { min-height: 100vh; background: #f5f7fa; padding: 20rpx; padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; }
.top-row { display: flex; justify-content: space-between; margin-bottom: 20rpx; color: #666; font-size: 24rpx; }
.question-card { background: #fff; border-radius: 20rpx; padding: 30rpx; margin-bottom: 20rpx; }
.label { display: block; color: #999; font-size: 24rpx; }
.meaning { display: block; color: #333; font-size: 40rpx; font-weight: bold; margin-top: 12rpx; word-break: break-word; }
.example { display: block; color: #666; font-size: 24rpx; margin-top: 16rpx; word-break: break-word; }
.play-btn { display: inline-flex; align-items: center; justify-content: center; margin-top: 16rpx; padding: 10rpx 24rpx; background: #eef5ff; border-radius: 999rpx; font-size: 24rpx; color: #4A90D9; }
.hint { display: block; color: #4A90D9; font-size: 24rpx; margin-top: 16rpx; }
.input-box { background: #fff; border-radius: 16rpx; padding: 20rpx; }
.answer-input { height: 80rpx; font-size: 30rpx; }
.actions { display: flex; gap: 16rpx; margin-top: 20rpx; }
.btn { flex: 1; border-radius: 40rpx; font-size: 28rpx; }
.btn.primary { background: #4A90D9; color: #fff; }
.btn.secondary { background: #fff; color: #4A90D9; border: 2rpx solid #4A90D9; }
.feedback { margin-top: 16rpx; border-radius: 12rpx; padding: 18rpx; text-align: center; font-size: 26rpx; }
.feedback.ok { background: #e8f8e8; color: #1f8a1f; }
.feedback.bad { background: #fff0f0; color: #c0392b; }
.result-card { margin-top: 100rpx; background: #fff; border-radius: 20rpx; padding: 30rpx; }
.result-title { display: block; text-align: center; font-size: 36rpx; font-weight: bold; color: #333; margin-bottom: 20rpx; }
.result-line { display: block; text-align: center; color: #666; font-size: 28rpx; margin-bottom: 10rpx; word-break: break-word; }
.leave-btn { margin: 28rpx 0; padding: 22rpx; text-align: center; color: #888; font-size: 24rpx; }
</style>
