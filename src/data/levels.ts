import type { Level, WordLevel } from '../types'
import { getWordsByLevel } from './words'

/**
 * 生成关卡列表 - 每10个词一关
 */
function generateLevels(): Level[] {
  const levels: Level[] = []
  const levelOrder: WordLevel[] = ['primary', 'junior', 'senior', 'gaokao', 'ielts', 'toefl']
  let levelId = 1

  for (const wordLevel of levelOrder) {
    const words = getWordsByLevel(wordLevel)
    if (words.length === 0) continue

    // 每10个单词一关
    for (let i = 0; i < words.length; i += 10) {
      const chunk = words.slice(i, i + 10)
      if (chunk.length < 4) break // 少于4个词不够出题

      levels.push({
        id: levelId,
        name: `第${levelId}关`,
        wordLevel,
        wordIds: chunk.map(w => w.id),
        unlocked: levelId <= 1, // 默认只解锁第一关
      })
      levelId++
    }
  }

  return levels
}

const allLevels = generateLevels()

export function getLevels(): Level[] {
  return allLevels
}

export function getLevelsByWordLevel(wordLevel: WordLevel): Level[] {
  return allLevels.filter(l => l.wordLevel === wordLevel)
}

export function getLevelById(id: number): Level | undefined {
  return allLevels.find(l => l.id === id)
}

/**
 * 检查关卡是否解锁（前一关完成即解锁）
 */
export function isLevelUnlocked(levelId: number, completedLevelIds: number[]): boolean {
  if (!getLevelById(levelId)) return false
  if (levelId === 1) return true
  return completedLevelIds.filter(id => Number.isInteger(id) && getLevelById(id)).includes(levelId - 1)
}
