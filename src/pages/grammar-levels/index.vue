<template>
  <view class="grammar-levels-page">
    <view class="hero">
      <text class="hero-title">语法闯关地图</text>
      <text v-if="MAX_LEVELS > 0" class="hero-sub">当前已解锁到第 {{ currentLevel }} 关</text>
      <text v-if="MAX_LEVELS > 0" class="hero-sub">题库校验：{{ audit.verified }} / {{ audit.total }} 题可用</text>
      <text v-else class="hero-sub">暂无可用语法题库，请稍后重试</text>
      <view v-if="MAX_LEVELS > 0" class="hero-actions">
        <view class="start-btn" @tap="startCurrentLevel">从第 {{ recommendedLevel }} 关开始</view>
        <text class="star-total">总星数 {{ totalStars }} / {{ maxStars }}</text>
      </view>
    </view>

    <view v-if="MAX_LEVELS > 0" class="filters">
      <view
        v-for="item in filterOptions"
        :key="item.value"
        :class="['filter-chip', { active: activeFilter === item.value }]"
        @tap="setFilter(item.value)"
      >
        {{ item.label }}
      </view>
    </view>

    <view v-if="MAX_LEVELS > 0" class="difficulty-preview">
      <text class="difficulty-title">题目分布预览（会同步到闯关难度）</text>
      <view class="difficulty-options">
        <view
          v-for="item in difficultyOptions"
          :key="item.value"
          :class="['difficulty-chip', { active: ratioDifficulty === item.value }]"
          @tap="setRatioDifficulty(item.value)"
        >
          {{ item.label }}
        </view>
      </view>
      <view class="difficulty-options">
        <view
          :class="['difficulty-chip', { active: !preferredWrongOnly }]"
          @tap="setPreferredWrongOnly(false)"
        >
          普通模式
        </view>
        <view
          :class="['difficulty-chip', { active: preferredWrongOnly }]"
          @tap="setPreferredWrongOnly(true)"
        >
          只刷错题
        </view>
      </view>
    </view>

    <view class="map-list">
      <view
        v-for="item in filteredLevelCards"
        :key="item.level"
        :class="['map-card', { locked: !item.unlocked }]"
        @tap="startLevel(item.level, item.unlocked)"
      >
        <view class="left">
          <view class="badge">{{ item.level }}</view>
          <view class="meta">
            <text class="name">第 {{ item.level }} 关</text>
            <text class="desc">最多10题 · {{ getLevelFocus(item.level) }}</text>
            <view class="ratio-list">
              <view v-for="ratio in getLevelRatios(item.level)" :key="ratio.tag" class="ratio-item">
                <text class="ratio-label">{{ ratio.tag }}</text>
                <view class="ratio-track">
                  <view class="ratio-fill" :style="{ width: ratio.percent + '%' }"></view>
                </view>
                <text class="ratio-percent">{{ ratio.percent }}%</text>
              </view>
            </view>
            <text v-if="!item.unlocked" class="unlock-tip">解锁条件：第 {{ item.level - 1 }} 关至少 1 星</text>
          </view>
        </view>

        <view class="right">
          <view v-if="item.stars > 0" class="stars">
            <text v-for="s in 3" :key="s" :class="['star', { on: s <= item.stars }]">★</text>
          </view>
          <text v-else-if="item.unlocked" class="play">▶</text>
          <text v-else class="lock">🔒</text>
        </view>
      </view>
      <text v-if="filteredLevelCards.length === 0" class="empty-text">当前筛选下暂无关卡</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import {
  getGrammarDatasetAudit,
  getGrammarLevelFocusLabel,
  getGrammarLevelTagDistribution,
  getGrammarTotalLevels,
  type GrammarLevelTagRatio,
} from '../../data/grammar'
import type { GrammarDifficulty } from '../../types'
import { safeNavigateTo } from '../../utils/navigation'
import {
  getGrammarDifficultyPreference,
  getGrammarProgress,
  getGrammarWrongOnlyPreference,
  saveGrammarDifficultyPreference,
  saveGrammarWrongOnlyPreference,
} from '../../utils/db'

const MAX_LEVELS = getGrammarTotalLevels()
type FilterType = 'needStar' | 'fullStar' | 'locked'

const currentLevel = ref(1)
const levelStars = ref<Record<string, number>>({})
const activeFilter = ref<FilterType>('needStar')
const ratioDifficulty = ref<GrammarDifficulty>('mixed')
const preferredWrongOnly = ref(false)
const audit = getGrammarDatasetAudit()

const filterOptions: Array<{ label: string; value: FilterType }> = [
  { label: '未满星', value: 'needStar' },
  { label: '已满星', value: 'fullStar' },
  { label: '已锁定', value: 'locked' },
]

const difficultyOptions: Array<{ label: string; value: GrammarDifficulty }> = [
  { label: '混合', value: 'mixed' },
  { label: '基础', value: 'easy' },
  { label: '进阶', value: 'medium' },
  { label: '冲刺', value: 'hard' },
]

const levelCards = computed(() => {
  const list: Array<{ level: number; unlocked: boolean; stars: number }> = []
  for (let i = 1; i <= MAX_LEVELS; i++) {
    list.push({
      level: i,
      unlocked: i <= currentLevel.value,
      stars: levelStars.value[String(i)] || 0,
    })
  }
  return list
})

