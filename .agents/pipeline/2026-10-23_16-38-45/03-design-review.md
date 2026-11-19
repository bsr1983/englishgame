# 设计评审

## Findings

1. **HIGH — quiz 题型契约没有在类型层闭合（`02-design.md`「数据、题库与公共边界」及 `src/types/index.ts` 约束）。** 设计要求 quiz snapshot/`generateQuestions()` 只允许 `en2cn | cn2en`，但只说“题型只允许”而没有规定如何处理现有 `QuestionType = 'en2cn' | 'cn2en' | 'spell'`。如果实现者仅修改运行时随机选择，`QuizQuestion.type` 仍可接受 `spell`，`createQuestion()`/快照校验也可能继续保留第三种分支，无法由 TypeScript 阻止回归。
   **Concrete fix:** 明确执行：把 `QuestionType` 改为 `type QuizQuestionType = 'en2cn' | 'cn2en'`，让 `QuizQuestion.type` 使用该类型；删除 quiz 的 `spell` 分支。若其他代码确实需要拼写类型，另建 `SpellQuestionType`，不得复用 `QuizQuestion`。增加运行时校验：snapshot 中出现 `spell` 直接丢弃并重新开始。

2. **HIGH — session 持久化的公共 API、快照优先级和故障恢复协议未定义，无法保证“唯一 storage 边界”和刷新一致性（`02-design.md`「持久化边界与状态合并」「Session snapshot、刷新和离开生命周期」）。** 设计只列出三个 key 和字段清单，没有定义页面如何读写、版本不匹配如何处理、URL 参数与 snapshot 不匹配时哪个优先，也没有定义写入失败后页面如何避免内存状态与结算结果重复提交。若实现者直接在页面调用 `uni.getStorageSync`，会违反设计的 db 唯一边界；不同页面也可能对 `status`、TTL 和非法字段作出不同判断。
   **Concrete fix:** 在设计中固定以下接口及规则，并要求三页只能调用这些接口：
   ```ts
   type SessionKind = 'quiz' | 'spell' | 'grammar'
   getSession(kind: SessionKind): SessionSnapshot | null
   saveSession(kind: SessionKind, snapshot: SessionSnapshot): boolean
   removeSession(kind: SessionKind): boolean
   abandonSession(kind: SessionKind): boolean
   ```
   每个 snapshot 必须含 `version: 1`、`modeKey`（quiz 为 `levelId`，spell 为固定 `spell`，grammar 为 `grammarLevel:difficulty:wrongOnly`）和 `status`；先校验 URL/模式，再仅恢复完全匹配的 snapshot，冲突时删除 snapshot 并新建；`finish` 必须由单次 token/`isFinishing` 守卫完成写结果、标记 finished、清理 snapshot 的顺序，任何一步失败都显示“本轮可能未保存”而不再次导航。

3. **HIGH — 动态语法关卡在“全部题目被审计淘汰”时没有可行的零关卡规则（`02-design.md`「语法题只使用 verifiedGrammarData」「结果参数与路由错误状态」）。** 设计令 `getGrammarTotalLevels()` 由 verified 标签动态生成，同时要求 URL level 在 `1..getGrammarTotalLevels()`，但没有定义 total 为 0 时地图、推荐关卡、解锁推进和 `currentLevel` 的行为。现有地图会把 `MAX_LEVELS = 0` 与默认 `currentLevel = 1` 混用；空数据场景可能显示第 1 关、构造非法链接或在 `Math.min(..., totalLevels)` 后得到 0，违反进度范围和“可理解空状态”要求。
   **Concrete fix:** 固定 `totalLevels === 0` 为数据不可用状态：地图不渲染关卡/开始按钮，只显示“暂无可用语法题”和“返回首页/重试”；grammar 页面任何入口均拒绝；不写 progress、last result 或 streak。所有 `currentLevel` normalize 函数先处理 `totalLevels === 0`，否则严格 clamp 到 `1..totalLevels`，并把该分支加入手工验证矩阵。

