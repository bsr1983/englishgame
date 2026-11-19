<template>
  <view class="levels-page">
    <!-- 级别筛选 -->
    <scroll-view scroll-x class="filter-bar">
      <view
        v-for="item in filters"
        :key="item.value"
        :class="['filter-item', { active: currentFilter === item.value }]"
        @tap="currentFilter = item.value"
      >
        {{ item.label }}
      </view>
    </scroll-view>

    <!-- 关卡列表 -->
    <view class="level-list">
      <view
        v-for="level in filteredLevels"
        :key="level.id"
        :class="['level-item', { locked: !isUnlocked(level.id) }]"
        @tap="startLevel(level.id)"
      >
        <view class="level-left">
          <view class="level-number">{{ level.id }}</view>
          <view class="level-info">
            <text class="level-name">{{ level.name }}</text>
            <text class="level-tag">{{ getLevelTag(level.wordLevel) }}</text>
          </view>
        </view>
        <view class="level-right">
          <view v-if="getLevelStars(level.id) > 0" class="stars">
            <text v-for="s in 3" :key="s" :class="['star', { filled: s <= getLevelStars(level.id) }]">★</text>
          </view>
          <text v-else-if="!isUnlocked(level.id)" class="lock-icon">🔒</text>
          <text v-else class="play-icon">▶</text>
        </view>
      </view>
      <view v-if="filteredLevels.length === 0" class="empty-state">暂无可用词汇关卡，请返回首页重试</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getLevels } from '../../data/levels'
import { getProgress, consumePendingLevelFilter } from '../../utils/db'
import { isLevelUnlocked } from '../../data/levels'
import { safeNavigateTo } from '../../utils/navigation'
import { LevelNames } from '../../types'
import type { WordLevel, Level, UserProgress } from '../../types'

const allLevels = ref<Level[]>([])
const progress = ref<UserProgress[]>([])
const currentFilter = ref<string>('all')

const filters = [
  { label: '全部', value: 'all' },
  { label: '小学', value: 'primary' },
  { label: '初中', value: 'junior' },
  { label: '高中', value: 'senior' },
  { label: '高考', value: 'gaokao' },
  { label: '雅思', value: 'ielts' },
  { label: '托福', value: 'toefl' },
]

const filteredLevels = computed(() => {
  if (currentFilter.value === 'all') return allLevels.value
  return allLevels.value.filter(l => l.wordLevel === currentFilter.value)
})

onShow(() => {
  allLevels.value = getLevels()
  progress.value = getProgress()
  currentFilter.value = consumePendingLevelFilter()
})

function isUnlocked(levelId: number): boolean {
  if (levelId === 1) return true
  const completedIds = progress.value.filter(p => p.completed && p.stars > 0).map(p => p.levelId)
  return isLevelUnlocked(levelId, completedIds)
}

function getLevelStars(levelId: number): number {
  const p = progress.value.find(item => item.levelId === levelId)
  return p?.stars || 0
}

function getLevelTag(level: WordLevel): string {
  return LevelNames[level] || level
}

function startLevel(levelId: number) {
  if (!isUnlocked(levelId)) {
    uni.showToast({ title: '请先通过前一关', icon: 'none' })
    return
  }
  safeNavigateTo(`/pages/quiz/index?levelId=${levelId}`)
}
</script>

<style scoped>
.levels-page {
  min-height: 100vh;
  background: #f5f7fa;
}

.filter-bar {
  white-space: nowrap;
  padding: 20rpx;
  background: #fff;
}

.filter-item {
  display: inline-block;
  padding: 12rpx 28rpx;
  margin-right: 16rpx;
  border-radius: 30rpx;
  font-size: 26rpx;
  background: #f0f0f0;
  color: #666;
}

.filter-item.active {
  background: #4A90D9;
  color: #fff;
}

.level-list {
  padding: 20rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

.level-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
  margin-bottom: 16rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.level-item.locked {
  opacity: 0.5;
}

.level-left {
  display: flex;
  align-items: center;
}

.level-number {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #4A90D9;
  color: #fff;
  font-size: 24rpx;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.level-info {
  display: flex;
  flex-direction: column;
}

.level-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.level-tag {
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}

.stars {
  display: flex;
}

.star {
  font-size: 32rpx;
  color: #ddd;
}

.star.filled {
  color: #FFD700;
}

.lock-icon {
  font-size: 32rpx;
}

.play-icon {
  font-size: 28rpx;
  color: #4A90D9;
}
</style>
