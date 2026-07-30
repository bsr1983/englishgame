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

  // === 补充：时态题 ===
  {
    id: 61,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The train ____ when we arrived at the station.',
    options: ['left', 'has left', 'had left', 'was leaving'],
    answer: 'had left',
    explanation: '到达车站时火车已经离开，"离开"发生在"到达"之前，用过去完成时。',
    tag: '时态',
  },
  {
    id: 62,
    level: 'senior',
    difficulty: 'easy',
    stem: 'She ____ English for ten years by next summer.',
    options: ['will learn', 'will have learned', 'has learned', 'learned'],
    answer: 'will have learned',
    explanation: 'by + 将来时间，用将来完成时。',
    tag: '时态',
  },
  {
    id: 63,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Look! The children ____ happily in the park.',
    options: ['play', 'played', 'are playing', 'have played'],
    answer: 'are playing',
    explanation: 'Look! 提示正在发生的动作，用现在进行时。',
    tag: '时态',
  },
  {
    id: 64,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He ____ in this school since 2010.',
    options: ['teaches', 'taught', 'has taught', 'is teaching'],
    answer: 'has taught',
    explanation: 'since 2010 表示从过去到现在的时间段，用现在完成时。',
    tag: '时态',
  },
  {
    id: 65,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I ____ the book by the time you come back.',
    options: ['will finish', 'will have finished', 'have finished', 'finish'],
    answer: 'will have finished',
    explanation: 'by the time + 一般现在时（表将来），主句用将来完成时。',
    tag: '时态',
  },
  {
    id: 66,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Water ____ at 100 degrees Celsius.',
    options: ['boils', 'is boiling', 'boiled', 'has boiled'],
    answer: 'boils',
    explanation: '客观真理用一般现在时。',
    tag: '时态',
  },

  // === 补充：非谓语动词 ===
  {
    id: 67,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ from the hill, the city looks beautiful.',
    options: ['Seeing', 'Seen', 'To see', 'Having seen'],
    answer: 'Seen',
    explanation: '城市被看，用过去分词作状语，逻辑主语是 the city。',
    tag: '非谓语',
  },
  {
    id: 68,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The teacher asked the students ____ the exercise.',
    options: ['finish', 'to finish', 'finishing', 'finished'],
    answer: 'to finish',
    explanation: 'ask sb to do sth 固定搭配。',
    tag: '非谓语',
  },
  {
    id: 69,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He suggested ____ the meeting until next week.',
    options: ['to put off', 'putting off', 'put off', 'to putting off'],
    answer: 'putting off',
    explanation: 'suggest 后接动名词作宾语。',
    tag: '非谓语',
  },
  {
    id: 70,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'With a lot of work ____, she felt very tired.',
    options: ['to do', 'doing', 'done', 'being done'],
    answer: 'to do',
    explanation: 'with + 名词 + to do 表示将要做的事。work 尚未完成，用不定式。',
    tag: '非谓语',
  },
  {
    id: 71,
    level: 'senior',
    difficulty: 'easy',
    stem: 'I enjoy ____ books in my spare time.',
    options: ['read', 'reading', 'to read', 'reads'],
    answer: 'reading',
    explanation: 'enjoy 后接动名词作宾语。',
    tag: '非谓语',
  },
  {
    id: 72,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ many times, he still did not understand it.',
    options: ['Having been told', 'Having told', 'Telling', 'Being told'],
    answer: 'Having been told',
    explanation: '非谓语动作发生在主句之前且为被动，用 having been done。',
    tag: '非谓语',
  },

  // === 补充：定语从句 ===
  {
    id: 73,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'This is the school ____ my mother works.',
    options: ['which', 'where', 'that', 'what'],
    answer: 'where',
    explanation: '先行词是地点 the school，关系词在从句中作地点状语，用 where。',
    tag: '定语从句',
  },
  {
    id: 74,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He is the only one of the students who ____ the answer.',
    options: ['know', 'knows', 'knowing', 'known'],
    answer: 'knows',
    explanation: 'the only one of... who 从句中谓语与 the only one 保持一致，用单数。',
    tag: '定语从句',
  },
  {
    id: 75,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The reason ____ he was late was that he missed the bus.',
    options: ['why', 'which', 'that', 'for which'],
    answer: 'why',
    explanation: '先行词是 the reason，关系副词 why 引导定语从句，表原因。',
    tag: '定语从句',
  },
  {
    id: 76,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'She showed me the room ____ she lived in the past.',
    options: ['which', 'where', 'that', 'when'],
    answer: 'where',
    explanation: '先行词 the room 是地点，关系副词 where = in which。',
    tag: '定语从句',
  },
  {
    id: 77,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The man ____ is talking to my teacher is my father.',
    options: ['which', 'who', 'whom', 'whose'],
    answer: 'who',
    explanation: '先行词是人 the man，关系代词在从句中作主语，用 who。',
    tag: '定语从句',
  },

  // === 补充：名词性从句 ===
  {
    id: 78,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '____ he said at the meeting surprised everybody.',
    options: ['What', 'That', 'Which', 'How'],
    answer: 'What',
    explanation: 'what 引导主语从句，在从句中作 said 的宾语。that 不做成分。',
    tag: '名词性从句',
  },
  {
    id: 79,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The news ____ our team won the match is exciting.',
    options: ['that', 'which', 'what', 'whether'],
    answer: 'that',
    explanation: 'that 引导同位语从句，解释说明 the news 的具体内容。',
    tag: '名词性从句',
  },
  {
    id: 80,
    level: 'senior',
    difficulty: 'medium',
    stem: 'I wonder ____ he will come or not.',
    options: ['whether', 'if', 'that', 'what'],
    answer: 'whether',
    explanation: 'whether...or not 固定搭配，引导宾语从句表示"是否"。',
    tag: '名词性从句',
  },
  {
    id: 81,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ we will have the sports meeting depends on the weather.',
    options: ['Whether', 'If', 'That', 'What'],
    answer: 'Whether',
    explanation: 'whether 引导主语从句表示"是否"，if 不能引导主语从句。',
    tag: '名词性从句',
  },
  {
    id: 82,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The problem is ____ we can get there on time.',
    options: ['that', 'whether', 'what', 'which'],
    answer: 'whether',
    explanation: 'whether 引导表语从句，意为"是否"。',
    tag: '名词性从句',
  },

  // === 补充：虚拟语气 ===
  {
    id: 83,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'If I ____ you, I would accept the offer.',
    options: ['am', 'was', 'were', 'be'],
    answer: 'were',
    explanation: '虚拟语气中，对现在事实的假设，be 动词一律用 were。',
    tag: '虚拟语气',
  },
  {
    id: 84,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I wish I ____ a bird.',
    options: ['am', 'was', 'were', 'will be'],
    answer: 'were',
    explanation: 'wish 后的宾语从句表示与现在事实相反的愿望，用过去时，be 用 were。',
    tag: '虚拟语气',
  },
  {
    id: 85,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He suggested that we ____ there early.',
    options: ['get', 'got', 'getting', 'would get'],
    answer: 'get',
    explanation: 'suggest 后的宾语从句用虚拟语气 (should) + 动词原形。',
    tag: '虚拟语气',
  },
  {
    id: 86,
    level: 'senior',
    difficulty: 'medium',
    stem: 'If he ____ harder, he would have passed the exam.',
    options: ['studied', 'had studied', 'studies', 'would study'],
    answer: 'had studied',
    explanation: '对过去事实的虚拟，从句用过去完成时，主句用 would have done。',
    tag: '虚拟语气',
  },

  // === 补充：倒装句 ===
  {
    id: 87,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Not until midnight ____ to sleep.',
    options: ['he went', 'did he go', 'he did go', 'went he'],
    answer: 'did he go',
    explanation: 'Not until 置于句首时，主句要部分倒装。',
    tag: '倒装',
  },
  {
    id: 88,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'Only when you grow up ____ the importance of study.',
    options: ['you will realize', 'will you realize', 'you realize', 'do you realize'],
    answer: 'will you realize',
    explanation: 'Only + 状语从句放句首，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 89,
    level: 'senior',
    difficulty: 'medium',
    stem: 'So fast ____ that I could not catch up with him.',
    options: ['he ran', 'did he run', 'he did run', 'ran he'],
    answer: 'did he run',
    explanation: 'so...that 结构中 so + adj/adv 置于句首时，主句倒装。',
    tag: '倒装',
  },
  {
    id: 90,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Never before ____ such a beautiful sunset.',
    options: ['I have seen', 'have I seen', 'I saw', 'did I see'],
    answer: 'have I seen',
    explanation: 'Never 置于句首时，主句用部分倒装。与 before 连用表示"从未"。',
    tag: '倒装',
  },

  // === 补充：主谓一致 ===
  {
    id: 91,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Neither he nor I ____ wrong.',
    options: ['am', 'is', 'are', 'be'],
    answer: 'am',
    explanation: 'neither...nor... 连接主语时，谓语就近原则，与 I 一致用 am。',
    tag: '主谓一致',
  },
  {
    id: 92,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The number of students ____ increasing year by year.',
    options: ['is', 'are', 'were', 'have been'],
    answer: 'is',
    explanation: 'the number of... 意为"...的数目"，谓语用单数。',
    tag: '主谓一致',
  },
  {
    id: 93,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Each of the students ____ a dictionary.',
    options: ['have', 'has', 'having', 'had'],
    answer: 'has',
    explanation: 'each of... 作主语时谓语用单数。',
    tag: '主谓一致',
  },
  {
    id: 94,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'A number of volunteers ____ signed up for the event.',
    options: ['has', 'have', 'is', 'was'],
    answer: 'have',
    explanation: 'a number of + 复数名词作主语，谓语用复数。',
    tag: '主谓一致',
  },

  // === 补充：情态动词 ===
  {
    id: 95,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He ____ be at home now because the light is on.',
    options: ['must', 'can', 'should', 'need'],
    answer: 'must',
    explanation: 'must 表示对现在情况的肯定推测，意为"一定"。',
    tag: '情态动词',
  },
  {
    id: 96,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'You ____ have told me earlier. Now it is too late.',
    options: ['should', 'must', 'could', 'would'],
    answer: 'should',
    explanation: 'should have done 表示"本应该做而没做"，含有责备语气。',
    tag: '情态动词',
  },
  {
    id: 97,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ I use your phone?',
    options: ['May', 'Must', 'Should', 'Need'],
    answer: 'May',
    explanation: 'May I...? 表示请求许可，比较礼貌。',
    tag: '情态动词',
  },
  {
    id: 98,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He ____ have arrived by now. The flight was on time.',
    options: ['must', 'can', 'may', 'need'],
    answer: 'must',
    explanation: 'must have done 表示对过去事实的肯定推测。',
    tag: '情态动词',
  },

  // === 补充：介词搭配 ===
  {
    id: 99,
    level: 'senior',
    difficulty: 'easy',
    stem: 'She is good ____ singing and dancing.',
    options: ['at', 'in', 'on', 'with'],
    answer: 'at',
    explanation: 'be good at 固定搭配，意为"擅长"。',
    tag: '介词',
  },
  {
    id: 100,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The meeting was put ____ because of the bad weather.',
    options: ['off', 'on', 'up', 'out'],
    answer: 'off',
    explanation: 'put off 意为"推迟"。',
    tag: '介词',
  },
  {
    id: 101,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He succeeded ____ passing the exam.',
    options: ['in', 'on', 'at', 'to'],
    answer: 'in',
    explanation: 'succeed in doing sth 固定搭配。',
    tag: '介词',
  },
  {
    id: 102,
    level: 'senior',
    difficulty: 'easy',
    stem: 'We are looking forward ____ hearing from you.',
    options: ['to', 'for', 'at', 'in'],
    answer: 'to',
    explanation: 'look forward to doing sth 中的 to 是介词，后接动名词。',
    tag: '介词',
  },

  // === 补充：冠词与代词 ===
  {
    id: 103,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ earth goes around ____ sun.',
    options: ['The; the', 'A; the', 'The; a', '/; the'],
    answer: 'The; the',
    explanation: '世界上独一无二的事物前用定冠词 the。',
    tag: '冠词与代词',
  },
  {
    id: 104,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'I have two pens. One is red and ____ is blue.',
    options: ['other', 'another', 'the other', 'others'],
    answer: 'the other',
    explanation: '两者中的"另一个"用 the other。',
    tag: '冠词与代词',
  },
  {
    id: 105,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '____ of the students has their own opinion.',
    options: ['Each', 'Every', 'All', 'Both'],
    answer: 'Each',
    explanation: 'each 可作主语，every 只能作定语。each 强调个体。',
    tag: '冠词与代词',
  },
  {
    id: 106,
    level: 'senior',
    difficulty: 'hard',
    stem: 'Is there ____ in today\'s newspaper?',
    options: ['anything important', 'important anything', 'something important', 'important something'],
    answer: 'anything important',
    explanation: '疑问句中用 anything，形容词后置修饰不定代词。',
    tag: '冠词与代词',
  },

  // === 新增：强调句 ===
  {
    id: 107,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'It was in the park ____ we met for the first time.',
    options: ['that', 'which', 'where', 'when'],
    answer: 'that',
    explanation: '强调句型 It is/was...that... 强调地点状语 in the park。',
    tag: '强调句',
  },
  {
    id: 108,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'It was not until she came back ____ I knew the truth.',
    options: ['that', 'when', 'which', 'before'],
    answer: 'that',
    explanation: '强调句型与 not until 结合：It was not until...that...。',
    tag: '强调句',
  },
  {
    id: 109,
    level: 'senior',
    difficulty: 'medium',
    stem: 'It is Tom ____ is responsible for this task.',
    options: ['who', 'which', 'that', 'whom'],
    answer: 'who',
    explanation: '强调句型强调人时用 who 或 that 均可。此处 who 更佳。',
    tag: '强调句',
  },
  {
    id: 110,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Was it yesterday ____ you received the letter?',
    options: ['that', 'when', 'which', 'what'],
    answer: 'that',
    explanation: '强调句的一般疑问句形式：Was it...that...?',
    tag: '强调句',
  },
  {
    id: 111,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Who was it ____ broke the window?',
    options: ['that', 'which', 'who', 'whom'],
    answer: 'that',
    explanation: '强调句的特殊疑问句形式：Who/What was it that...?',
    tag: '强调句',
  },
  {
    id: 112,
    level: 'senior',
    difficulty: 'easy',
    stem: 'It was because he was ill ____ he was absent.',
    options: ['that', 'why', 'so', 'which'],
    answer: 'that',
    explanation: '强调原因状语从句，仍用 that 连接，不用 why。',
    tag: '强调句',
  },
  {
    id: 113,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'It is what you do rather than what you say ____ matters.',
    options: ['that', 'which', 'what', 'who'],
    answer: 'that',
    explanation: '强调主语 what you do rather than what you say，用 that。',
    tag: '强调句',
  },
  {
    id: 114,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I do ____ hope you can forgive me.',
    options: ['truly', 'really', 'strongly', '/'],
    answer: '/',
    explanation: '此处考查 do 强调谓语的用法，do + 动词原形表强调。选项中 / 代表"不填"。',
    tag: '强调句',
  },

  // === 新增：it的用法 ===
  {
    id: 115,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ is no use crying over spilt milk.',
    options: ['It', 'That', 'This', 'There'],
    answer: 'It',
    explanation: 'It is no use doing sth 固定句型。it 作形式主语。',
    tag: 'it用法',
  },
  {
    id: 116,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'I find ____ hard to get along with him.',
    options: ['it', 'that', 'this', 'one'],
    answer: 'it',
    explanation: 'find it + adj + to do，it 是形式宾语，真正宾语是不定式。',
    tag: 'it用法',
  },
  {
    id: 117,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '____ is said that he has gone abroad.',
    options: ['It', 'He', 'That', 'What'],
    answer: 'It',
    explanation: 'It is said that... 固定句型，it 作形式主语。',
    tag: 'it用法',
  },
  {
    id: 118,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ takes two hours to fly from Beijing to Shanghai.',
    options: ['It', 'That', 'This', 'There'],
    answer: 'It',
    explanation: 'It takes + 时间 + to do sth 固定句型，it 作形式主语。',
    tag: 'it用法',
  },
  {
    id: 119,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He made ____ clear that he would not accept the offer.',
    options: ['it', 'this', 'that', 'himself'],
    answer: 'it',
    explanation: 'make it clear that... 中 it 作形式宾语。',
    tag: 'it用法',
  },
  {
    id: 120,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '____ seems that nobody knows what happened.',
    options: ['It', 'That', 'This', 'What'],
    answer: 'It',
    explanation: 'It seems that... 固定句型。',
    tag: 'it用法',
  },
  {
    id: 121,
    level: 'senior',
    difficulty: 'medium',
    stem: 'I think ____ necessary for us to have a meeting.',
    options: ['it', 'that', 'this', 'which'],
    answer: 'it',
    explanation: 'think it + adj + for sb + to do，it 作形式宾语。',
    tag: 'it用法',
  },
  {
    id: 122,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ is no doubt that he is the best player.',
    options: ['There', 'It', 'That', 'What'],
    answer: 'There',
    explanation: 'There is no doubt that... 固定句型，注意区分 it 和 there。',
    tag: 'it用法',
  },

  // === 新增：特殊句式（省略/感叹） ===
  {
    id: 123,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ beautiful flower it is!',
    options: ['What a', 'How', 'What', 'How a'],
    answer: 'What a',
    explanation: 'What a/an + adj + 单数可数名词 + 主谓！感叹句。',
    tag: '特殊句式',
  },
  {
    id: 124,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ fast the boy runs!',
    options: ['How', 'What', 'What a', 'How a'],
    answer: 'How',
    explanation: 'How + adj/adv + 主谓！感叹句。',
    tag: '特殊句式',
  },
  {
    id: 125,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '—Would you like to go with us? —I\'d love ____.',
    options: ['to', 'it', 'that', 'going'],
    answer: 'to',
    explanation: '不定式的省略：I\'d love to (go with you)，保留 to。',
    tag: '特殊句式',
  },
  {
    id: 126,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'Though ____ to do so, he still made the attempt.',
    options: ['told not', 'not told', 'told not to', 'not being told'],
    answer: 'told not to',
    explanation: '状语从句中的省略：Though (he was) told not to (do so)。',
    tag: '特殊句式',
  },
  {
    id: 127,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'If ____, I will go with you tomorrow.',
    options: ['possible', 'possibly', 'it possible', 'is possible'],
    answer: 'possible',
    explanation: '条件状语从句省略：If (it is) possible。',
    tag: '特殊句式',
  },
  {
    id: 128,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ good advice she gave us!',
    options: ['What', 'What a', 'How', 'How a'],
    answer: 'What',
    explanation: 'advice 是不可数名词，感叹句用 What + adj + 不可数名词。',
    tag: '特殊句式',
  },

  // === 新增：动词短语/固定搭配 ===
  {
    id: 129,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'We should take measures to ____ the environment.',
    options: ['protect', 'prevent', 'promote', 'provide'],
    answer: 'protect',
    explanation: 'protect the environment 保护环境，固定搭配。',
    tag: '动词短语',
  },
  {
    id: 130,
    level: 'senior',
    difficulty: 'easy',
    stem: 'He came up ____ a good idea at the meeting.',
    options: ['with', 'to', 'for', 'at'],
    answer: 'with',
    explanation: 'come up with 意为"想出"。',
    tag: '动词短语',
  },
  {
    id: 131,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The fire broke ____ in the middle of the night.',
    options: ['out', 'up', 'down', 'off'],
    answer: 'out',
    explanation: 'break out 意为"突然爆发"。',
    tag: '动词短语',
  },
  {
    id: 132,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'We must ____ up for our rights.',
    options: ['stand', 'sit', 'put', 'give'],
    answer: 'stand',
    explanation: 'stand up for 意为"维护、支持"。',
    tag: '动词短语',
  },
  {
    id: 133,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Can you figure ____ the answer to this question?',
    options: ['out', 'in', 'up', 'on'],
    answer: 'out',
    explanation: 'figure out 意为"弄清楚、想出"。',
    tag: '动词短语',
  },
  {
    id: 134,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He gave ____ smoking last year.',
    options: ['up', 'in', 'out', 'off'],
    answer: 'up',
    explanation: 'give up 意为"放弃"。',
    tag: '动词短语',
  },
  {
    id: 135,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The plane took ____ on time despite the heavy rain.',
    options: ['off', 'up', 'on', 'in'],
    answer: 'off',
    explanation: 'take off 意为"起飞"。',
    tag: '动词短语',
  },
  {
    id: 136,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The manager turned ____ his application.',
    options: ['down', 'up', 'off', 'on'],
    answer: 'down',
    explanation: 'turn down 意为"拒绝"。',
    tag: '动词短语',
  },

  // === 新增：形容词副词比较级 ===
  {
    id: 137,
    level: 'senior',
    difficulty: 'easy',
    stem: 'She is ____ of the two sisters.',
    options: ['taller', 'the taller', 'tallest', 'the tallest'],
    answer: 'the taller',
    explanation: '两者比较用比较级，前面加 the。',
    tag: '比较级',
  },
  {
    id: 138,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The ____ you work, the ____ progress you will make.',
    options: ['harder; greater', 'harder; more', 'more hard; greater', 'hardest; greatest'],
    answer: 'harder; greater',
    explanation: 'The + 比较级..., the + 比较级... 表示"越...越..."。',
    tag: '比较级',
  },
  {
    id: 139,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'This book is ____ more interesting than that one.',
    options: ['much', 'very', 'too', 'quite'],
    answer: 'much',
    explanation: 'much/far/a lot 等修饰比较级，very 不能修饰比较级。',
    tag: '比较级',
  },
  {
    id: 140,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He is not as ____ as his brother.',
    options: ['tall', 'taller', 'tallest', 'the tallest'],
    answer: 'tall',
    explanation: 'not as...as... 中间用原级。',
    tag: '比较级',
  },
  {
    id: 141,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'China is larger than ____ country in Africa.',
    options: ['any', 'any other', 'all', 'the other'],
    answer: 'any',
    explanation: '中国不属于非洲，因此用 any country（不用 any other）。',
    tag: '比较级',
  },
  {
    id: 142,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Of all the students, she works ____.',
    options: ['hardest', 'harder', 'hard', 'the hardest'],
    answer: 'the hardest',
    explanation: '三者或以上比较用最高级，副词最高级前 the 可省可加。',
    tag: '比较级',
  },
  {
    id: 143,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'His English is ____ better than mine.',
    options: ['a little', 'very', 'quite', 'pretty'],
    answer: 'a little',
    explanation: 'a little/a bit/slightly 修饰比较级表程度小的差异。',
    tag: '比较级',
  },

  // === 新增：被动语态 ===
  {
    id: 144,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The bridge ____ last year.',
    options: ['built', 'was built', 'is built', 'has been built'],
    answer: 'was built',
    explanation: '桥是被建造的，过去时间用一般过去时的被动语态。',
    tag: '被动语态',
  },
  {
    id: 145,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The problem ____ at the meeting now.',
    options: ['is discussed', 'is being discussed', 'has been discussed', 'was discussed'],
    answer: 'is being discussed',
    explanation: 'now 提示正在进行，用现在进行时的被动语态。',
    tag: '被动语态',
  },
  {
    id: 146,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The building ____ by the end of next month.',
    options: ['will be completed', 'will have been completed', 'is completed', 'has been completed'],
    answer: 'will have been completed',
    explanation: 'by the end of + 将来时间，用将来完成时的被动语态。',
    tag: '被动语态',
  },
  {
    id: 147,
    level: 'senior',
    difficulty: 'medium',
    stem: 'Many trees ____ in our city every year.',
    options: ['plant', 'are planted', 'were planted', 'have planted'],
    answer: 'are planted',
    explanation: 'every year 表经常性，树被种植用一般现在时被动语态。',
    tag: '被动语态',
  },
  {
    id: 148,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The letter ____ by the time he arrives.',
    options: ['will have been written', 'will be written', 'has been written', 'is written'],
    answer: 'will have been written',
    explanation: 'by the time + 一般现在时（表将来），主句用将来完成时被动。',
    tag: '被动语态',
  },
  {
    id: 149,
    level: 'senior',
    difficulty: 'easy',
    stem: 'English ____ all over the world.',
    options: ['speaks', 'is spoken', 'spoke', 'has spoken'],
    answer: 'is spoken',
    explanation: '英语被人说，用一般现在时被动语态。',
    tag: '被动语态',
  },
  {
    id: 150,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The thief ____ when he was trying to escape.',
    options: ['caught', 'was caught', 'has caught', 'is caught'],
    answer: 'was caught',
    explanation: '小偷被抓，过去时间用一般过去时被动语态。',
    tag: '被动语态',
  },

  // === 新增：并列句与连词 ===
  {
    id: 151,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Hurry up, ____ you will be late.',
    options: ['or', 'and', 'but', 'so'],
    answer: 'or',
    explanation: '祈使句 + or + 陈述句，表示"否则"。',
    tag: '并列连词',
  },
  {
    id: 152,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He is not only a teacher ____ a writer.',
    options: ['but also', 'and also', 'or also', 'nor also'],
    answer: 'but also',
    explanation: 'not only...but also... 固定搭配，意为"不仅...而且..."。',
    tag: '并列连词',
  },
  {
    id: 153,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'Work hard, ____ your dream will come true.',
    options: ['and', 'or', 'but', 'so'],
    answer: 'and',
    explanation: '祈使句 + and + 陈述句，表示"那么就会"。',
    tag: '并列连词',
  },
  {
    id: 154,
    level: 'senior',
    difficulty: 'easy',
    stem: 'She tried hard, ____ she failed.',
    options: ['but', 'and', 'so', 'or'],
    answer: 'but',
    explanation: 'but 表转折，前后意思相反。',
    tag: '并列连词',
  },
  {
    id: 155,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Either you ____ I am going to attend the meeting.',
    options: ['or', 'and', 'but', 'nor'],
    answer: 'or',
    explanation: 'either...or... 固定搭配，连接并列主语，谓语就近。',
    tag: '并列连词',
  },
  {
    id: 156,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He was tired, ____ he went on working.',
    options: ['yet', 'and', 'or', 'so'],
    answer: 'yet',
    explanation: 'yet 作并列连词时表示"然而"，表转折。',
    tag: '并列连词',
  },
  {
    id: 157,
    level: 'senior',
    difficulty: 'medium',
    stem: 'It was raining, ____ we stayed at home.',
    options: ['so', 'or', 'but', 'for'],
    answer: 'so',
    explanation: 'so 表因果关系，前因后果。',
    tag: '并列连词',
  },
  {
    id: 158,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He must be at home, ____ the light is on.',
    options: ['for', 'so', 'and', 'but'],
    answer: 'for',
    explanation: 'for 作并列连词表示原因/理由的补充说明。',
    tag: '并列连词',
  },

  // === 补充：状语从句 ===
  {
    id: 159,
    level: 'gaokao',
    difficulty: 'medium',
    stem: '____ hard the task is, we must finish it on time.',
    options: ['However', 'Whatever', 'Whoever', 'Whenever'],
    answer: 'However',
    explanation: 'However + adj/adv + 主谓，引导让步状语从句。',
    tag: '状语从句',
  },
  {
    id: 160,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He had hardly sat down ____ the phone rang.',
    options: ['when', 'than', 'before', 'after'],
    answer: 'when',
    explanation: 'hardly...when... 表示"一...就..."，主句用过去完成时。',
    tag: '状语从句',
  },
  {
    id: 161,
    level: 'senior',
    difficulty: 'medium',
    stem: '____ you have finished the work, you may go home.',
    options: ['Once', 'Unless', 'Although', 'While'],
    answer: 'Once',
    explanation: 'once 引导条件状语从句，意为"一旦"。',
    tag: '状语从句',
  },
  {
    id: 162,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He spoke loudly ____ everyone could hear him.',
    options: ['so that', 'in order to', 'such that', 'as if'],
    answer: 'so that',
    explanation: 'so that 引导目的状语从句。in order to 后接动词原形。',
    tag: '状语从句',
  },
  {
    id: 163,
    level: 'senior',
    difficulty: 'easy',
    stem: 'I will go ____ it rains or not.',
    options: ['whether', 'if', 'unless', 'until'],
    answer: 'whether',
    explanation: 'whether...or not 表示"不管...还是..."，引导让步状语从句。',
    tag: '状语从句',
  },
  {
    id: 164,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He did not leave ____ she came back.',
    options: ['until', 'when', 'while', 'after'],
    answer: 'until',
    explanation: 'not...until... 表示"直到...才..."。',
    tag: '状语从句',
  },

  // === 补充更多：混合题 ===
  {
    id: 165,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The teacher together with his students ____ the museum yesterday.',
    options: ['visit', 'visits', 'visited', 'have visited'],
    answer: 'visited',
    explanation: 'A together with B 作主语，谓语与 A (the teacher) 一致用单数，过去时。',
    tag: '主谓一致',
  },
  {
    id: 166,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The window ____ open. Don\'t you feel cold?',
    options: ['remained', 'remains', 'has remained', 'is remaining'],
    answer: 'remains',
    explanation: '描述当前状态用一般现在时。remain 是系动词。',
    tag: '时态',
  },
  {
    id: 167,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ is known to all, the earth moves around the sun.',
    options: ['As', 'It', 'Which', 'What'],
    answer: 'As',
    explanation: 'as 引导非限制性定语从句可放句首，指代整个主句。',
    tag: '定语从句',
  },
  {
    id: 168,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He insisted that he ____ nothing wrong.',
    options: ['did', 'had done', 'do', 'does'],
    answer: 'had done',
    explanation: 'insist 表示"坚持认为"（陈述事实）时不用虚拟，用正常时态。他坚持说自己没做错，用过去完成时。',
    tag: '虚拟语气',
  },
  {
    id: 169,
    level: 'senior',
    difficulty: 'medium',
    stem: 'There ____ a pen, two books and some papers on the desk.',
    options: ['is', 'are', 'has', 'have'],
    answer: 'is',
    explanation: 'There be 句型遵循就近原则，a pen 是单数，所以用 is。',
    tag: '主谓一致',
  },
  {
    id: 170,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'So absorbed ____ in her work that she didn\'t notice me.',
    options: ['she was', 'was she', 'she is', 'is she'],
    answer: 'was she',
    explanation: 'So + adj 置于句首时，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 171,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'He can\'t ____ have seen her yesterday; she was abroad.',
    options: ['possibly', 'probably', 'certainly', 'likely'],
    answer: 'possibly',
    explanation: 'can\'t possibly have done 表示对过去事实的否定推测。',
    tag: '情态动词',
  },
  {
    id: 172,
    level: 'senior',
    difficulty: 'easy',
    stem: 'Would you mind ____ the window?',
    options: ['opening', 'to open', 'open', 'opened'],
    answer: 'opening',
    explanation: 'mind 后接动名词。Would you mind doing sth?',
    tag: '非谓语',
  },
  {
    id: 173,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'The house ____ roof was damaged has been repaired.',
    options: ['whose', 'which', 'that', 'its'],
    answer: 'whose',
    explanation: 'whose 引导定语从句，修饰名词 roof，表所属关系。',
    tag: '定语从句',
  },
  {
    id: 174,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'She pretended ____ the news, but in fact she knew it.',
    options: ['not to have heard', 'not hearing', 'to not hear', 'not hear'],
    answer: 'not to have heard',
    explanation: 'pretend not to have done 表示假装没有做过某事。',
    tag: '非谓语',
  },
  {
    id: 175,
    level: 'senior',
    difficulty: 'medium',
    stem: 'I would rather you ____ there tomorrow.',
    options: ['go', 'went', 'will go', 'would go'],
    answer: 'went',
    explanation: 'would rather + 从句用过去时表示对将来的虚拟。',
    tag: '虚拟语气',
  },
  {
    id: 176,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ the weather improves, we will have to cancel the picnic.',
    options: ['Unless', 'If', 'Although', 'Because'],
    answer: 'Unless',
    explanation: 'unless = if not，除非天气好转，否则取消野餐。',
    tag: '状语从句',
  },
  {
    id: 177,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'She is ____ kind a girl ____ everyone likes her.',
    options: ['so; that', 'such; that', 'too; to', 'so; as'],
    answer: 'such; that',
    explanation: 'such + a/an + adj + n + that 引导结果状语从句。',
    tag: '状语从句',
  },
  {
    id: 178,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The book is well worth ____.',
    options: ['reading', 'to read', 'read', 'being read'],
    answer: 'reading',
    explanation: 'be worth doing 固定搭配，主动形式表被动含义。',
    tag: '非谓语',
  },
  {
    id: 179,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'It is high time that we ____ action.',
    options: ['take', 'took', 'taking', 'will take'],
    answer: 'took',
    explanation: 'It is (high) time that + 主语 + 过去时/should do，表虚拟。',
    tag: '虚拟语气',
  },
  {
    id: 180,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'No sooner ____ than it began to rain.',
    options: ['had he arrived', 'he had arrived', 'did he arrive', 'he arrived'],
    answer: 'had he arrived',
    explanation: 'No sooner...than... 置于句首时，主句部分倒装，用过去完成时。',
    tag: '倒装',
  },
  {
    id: 181,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He is one of the students who ____ hard.',
    options: ['work', 'works', 'working', 'worked'],
    answer: 'work',
    explanation: 'one of + 复数名词 + who 从句中谓语用复数，修饰 students。',
    tag: '主谓一致',
  },
  {
    id: 182,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'All ____ glitters is not gold.',
    options: ['that', 'which', 'what', 'who'],
    answer: 'that',
    explanation: '先行词被 all 修饰时，关系代词用 that 不用 which。',
    tag: '定语从句',
  },
  {
    id: 183,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'She has been to Paris twice, and she ____ to go again.',
    options: ['is wanting', 'wants', 'has wanted', 'wanted'],
    answer: 'wants',
    explanation: '表示现在的状态/意愿用一般现在时。want 一般不用进行时。',
    tag: '时态',
  },
  {
    id: 184,
    level: 'senior',
    difficulty: 'easy',
    stem: 'The news ____ exciting. We were all pleased.',
    options: ['is', 'was', 'are', 'were'],
    answer: 'was',
    explanation: 'news 是不可数名词，用单数。根据后句 were 判断为过去时。',
    tag: '主谓一致',
  },
  {
    id: 185,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'I don\'t know ____ he will come or not.',
    options: ['whether', 'if', 'that', 'what'],
    answer: 'whether',
    explanation: 'whether...or not 固定搭配，if 不能与 or not 直接连用。',
    tag: '名词性从句',
  },
  {
    id: 186,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'Having been ____ for many years, the road is in bad condition.',
    options: ['used', 'using', 'use', 'to use'],
    answer: 'used',
    explanation: 'Having been done 完成被动式作原因状语。',
    tag: '非谓语',
  },
  {
    id: 187,
    level: 'senior',
    difficulty: 'medium',
    stem: 'He ran as fast as he could ____ catch the bus.',
    options: ['in order to', 'so that', 'in order that', 'such that'],
    answer: 'in order to',
    explanation: 'in order to + 动词原形，表目的。so that 后接从句。',
    tag: '状语从句',
  },
  {
    id: 188,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'At no time ____ give up hope.',
    options: ['we should', 'should we', 'we will', 'will we'],
    answer: 'should we',
    explanation: 'At no time 否定词组置于句首，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 189,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'They suggested that a meeting ____ held next week.',
    options: ['be', 'was', 'is', 'would be'],
    answer: 'be',
    explanation: 'suggest 后的宾语从句用 (should) + be。被动虚拟。',
    tag: '虚拟语气',
  },
  {
    id: 190,
    level: 'senior',
    difficulty: 'easy',
    stem: 'She apologized ____ being late.',
    options: ['for', 'to', 'at', 'about'],
    answer: 'for',
    explanation: 'apologize for doing sth 固定搭配。',
    tag: '介词',
  },
  {
    id: 191,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'This is the first time that I ____ to Beijing.',
    options: ['have been', 'went', 'go', 'am going'],
    answer: 'have been',
    explanation: 'This/It is the first time that + 现在完成时。',
    tag: '时态',
  },
  {
    id: 192,
    level: 'gaokao',
    difficulty: 'hard',
    stem: '____ it rain tomorrow, the sports meeting would be put off.',
    options: ['Should', 'Would', 'Could', 'Were'],
    answer: 'Should',
    explanation: 'Should + 主语 + do 是虚拟条件句的倒装形式（= If it should rain）。',
    tag: '虚拟语气',
  },
  {
    id: 193,
    level: 'senior',
    difficulty: 'medium',
    stem: 'The question ____ at the meeting yesterday is very important.',
    options: ['discussed', 'discussing', 'being discussed', 'to discuss'],
    answer: 'discussed',
    explanation: '过去分词作后置定语，表示已完成的被动动作。yesterday 确认过去。',
    tag: '非谓语',
  },
  {
    id: 194,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'There is no ____ in arguing with him.',
    options: ['point', 'time', 'way', 'doubt'],
    answer: 'point',
    explanation: 'There is no point (in) doing sth 意为"做...没有意义"。',
    tag: '动词短语',
  },
  {
    id: 195,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'He speaks English ____ he were a native speaker.',
    options: ['as if', 'even if', 'only if', 'what if'],
    answer: 'as if',
    explanation: 'as if 引导方式状语从句，表虚拟用过去时。',
    tag: '虚拟语气',
  },
  {
    id: 196,
    level: 'senior',
    difficulty: 'easy',
    stem: '____ it is hot, let\'s go swimming.',
    options: ['Since', 'Although', 'Unless', 'While'],
    answer: 'Since',
    explanation: 'since 引导原因状语从句，意为"既然"。',
    tag: '状语从句',
  },
  {
    id: 197,
    level: 'gaokao',
    difficulty: 'medium',
    stem: 'The teacher demanded that every student ____ present.',
    options: ['be', 'is', 'was', 'were'],
    answer: 'be',
    explanation: 'demand 后的宾语从句用虚拟语气 (should) + 动词原形。',
    tag: '虚拟语气',
  },
  {
    id: 198,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'Little ____ about his own health though he is a doctor.',
    options: ['does he care', 'he cares', 'he does care', 'cares he'],
    answer: 'does he care',
    explanation: 'Little 否定副词置于句首，主句部分倒装。',
    tag: '倒装',
  },
  {
    id: 199,
    level: 'senior',
    difficulty: 'medium',
    stem: 'She could not help ____ when she heard the joke.',
    options: ['laughing', 'to laugh', 'laugh', 'laughed'],
    answer: 'laughing',
    explanation: 'can\'t help doing sth 意为"情不自禁做某事"。',
    tag: '非谓语',
  },
  {
    id: 200,
    level: 'gaokao',
    difficulty: 'hard',
    stem: 'It was the third time that he ____ the same mistake.',
    options: ['had made', 'made', 'has made', 'makes'],
    answer: 'had made',
    explanation: 'It was the...time that + 过去完成时。（It is the...time 用现在完成时）',
    tag: '时态',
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
