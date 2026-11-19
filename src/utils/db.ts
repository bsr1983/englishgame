import type { UserProgress, WordMemory, GrammarWrongRecord, WordLevel } from '../types'
import type { GrammarDifficulty } from '../types'
import { getGrammarTotalLevels } from '../data/grammar'
import { getLevelById } from '../data/levels'

const STORAGE_KEYS = {
  PROGRESS: 'user_progress',
  WORD_MEMORY: 'word_memory',
  DAILY_STATS: 'daily_stats',
  STREAK: 'streak_days',
  LAST_STUDY_DATE: 'last_study_date',
  GRAMMAR_WRONG: 'grammar_wrong_records',
  GRAMMAR_PROGRESS: 'grammar_progress',
  GRAMMAR_LAST_RESULT: 'grammar_last_result',
  GRAMMAR_DIFFICULTY_PREFERENCE: 'grammar_difficulty_preference',
  GRAMMAR_WRONG_ONLY_PREFERENCE: 'grammar_wrong_only_preference',
  VOCAB_WRONG: 'vocab_wrong_records',
  PENDING_LEVEL_FILTER: 'pending_level_filter',
  COMPLETED_RESULT: 'completed_result',
  QUIZ_SESSION: 'quiz_session',
  SPELL_SESSION: 'spell_session',
  GRAMMAR_SESSION: 'grammar_session',
} as const

export const SESSION_KEYS = {
  quiz: STORAGE_KEYS.QUIZ_SESSION,
  spell: STORAGE_KEYS.SPELL_SESSION,
  grammar: STORAGE_KEYS.GRAMMAR_SESSION,
} as const

function logStorageFailure(key: string, kind: string) {
  if (typeof console !== 'undefined' && console.warn) console.warn(`[storage:${key}] ${kind}`)
}

function decodeStorageValue(raw: unknown, fallback: unknown): unknown {
  if (typeof raw !== 'string') return raw
  try {
    const parsed = JSON.parse(raw)
    // Old preference values were stored as raw strings such as 0/1. Keep
    // those strings instead of interpreting them as JSON numbers.
    if (typeof fallback === 'string' && (typeof parsed === 'number' || typeof parsed === 'boolean' || parsed === null)) return raw
    return parsed
  } catch {
    // Raw legacy strings (for example "mixed" or a date) remain readable.
    return raw
  }
}

function safeRead<T>(key: string, fallback: T, validator: (value: unknown) => boolean): T {
  try {
    const raw = uni.getStorageSync(key)
    if (raw === '' || raw === null || raw === undefined) return fallback
    const value = decodeStorageValue(raw, fallback)
    return validator(value) ? value as T : fallback
  } catch {
    logStorageFailure(key, 'read')
    return fallback
  }
}

function safeWrite(key: string, value: unknown): boolean {
  try {
    uni.setStorageSync(key, JSON.stringify(value))
    return true
  } catch {
    logStorageFailure(key, 'write')
    return false
  }
}

function safeRemove(key: string): boolean {
  try {
    uni.removeStorageSync(key)
    return true
  } catch {
    logStorageFailure(key, 'remove')
    return false
  }
}

function isFiniteInteger(value: unknown, min = 0): value is number {
  return typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= min
}
const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === 'object' && !Array.isArray(value))
const isWordLevel = (value: unknown): value is WordLevel => ['primary', 'junior', 'senior', 'gaokao', 'ielts', 'toefl'].includes(String(value))
const isDifficulty = (value: unknown): value is GrammarDifficulty => ['mixed', 'easy', 'medium', 'hard'].includes(String(value))

function normalizeUserProgress(value: unknown): UserProgress | null {
  if (!isRecord(value) || !isFiniteInteger(value.levelId, 1) || !getLevelById(value.levelId)) return null
  if (!isFiniteInteger(value.stars) || value.stars > 3 || typeof value.completed !== 'boolean' || !isFiniteInteger(value.bestScore)) return null
  const stars = value.stars
  // A passed level always has at least one star. Repair old/corrupt records
  // rather than allowing completed=true, stars=0 to unlock the next level.
  return {
    levelId: value.levelId,
    stars,
    completed: stars > 0,
    bestScore: value.bestScore,
  }
}

function isUserProgress(value: unknown): value is UserProgress {
  return normalizeUserProgress(value) !== null
}

function isWordMemory(value: unknown): value is WordMemory {
  return isRecord(value) && isFiniteInteger(value.wordId, 1) &&
    ['new', 'short', 'long', 'mastered'].includes(String(value.stage)) &&
    [value.nextReviewTime, value.correctCount, value.wrongCount, value.lastReviewTime].every(item => isFiniteInteger(item))
}

