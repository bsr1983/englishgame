<template>
  <view class="home">
    <!-- 顶部卡片 -->
    <view class="stats-card">
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-number">{{ totalLearned }}</text>
          <text class="stat-label">已学单词</text>
        </view>
        <view class="stat-item">
          <text class="stat-number">{{ totalMastered }}</text>
          <text class="stat-label">已掌握</text>
        </view>
        <view class="stat-item">
          <text class="stat-number">{{ streakDays }}</text>
          <text class="stat-label">连续天数</text>
        </view>
      </view>
    </view>

    <!-- 每日一词 -->
    <view v-if="dailyWord" class="daily-word-card" @tap="goToLevels">
      <view class="daily-header">
        <text class="daily-tag">📖 每日一词</text>
      </view>
      <view class="daily-body">
        <text class="daily-en">{{ dailyWord.word }}</text>
        <text class="daily-phonetic">{{ dailyWord.phonetic }}</text>
        <text class="daily-cn">{{ dailyWord.meaning }}</text>
        <text class="daily-example">{{ dailyWord.example }}</text>
      </view>
    </view>
    <view v-else class="empty-card">今日暂无可用单词</view>

    <!-- 快速开始 -->
    <view class="section">
      <text class="section-title">快速开始</text>

      <view v-if="dueReviewCount > 0" class="action-card review-card" @tap="goToLevels">
        <view class="action-icon">🔄</view>
        <view class="action-info">
          <text class="action-title">复习单词</text>
          <text class="action-desc">{{ dueReviewCount }} 个单词到期待复习</text>
        </view>
        <text class="action-arrow">›</text>
      </view>

      <view v-if="vocabWrongCount > 0" class="action-card wrong-card" @tap="goToLevels">
        <view class="action-icon">📝</view>
        <view class="action-info">
          <text class="action-title">错词本</text>
          <text class="action-desc">{{ vocabWrongCount }} 个单词需要巩固</text>
        </view>
        <text class="action-arrow">›</text>
      </view>

      <view class="action-card" @tap="goToLevels">
        <view class="action-icon">🎮</view>
        <view class="action-info">
          <text class="action-title">单词闯关</text>
          <text class="action-desc">答题通关，记住单词</text>
        </view>
        <text class="action-arrow">›</text>
      </view>

      <view class="action-card" @tap="goToSpell">
        <view class="action-icon">⌨️</view>
        <view class="action-info">
          <text class="action-title">拼写挑战</text>
          <text class="action-desc">限时拼写，提升输出能力</text>
        </view>
        <text class="action-arrow">›</text>
      </view>

      <view class="action-card" @tap="goToGrammar">
        <view class="action-icon">🧠</view>
        <view class="action-info">
          <text class="action-title">语法闯关</text>
          <text class="action-desc">情景填空，攻克高考语法点</text>
        </view>
        <text class="action-arrow">›</text>
      </view>
    </view>

    <view class="section">
      <text class="section-title">语法进度</text>
      <view class="grammar-card">
        <view class="grammar-item">
          <text class="grammar-value">{{ grammarLevel }}</text>
          <text class="grammar-label">当前语法关卡</text>
        </view>
        <view class="grammar-item">
          <text class="grammar-value">{{ grammarWrongCount }}</text>
          <text class="grammar-label">语法错题数</text>
        </view>
        <view class="grammar-item">
          <text class="grammar-value">{{ grammarLastAccuracy }}%</text>
          <text class="grammar-label">最近语法正确率</text>
        </view>
      </view>
    </view>

    <!-- 词汇级别 -->
    <view class="section">
      <text class="section-title">词汇分级</text>
      <view class="level-grid">
        <view
          v-for="item in levelCategories"
          :key="item.level"
          class="level-card"
          @tap="goToLevelCategory(item.level)"
        >
          <text class="level-emoji">{{ item.emoji }}</text>
          <text class="level-name">{{ item.name }}</text>
          <text class="level-count">{{ item.count }}词</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getGrammarLastResult, getGrammarProgress, getGrammarWrongRecords, getTotalLearned, getTotalMastered, getStreak, getDueReviewWords, getVocabWrongCount, savePendingLevelFilter } from '../../utils/db'
