import type { WordLevel, GrammarDifficulty } from '../types'

export interface GrammarQuestionItem {
  id: number
  level: WordLevel | 'all'
  difficulty: Exclude<GrammarDifficulty, 'mixed'>
  stem: string
  options: string[]
  answer: string
  explanation: string
  tag: string
  sourceNote?: string
  verified?: boolean
  verifiedAt?: string
}

export interface GrammarLevelTagRatio {
  tag: string
  count: number
  percent: number
}

export interface GrammarDatasetAudit {
  total: number
  verified: number
  invalidAnswerCount: number
  duplicateIdCount: number
}

const grammarData: GrammarQuestionItem[] = [
  {
    id: 1,
    level: 'senior',
    difficulty: 'medium',
    stem: 'By the time we arrived, the meeting ____.',
    options: ['has started', 'had started', 'was starting', 'starts'],
    answer: 'had started',
    explanation: 'by the time + 一般过去时，主句通常使用过去完成时。',
    tag: '时态',
  },
  {
    id: 2,
    level: 'senior',
    difficulty: 'easy',
    stem: 'I will call you as soon as I ____ home.',
    options: ['get', 'got', 'will get', 'am getting'],
    answer: 'get',
    explanation: '时间状语从句中用一般现在时表将来。',
    tag: '时态',
  },
  {
    id: 3,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The book ____ on the desk belongs to me.',
    options: ['lying', 'lay', 'lies', 'is lying'],
    answer: 'lying',
    explanation: '现在分词作后置定语，修饰 the book。',
    tag: '非谓语',
  },
  {
    id: 4,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Hardly ____ the station when the train left.',
    options: ['I had reached', 'had I reached', 'I reached', 'did I reach'],
    answer: 'had I reached',
    explanation: 'Hardly...when... 结构前置时，主句倒装且用过去完成时。',
    tag: '倒装',
  },
  {
    id: 5,
    level: 'senior',
    difficulty: 'medium',
    stem: 'It is important that every student ____ on time.',
    options: ['is', 'was', 'be', 'will be'],
    answer: 'be',
    explanation: 'It is important that... 从句用虚拟语气（should）do，可省 should。',
    tag: '虚拟语气',
  },
  {
    id: 6,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Not only Tom but also his parents ____ interested in music.',
    options: ['is', 'are', 'was', 'be'],
    answer: 'are',
    explanation: 'not only...but also... 谓语与就近主语 his parents 保持一致。',
    tag: '主谓一致',
  },
  {
    id: 7,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'This is the best movie ____ I have ever seen.',
    options: ['which', 'that', 'what', 'who'],
    answer: 'that',
    explanation: '最高级后常用 that 引导定语从句。',
    tag: '定语从句',
  },
  {
    id: 8,
    level: 'senior',
    difficulty: 'medium',
    stem: 'If I ____ you, I would accept the offer.',
    options: ['am', 'was', 'were', 'be'],
    answer: 'were',
    explanation: '与现在事实相反的虚拟条件句，be 动词常用 were。',
    tag: '虚拟语气',
  },
  {
    id: 9,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'No sooner ____ home than it began to rain.',
    options: ['I got', 'did I get', 'had I got', 'I had got'],
    answer: 'had I got',
    explanation: 'No sooner...than... 前置倒装，且通常用过去完成时。',
    tag: '倒装',
  },
  {
    id: 10,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The teacher asked us ____ noise in the library.',
    options: ['not make', 'not to make', 'don\'t make', 'to not making'],
    answer: 'not to make',
    explanation: 'ask sb. not to do sth. 固定搭配。',
    tag: '非谓语',
  },
  {
    id: 11,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Only after he explained it twice ____ the rule clearly.',
    options: ['I understood', 'did I understand', 'I understand', 'had I understood'],
    answer: 'did I understand',
    explanation: 'only + 状语置于句首，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 12,
    level: 'junior',
    difficulty: 'easy',
    stem: 'She has lived here ____ 2019.',
    options: ['for', 'since', 'from', 'in'],
    answer: 'since',
    explanation: 'since + 时间点，for + 时间段。',
    tag: '介词',
  },
  {
    id: 13,
    level: 'junior',
    difficulty: 'easy',
    stem: 'He usually ____ to school on foot, but today he ____ a bus.',
    options: ['goes; takes', 'go; takes', 'goes; is taking', 'is going; takes'],
    answer: 'goes; is taking',
    explanation: 'usually 表经常性动作用一般现在时；today 表当前变化用现在进行时。',
    tag: '时态',
  },
  {
    id: 14,
    level: 'senior',
    difficulty: 'medium',
    stem: 'By next year, they ____ in this city for ten years.',
    options: ['live', 'will live', 'will have lived', 'have lived'],
    answer: 'will have lived',
    explanation: 'by + 将来时间点常与将来完成时连用，表示到将来某时已持续完成。',
    tag: '时态',
  },
  {
    id: 15,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Scarcely ____ out of the room when the phone rang.',
    options: ['he had walked', 'had he walked', 'he walked', 'did he walk'],
    answer: 'had he walked',
    explanation: 'Scarcely...when... 前置时主句倒装，且主句多用过去完成时。',
    tag: '倒装',
  },
  {
    id: 16,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The problem is difficult enough for us ____.',
    options: ['solve', 'to solve', 'solving', 'solved'],
    answer: 'to solve',
    explanation: '形容词 + enough for sb. to do sth. 为固定结构。',
    tag: '非谓语',
  },
  {
    id: 17,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Were I in your position, I ____ the invitation.',
    options: ['accept', 'accepted', 'would accept', 'will accept'],
    answer: 'would accept',
    explanation: 'Were I... 是与现在事实相反的虚拟条件句倒装形式，主句用 would do。',
    tag: '虚拟语气',
  },
  {
    id: 18,
    level: 'junior',
    difficulty: 'easy',
    stem: 'Either my brother or my parents ____ at home now.',
    options: ['is', 'are', 'was', 'be'],
    answer: 'are',
    explanation: 'either...or... 谓语动词与就近主语保持一致，就近主语是 parents。',
    tag: '主谓一致',
  },
  {
    id: 19,
    level: 'senior',
    difficulty: 'medium',
    stem: 'This is the village ____ I spent my childhood.',
    options: ['which', 'that', 'where', 'who'],
    answer: 'where',
    explanation: '先行词为地点且从句缺地点状语，应用 where 引导定语从句。',
    tag: '定语从句',
  },
  {
    id: 20,
    level: 'junior',
    difficulty: 'easy',
    stem: 'She is good ____ math and interested ____ science.',
    options: ['at; in', 'in; at', 'at; at', 'in; in'],
    answer: 'at; in',
    explanation: 'be good at... 与 be interested in... 均为固定搭配。',
    tag: '介词',
  },
  {
    id: 21,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'It is the first time that he ____ such a difficult task.',
    options: ['faces', 'faced', 'has faced', 'had faced'],
    answer: 'has faced',
    explanation: 'It is the first time that... 从句常用现在完成时。',
    tag: '时态',
  },
  {
    id: 22,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ from the top of the hill, the city looks beautiful.',
    options: ['Seeing', 'Seen', 'To see', 'Having seen'],
    answer: 'Seen',
    explanation: '城市是“被看见”，应用过去分词作状语。',
    tag: '非谓语',
  },
  {
    id: 23,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Only by practicing every day ____ improve your spoken English.',
    options: ['you can', 'can you', 'you could', 'could you'],
    answer: 'can you',
    explanation: 'only + 状语置前时，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 24,
    level: 'senior',
    difficulty: 'medium',
    stem: 'If he had taken my advice, he ____ the mistake.',
    options: ['would not make', 'would not have made', 'did not make', 'had not made'],
    answer: 'would not have made',
    explanation: '与过去事实相反的虚拟条件句：if 从句 had done，主句 would have done。',
    tag: '虚拟语气',
  },
  {
    id: 25,
    level: 'senior',
    difficulty: 'medium',
    stem: 'A number of students ____ absent today, but the number of the girls absent ____ small.',
    options: ['are; is', 'is; are', 'are; are', 'is; is'],
    answer: 'are; is',
    explanation: 'a number of + 复数名词作主语谓语用复数；the number of... 谓语用单数。',
    tag: '主谓一致',
  },
  {
    id: 26,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The reason ____ he explained at the meeting was not convincing.',
    options: ['why', 'which', 'that', 'what'],
    answer: 'that',
    explanation: '从句中 explained 缺宾语，应用关系代词 that（或 which）。',
    tag: '定语从句',
  },
  {
    id: 27,
    level: 'junior',
    difficulty: 'easy',
    stem: 'Please pass me the book ____ the red cover.',
    options: ['in', 'on', 'with', 'for'],
    answer: 'with',
    explanation: 'with the red cover 表示“带有红色封面”的伴随特征。',
    tag: '介词',
  },
  {
    id: 28,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'No sooner had he sat down than the lecture ____.',
    options: ['had begun', 'began', 'has begun', 'would begin'],
    answer: 'began',
    explanation: 'No sooner...than... 结构中 than 从句通常用一般过去时。',
    tag: '倒装',
  },
  {
    id: 29,
    level: 'senior',
    difficulty: 'medium',
    stem: 'I regret ____ you that your application was rejected.',
    options: ['to tell', 'telling', 'tell', 'to telling'],
    answer: 'to tell',
    explanation: 'regret to do 表示“遗憾地去做（通知坏消息）”；regret doing 表示“后悔做过”。',
    tag: '非谓语',
  },
  {
    id: 30,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Had it not been for your help, I ____ the project on time.',
    options: ['cannot finish', 'could not finish', 'could not have finished', 'had not finished'],
    answer: 'could not have finished',
    explanation: 'Had it not been for... 为与过去事实相反的虚拟条件，主句用 could/would have done。',
    tag: '虚拟语气',
  },

  // === 名词性从句 ===
  {
    id: 31,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ he said at the meeting surprised everyone.',
    options: ['That', 'What', 'Which', 'How'],
    answer: 'What',
    explanation: 'what 引导主语从句，在从句中作 said 的宾语。',
    tag: '名词性从句',
  },
  {
    id: 32,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The question is ____ we can finish the work on time.',
    options: ['that', 'what', 'whether', 'which'],
    answer: 'whether',
    explanation: '表语从句表示"是否"用 whether，不用 if。',
    tag: '名词性从句',
  },
  {
    id: 33,
    level: 'senior',
    difficulty: 'medium',
    stem: 'It is reported ____ the president will visit Japan next week.',
    options: ['which', 'what', 'that', 'whether'],
    answer: 'that',
    explanation: 'It is reported that... 为常见主语从句结构，that 引导从句。',
    tag: '名词性从句',
  },
  {
    id: 34,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I have no idea ____ the meeting will be held.',
    options: ['that', 'where', 'which', 'what'],
    answer: 'where',
    explanation: '同位语从句说明 idea 的内容，从句缺地点状语用 where。',
    tag: '名词性从句',
  },

  // === 状语从句 ===
  {
    id: 35,
    level: 'junior',
    difficulty: 'easy',
    stem: 'We will go to the park ____ it doesn\'t rain tomorrow.',
    options: ['if', 'unless', 'because', 'although'],
    answer: 'if',
    explanation: 'if 引导条件状语从句，表示"如果"。',
    tag: '状语从句',
  },
  {
    id: 36,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ hard the task is, we must complete it.',
    options: ['However', 'Whatever', 'Whenever', 'Wherever'],
    answer: 'However',
    explanation: 'however + adj./adv. + 主谓 表让步，意为"无论多么..."。',
    tag: '状语从句',
  },
  {
    id: 37,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He ran so fast ____ nobody could catch him.',
    options: ['as', 'that', 'which', 'what'],
    answer: 'that',
    explanation: 'so...that... 引导结果状语从句。',
    tag: '状语从句',
  },
  {
    id: 38,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ you have started, you should finish the job.',
    options: ['Now that', 'Even if', 'As if', 'In case'],
    answer: 'Now that',
    explanation: 'now that 引导原因状语从句，意为"既然"。',
    tag: '状语从句',
  },
  {
    id: 39,
    level: 'senior',
    difficulty: 'medium',
    stem: 'I\'ll lend you the book ____ you return it by Friday.',
    options: ['as long as', 'even though', 'in case', 'so that'],
    answer: 'as long as',
    explanation: 'as long as 引导条件状语从句，表示"只要"。',
    tag: '状语从句',
  },

  // === 情态动词 ===
  {
    id: 40,
    level: 'junior',
    difficulty: 'easy',
    stem: 'You ____ return the book to the library before next Monday.',
    options: ['must', 'can', 'may', 'might'],
    answer: 'must',
    explanation: 'must 表示"必须"，语气最强的义务要求。',
    tag: '情态动词',
  },
  {
    id: 41,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He ____ be at home — I just saw him at the store.',
    options: ['mustn\'t', 'can\'t', 'needn\'t', 'shouldn\'t'],
    answer: 'can\'t',
    explanation: 'can\'t 表示否定推测，意为"不可能"。mustn\'t 表"禁止"。',
    tag: '情态动词',
  },
  {
    id: 42,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'You ____ have told her the truth. She looks very upset now.',
    options: ['must', 'should', 'could', 'might'],
    answer: 'must',
    explanation: 'must have done 表示对过去事实的肯定推测，意为"一定做过"。',
    tag: '情态动词',
  },
  {
    id: 43,
    level: 'senior',
    difficulty: 'medium',
    stem: 'You ____ have watered those flowers — it rained all day yesterday.',
    options: ['needn\'t', 'mustn\'t', 'can\'t', 'shouldn\'t'],
    answer: 'needn\'t',
    explanation: 'needn\'t have done 表示"本不必做（但已经做了）"。',
    tag: '情态动词',
  },
  {
    id: 44,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'She ____ have arrived by now — her flight landed two hours ago.',
    options: ['shall', 'should', 'will', 'must'],
    answer: 'should',
    explanation: 'should have done 表示按常理推测"本应已经做了"。',
    tag: '情态动词',
  },

  // === 冠词与代词 ===
  {
    id: 45,
    level: 'junior',
    difficulty: 'easy',
    stem: 'He is ____ honest man.',
    options: ['a', 'an', 'the', '/'],
    answer: 'an',
    explanation: 'honest 的 h 不发音，元音音素开头用 an。',
    tag: '冠词与代词',
  },
  {
    id: 46,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The climate here is much warmer than ____ of Beijing.',
    options: ['this', 'that', 'it', 'one'],
    answer: 'that',
    explanation: 'that 用来指代前面提到的同类不可数名词（the climate），避免重复。',
    tag: '冠词与代词',
  },
  {
    id: 47,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ of the students has a dictionary.',
    options: ['Each', 'Every', 'All', 'Both'],
    answer: 'Each',
    explanation: 'each 可作代词独立用，后跟 of；every 只作限定词不可跟 of。',
    tag: '冠词与代词',
  },
  {
    id: 48,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I don\'t like this shirt. Could you show me ____?',
    options: ['other', 'the other', 'another', 'others'],
    answer: 'another',
    explanation: 'another 表示"另一个（不确定范围中再来一个）"。',
    tag: '冠词与代词',
  },

  // === 更多时态补充 ===
  {
    id: 49,
    level: 'junior',
    difficulty: 'easy',
    stem: 'Look! The children ____ in the park.',
    options: ['play', 'plays', 'are playing', 'played'],
    answer: 'are playing',
    explanation: 'Look! 表示说话时正在发生的动作，用现在进行时。',
    tag: '时态',
  },
  {
    id: 50,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He told me that he ____ already ____ the movie twice.',
    options: ['has; seen', 'had; seen', 'was; seeing', 'would; see'],
    answer: 'had; seen',
    explanation: '主句 told（过去时），从句"已经看过"需用过去完成时 had seen。',
    tag: '时态',
  },

  // === 更多非谓语补充 ===
  {
    id: 51,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The manager had his workers ____ overtime to finish the project.',
    options: ['work', 'to work', 'working', 'worked'],
    answer: 'work',
    explanation: 'have sb. do sth. 意为"让某人做某事"，用不带 to 的不定式。',
    tag: '非谓语',
  },
  {
    id: 52,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The house needs ____.',
    options: ['to repair', 'repairing', 'repaired', 'repair'],
    answer: 'repairing',
    explanation: 'need doing = need to be done，表示"需要被..."。',
    tag: '非谓语',
  },

  // === 更多定语从句补充 ===
  {
    id: 53,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He is the only one of the students who ____ to be praised.',
    options: ['deserve', 'deserves', 'deserving', 'deserved'],
    answer: 'deserves',
    explanation: 'the only one of ... who 从句谓语与 the only one 保持一致，用单数。',
    tag: '定语从句',
  },
  {
    id: 54,
    level: 'senior',
    difficulty: 'medium',
    stem: 'She has two sons, both of ____ are doctors.',
    options: ['them', 'whom', 'which', 'who'],
    answer: 'whom',
    explanation: '非限制性定语从句中，介词 of 后接 whom 指人。',
    tag: '定语从句',
  },

  // === 更多虚拟语气补充 ===
  {
    id: 55,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I wish I ____ a bird.',
    options: ['am', 'was', 'were', 'be'],
    answer: 'were',
    explanation: 'wish 后跟虚拟语气，与现在事实相反用 were。',
    tag: '虚拟语气',
  },
  {
    id: 56,
    level: 'senior',
    difficulty: 'medium',
    stem: 'It is time that we ____ action to protect the environment.',
    options: ['take', 'took', 'will take', 'have taken'],
    answer: 'took',
    explanation: 'It is time that... 从句用一般过去时（虚拟语气）。',
    tag: '虚拟语气',
  },

  // === 更多主谓一致补充 ===
  {
    id: 57,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Mathematics ____ an important subject.',
    options: ['is', 'are', 'were', 'be'],
    answer: 'is',
    explanation: '以 -ics 结尾的学科名词作主语时，谓语用单数。',
    tag: '主谓一致',
  },
  {
    id: 58,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The United Nations ____ founded in 1945.',
    options: ['is', 'was', 'are', 'were'],
    answer: 'was',
    explanation: '以复数形式出现的专有名词（国家/组织名）作主语，谓语用单数。',
    tag: '主谓一致',
  },

  // === 更多状语从句补充 ===
  {
    id: 59,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ he is young, he has achieved a lot.',
    options: ['Although', 'Because', 'If', 'Unless'],
    answer: 'Although',
    explanation: 'although 引导让步状语从句，意为"尽管"。注意不能与 but 连用。',
    tag: '状语从句',
  },
  {
    id: 60,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Take an umbrella ____ it rains.',
    options: ['in case', 'so that', 'even if', 'now that'],
    answer: 'in case',
    explanation: 'in case 引导目的状语从句，表示"以防万一"。',
    tag: '状语从句',
  },
]