const filteredLevelCards = computed(() => {
  if (activeFilter.value === 'needStar') {
    return levelCards.value.filter((item) => item.unlocked && item.stars < 3)
  }
  if (activeFilter.value === 'fullStar') {
    return levelCards.value.filter((item) => item.stars === 3)
  }
  return levelCards.value.filter((item) => !item.unlocked)
})

const totalStars = computed(() => {
  return levelCards.value.reduce((sum, item) => sum + item.stars, 0)
})

const maxStars = MAX_LEVELS * 3

const recommendedLevel = computed(() => {
  return Math.min(Math.max(1, currentLevel.value), MAX_LEVELS)
})

onShow(() => {
  const gp = getGrammarProgress()
  currentLevel.value = MAX_LEVELS > 0 ? Math.min(MAX_LEVELS, Math.max(1, gp.currentLevel || 1)) : 0
  levelStars.value = gp.levelStars || {}
  ratioDifficulty.value = getGrammarDifficultyPreference()
  preferredWrongOnly.value = getGrammarWrongOnlyPreference()
})

function setFilter(filter: FilterType) {
  activeFilter.value = filter
}

function setRatioDifficulty(next: GrammarDifficulty) {
  ratioDifficulty.value = next
  saveGrammarDifficultyPreference(next)
}

function setPreferredWrongOnly(next: boolean) {
  preferredWrongOnly.value = next
  saveGrammarWrongOnlyPreference(next)
}

function startCurrentLevel() {
  if (MAX_LEVELS === 0) {
    uni.showToast({ title: '暂无可用语法题库', icon: 'none' })
    return
  }
  startLevel(recommendedLevel.value, true)
}

function getLevelFocus(level: number) {
  return getGrammarLevelFocusLabel(level)
}

function getLevelRatios(level: number): GrammarLevelTagRatio[] {
  return getGrammarLevelTagDistribution(level, ratioDifficulty.value)
}

function startLevel(level: number, unlocked: boolean) {
  if (!unlocked) {
    uni.showToast({ title: '请先通过前一关', icon: 'none' })
    return
  }
  const wrongOnlyParam = preferredWrongOnly.value ? '1' : '0'
  safeNavigateTo(`/pages/grammar/index?level=${level}&difficulty=${ratioDifficulty.value}&wrongOnly=${wrongOnlyParam}`)
}
</script>

<style scoped>
.grammar-levels-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

.hero {
  background: linear-gradient(135deg, #4A90D9, #6BB5E8);
  border-radius: 20rpx;
  padding: 28rpx;
  color: #fff;
  margin-bottom: 20rpx;
}

.hero-title {
  display: block;
  font-size: 34rpx;
  font-weight: bold;
}

.hero-sub {
  display: block;
  margin-top: 8rpx;
  font-size: 24rpx;
  opacity: 0.9;
}

.ratio-list {
  margin-top: 8rpx;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.ratio-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.ratio-label {
  width: 86rpx;
  font-size: 20rpx;
  color: #66788a;
}

.ratio-track {
  width: 170rpx;
  height: 10rpx;
  border-radius: 999rpx;
  background: #e7edf5;
  overflow: hidden;
}

.ratio-fill {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #4A90D9, #76B6E6);
}

.ratio-percent {
  min-width: 54rpx;
  font-size: 20rpx;
  color: #7b8c9b;
}

.hero-actions {
  margin-top: 18rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.start-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 2rpx solid rgba(255, 255, 255, 0.45);
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
}

.star-total {
  font-size: 22rpx;
  opacity: 0.92;
}

.filters {
  display: flex;
  gap: 12rpx;
  margin-bottom: 18rpx;
}

.difficulty-preview {
  background: #ffffff;
  border-radius: 14rpx;
  padding: 16rpx;
  margin-bottom: 16rpx;
}

.difficulty-title {
  font-size: 22rpx;
  color: #607285;
}

.difficulty-options {
  margin-top: 10rpx;
  display: flex;
  gap: 10rpx;
  flex-wrap: wrap;
}

.difficulty-chip {
  padding: 8rpx 16rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  color: #627586;
  background: #edf2f7;
}

.difficulty-chip.active {
  color: #fff;
  background: #5A9BE0;
}

.filter-chip {
  padding: 10rpx 18rpx;
  border-radius: 999rpx;
  background: #e8edf3;
  color: #516173;
  font-size: 22rpx;
}

.filter-chip.active {
  background: #4A90D9;
  color: #fff;
}

.map-list {
  display: flex;
  flex-direction: column;
  gap: 14rpx;
}

.empty-text {
  text-align: center;
  font-size: 24rpx;
  color: #8b97a5;
  padding: 40rpx 0;
}

.map-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.map-card.locked {
  opacity: 0.5;
}

.left {
  display: flex;
  align-items: center;
}

.badge {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #4A90D9;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  font-weight: bold;
  margin-right: 16rpx;
}

.meta {
  display: flex;
  flex-direction: column;
}

.name {
  font-size: 28rpx;
  color: #333;
  font-weight: bold;
}

.desc {
  margin-top: 4rpx;
  color: #999;
  font-size: 22rpx;
}

.unlock-tip {
  margin-top: 4rpx;
  color: #c96a4f;
  font-size: 20rpx;
}

.stars {
  display: flex;
}

.star {
  color: #ddd;
  font-size: 30rpx;
}

.star.on {
  color: #FFD700;
}

.play,
.lock {
  font-size: 30rpx;
  color: #4A90D9;
}
</style>