function isWrongRecord(value: unknown): value is GrammarWrongRecord {
  return isRecord(value) && isFiniteInteger(value.questionId, 1) &&
    isFiniteInteger(value.wrongCount, 1) && isFiniteInteger(value.lastWrongTime)
}

function isProgressArray(value: unknown): value is UserProgress[] {
  return Array.isArray(value)
}

function isMemoryArray(value: unknown): value is WordMemory[] {
  return Array.isArray(value)
}

function isWrongArray(value: unknown): value is GrammarWrongRecord[] {
  return Array.isArray(value)
}

export interface SessionSnapshot {
  version: 1
  modeKey: string
  updatedAt: number
  status: 'active' | 'finished' | 'abandoned'
  [key: string]: unknown
}

function isSessionSnapshot(value: unknown): value is SessionSnapshot {
  return isRecord(value) && value.version === 1 && typeof value.modeKey === 'string' &&
    isFiniteInteger(value.updatedAt) && ['active', 'finished', 'abandoned'].includes(String(value.status))
}

export function getSession<T extends SessionSnapshot>(key: string, validator?: (value: SessionSnapshot) => value is T): T | null {
  const snapshot = safeRead<SessionSnapshot | null>(key, null, value => value === null || isSessionSnapshot(value))
  if (!snapshot || snapshot.status !== 'active') return null
  return validator && !validator(snapshot) ? null : snapshot as T
}

export function saveSession(key: string, snapshot: SessionSnapshot): boolean {
  return safeWrite(key, { ...snapshot, version: 1, updatedAt: Date.now(), status: 'active' })
}

export function removeSession(key: string): boolean {
  return safeRemove(key)
}

export function abandonSession(key: string): boolean {
  const snapshot = safeRead<SessionSnapshot | null>(key, null, value => value === null || isSessionSnapshot(value))
  return snapshot ? safeWrite(key, { ...snapshot, status: 'abandoned', updatedAt: Date.now() }) : safeRemove(key)
}

export function initDB() {
  const defaults: Array<[string, unknown, (value: unknown) => boolean]> = [
    [STORAGE_KEYS.PROGRESS, [], isProgressArray],
    [STORAGE_KEYS.WORD_MEMORY, [], isMemoryArray],
    [STORAGE_KEYS.GRAMMAR_WRONG, [], isWrongArray],
    [STORAGE_KEYS.GRAMMAR_PROGRESS, { currentLevel: 1, levelStars: {} }, isRecord],
    [STORAGE_KEYS.GRAMMAR_LAST_RESULT, { correct: 0, total: 0, accuracy: 0 }, isRecord],
    [STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE, 'mixed', value => isDifficulty(value)],
    [STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE, '0', value => value === '0' || value === '1'],
  ]
  for (const [key, value, validator] of defaults) {
    const current = safeRead<unknown | null>(key, null, raw => raw === null || validator(raw))
    if (current === null) safeWrite(key, value)
  }
}

export function getProgress(): UserProgress[] {
  const raw = safeRead<unknown[]>(STORAGE_KEYS.PROGRESS, [], isProgressArray)
  const normalized = raw.map(normalizeUserProgress).filter((item): item is UserProgress => Boolean(item))
  if (JSON.stringify(raw) !== JSON.stringify(normalized)) safeWrite(STORAGE_KEYS.PROGRESS, normalized)
  return normalized
}

export function saveProgress(progress: UserProgress): boolean {
  const normalized = normalizeUserProgress(progress)
  if (!normalized) return false
  const all = getProgress()
  const idx = all.findIndex(p => p.levelId === normalized.levelId)
  if (idx >= 0) {
    const previous = all[idx]
    all[idx] = {
      levelId: normalized.levelId,
      stars: Math.max(previous.stars, normalized.stars),
      completed: previous.completed || normalized.completed,
      bestScore: Math.max(previous.bestScore, normalized.bestScore),
    }
  } else all.push(normalized)
  return safeWrite(STORAGE_KEYS.PROGRESS, all)
}

export function getLevelProgress(levelId: number): UserProgress | null {
  return getProgress().find(p => p.levelId === levelId) || null
}

const memoryStageRank: Record<WordMemory['stage'], number> = { new: 0, short: 1, long: 2, mastered: 3 }

export function getWordMemories(): WordMemory[] {
  return safeRead<unknown[]>(STORAGE_KEYS.WORD_MEMORY, [], isMemoryArray).filter(isWordMemory)
}

