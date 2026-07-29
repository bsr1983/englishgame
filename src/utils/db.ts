import type { UserProgress, WordMemory, GrammarWrongRecord } from '../types'
import type { GrammarDifficulty } from '../types'

const STORAGE_KEYS = {
  PROGRESS: 'user_progress',
  WORD_MEMORY: 'word_memory',
  DAILY_STATS: 'daily_stats',
  STREAK: 'streak_days',
  GRAMMAR_WRONG: 'grammar_wrong_records',
  GRAMMAR_PROGRESS: 'grammar_progress',
  GRAMMAR_LAST_RESULT: 'grammar_last_result',
  GRAMMAR_DIFFICULTY_PREFERENCE: 'grammar_difficulty_preference',
  GRAMMAR_WRONG_ONLY_PREFERENCE: 'grammar_wrong_only_preference',
}

export function initDB() {
  // 初始化本地存储（首次使用时）
  if (!uni.getStorageSync(STORAGE_KEYS.PROGRESS)) {
    uni.setStorageSync(STORAGE_KEYS.PROGRESS, JSON.stringify([]))
  }
  if (!uni.getStorageSync(STORAGE_KEYS.WORD_MEMORY)) {
    uni.setStorageSync(STORAGE_KEYS.WORD_MEMORY, JSON.stringify([]))
  }
  if (!uni.getStorageSync(STORAGE_KEYS.GRAMMAR_WRONG)) {
    uni.setStorageSync(STORAGE_KEYS.GRAMMAR_WRONG, JSON.stringify([]))
  }
  if (!uni.getStorageSync(STORAGE_KEYS.GRAMMAR_PROGRESS)) {
    uni.setStorageSync(STORAGE_KEYS.GRAMMAR_PROGRESS, JSON.stringify({ currentLevel: 1, levelStars: {} }))
  }
  if (!uni.getStorageSync(STORAGE_KEYS.GRAMMAR_LAST_RESULT)) {
    uni.setStorageSync(STORAGE_KEYS.GRAMMAR_LAST_RESULT, JSON.stringify({ correct: 0, total: 0, accuracy: 0 }))
  }
  if (!uni.getStorageSync(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE)) {
    uni.setStorageSync(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE, 'mixed')
  }
  if (!uni.getStorageSync(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE)) {
    uni.setStorageSync(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE, '0')
  }
}

// 进度相关
export function getProgress(): UserProgress[] {
  const data = uni.getStorageSync(STORAGE_KEYS.PROGRESS)
  return data ? JSON.parse(data) : []
}

export function saveProgress(progress: UserProgress) {
  const all = getProgress()
  const idx = all.findIndex(p => p.levelId === progress.levelId)
  if (idx >= 0) {
    // 只更新更好的成绩
    if (progress.stars > all[idx].stars) {
      all[idx] = progress
    }
  } else {
    all.push(progress)
  }
  uni.setStorageSync(STORAGE_KEYS.PROGRESS, JSON.stringify(all))
}

export function getLevelProgress(levelId: number): UserProgress | null {
  const all = getProgress()
  return all.find(p => p.levelId === levelId) || null
}

// 单词记忆相关
export function getWordMemories(): WordMemory[] {
  const data = uni.getStorageSync(STORAGE_KEYS.WORD_MEMORY)
  return data ? JSON.parse(data) : []
}

export function updateWordMemory(memory: WordMemory) {
  const all = getWordMemories()
  const idx = all.findIndex(m => m.wordId === memory.wordId)
  if (idx >= 0) {
    all[idx] = memory
  } else {
    all.push(memory)
  }
  uni.setStorageSync(STORAGE_KEYS.WORD_MEMORY, JSON.stringify(all))
}

// 打卡相关
export function getStreak(): number {
  return Number(uni.getStorageSync(STORAGE_KEYS.STREAK) || 0)
}

export function updateStreak() {
  const today = new Date().toDateString()
  const lastDate = uni.getStorageSync('last_study_date')
  const streak = getStreak()

  if (lastDate === today) return // 今天已打卡

  const yesterday = new Date(Date.now() - 86400000).toDateString()
  if (lastDate === yesterday) {
    uni.setStorageSync(STORAGE_KEYS.STREAK, String(streak + 1))
  } else if (lastDate !== today) {
    uni.setStorageSync(STORAGE_KEYS.STREAK, '1')
  }
  uni.setStorageSync('last_study_date', today)
}