4. **HIGH — APK 前置条件与选定的 HBuilderX 云打包路线相互矛盾（`02-design.md`「技术栈与修改边界」「构建脚本、APK 检查与文档」）。** 设计明确不新增 Android/Gradle 工程、使用 HBuilderX 原生 App 云打包，却又要求“没有 Android SDK、Gradle 或原生工程时记录真实阻塞”。云打包通常依赖 HBuilderX、DCloud 登录/网络和云端服务，并不以本地 Android SDK/Gradle/原生工程为前置；按当前文字实现会在本地没有 SDK/Gradle 时错误报告阻塞，或反过来把 HBuilderX 打开误报成 APK 生成，无法满足“真实产物才宣称”的要求。
   **Concrete fix:** 二选一并写死：本轮选择云打包时，脚本只检查 Node 依赖、HBuilderX 可执行文件和可用云打包入口，报告明确“本地 SDK/Gradle/原生工程不需要”；APK 生成前置条件是 HBuilderX 云打包成功且用户下载文件。或者改为本地 Gradle 路线并提供原生工程、SDK/Gradle 检查和产物路径。不能同时采用两套前置条件。`check-apk.sh` 只在发现非空实际 `.apk` 后报告 APK 已生成。

5. **MEDIUM — Android 返回拦截缺少 `onBackPress` 的返回值和导航时序契约（`02-design.md`「Session snapshot、刷新和离开生命周期」）。** 设计要求三页注册 `onBackPress`，但没有说明回调必须消费系统返回事件、显式退出和系统返回是否共享同一函数，也没有说明 cleanup 后返回入口使用 `navigateBack` 还是 tabBar 跳转。若回调不返回 `true`，uni-app 可能先执行默认返回，再执行清理或触发重复生命周期；计时器、pending timeout 和 snapshot 可能竞争写入。
   **Concrete fix:** 明确固定模式：
   ```ts
   function leaveSession() {
     if (leaving.value) return
     leaving.value = true
     stopTimers(); token++
     removeSession(kind)
     void uni.switchTab({ url: entryUrl, fail: showNavigationError })
   }
   onBackPress(() => { leaveSession(); return true })
   ```
   显式按钮只调用同一个 `leaveSession()`；`onUnmounted` 只能停止计时器，不再删除 active snapshot。对非 tabBar 入口指定唯一返回 URL，并规定 `leaving` 防止双击/双返回。

6. **MEDIUM — grammar 结果 query 的精确字段没有落成可执行契约（`02-design.md`「结果参数与路由错误状态」与「语法闯关」）。** 结果字段矩阵要求 grammar 必须有 `difficulty` 和 `wrongOnly`，并禁止 `difficulty=wrong`；但语法流程只写“传递完整结果参数”，没有给出 URL 模板、`wrongOnly` 的编码或结果页如何保留所选模式。现有实现恰好把错题模式编码成 `difficulty=wrong`，因此“完整参数”很容易被实现成当前错误契约，导致 parser 拒绝或结果展示与实际练习不一致。
   **Concrete fix:** 写出唯一模板并禁止其他形式：
   ```text
   /pages/result/index?mode=grammar&grammarLevel={1..N}&correct={int}&total={int>=1}&stars={0..3}&score={0..total*10}&difficulty={mixed|easy|medium|hard}&wrongOnly={0|1}
   ```
   parser 只接受上述枚举；`wrongOnly=1` 不改变 `difficulty`；缺字段按 grammar 错误页返回语法地图。quiz 模板也明确 `mode=quiz`，并要求 parser 拒绝/忽略 `score`。

7. **MEDIUM — 导航失败处理只描述了结果，没有规定统一实现方式和回退状态（`02-design.md`「结果参数与路由错误状态」「路由刷新、响应式与安全区域」）。** 设计要求“所有导航调用失败”时记录日志并展示提示，但没有定义 uni API 的 `success/fail/complete` 回调或 Promise 处理，也没有覆盖 `switchTab`、`redirectTo`、`navigateTo` 的差异。现有页面全部直接调用这些 API，若实现者只在部分调用加 `catch`，核心流程仍可能静默失败或在失败后保留“已完成”状态。
   **Concrete fix:** 定义一个不引入依赖的 `src/utils/navigation.ts`：`safeNavigateTo(url)`, `safeRedirectTo(url)`, `safeSwitchTab(url)`，统一用 `fail` 回调记录脱敏错误并返回 `false`，成功返回 `true`；调用方只有在返回成功后才离开当前状态，失败时保持当前稳定页并显示一次“暂时无法打开，请返回首页”。在设计的验证步骤中逐项覆盖非法 level、非法 result mode 和人为导航失败。

