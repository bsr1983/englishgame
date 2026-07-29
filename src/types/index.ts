// 单词数据类型
export interface Word {
  id: number
  word: string
  phonetic: string
  meaning: string      // 中文释义
  example: string      // 例句
  level: WordLevel     // 所属级别
  tags?: string[]      // 额外标签
}

export type WordLevel = 'primary' | 'junior' | 'senior' | 'gaokao' | 'ielts' | 'toefl'

export const LevelNames: Record<WordLevel, string> = {
  primary: '小学',
  junior: '初中',
  senior: '高中必修',
  gaokao: '高考高频',
  ielts: '雅思核心',
  toefl: '托福核心',
}

// 关卡
export interface Level {
  id: number
  name: string
  wordLevel: WordLevel
  wordIds: number[]    // 该关卡包含的单词ID
  unlocked: boolean
}

// 用户进度
export interface UserProgress {
  levelId: number
  stars: number        // 0-3星
  completed: boolean
  bestScore: number
}

// 单词记忆状态
export interface WordMemory {
  wordId: number
  stage: MemoryStage
  nextReviewTime: number  // timestamp
  correctCount: number
  wrongCount: number
  lastReviewTime: number
}

export type MemoryStage = 'new' | 'short' | 'long' | 'mastered'

// 答题相关
export interface QuizQuestion {
  word: Word
  type: QuestionType
  options?: string[]     // 选择题选项
  correctAnswer: string
}

export type QuestionType = 'en2cn' | 'cn2en' | 'spell'

export type GrammarDifficulty = 'easy' | 'medium' | 'hard' | 'mixed'

export interface GrammarWrongRecord {
  questionId: number
  wrongCount: number
  lastWrongTime: number
}

// 答题结果
export interface QuizResult {
  levelId: number
  totalQuestions: number
  correctCount: number
  wrongWords: Word[]
  stars: number
  score: number
}