import { safeNavigateTo, safeSwitchTab } from '../../utils/navigation'
import { getWordsByLevel, getDailyWord } from '../../data/words'
import type { WordLevel, Word } from '../../types'
import { LevelNames } from '../../types'

const totalLearned = ref(0)
const totalMastered = ref(0)
const streakDays = ref(0)
const grammarLevel = ref(1)
const grammarWrongCount = ref(0)
const grammarLastAccuracy = ref(0)
const dailyWord = ref<Word | null>(null)
const dueReviewCount = ref(0)
const vocabWrongCount = ref(0)

const levelCategories = ref<{ level: WordLevel; name: string; count: number; emoji: string }[]>([])

function refreshHome() {
  totalLearned.value = getTotalLearned()
  totalMastered.value = getTotalMastered()
  streakDays.value = getStreak()
  grammarWrongCount.value = getGrammarWrongRecords().length
  grammarLevel.value = getGrammarProgress().currentLevel
  grammarLastAccuracy.value = getGrammarLastResult().accuracy
  dailyWord.value = getDailyWord()
  dueReviewCount.value = getDueReviewWords().length
  vocabWrongCount.value = getVocabWrongCount()

  const emojis: Record<WordLevel, string> = {
    primary: '🌱', junior: '🌿', senior: '🌳', gaokao: '🔥', ielts: '🌍', toefl: '🚀',
  }
  const levels: WordLevel[] = ['primary', 'junior', 'senior', 'gaokao', 'ielts', 'toefl']
  levelCategories.value = levels.map(l => ({ level: l, name: LevelNames[l], count: getWordsByLevel(l).length, emoji: emojis[l] })).filter(item => item.count > 0)
}

onShow(refreshHome)

function goToLevels() {
  savePendingLevelFilter('all')
  safeSwitchTab('/pages/levels/index')
}

function goToSpell() {
  safeNavigateTo('/pages/spell/index')
}

function goToGrammar() {
  safeNavigateTo('/pages/grammar-levels/index')
}

function goToLevelCategory(level: WordLevel) {
  savePendingLevelFilter(level)
  safeSwitchTab('/pages/levels/index')
}
</script>

<style scoped>
.home {
  padding: 20rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
}

.empty-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
  color: #888;
  text-align: center;
}

.stats-card {
  background: linear-gradient(135deg, #4A90D9, #6BB5E8);
  border-radius: 24rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
}

.stats-row {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 48rpx;
  font-weight: bold;
  color: #fff;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.section {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.action-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 16rpx;
}

.action-icon {
  font-size: 48rpx;
  margin-right: 24rpx;
}

.action-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.action-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.action-desc {
  font-size: 24rpx;
  color: #999;
  margin-top: 6rpx;
}

.action-arrow {
  font-size: 40rpx;
  color: #ccc;
}

.level-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.level-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.level-emoji {
  font-size: 40rpx;
  margin-bottom: 10rpx;
}

.level-name {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
}

.level-count {
  font-size: 22rpx;
  color: #999;
  margin-top: 6rpx;
}

.grammar-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
}

.grammar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.grammar-value {
  color: #4A90D9;
  font-size: 34rpx;
  font-weight: bold;
}

.grammar-label {
  margin-top: 6rpx;
  color: #999;
  font-size: 22rpx;
}

.daily-word-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  border-left: 6rpx solid #4A90D9;
}

.daily-header {
  margin-bottom: 12rpx;
}

.daily-tag {
  font-size: 24rpx;
  color: #4A90D9;
  font-weight: bold;
}

.daily-body {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.daily-en {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}

.daily-phonetic {
  font-size: 24rpx;
  color: #999;
}

.daily-cn {
  font-size: 28rpx;
  color: #555;
}

.daily-example {
  font-size: 24rpx;
  color: #888;
  font-style: italic;
  margin-top: 4rpx;
}

.review-card {
  border-left: 6rpx solid #e8a838;
}

.wrong-card {
  border-left: 6rpx solid #e06060;
}
</style>