## Verified Assumptions

- 项目确实是 uni-app + Vue 3 + TypeScript；`package.json` 已有 `build:app`、`build:h5` 和 `build:apk`，但没有 lint/test 脚本。
- `src/pages.json` 第一页是 `/pages/home/index`，home 和 levels 是 tabBar 页面；其他核心页面使用普通页面导航。
- 当前 `src/utils/db.ts` 直接调用 `uni.getStorageSync`/`setStorageSync`，读取 JSON 没有 try/catch 或 schema 校验，且 `initDB()` 的单个 storage 异常可以阻断启动。
- 当前 `src/data/words.ts` 的静态词库实际延伸到 ID 780；`getDailyWord()` 返回类型是 `Word`，直接对 `wordsData.length` 取模，空数组时不能安全返回空状态。
- 当前 `src/utils/quiz.ts` 的 `QuestionType` 运行时仍包含 `spell` 分支；`generateQuestions()` 不校验正整数 ID、缺失字段或选项中的正确答案，`calculateStars()` 对 total 为 0 没有保护。
- 当前 `src/data/grammar.ts` 已有内部 `verifiedGrammarData` 和审计逻辑，但 `pickGrammarQuestionsForLevel()` 会把 focus tag 之外的题混入，不满足设计拟采用的严格 focus-tag 规则；`pickGrammarWrongQuestions()` 当前没有 difficulty 参数。
- 当前 home 的 `goToLevelCategory()` 对 tabBar 页调用 `navigateTo('/pages/levels/index?filter=...')`，与 uni-app tabBar 访问约定不一致；levels 也没有消费 pending filter 的机制。
- 当前 quiz、spell、grammar 页面都没有 session snapshot、TTL 校验或 Android `onBackPress` 离开处理；当前 quiz/spell 的定时/延迟流程也没有统一 token 守卫。
- 当前 result 页面直接对 query 使用 `Number()`，默认 mode 为 quiz，未按 mode 校验字段、范围或目标关卡；quiz 结算 URL 也没有传 `mode=quiz`。
- 仓库中未找到 Android/Gradle 工程、lockfile、ESLint 配置或测试 runner 配置；当前 `scripts/build-apk.sh` 直接执行 `npx uni build -p app`，固定检查 `/Applications/HBuilderX.app`，未检查 app 资源目录，也未检查 APK 文件。

## Unverified/Wrong Assumptions

- 设计中把“没有 Android SDK、Gradle 或原生工程”当作 HBuilderX 云打包阻塞是错误/未证实的前置判断；本仓库事实只能确认没有这些工程文件，不能据此断言云打包不可用。应按第 4 条拆分云打包与本地 Gradle 路线。
- 设计默认所有 storage key 都能被同步读写并且默认值写入不会失败；实际当前 db 未捕获 `getStorageSync`、`setStorageSync` 或 JSON 解析异常，因此该假设必须由设计规定的 safeRead/safeWrite 完整覆盖，而不能只改调用点。
- 设计把 180 词、60 道语法题、20 个语法关卡作为历史 README 数据规模来处理是过时事实：源码词库已到 780 条，语法数据源至少超过 100 个 ID，关卡数量由实际数据和 verified 标签动态决定。最终文档必须以审计返回值为准，不能继续声称固定数量。
- 设计未验证 HBuilderX `Contents/MacOS/HBuilderX` 在所有开发环境都存在，也未定义云打包登录、网络失败、用户取消打包和下载 APK 的错误文案/退出码；这些必须在 README 和分析报告中标成真实环境步骤或阻塞，不能由打开 HBuilderX 推断 APK 已生成。

**Verdict: CHANGES_REQUESTED**
