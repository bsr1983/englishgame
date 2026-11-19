<template>
  <view class="result-page">
    <view v-if="!params" class="result-card">
      <text class="result-title">结算信息不可用</text>
      <text class="result-subtitle">请从有效的学习关卡完成一轮答题</text>
    </view>
    <template v-else>
      <view class="result-card">
        <view class="stars-display"><text v-for="s in 3" :key="s" :class="['big-star', { filled: s <= params.stars }]">★</text></view>
        <text class="result-title">{{ resultTitle }}</text>
        <text class="result-subtitle">{{ resultSubtitle }}</text>
        <view class="result-stats">
          <view class="result-stat"><text class="stat-value">{{ params.correct }}</text><text class="stat-label">正确</text></view>
          <view class="result-stat"><text class="stat-value">{{ params.total - params.correct }}</text><text class="stat-label">错误</text></view>
          <view class="result-stat"><text class="stat-value">{{ accuracy }}%</text><text class="stat-label">正确率</text></view>
        </view>
        <view v-if="params.mode === 'grammar'" class="result-extra">
          <text class="extra-line">模式：语法闯关（{{ modeLabel }}{{ params.wrongOnly ? ' · 只刷错题' : '' }}）</text>
          <text class="extra-line">得分：{{ params.score }}</text>
        </view>
      </view>
    </template>

    <view class="actions">
      <view v-if="params" class="btn btn-primary" @tap="nextLevel"><text>{{ params.stars > 0 ? nextButtonText : retryButtonText }}</text></view>
      <view class="btn btn-secondary" @tap="backToLevels"><text>{{ params?.mode === 'grammar' ? '返回语法关卡' : params ? '返回关卡列表' : '返回首页' }}</text></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getGrammarTotalLevels, pickGrammarQuestionsForLevel, pickGrammarWrongQuestions } from '../../data/grammar'
import { getLevelById, isLevelUnlocked } from '../../data/levels'
import { generateQuestions, calculateStars } from '../../utils/quiz'
import { getCompletedResult, getGrammarWrongRecords, getProgress } from '../../utils/db'
import { safeRedirectTo, safeSwitchTab } from '../../utils/navigation'

export interface ResultParams {
  mode: 'quiz' | 'grammar'
  levelId?: number
  grammarLevel?: number
  correct: number
  total: number
  stars: number
  score?: number
  difficulty?: 'mixed' | 'easy' | 'medium' | 'hard'
  wrongOnly?: boolean
}

function integerParam(value: unknown): number | null {
  const text = String(value ?? '')
  if (!/^\d+$/.test(text)) return null
  const parsed = Number(text)
  return Number.isSafeInteger(parsed) ? parsed : null
}

function isSameCompletedResult(candidate: ResultParams, stored: ReturnType<typeof getCompletedResult>): boolean {
  if (!stored || stored.mode !== candidate.mode || stored.correct !== candidate.correct || stored.total !== candidate.total || stored.stars !== candidate.stars) return false
  if (candidate.mode === 'quiz') return stored.levelId === candidate.levelId
  return stored.grammarLevel === candidate.grammarLevel && stored.score === candidate.score &&
    stored.difficulty === candidate.difficulty && stored.wrongOnly === candidate.wrongOnly
}

function isStrictQueryResult(candidate: ResultParams): boolean {
  if (candidate.mode === 'quiz') {
    const level = getLevelById(candidate.levelId!)
    if (!level) return false
    const expectedTotal = generateQuestions(level.wordIds).length
    return expectedTotal > 0 && candidate.total === expectedTotal && candidate.stars === calculateStars(candidate.correct, expectedTotal)
  }
  const expectedTotal = candidate.wrongOnly
    ? pickGrammarWrongQuestions(10, getGrammarWrongRecords(), candidate.difficulty).length
    : pickGrammarQuestionsForLevel(10, candidate.grammarLevel!, candidate.difficulty).length
  return expectedTotal > 0 && candidate.total === expectedTotal && candidate.score === candidate.correct * 10 && candidate.stars === calculateStars(candidate.correct, expectedTotal)
}