const VERIFIED_DEFAULT_DATE = '2026-07-28'

const idCounter = new Map<number, number>()
for (const item of grammarData) {
  idCounter.set(item.id, (idCounter.get(item.id) || 0) + 1)
}

const duplicateIds = new Set<number>(
  Array.from(idCounter.entries())
    .filter(([, count]) => count > 1)
    .map(([id]) => id),
)

let invalidAnswerCount = 0

const verifiedGrammarData: GrammarQuestionItem[] = grammarData.map((item) => {
  const answerInOptions = item.options.includes(item.answer)
  if (!answerInOptions) invalidAnswerCount += 1

  // Force-disable invalid records so gameplay only uses auditable items.
  const canUse = Boolean(item.verified ?? true) && answerInOptions && !duplicateIds.has(item.id)

  return {
    ...item,
    verified: canUse,
    verifiedAt: item.verifiedAt ?? VERIFIED_DEFAULT_DATE,
  }
})

const grammarFocusTags = Array.from(new Set(verifiedGrammarData.map((item) => item.tag)))

const grammarSourceNoteByTag: Record<string, string> = {
  '时态': '来源：中学英语时态基础规则与高频考法',
  '非谓语': '来源：中学英语非谓语动词常见结构',
  '倒装': '来源：中高考高频倒装句型（only/no sooner/hardly/scarcely）',
  '虚拟语气': '来源：中学英语虚拟条件句与固定句式',
  '主谓一致': '来源：中学英语主谓一致核心规则',
  '定语从句': '来源：中学英语定语从句关系词用法',
  '介词': '来源：中学英语高频介词搭配',
  '名词性从句': '来源：中学英语名词性从句（主语/宾语/表语/同位语从句）',
  '状语从句': '来源：中学英语状语从句（条件/让步/结果/原因/目的）',
  '情态动词': '来源：中学英语情态动词用法（推测/义务/虚拟）',
  '冠词与代词': '来源：中学英语冠词与代词辨析',
}

