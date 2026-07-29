import type { Word, QuizQuestion, QuestionType } from '../types'
import { getWords } from '../data/words'

/**
 * 为一个关卡生成题目列表
 */
export function generateQuestions(wordIds: number[]): QuizQuestion[] {
  const allWords = getWords()
  const levelWords = wordIds.map(id => allWords.find(w => w.id === id)!).filter(Boolean)
  const questions: QuizQuestion[] = []

  for (const word of levelWords) {
    const type = randomQuestionType()
    questions.push(createQuestion(word, type, allWords))
  }

  return shuffleArray(questions)
}

function randomQuestionType(): QuestionType {
  const types: QuestionType[] = ['en2cn', 'cn2en', 'en2cn', 'cn2en'] // spell later
  return types[Math.floor(Math.random() * types.length)]
}

function createQuestion(word: Word, type: QuestionType, allWords: Word[]): QuizQuestion {
  if (type === 'en2cn') {
    // 给英文选中文
    const options = generateOptions(word.meaning, allWords.map(w => w.meaning))
    return {
      word,
      type,
      options,
      correctAnswer: word.meaning,
    }
  } else if (type === 'cn2en') {
    // 给中文选英文
    const options = generateOptions(word.word, allWords.map(w => w.word))
    return {
      word,
      type,
      options,
      correctAnswer: word.word,
    }
  } else {
    // spell
    return {
      word,
      type: 'spell',
      correctAnswer: word.word,
    }
  }
}

function generateOptions(correct: string, pool: string[]): string[] {
  const options = new Set<string>([correct])
  const filtered = pool.filter(item => item !== correct)

  while (options.size < 4 && filtered.length > 0) {
    const idx = Math.floor(Math.random() * filtered.length)
    options.add(filtered[idx])
    filtered.splice(idx, 1)
  }

  return shuffleArray([...options])
}

function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * 计算星级 (根据正确率)
 */
export function calculateStars(correct: number, total: number): number {
  const rate = correct / total
  if (rate >= 0.9) return 3
  if (rate >= 0.7) return 2
  if (rate >= 0.5) return 1
  return 0
}