export function updateWordMemory(memory: WordMemory): boolean {
  if (!isWordMemory(memory)) return false
  const all = getWordMemories()
  const idx = all.findIndex(m => m.wordId === memory.wordId)
  if (idx >= 0) {
    const previous = all[idx]
    all[idx] = {
      ...memory,
      stage: memoryStageRank[memory.stage] >= memoryStageRank[previous.stage] ? memory.stage : previous.stage,
      correctCount: previous.correctCount + memory.correctCount,
      wrongCount: previous.wrongCount + memory.wrongCount,
    }
  } else all.push(memory)
  return safeWrite(STORAGE_KEYS.WORD_MEMORY, all)
}

export function getStreak(): number {
  const value = safeRead<unknown>(STORAGE_KEYS.STREAK, 0, raw => isFiniteInteger(raw) || (typeof raw === 'string' && /^\d+$/.test(raw)))
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0
}

export function updateStreak(): boolean {
  try {
    const today = new Date().toDateString()
    const lastDate = safeRead<string>(STORAGE_KEYS.LAST_STUDY_DATE, '', value => typeof value === 'string')
    const streak = getStreak()
    if (lastDate === today) return true
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    const next = lastDate === yesterday ? streak + 1 : 1
    // Store the number as a number and keep reading legacy raw/JSON strings.
    return safeWrite(STORAGE_KEYS.STREAK, next) && safeWrite(STORAGE_KEYS.LAST_STUDY_DATE, today)
  } catch {
    logStorageFailure(STORAGE_KEYS.LAST_STUDY_DATE, 'write')
    return false
  }
}

export function getTotalMastered(): number { return getWordMemories().filter(m => m.stage === 'mastered').length }
export function getTotalLearned(): number { return getWordMemories().length }

export interface CompletedResult {
  mode: 'quiz' | 'grammar'
  levelId?: number
  grammarLevel?: number
  correct: number
  total: number
  stars: number
  score?: number
  difficulty?: GrammarDifficulty
  wrongOnly?: boolean
  createdAt: number
}

function isCompletedResult(value: unknown): value is CompletedResult {
  return isRecord(value) && (value.mode === 'quiz' || value.mode === 'grammar') &&
    isFiniteInteger(value.correct) && isFiniteInteger(value.total, 1) && value.correct <= value.total &&
    isFiniteInteger(value.stars) && value.stars <= 3 && isFiniteInteger(value.createdAt) &&
    (value.levelId === undefined || isFiniteInteger(value.levelId, 1)) &&
    (value.grammarLevel === undefined || isFiniteInteger(value.grammarLevel, 1)) &&
    (value.score === undefined || isFiniteInteger(value.score)) &&
    (value.difficulty === undefined || isDifficulty(value.difficulty)) &&
    (value.wrongOnly === undefined || typeof value.wrongOnly === 'boolean')
}

export function saveCompletedResult(result: Omit<CompletedResult, 'createdAt'>): boolean {
  return safeWrite(STORAGE_KEYS.COMPLETED_RESULT, { ...result, createdAt: Date.now() })
}

export function getCompletedResult(): CompletedResult | null {
  const result = safeRead<unknown | null>(STORAGE_KEYS.COMPLETED_RESULT, null, value => value === null || isCompletedResult(value))
  return result && isCompletedResult(result) ? result : null
}

export function getGrammarWrongRecords(): GrammarWrongRecord[] {
  return safeRead<unknown[]>(STORAGE_KEYS.GRAMMAR_WRONG, [], isWrongArray).filter(isWrongRecord)
}

export function addGrammarWrongRecord(questionId: number): boolean {
  if (!isFiniteInteger(questionId, 1)) return false
  const all = getGrammarWrongRecords()
  const idx = all.findIndex(item => item.questionId === questionId)
  if (idx >= 0) all[idx] = { ...all[idx], wrongCount: all[idx].wrongCount + 1, lastWrongTime: Date.now() }
  else all.push({ questionId, wrongCount: 1, lastWrongTime: Date.now() })
  return safeWrite(STORAGE_KEYS.GRAMMAR_WRONG, all)
}

export function clearGrammarWrongRecord(questionId: number): boolean {
  return safeWrite(STORAGE_KEYS.GRAMMAR_WRONG, getGrammarWrongRecords().filter(item => item.questionId !== questionId))
}

export interface GrammarProgress { currentLevel: number; levelStars: Record<string, number> }
export interface GrammarLastResult { correct: number; total: number; accuracy: number }

function normalizeGrammarProgress(value: unknown): GrammarProgress {
  const totalLevels = getGrammarTotalLevels()
  if (!isRecord(value)) return { currentLevel: totalLevels > 0 ? 1 : 0, levelStars: {} }
  const current = isFiniteInteger(value.currentLevel, 0) ? Math.min(totalLevels, value.currentLevel) : 0
  const rawStars = isRecord(value.levelStars) ? value.levelStars : {}
  const levelStars: Record<string, number> = {}
  for (const [key, star] of Object.entries(rawStars)) {
    const level = Number(key)
    if (isFiniteInteger(level, 1) && level <= totalLevels && isFiniteInteger(star) && star >= 0 && star <= 3) levelStars[key] = star
  }
  return { currentLevel: current, levelStars }
}