export function getGrammarQuestions(level: WordLevel | 'all' = 'all'): GrammarQuestionItem[] {
  const pool = verifiedGrammarData.filter((item) => item.verified)
  if (level === 'all') return pool
  return pool.filter(item => item.level === level || item.level === 'all')
}

export function getGrammarQuestionById(id: number): GrammarQuestionItem | undefined {
  return verifiedGrammarData.find(item => item.id === id && item.verified)
}

export function getGrammarQuestionSourceNote(question: GrammarQuestionItem): string {
  if (question.sourceNote && question.sourceNote.trim()) return question.sourceNote
  return grammarSourceNoteByTag[question.tag] || '来源：中学英语通用语法规则'
}

export function getGrammarDatasetAudit(): GrammarDatasetAudit {
  return {
    total: grammarData.length,
    verified: verifiedGrammarData.filter((item) => item.verified).length,
    invalidAnswerCount,
    duplicateIdCount: duplicateIds.size,
  }
}

export function pickGrammarQuestionsByDifficulty(
  count: number,
  level: WordLevel | 'all' = 'all',
  difficulty: GrammarDifficulty = 'mixed',
): GrammarQuestionItem[] {
  const pool = getGrammarQuestions(level).filter(item => {
    if (difficulty === 'mixed') return true
    return item.difficulty === difficulty
  })
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function getGrammarLevelFocusTag(level: number): string {
  if (grammarFocusTags.length === 0) return '综合'
  const idx = (Math.max(1, level) - 1) % grammarFocusTags.length
  return grammarFocusTags[idx]
}

export function getGrammarLevelFocusLabel(level: number): string {
  return getGrammarLevelFocusTag(level)
}

/** 语法关卡总数 = 标签数 × 2（每个标签2关） */
export function getGrammarTotalLevels(): number {
  return grammarFocusTags.length * 2
}

function getPoolByDifficulty(difficulty: GrammarDifficulty): GrammarQuestionItem[] {
  return getGrammarQuestions('all').filter((item) => {
    if (difficulty === 'mixed') return true
    return item.difficulty === difficulty
  })
}

export function getGrammarLevelTagDistribution(
  level: number,
  difficulty: GrammarDifficulty = 'mixed',
): GrammarLevelTagRatio[] {
  const targetTag = getGrammarLevelFocusTag(level)
  const pool = getPoolByDifficulty(difficulty)

  const counts = new Map<string, number>()
  for (const item of pool) {
    counts.set(item.tag, (counts.get(item.tag) || 0) + 1)
  }

  const boosted = new Map<string, number>()
  for (const [tag, count] of counts.entries()) {
    boosted.set(tag, count)
  }

  if (boosted.size > 0) {
    boosted.set(targetTag, (boosted.get(targetTag) || 0) + 2)
  }

  const total = Array.from(boosted.values()).reduce((sum, n) => sum + n, 0)
  if (total <= 0) return []

  const ratios = Array.from(boosted.entries())
    .map(([tag, count]) => ({
      tag,
      count,
      percent: Math.round((count / total) * 100),
    }))
    .sort((a, b) => {
      if (b.percent !== a.percent) return b.percent - a.percent
      return a.tag.localeCompare(b.tag)
    })

  const top = ratios.slice(0, 3)
  const topTotal = top.reduce((sum, item) => sum + item.percent, 0)
  if (top.length > 0 && topTotal !== 100) {
    top[0].percent += 100 - topTotal
  }
  return top
}

export function pickGrammarQuestionsForLevel(
  count: number,
  grammarLevel: number,
  difficulty: GrammarDifficulty = 'mixed',
): GrammarQuestionItem[] {
  const targetTag = getGrammarLevelFocusTag(grammarLevel)
  const pool = getPoolByDifficulty(difficulty)

  const focusPool = pool.filter((item) => item.tag === targetTag)
  const otherPool = pool.filter((item) => item.tag !== targetTag)

  const shuffle = (items: GrammarQuestionItem[]) => {
    const arr = [...items]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  }

  const merged = [...shuffle(focusPool), ...shuffle(otherPool)]
  return merged.slice(0, Math.min(count, merged.length))
}

export function pickGrammarWrongQuestions(
  count: number,
  wrongInfo: Array<{ questionId: number; wrongCount: number; lastWrongTime: number }>,
): GrammarQuestionItem[] {
  const scoreMap = new Map<number, { wrongCount: number; lastWrongTime: number }>()
  for (const item of wrongInfo) {
    scoreMap.set(item.questionId, { wrongCount: item.wrongCount, lastWrongTime: item.lastWrongTime })
  }

  const pool = verifiedGrammarData
    .filter(item => item.verified)
    .filter(item => scoreMap.has(item.id))
    .sort((a, b) => {
      const sa = scoreMap.get(a.id)!
      const sb = scoreMap.get(b.id)!
      if (sb.wrongCount !== sa.wrongCount) return sb.wrongCount - sa.wrongCount
      return sb.lastWrongTime - sa.lastWrongTime
    })

  return pool.slice(0, Math.min(count, pool.length))
}

export function pickGrammarQuestions(count: number, level: WordLevel | 'all' = 'all'): GrammarQuestionItem[] {
  const pool = [...getGrammarQuestions(level)]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(count, pool.length))
}
