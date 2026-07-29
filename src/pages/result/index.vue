<template>
  <view class="result-page">
    <view class="result-card">
      <!-- 星级 -->
      <view class="stars-display">
        <text v-for="s in 3" :key="s" :class="['big-star', { filled: s <= stars }]">★</text>
      </view>

      <!-- 评语 -->
      <text class="result-title">{{ resultTitle }}</text>
      <text class="result-subtitle">{{ resultSubtitle }}</text>

      <!-- 数据 -->
      <view class="result-stats">
        <view class="result-stat">
          <text class="stat-value">{{ correct }}</text>
          <text class="stat-label">正确</text>
        </view>
        <view class="result-stat">
          <text class="stat-value">{{ total - correct }}</text>
          <text class="stat-label">错误</text>
        </view>
        <view class="result-stat">
          <text class="stat-value">{{ accuracy }}%</text>
          <text class="stat-label">正确率</text>
        </view>
      </view>

      <view v-if="mode === 'grammar'" class="result-extra">
        <text class="extra-line">模式：语法闯关（{{ modeLabel }}）</text>
        <text class="extra-line">得分：{{ score }}</text>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <view class="btn btn-primary" @tap="nextLevel">
        <text>{{ stars > 0 ? nextButtonText : retryButtonText }}</text>
      </view>
      <view class="btn btn-secondary" @tap="backToLevels">
        <text>返回关卡列表</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const levelId = ref(0)
const correct = ref(0)
const total = ref(0)
const stars = ref(0)
const mode = ref('quiz')
const score = ref(0)
const difficulty = ref('mixed')
const grammarLevel = ref(1)

const modeLabel = computed(() => {
  switch (difficulty.value) {
    case 'easy': return '基础'
    case 'medium': return '进阶'
    case 'hard': return '冲刺'
    case 'wrong': return '错题复习'
    default: return '混合'
  }
})

const nextButtonText = computed(() => mode.value === 'grammar' ? '继续语法挑战 →' : '下一关 →')
const retryButtonText = computed(() => mode.value === 'grammar' ? '重新挑战语法' : '重新挑战')

const accuracy = computed(() => {
  if (total.value === 0) return 0
  return Math.round((correct.value / total.value) * 100)
})

const resultTitle = computed(() => {
  if (stars.value >= 3) return '完美通关! 🎉'
  if (stars.value >= 2) return '做得不错! 👍'
  if (stars.value >= 1) return '勉强通过 💪'
  return '继续加油! 📚'
})

const resultSubtitle = computed(() => {
  if (stars.value >= 3) return '你已经掌握了这些单词'
  if (stars.value >= 2) return '再练习一下就能拿满星了'
  if (stars.value >= 1) return '多复习几遍效果更好'
  return '不要灰心，再来一次'
})

onLoad((options) => {
  levelId.value = Number(options?.levelId || 0)
  correct.value = Number(options?.correct || 0)
  total.value = Number(options?.total || 0)
  stars.value = Number(options?.stars || 0)
  mode.value = String(options?.mode || 'quiz')
  score.value = Number(options?.score || 0)
  difficulty.value = String(options?.difficulty || 'mixed')
  grammarLevel.value = Number(options?.grammarLevel || 1)
})

function nextLevel() {
  if (mode.value === 'grammar') {
    uni.redirectTo({ url: '/pages/grammar-levels/index' })
    return
  }
  if (stars.value > 0) {
    // 进入下一关
    uni.redirectTo({ url: `/pages/quiz/index?levelId=${levelId.value + 1}` })
  } else {
    // 重新挑战
    uni.redirectTo({ url: `/pages/quiz/index?levelId=${levelId.value}` })
  }
}

function backToLevels() {
  uni.switchTab({ url: '/pages/levels/index' })
}
</script>

<style scoped>
.result-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.result-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 60rpx 40rpx;
  text-align: center;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
  margin-bottom: 40rpx;
}

.stars-display {
  margin-bottom: 30rpx;
}

.big-star {
  font-size: 72rpx;
  color: #e0e0e0;
  margin: 0 8rpx;
}

.big-star.filled {
  color: #FFD700;
}

.result-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
}

.result-subtitle {
  font-size: 26rpx;
  color: #999;
  display: block;
  margin-bottom: 40rpx;
}

.result-stats {
  display: flex;
  justify-content: space-around;
  border-top: 1rpx solid #f0f0f0;
  padding-top: 30rpx;
}

.result-extra {
  margin-top: 24rpx;
  border-top: 1rpx solid #f5f5f5;
  padding-top: 18rpx;
}

.extra-line {
  display: block;
  text-align: center;
  font-size: 24rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.result-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: bold;
  color: #4A90D9;
}

.stat-label {
  font-size: 22rpx;
  color: #999;
  margin-top: 6rpx;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.btn {
  border-radius: 40rpx;
  padding: 28rpx;
  text-align: center;
  font-size: 30rpx;
  font-weight: bold;
}

.btn-primary {
  background: #4A90D9;
  color: #fff;
}

.btn-secondary {
  background: #fff;
  color: #4A90D9;
  border: 2rpx solid #4A90D9;
}
</style>
