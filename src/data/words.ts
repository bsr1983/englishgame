import type { Word, WordLevel } from '../types'

// 高中核心词汇 - Phase 1 先放100个高频词，后续持续扩充
const wordsData: Word[] = [
  // === 高考高频 (gaokao) ===
  { id: 1, word: 'abandon', phonetic: '/əˈbændən/', meaning: 'v. 放弃；抛弃', example: 'He abandoned his plan.', level: 'gaokao' },
  { id: 2, word: 'absorb', phonetic: '/əbˈzɔːrb/', meaning: 'v. 吸收；吸引', example: 'Plants absorb water from the soil.', level: 'gaokao' },
  { id: 3, word: 'abstract', phonetic: '/ˈæbstrækt/', meaning: 'adj. 抽象的 n. 摘要', example: 'The concept is too abstract for children.', level: 'gaokao' },
  { id: 4, word: 'abundant', phonetic: '/əˈbʌndənt/', meaning: 'adj. 丰富的；充裕的', example: 'The country is abundant in natural resources.', level: 'gaokao' },
  { id: 5, word: 'access', phonetic: '/ˈækses/', meaning: 'n. 通道；使用权 v. 访问', example: 'Students have access to the library.', level: 'gaokao' },
  { id: 6, word: 'accommodate', phonetic: '/əˈkɒmədeɪt/', meaning: 'v. 容纳；适应', example: 'The hotel can accommodate 500 guests.', level: 'gaokao' },
  { id: 7, word: 'accompany', phonetic: '/əˈkʌmpəni/', meaning: 'v. 陪伴；伴随', example: 'She accompanied her mother to the hospital.', level: 'gaokao' },
  { id: 8, word: 'accomplish', phonetic: '/əˈkʌmplɪʃ/', meaning: 'v. 完成；实现', example: 'She accomplished her goal.', level: 'gaokao' },
  { id: 9, word: 'accurate', phonetic: '/ˈækjərət/', meaning: 'adj. 精确的；准确的', example: 'The report is accurate.', level: 'gaokao' },
  { id: 10, word: 'accuse', phonetic: '/əˈkjuːz/', meaning: 'v. 指控；谴责', example: 'He was accused of stealing.', level: 'gaokao' },
  { id: 11, word: 'achieve', phonetic: '/əˈtʃiːv/', meaning: 'v. 达到；实现', example: 'He achieved great success.', level: 'gaokao' },
  { id: 12, word: 'acknowledge', phonetic: '/əkˈnɒlɪdʒ/', meaning: 'v. 承认；致谢', example: 'He acknowledged his mistake.', level: 'gaokao' },
  { id: 13, word: 'acquire', phonetic: '/əˈkwaɪər/', meaning: 'v. 获得；学到', example: 'She acquired a new skill.', level: 'gaokao' },
  { id: 14, word: 'adapt', phonetic: '/əˈdæpt/', meaning: 'v. 适应；改编', example: 'He adapted quickly to the new environment.', level: 'gaokao' },
  { id: 15, word: 'adequate', phonetic: '/ˈædɪkwət/', meaning: 'adj. 足够的；适当的', example: 'The supply is adequate for our needs.', level: 'gaokao' },
  { id: 16, word: 'adjust', phonetic: '/əˈdʒʌst/', meaning: 'v. 调整；适应', example: 'Adjust the volume please.', level: 'gaokao' },
  { id: 17, word: 'admire', phonetic: '/ədˈmaɪər/', meaning: 'v. 钦佩；欣赏', example: 'I admire her courage.', level: 'gaokao' },
  { id: 18, word: 'adolescent', phonetic: '/ˌædəˈlesnt/', meaning: 'n. 青少年 adj. 青春期的', example: 'Adolescents need more sleep.', level: 'gaokao' },
  { id: 19, word: 'adopt', phonetic: '/əˈdɒpt/', meaning: 'v. 采纳；收养', example: 'They adopted a new strategy.', level: 'gaokao' },
  { id: 20, word: 'advocate', phonetic: '/ˈædvəkeɪt/', meaning: 'v. 提倡 n. 拥护者', example: 'He advocates environmental protection.', level: 'gaokao' },

  // === 高中必修 (senior) ===
  { id: 21, word: 'affect', phonetic: '/əˈfekt/', meaning: 'v. 影响；感动', example: 'Smoking affects your health.', level: 'senior' },
  { id: 22, word: 'afford', phonetic: '/əˈfɔːrd/', meaning: 'v. 买得起；负担得起', example: 'I cannot afford a new car.', level: 'senior' },
  { id: 23, word: 'aggressive', phonetic: '/əˈɡresɪv/', meaning: 'adj. 有侵略性的；好斗的', example: 'The dog became aggressive.', level: 'senior' },
  { id: 24, word: 'allocate', phonetic: '/ˈæləkeɪt/', meaning: 'v. 分配；拨出', example: 'The government allocated funds for education.', level: 'senior' },
  { id: 25, word: 'alternative', phonetic: '/ɔːlˈtɜːrnətɪv/', meaning: 'n. 替代品 adj. 可替代的', example: 'Is there an alternative solution?', level: 'senior' },
  { id: 26, word: 'ambitious', phonetic: '/æmˈbɪʃəs/', meaning: 'adj. 有雄心的；野心勃勃的', example: 'She is an ambitious young woman.', level: 'senior' },
  { id: 27, word: 'analyse', phonetic: '/ˈænəlaɪz/', meaning: 'v. 分析', example: 'We need to analyse the data.', level: 'senior' },
  { id: 28, word: 'annual', phonetic: '/ˈænjuəl/', meaning: 'adj. 每年的；年度的', example: 'The annual meeting is in March.', level: 'senior' },
  { id: 29, word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', meaning: 'v. 预期；期望', example: 'We anticipate a good result.', level: 'senior' },
  { id: 30, word: 'anxiety', phonetic: '/æŋˈzaɪəti/', meaning: 'n. 焦虑；担忧', example: 'She felt great anxiety before the exam.', level: 'senior' },
  { id: 31, word: 'apparent', phonetic: '/əˈpærənt/', meaning: 'adj. 明显的；表面上的', example: 'The reason is apparent to everyone.', level: 'senior' },
  { id: 32, word: 'appeal', phonetic: '/əˈpiːl/', meaning: 'v. 呼吁；吸引 n. 吸引力', example: 'The idea appeals to young people.', level: 'senior' },
  { id: 33, word: 'applaud', phonetic: '/əˈplɔːd/', meaning: 'v. 鼓掌；称赞', example: 'The audience applauded loudly.', level: 'senior' },
  { id: 34, word: 'application', phonetic: '/ˌæplɪˈkeɪʃn/', meaning: 'n. 申请；应用', example: 'Submit your application before Friday.', level: 'senior' },
  { id: 35, word: 'appoint', phonetic: '/əˈpɔɪnt/', meaning: 'v. 任命；约定', example: 'He was appointed as manager.', level: 'senior' },
  { id: 36, word: 'appreciate', phonetic: '/əˈpriːʃieɪt/', meaning: 'v. 感激；欣赏', example: 'I appreciate your help.', level: 'senior' },
  { id: 37, word: 'approach', phonetic: '/əˈproʊtʃ/', meaning: 'v. 接近 n. 方法', example: 'We need a new approach to this problem.', level: 'senior' },
  { id: 38, word: 'appropriate', phonetic: '/əˈproʊpriət/', meaning: 'adj. 合适的；恰当的', example: 'Wear appropriate clothing for the interview.', level: 'senior' },
  { id: 39, word: 'approve', phonetic: '/əˈpruːv/', meaning: 'v. 批准；赞成', example: 'The plan was approved.', level: 'senior' },
  { id: 40, word: 'arise', phonetic: '/əˈraɪz/', meaning: 'v. 出现；产生', example: 'Problems may arise at any time.', level: 'senior' },

  // === 初中 (junior) ===
  { id: 41, word: 'advantage', phonetic: '/ədˈvæntɪdʒ/', meaning: 'n. 优势；好处', example: 'What are the advantages of this plan?', level: 'junior' },
  { id: 42, word: 'advice', phonetic: '/ədˈvaɪs/', meaning: 'n. 建议；忠告', example: 'Let me give you some advice.', level: 'junior' },
  { id: 43, word: 'agree', phonetic: '/əˈɡriː/', meaning: 'v. 同意；赞成', example: 'I agree with you.', level: 'junior' },
  { id: 44, word: 'although', phonetic: '/ɔːlˈðoʊ/', meaning: 'conj. 虽然；尽管', example: 'Although it rained, we went out.', level: 'junior' },
  { id: 45, word: 'amount', phonetic: '/əˈmaʊnt/', meaning: 'n. 数量；金额', example: 'A large amount of money was spent.', level: 'junior' },
  { id: 46, word: 'ancient', phonetic: '/ˈeɪnʃənt/', meaning: 'adj. 古代的；古老的', example: 'This is an ancient building.', level: 'junior' },
  { id: 47, word: 'announce', phonetic: '/əˈnaʊns/', meaning: 'v. 宣布；通知', example: 'The winner was announced.', level: 'junior' },
  { id: 48, word: 'appear', phonetic: '/əˈpɪr/', meaning: 'v. 出现；似乎', example: 'A smile appeared on her face.', level: 'junior' },
  { id: 49, word: 'article', phonetic: '/ˈɑːrtɪkl/', meaning: 'n. 文章；物品', example: 'I read an interesting article.', level: 'junior' },
  { id: 50, word: 'attract', phonetic: '/əˈtrækt/', meaning: 'v. 吸引', example: 'The city attracts many tourists.', level: 'junior' },
  { id: 51, word: 'available', phonetic: '/əˈveɪləbl/', meaning: 'adj. 可用的；有空的', example: 'Is this seat available?', level: 'junior' },
  { id: 52, word: 'avoid', phonetic: '/əˈvɔɪd/', meaning: 'v. 避免；躲避', example: 'Try to avoid making mistakes.', level: 'junior' },
  { id: 53, word: 'balance', phonetic: '/ˈbæləns/', meaning: 'n. 平衡 v. 使平衡', example: 'Keep a balance between work and life.', level: 'junior' },
  { id: 54, word: 'behaviour', phonetic: '/bɪˈheɪvjər/', meaning: 'n. 行为；举止', example: 'His behaviour was unacceptable.', level: 'junior' },
  { id: 55, word: 'believe', phonetic: '/bɪˈliːv/', meaning: 'v. 相信；认为', example: 'I believe you are right.', level: 'junior' },
  { id: 56, word: 'benefit', phonetic: '/ˈbenɪfɪt/', meaning: 'n. 利益；好处 v. 有益于', example: 'Exercise benefits your health.', level: 'junior' },
  { id: 57, word: 'beyond', phonetic: '/bɪˈjɒnd/', meaning: 'prep. 超出；在...之外', example: 'The village is beyond the mountain.', level: 'junior' },
  { id: 58, word: 'blame', phonetic: '/bleɪm/', meaning: 'v. 责备 n. 责任', example: "Don't blame others for your mistakes.", level: 'junior' },
  { id: 59, word: 'bother', phonetic: '/ˈbɒðər/', meaning: 'v. 打扰；烦恼', example: "Sorry to bother you.", level: 'junior' },
  { id: 60, word: 'brief', phonetic: '/briːf/', meaning: 'adj. 简短的；简洁的', example: 'Give me a brief summary.', level: 'junior' },

  // === 小学 (primary) ===
  { id: 61, word: 'apple', phonetic: '/ˈæpl/', meaning: 'n. 苹果', example: 'I eat an apple every day.', level: 'primary' },
  { id: 62, word: 'beautiful', phonetic: '/ˈbjuːtɪfl/', meaning: 'adj. 美丽的', example: 'The flower is beautiful.', level: 'primary' },
  { id: 63, word: 'birthday', phonetic: '/ˈbɜːrθdeɪ/', meaning: 'n. 生日', example: 'Happy birthday to you!', level: 'primary' },
  { id: 64, word: 'breakfast', phonetic: '/ˈbrekfəst/', meaning: 'n. 早餐', example: 'I have breakfast at 7 am.', level: 'primary' },
  { id: 65, word: 'brother', phonetic: '/ˈbrʌðər/', meaning: 'n. 兄弟', example: 'My brother is tall.', level: 'primary' },
  { id: 66, word: 'careful', phonetic: '/ˈkerfl/', meaning: 'adj. 小心的', example: 'Be careful when crossing the road.', level: 'primary' },
  { id: 67, word: 'children', phonetic: '/ˈtʃɪldrən/', meaning: 'n. 孩子们', example: 'The children are playing.', level: 'primary' },
  { id: 68, word: 'cloudy', phonetic: '/ˈklaʊdi/', meaning: 'adj. 多云的', example: 'It is cloudy today.', level: 'primary' },
  { id: 69, word: 'collect', phonetic: '/kəˈlekt/', meaning: 'v. 收集', example: 'She collects stamps.', level: 'primary' },
  { id: 70, word: 'comfortable', phonetic: '/ˈkʌmftəbl/', meaning: 'adj. 舒适的', example: 'This sofa is very comfortable.', level: 'primary' },
  { id: 71, word: 'competition', phonetic: '/ˌkɒmpəˈtɪʃn/', meaning: 'n. 比赛；竞赛', example: 'He won the competition.', level: 'primary' },
  { id: 72, word: 'consider', phonetic: '/kənˈsɪdər/', meaning: 'v. 考虑', example: 'Please consider my suggestion.', level: 'primary' },
  { id: 73, word: 'continue', phonetic: '/kənˈtɪnjuː/', meaning: 'v. 继续', example: 'Please continue reading.', level: 'primary' },
  { id: 74, word: 'correct', phonetic: '/kəˈrekt/', meaning: 'adj. 正确的 v. 改正', example: 'Your answer is correct.', level: 'primary' },
  { id: 75, word: 'country', phonetic: '/ˈkʌntri/', meaning: 'n. 国家；乡村', example: 'China is a large country.', level: 'primary' },
  { id: 76, word: 'dangerous', phonetic: '/ˈdeɪndʒərəs/', meaning: 'adj. 危险的', example: "It's dangerous to swim here.", level: 'primary' },
  { id: 77, word: 'decide', phonetic: '/dɪˈsaɪd/', meaning: 'v. 决定', example: 'I decided to go home.', level: 'primary' },
  { id: 78, word: 'delicious', phonetic: '/dɪˈlɪʃəs/', meaning: 'adj. 美味的', example: 'The cake is delicious.', level: 'primary' },
  { id: 79, word: 'different', phonetic: '/ˈdɪfrənt/', meaning: 'adj. 不同的', example: 'They are different from each other.', level: 'primary' },
  { id: 80, word: 'difficult', phonetic: '/ˈdɪfɪkəlt/', meaning: 'adj. 困难的', example: 'The exam was very difficult.', level: 'primary' },

  // === 更多高考高频补充 ===
  { id: 81, word: 'circumstance', phonetic: '/ˈsɜːrkəmstæns/', meaning: 'n. 环境；情况', example: 'Under no circumstances should you give up.', level: 'gaokao' },
  { id: 82, word: 'climate', phonetic: '/ˈklaɪmət/', meaning: 'n. 气候', example: 'Climate change is a global issue.', level: 'gaokao' },
  { id: 83, word: 'commitment', phonetic: '/kəˈmɪtmənt/', meaning: 'n. 承诺；投入', example: 'He made a commitment to improve.', level: 'gaokao' },
  { id: 84, word: 'communicate', phonetic: '/kəˈmjuːnɪkeɪt/', meaning: 'v. 交流；沟通', example: 'We communicate by email.', level: 'gaokao' },
  { id: 85, word: 'community', phonetic: '/kəˈmjuːnəti/', meaning: 'n. 社区；团体', example: 'The local community organized an event.', level: 'gaokao' },
  { id: 86, word: 'companion', phonetic: '/kəmˈpæniən/', meaning: 'n. 同伴；伙伴', example: 'Dogs are loyal companions.', level: 'gaokao' },
  { id: 87, word: 'compare', phonetic: '/kəmˈper/', meaning: 'v. 比较；对比', example: 'Compare this with that one.', level: 'gaokao' },
  { id: 88, word: 'compensate', phonetic: '/ˈkɒmpenseɪt/', meaning: 'v. 补偿；赔偿', example: 'The company compensated the customers.', level: 'gaokao' },
  { id: 89, word: 'competent', phonetic: '/ˈkɒmpɪtənt/', meaning: 'adj. 有能力的；胜任的', example: 'She is a competent teacher.', level: 'gaokao' },
  { id: 90, word: 'complex', phonetic: '/ˈkɒmpleks/', meaning: 'adj. 复杂的 n. 综合体', example: 'This is a complex problem.', level: 'gaokao' },
  { id: 91, word: 'compose', phonetic: '/kəmˈpoʊz/', meaning: 'v. 组成；作曲', example: 'The team is composed of five members.', level: 'gaokao' },
  { id: 92, word: 'comprehension', phonetic: '/ˌkɒmprɪˈhenʃn/', meaning: 'n. 理解力；阅读理解', example: 'Reading comprehension is important.', level: 'gaokao' },
  { id: 93, word: 'concentrate', phonetic: '/ˈkɒnsntreɪt/', meaning: 'v. 集中；专注', example: 'Concentrate on your study.', level: 'gaokao' },
  { id: 94, word: 'concern', phonetic: '/kənˈsɜːrn/', meaning: 'v. 涉及；使担忧 n. 关心', example: 'This matter concerns all of us.', level: 'gaokao' },
  { id: 95, word: 'conclude', phonetic: '/kənˈkluːd/', meaning: 'v. 得出结论；结束', example: 'He concluded that it was true.', level: 'gaokao' },
  { id: 96, word: 'confident', phonetic: '/ˈkɒnfɪdənt/', meaning: 'adj. 自信的；确信的', example: 'She is confident of success.', level: 'gaokao' },
  { id: 97, word: 'confirm', phonetic: '/kənˈfɜːrm/', meaning: 'v. 确认；证实', example: 'Please confirm your reservation.', level: 'gaokao' },
  { id: 98, word: 'conflict', phonetic: '/ˈkɒnflɪkt/', meaning: 'n. 冲突；矛盾 v. 冲突', example: 'There is a conflict between them.', level: 'gaokao' },
  { id: 99, word: 'confuse', phonetic: '/kənˈfjuːz/', meaning: 'v. 使困惑；混淆', example: "Don't confuse me with too many details.", level: 'gaokao' },
  { id: 100, word: 'conscious', phonetic: '/ˈkɒnʃəs/', meaning: 'adj. 有意识的；清醒的', example: 'She was conscious of being watched.', level: 'gaokao' },

  // === 雅思核心 (ielts) ===
  { id: 101, word: 'adequate', phonetic: '/ˈædɪkwət/', meaning: 'adj. 充足的；适当的', example: 'The water supply is adequate.', level: 'ielts' },
  { id: 102, word: 'allocate', phonetic: '/ˈæləkeɪt/', meaning: 'v. 分配；拨给', example: 'Resources were allocated fairly.', level: 'ielts' },
  { id: 103, word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', meaning: 'v. 预料；期望', example: 'We anticipate further growth.', level: 'ielts' },
  { id: 104, word: 'approximate', phonetic: '/əˈprɒksɪmət/', meaning: 'adj. 大约的 v. 接近', example: 'The approximate cost is $500.', level: 'ielts' },
  { id: 105, word: 'arbitrary', phonetic: '/ˈɑːrbɪtreri/', meaning: 'adj. 任意的；武断的', example: 'The decision seemed arbitrary.', level: 'ielts' },
  { id: 106, word: 'coherent', phonetic: '/koʊˈhɪrənt/', meaning: 'adj. 连贯的；一致的', example: 'She gave a coherent argument.', level: 'ielts' },
  { id: 107, word: 'comprehensive', phonetic: '/ˌkɒmprɪˈhensɪv/', meaning: 'adj. 综合的；全面的', example: 'The report is comprehensive.', level: 'ielts' },
  { id: 108, word: 'contemporary', phonetic: '/kənˈtempəreri/', meaning: 'adj. 当代的；同时代的', example: 'Contemporary art is popular.', level: 'ielts' },
  { id: 109, word: 'controversial', phonetic: '/ˌkɒntrəˈvɜːrʃl/', meaning: 'adj. 有争议的', example: 'The topic is controversial.', level: 'ielts' },
  { id: 110, word: 'crucial', phonetic: '/ˈkruːʃl/', meaning: 'adj. 至关重要的', example: 'Education is crucial for development.', level: 'ielts' },
  { id: 111, word: 'deteriorate', phonetic: '/dɪˈtɪriəreɪt/', meaning: 'v. 恶化；变坏', example: 'His health deteriorated rapidly.', level: 'ielts' },
  { id: 112, word: 'dilemma', phonetic: '/dɪˈlemə/', meaning: 'n. 困境；两难', example: 'She faced a moral dilemma.', level: 'ielts' },
  { id: 113, word: 'diminish', phonetic: '/dɪˈmɪnɪʃ/', meaning: 'v. 减少；缩小', example: 'The pain began to diminish.', level: 'ielts' },
  { id: 114, word: 'elaborate', phonetic: '/ɪˈlæbərət/', meaning: 'adj. 精心制作的 v. 详尽阐述', example: 'Could you elaborate on that point?', level: 'ielts' },
  { id: 115, word: 'eliminate', phonetic: '/ɪˈlɪmɪneɪt/', meaning: 'v. 消除；淘汰', example: 'We must eliminate waste.', level: 'ielts' },
  { id: 116, word: 'embrace', phonetic: '/ɪmˈbreɪs/', meaning: 'v. 拥抱；欣然接受', example: 'She embraced the new technology.', level: 'ielts' },
  { id: 117, word: 'emphasize', phonetic: '/ˈemfəsaɪz/', meaning: 'v. 强调；着重', example: 'He emphasized the importance of teamwork.', level: 'ielts' },
  { id: 118, word: 'enhance', phonetic: '/ɪnˈhæns/', meaning: 'v. 提高；增强', example: 'Technology can enhance learning.', level: 'ielts' },
  { id: 119, word: 'enormous', phonetic: '/ɪˈnɔːrməs/', meaning: 'adj. 巨大的', example: 'The project requires enormous effort.', level: 'ielts' },
  { id: 120, word: 'erode', phonetic: '/ɪˈroʊd/', meaning: 'v. 侵蚀；逐渐破坏', example: 'Wind and rain eroded the rocks.', level: 'ielts' },
  { id: 121, word: 'feasible', phonetic: '/ˈfiːzəbl/', meaning: 'adj. 可行的', example: 'The plan is economically feasible.', level: 'ielts' },
  { id: 122, word: 'fluctuate', phonetic: '/ˈflʌktʃueɪt/', meaning: 'v. 波动；变动', example: 'Prices fluctuate with demand.', level: 'ielts' },
  { id: 123, word: 'fundamental', phonetic: '/ˌfʌndəˈmentl/', meaning: 'adj. 基本的；根本的', example: 'This is a fundamental principle.', level: 'ielts' },
  { id: 124, word: 'hierarchy', phonetic: '/ˈhaɪərɑːrki/', meaning: 'n. 等级制度；层级', example: 'The company has a strict hierarchy.', level: 'ielts' },
  { id: 125, word: 'hypothesis', phonetic: '/haɪˈpɒθəsɪs/', meaning: 'n. 假设；假说', example: 'The hypothesis was tested.', level: 'ielts' },
  { id: 126, word: 'implement', phonetic: '/ˈɪmplɪment/', meaning: 'v. 实施；执行', example: 'The government implemented new policies.', level: 'ielts' },
  { id: 127, word: 'implication', phonetic: '/ˌɪmplɪˈkeɪʃn/', meaning: 'n. 含义；暗示；影响', example: 'The implications are significant.', level: 'ielts' },
  { id: 128, word: 'indigenous', phonetic: '/ɪnˈdɪdʒənəs/', meaning: 'adj. 本土的；土著的', example: 'Indigenous cultures are diverse.', level: 'ielts' },
  { id: 129, word: 'inevitable', phonetic: '/ɪnˈevɪtəbl/', meaning: 'adj. 不可避免的', example: 'Change is inevitable.', level: 'ielts' },
  { id: 130, word: 'infrastructure', phonetic: '/ˈɪnfrəstrʌktʃər/', meaning: 'n. 基础设施', example: 'The city needs better infrastructure.', level: 'ielts' },
  { id: 131, word: 'inherent', phonetic: '/ɪnˈhɪrənt/', meaning: 'adj. 固有的；内在的', example: 'Risk is inherent in business.', level: 'ielts' },
  { id: 132, word: 'integrate', phonetic: '/ˈɪntɪɡreɪt/', meaning: 'v. 整合；融合', example: 'They integrated technology into teaching.', level: 'ielts' },
  { id: 133, word: 'legitimate', phonetic: '/lɪˈdʒɪtɪmət/', meaning: 'adj. 合法的；正当的', example: 'That is a legitimate concern.', level: 'ielts' },
  { id: 134, word: 'mechanism', phonetic: '/ˈmekənɪzəm/', meaning: 'n. 机制；机械装置', example: 'The mechanism of action is unclear.', level: 'ielts' },
  { id: 135, word: 'predominant', phonetic: '/prɪˈdɒmɪnənt/', meaning: 'adj. 主要的；占优势的', example: 'English is the predominant language.', level: 'ielts' },
  { id: 136, word: 'subsequent', phonetic: '/ˈsʌbsɪkwənt/', meaning: 'adj. 随后的；后来的', example: 'Subsequent events proved him right.', level: 'ielts' },
  { id: 137, word: 'supplement', phonetic: '/ˈsʌplɪment/', meaning: 'n. 补充物 v. 补充', example: 'Vitamin supplements are popular.', level: 'ielts' },
  { id: 138, word: 'sustainable', phonetic: '/səˈsteɪnəbl/', meaning: 'adj. 可持续的', example: 'Sustainable development is essential.', level: 'ielts' },
  { id: 139, word: 'trigger', phonetic: '/ˈtrɪɡər/', meaning: 'v. 触发；引起 n. 触发器', example: 'The event triggered a debate.', level: 'ielts' },
  { id: 140, word: 'vulnerable', phonetic: '/ˈvʌlnərəbl/', meaning: 'adj. 脆弱的；易受伤的', example: 'Children are especially vulnerable.', level: 'ielts' },

  // === 托福核心 (toefl) ===
  { id: 141, word: 'abstract', phonetic: '/ˈæbstrækt/', meaning: 'adj. 抽象的 n. 摘要', example: 'Abstract thinking is important in philosophy.', level: 'toefl' },
  { id: 142, word: 'accumulate', phonetic: '/əˈkjuːmjəleɪt/', meaning: 'v. 积累；积聚', example: 'Dust accumulated on the shelf.', level: 'toefl' },
  { id: 143, word: 'ambiguous', phonetic: '/æmˈbɪɡjuəs/', meaning: 'adj. 模棱两可的', example: 'The statement was ambiguous.', level: 'toefl' },
  { id: 144, word: 'analogy', phonetic: '/əˈnælədʒi/', meaning: 'n. 类比；类似', example: 'He drew an analogy between the brain and a computer.', level: 'toefl' },
  { id: 145, word: 'apparatus', phonetic: '/ˌæpəˈrætəs/', meaning: 'n. 器械；装置', example: 'Laboratory apparatus must be handled carefully.', level: 'toefl' },
  { id: 146, word: 'attribute', phonetic: '/əˈtrɪbjuːt/', meaning: 'v. 归因于 n. 属性', example: 'She attributed her success to hard work.', level: 'toefl' },
  { id: 147, word: 'catastrophe', phonetic: '/kəˈtæstrəfi/', meaning: 'n. 灾难；大祸', example: 'The earthquake was a catastrophe.', level: 'toefl' },
  { id: 148, word: 'chronic', phonetic: '/ˈkrɒnɪk/', meaning: 'adj. 慢性的；长期的', example: 'He suffers from chronic pain.', level: 'toefl' },
  { id: 149, word: 'cognitive', phonetic: '/ˈkɒɡnɪtɪv/', meaning: 'adj. 认知的', example: 'Cognitive development occurs in stages.', level: 'toefl' },
  { id: 150, word: 'collaborate', phonetic: '/kəˈlæbəreɪt/', meaning: 'v. 合作；协作', example: 'Scientists collaborate across borders.', level: 'toefl' },
  { id: 151, word: 'compatible', phonetic: '/kəmˈpætəbl/', meaning: 'adj. 兼容的；相容的', example: 'The software is compatible with most systems.', level: 'toefl' },
  { id: 152, word: 'compel', phonetic: '/kəmˈpel/', meaning: 'v. 强迫；迫使', example: 'The evidence compelled a new investigation.', level: 'toefl' },
  { id: 153, word: 'constitute', phonetic: '/ˈkɒnstɪtjuːt/', meaning: 'v. 构成；组成', example: 'Women constitute half the population.', level: 'toefl' },
  { id: 154, word: 'contemplate', phonetic: '/ˈkɒntəmpleɪt/', meaning: 'v. 沉思；考虑', example: 'She contemplated her future.', level: 'toefl' },
  { id: 155, word: 'contradict', phonetic: '/ˌkɒntrəˈdɪkt/', meaning: 'v. 反驳；与...矛盾', example: 'The evidence contradicts his theory.', level: 'toefl' },
  { id: 156, word: 'convey', phonetic: '/kənˈveɪ/', meaning: 'v. 传达；运输', example: 'Words cannot convey my gratitude.', level: 'toefl' },
  { id: 157, word: 'correlation', phonetic: '/ˌkɒrəˈleɪʃn/', meaning: 'n. 相关性；关联', example: 'There is a correlation between exercise and health.', level: 'toefl' },
  { id: 158, word: 'credible', phonetic: '/ˈkredɪbl/', meaning: 'adj. 可信的；可靠的', example: 'Is the witness credible?', level: 'toefl' },
  { id: 159, word: 'denounce', phonetic: '/dɪˈnaʊns/', meaning: 'v. 谴责；告发', example: 'The leader denounced violence.', level: 'toefl' },
  { id: 160, word: 'depict', phonetic: '/dɪˈpɪkt/', meaning: 'v. 描绘；描述', example: 'The painting depicts a rural scene.', level: 'toefl' },
  { id: 161, word: 'derive', phonetic: '/dɪˈraɪv/', meaning: 'v. 源自；获得', example: 'The word derives from Latin.', level: 'toefl' },
  { id: 162, word: 'displace', phonetic: '/dɪsˈpleɪs/', meaning: 'v. 取代；迫使离开', example: 'Machines displaced many workers.', level: 'toefl' },
  { id: 163, word: 'drought', phonetic: '/draʊt/', meaning: 'n. 干旱', example: 'The drought lasted three years.', level: 'toefl' },
  { id: 164, word: 'empirical', phonetic: '/ɪmˈpɪrɪkl/', meaning: 'adj. 经验的；实证的', example: 'Empirical evidence supports the claim.', level: 'toefl' },
  { id: 165, word: 'encompass', phonetic: '/ɪnˈkʌmpəs/', meaning: 'v. 包含；涵盖', example: 'The course encompasses several topics.', level: 'toefl' },
  { id: 166, word: 'endeavor', phonetic: '/ɪnˈdevər/', meaning: 'n. 努力 v. 努力尝试', example: 'Scientific endeavor has improved our lives.', level: 'toefl' },
  { id: 167, word: 'erratic', phonetic: '/ɪˈrætɪk/', meaning: 'adj. 不稳定的；反复无常的', example: 'His behavior was erratic.', level: 'toefl' },
  { id: 168, word: 'excerpt', phonetic: '/ˈeksɜːrpt/', meaning: 'n. 摘录；片段', example: 'Read this excerpt from the novel.', level: 'toefl' },
  { id: 169, word: 'exploit', phonetic: '/ɪkˈsplɔɪt/', meaning: 'v. 开发；利用；剥削', example: 'We must exploit renewable energy.', level: 'toefl' },
  { id: 170, word: 'fossil', phonetic: '/ˈfɒsl/', meaning: 'n. 化石', example: 'Fossils reveal the history of life.', level: 'toefl' },
  { id: 171, word: 'habitual', phonetic: '/həˈbɪtʃuəl/', meaning: 'adj. 习惯性的', example: 'He is a habitual reader.', level: 'toefl' },
  { id: 172, word: 'hinder', phonetic: '/ˈhɪndər/', meaning: 'v. 阻碍；妨碍', example: 'Lack of funds hindered the project.', level: 'toefl' },
  { id: 173, word: 'homogeneous', phonetic: '/ˌhɒməˈdʒiːniəs/', meaning: 'adj. 同质的；均匀的', example: 'The mixture is homogeneous.', level: 'toefl' },
  { id: 174, word: 'impose', phonetic: '/ɪmˈpoʊz/', meaning: 'v. 强加；征收', example: 'The government imposed a new tax.', level: 'toefl' },
  { id: 175, word: 'incentive', phonetic: '/ɪnˈsentɪv/', meaning: 'n. 激励；刺激', example: 'Financial incentives attract workers.', level: 'toefl' },
  { id: 176, word: 'manifest', phonetic: '/ˈmænɪfest/', meaning: 'adj. 明显的 v. 表明', example: 'Her talent was manifest from childhood.', level: 'toefl' },
  { id: 177, word: 'peripheral', phonetic: '/pəˈrɪfərəl/', meaning: 'adj. 外围的；次要的', example: 'Peripheral issues distracted the team.', level: 'toefl' },
  { id: 178, word: 'phenomenon', phonetic: '/fɪˈnɒmɪnən/', meaning: 'n. 现象', example: 'Climate change is a global phenomenon.', level: 'toefl' },
  { id: 179, word: 'prevail', phonetic: '/prɪˈveɪl/', meaning: 'v. 盛行；占优势', example: 'Justice will prevail.', level: 'toefl' },
  { id: 180, word: 'spectrum', phonetic: '/ˈspektrəm/', meaning: 'n. 光谱；范围', example: 'The issue covers a wide spectrum of opinions.', level: 'toefl' },
]

export function getWords(): Word[] {
  return wordsData
}

export function getWordsByLevel(level: WordLevel): Word[] {
  return wordsData.filter(w => w.level === level)
}

export function getWordById(id: number): Word | undefined {
  return wordsData.find(w => w.id === id)
}

/** 词库数据审计 */
export interface WordDatasetAudit {
  total: number
  byLevel: Record<string, number>
  duplicateIdCount: number
  emptyFieldCount: number
}

export function getWordDatasetAudit(): WordDatasetAudit {
  const byLevel: Record<string, number> = {}
  const idSet = new Set<number>()
  let duplicates = 0
  let emptyFields = 0

  for (const w of wordsData) {
    if (idSet.has(w.id)) duplicates++
    idSet.add(w.id)
    byLevel[w.level] = (byLevel[w.level] || 0) + 1
    if (!w.word.trim() || !w.meaning.trim() || !w.phonetic.trim() || !w.example.trim()) emptyFields++
  }

  return { total: wordsData.length, byLevel, duplicateIdCount: duplicates, emptyFieldCount: emptyFields }
}

/** 每日一词 - 基于日期确定性选取 */
export function getDailyWord(): Word {
  const today = new Date()
  const dayIndex = (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) % wordsData.length
  return wordsData[dayIndex]
}