// 统计
export function getTotalMastered(): number {
  const memories = getWordMemories()
  return memories.filter(m => m.stage === 'mastered').length
}

export function getTotalLearned(): number {
  return getWordMemories().length
}

export function getGrammarWrongRecords(): GrammarWrongRecord[] {
  const data = uni.getStorageSync(STORAGE_KEYS.GRAMMAR_WRONG)
  return data ? JSON.parse(data) : []
}

export function addGrammarWrongRecord(questionId: number) {
  const all = getGrammarWrongRecords()
  const idx = all.findIndex(item => item.questionId === questionId)
  if (idx >= 0) {
    all[idx].wrongCount += 1
    all[idx].lastWrongTime = Date.now()
  } else {
    all.push({ questionId, wrongCount: 1, lastWrongTime: Date.now() })
  }
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_WRONG, JSON.stringify(all))
}

export function clearGrammarWrongRecord(questionId: number) {
  const all = getGrammarWrongRecords().filter(item => item.questionId !== questionId)
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_WRONG, JSON.stringify(all))
}

export interface GrammarProgress {
  currentLevel: number
  levelStars: Record<string, number>
}

export interface GrammarLastResult {
  correct: number
  total: number
  accuracy: number
}

export function getGrammarProgress(): GrammarProgress {
  const data = uni.getStorageSync(STORAGE_KEYS.GRAMMAR_PROGRESS)
  return data ? JSON.parse(data) : { currentLevel: 1, levelStars: {} }
}

export function saveGrammarProgress(next: GrammarProgress) {
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_PROGRESS, JSON.stringify(next))
}

export function getGrammarLastResult(): GrammarLastResult {
  const data = uni.getStorageSync(STORAGE_KEYS.GRAMMAR_LAST_RESULT)
  return data ? JSON.parse(data) : { correct: 0, total: 0, accuracy: 0 }
}

export function saveGrammarLastResult(result: GrammarLastResult) {
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_LAST_RESULT, JSON.stringify(result))
}

export function getGrammarDifficultyPreference(): GrammarDifficulty {
  const value = String(uni.getStorageSync(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE) || 'mixed') as GrammarDifficulty
  const allowed: GrammarDifficulty[] = ['mixed', 'easy', 'medium', 'hard']
  return allowed.includes(value) ? value : 'mixed'
}

export function saveGrammarDifficultyPreference(next: GrammarDifficulty) {
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE, next)
}

export function getGrammarWrongOnlyPreference(): boolean {
  return String(uni.getStorageSync(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE) || '0') === '1'
}

export function saveGrammarWrongOnlyPreference(next: boolean) {
  uni.setStorageSync(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE, next ? '1' : '0')
}

// 词汇错词记录
export interface VocabWrongRecord {
  wordId: number
  wrongCount: number
  lastWrongTime: number
}

export function getVocabWrongRecords(): VocabWrongRecord[] {
  const data = uni.getStorageSync('vocab_wrong_records')
  return data ? JSON.parse(data) : []
}

export function addVocabWrongRecord(wordId: number) {
  const all = getVocabWrongRecords()
  const idx = all.findIndex(item => item.wordId === wordId)
  if (idx >= 0) {
    all[idx].wrongCount += 1
    all[idx].lastWrongTime = Date.now()
  } else {
    all.push({ wordId, wrongCount: 1, lastWrongTime: Date.now() })
  }
  uni.setStorageSync('vocab_wrong_records', JSON.stringify(all))
}

export function clearVocabWrongRecord(wordId: number) {
  const all = getVocabWrongRecords().filter(item => item.wordId !== wordId)
  uni.setStorageSync('vocab_wrong_records', JSON.stringify(all))
}

// 待复习单词（基于记忆曲线到期）
export function getDueReviewWords(): WordMemory[] {
  const now = Date.now()
  return getWordMemories().filter(m => m.stage !== 'mastered' && m.nextReviewTime <= now)
}

export function getVocabWrongCount(): number {
  return getVocabWrongRecords().length
}