export function getGrammarProgress(): GrammarProgress {
  return normalizeGrammarProgress(safeRead<unknown>(STORAGE_KEYS.GRAMMAR_PROGRESS, null, () => true))
}

export function saveGrammarProgress(next: GrammarProgress): boolean {
  return safeWrite(STORAGE_KEYS.GRAMMAR_PROGRESS, normalizeGrammarProgress(next))
}

function normalizeLastResult(value: unknown): GrammarLastResult {
  if (!isRecord(value)) return { correct: 0, total: 0, accuracy: 0 }
  const total = isFiniteInteger(value.total) ? value.total : 0
  const correct = isFiniteInteger(value.correct) ? Math.min(total, value.correct) : 0
  const accuracy = total > 0 ? Math.min(100, Math.max(0, Math.round((correct / total) * 100))) : 0
  return { correct, total, accuracy }
}

export function getGrammarLastResult(): GrammarLastResult { return normalizeLastResult(safeRead<unknown>(STORAGE_KEYS.GRAMMAR_LAST_RESULT, null, () => true)) }
export function saveGrammarLastResult(result: GrammarLastResult): boolean { return safeWrite(STORAGE_KEYS.GRAMMAR_LAST_RESULT, normalizeLastResult(result)) }

export function getGrammarDifficultyPreference(): GrammarDifficulty {
  const value = safeRead<unknown>(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE, 'mixed', raw => typeof raw === 'string')
  return isDifficulty(value) ? value : 'mixed'
}
export function saveGrammarDifficultyPreference(next: GrammarDifficulty): boolean { return isDifficulty(next) && safeWrite(STORAGE_KEYS.GRAMMAR_DIFFICULTY_PREFERENCE, next) }
export function getGrammarWrongOnlyPreference(): boolean {
  const value = safeRead<unknown>(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE, '0', raw => raw === '0' || raw === '1')
  return value === '1'
}
export function saveGrammarWrongOnlyPreference(next: boolean): boolean { return safeWrite(STORAGE_KEYS.GRAMMAR_WRONG_ONLY_PREFERENCE, next ? '1' : '0') }

export interface VocabWrongRecord { wordId: number; wrongCount: number; lastWrongTime: number }
const isVocabWrongRecord = (value: unknown): value is VocabWrongRecord => isRecord(value) && isFiniteInteger(value.wordId, 1) && isFiniteInteger(value.wrongCount, 1) && isFiniteInteger(value.lastWrongTime)

export function getVocabWrongRecords(): VocabWrongRecord[] { return safeRead<unknown[]>(STORAGE_KEYS.VOCAB_WRONG, [], value => Array.isArray(value)).filter(isVocabWrongRecord) }
export function addVocabWrongRecord(wordId: number): boolean {
  if (!isFiniteInteger(wordId, 1)) return false
  const all = getVocabWrongRecords()
  const idx = all.findIndex(item => item.wordId === wordId)
  if (idx >= 0) all[idx] = { ...all[idx], wrongCount: all[idx].wrongCount + 1, lastWrongTime: Date.now() }
  else all.push({ wordId, wrongCount: 1, lastWrongTime: Date.now() })
  return safeWrite(STORAGE_KEYS.VOCAB_WRONG, all)
}
export function clearVocabWrongRecord(wordId: number): boolean { return safeWrite(STORAGE_KEYS.VOCAB_WRONG, getVocabWrongRecords().filter(item => item.wordId !== wordId)) }
export function getDueReviewWords(): WordMemory[] { return getWordMemories().filter(m => m.stage !== 'mastered' && m.nextReviewTime <= Date.now()) }
export function getVocabWrongCount(): number { return getVocabWrongRecords().length }

export function savePendingLevelFilter(filter: WordLevel | 'all'): boolean {
  const allowed: Array<WordLevel | 'all'> = ['all', 'primary', 'junior', 'senior', 'gaokao', 'ielts', 'toefl']
  return allowed.includes(filter) && safeWrite(STORAGE_KEYS.PENDING_LEVEL_FILTER, filter)
}
export function consumePendingLevelFilter(): WordLevel | 'all' {
  const value = safeRead<unknown>(STORAGE_KEYS.PENDING_LEVEL_FILTER, 'all', value => value === 'all' || isWordLevel(value))
  safeRemove(STORAGE_KEYS.PENDING_LEVEL_FILTER)
  return value as WordLevel | 'all'
}