function parseResultParams(options: Record<string, unknown> | undefined): ResultParams | null {
  const mode = options?.mode
  if (mode !== 'quiz' && mode !== 'grammar') return null
  const correct = integerParam(options?.correct)
  const total = integerParam(options?.total)
  const stars = integerParam(options?.stars)
  if (correct === null || total === null || stars === null || total < 1 || correct < 0 || correct > total || stars < 0 || stars > 3) return null

  let candidate: ResultParams
  if (mode === 'quiz') {
    const levelId = integerParam(options?.levelId)
    if (levelId === null || levelId < 1) return null
    candidate = { mode, levelId, correct, total, stars }
  } else {
    const grammarLevel = integerParam(options?.grammarLevel)
    const score = integerParam(options?.score)
    const difficulty = options?.difficulty
    const wrongOnly = options?.wrongOnly
    if (grammarLevel === null || grammarLevel < 1 || grammarLevel > getGrammarTotalLevels() || score === null || score < 0 ||
      !['mixed', 'easy', 'medium', 'hard'].includes(String(difficulty)) || (wrongOnly !== '0' && wrongOnly !== '1')) return null
    candidate = { mode, grammarLevel, correct, total, stars, score, difficulty: difficulty as ResultParams['difficulty'], wrongOnly: wrongOnly === '1' }
  }

  const stored = getCompletedResult()
  const age = stored ? Date.now() - stored.createdAt : Infinity
  if (stored && age >= -5 * 60 * 1000 && age <= 24 * 60 * 60 * 1000) {
    return isSameCompletedResult(candidate, stored) ? candidate : null
  }
  return isStrictQueryResult(candidate) ? candidate : null
}

const params = ref<ResultParams | null>(null)
const accuracy = computed(() => params.value ? Math.min(100, Math.max(0, Math.round((params.value.correct / params.value.total) * 100))) : 0)
const modeLabel = computed(() => ({ easy: '基础', medium: '进阶', hard: '冲刺', mixed: '混合' }[params.value?.difficulty || 'mixed']))
const nextButtonText = computed(() => params.value?.mode === 'grammar' ? '继续语法挑战 →' : '下一关 →')
const retryButtonText = computed(() => params.value?.mode === 'grammar' ? '重新挑战语法' : '重新挑战')
const resultTitle = computed(() => (params.value?.stars || 0) >= 3 ? '完美通关! 🎉' : (params.value?.stars || 0) >= 2 ? '做得不错! 👍' : (params.value?.stars || 0) >= 1 ? '勉强通过 💪' : '继续加油! 📚')
const resultSubtitle = computed(() => (params.value?.stars || 0) >= 3 ? '你已经掌握了这些内容' : '再练习几遍效果更好')

onLoad(options => { params.value = parseResultParams(options as Record<string, unknown>) })

function nextLevel() {
  const current = params.value
  if (!current) return
  if (current.mode === 'grammar') { safeRedirectTo('/pages/grammar-levels/index'); return }
  const nextId = current.stars > 0 ? current.levelId! + 1 : current.levelId!
  const next = getLevelById(nextId)
  const completedIds = getProgress().filter(item => item.completed && item.stars > 0).map(item => item.levelId)
  if (!next || !isLevelUnlocked(nextId, completedIds)) { safeSwitchTab('/pages/levels/index'); return }
  safeRedirectTo(`/pages/quiz/index?levelId=${nextId}`)
}
function backToLevels() {
  if (!params.value) { safeSwitchTab('/pages/home/index'); return }
  if (params.value.mode === 'grammar') safeRedirectTo('/pages/grammar-levels/index')
  else safeSwitchTab('/pages/levels/index')
}
</script>

<style scoped>
.result-page { min-height: 100vh; background: #f5f7fa; padding: 40rpx; padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; }
.result-card { background: #fff; border-radius: 24rpx; padding: 60rpx 40rpx; text-align: center; box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08); margin-bottom: 40rpx; }
.stars-display { margin-bottom: 30rpx; }
.big-star { font-size: 72rpx; color: #e0e0e0; margin: 0 8rpx; }
.big-star.filled { color: #FFD700; }
.result-title { font-size: 40rpx; font-weight: bold; color: #333; display: block; margin-bottom: 12rpx; word-break: break-word; }
.result-subtitle { font-size: 26rpx; color: #999; display: block; margin-bottom: 40rpx; word-break: break-word; }
.result-stats { display: flex; justify-content: space-around; border-top: 1rpx solid #f0f0f0; padding-top: 30rpx; }
.result-extra { margin-top: 24rpx; border-top: 1rpx solid #f5f5f5; padding-top: 18rpx; }
.extra-line { display: block; text-align: center; font-size: 24rpx; color: #666; margin-bottom: 8rpx; word-break: break-word; }
.result-stat { display: flex; flex-direction: column; align-items: center; }
.stat-value { font-size: 36rpx; font-weight: bold; color: #4A90D9; }
.stat-label { font-size: 22rpx; color: #999; margin-top: 6rpx; }
.actions { display: flex; flex-direction: column; gap: 20rpx; }
.btn { border-radius: 40rpx; padding: 28rpx; text-align: center; font-size: 30rpx; font-weight: bold; }
.btn-primary { background: #4A90D9; color: #fff; }
.btn-secondary { background: #fff; color: #4A90D9; border: 2rpx solid #4A90D9; }
</style>
