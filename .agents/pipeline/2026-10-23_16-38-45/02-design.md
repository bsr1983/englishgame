# EnglishGame Android MVP 技术设计

## 概览

本方案在现有 uni-app + Vue 3 + TypeScript 项目上做小范围、低风险的 MVP 加固，不替换路由、状态管理、UI 方向或本地数据模型。用户流程保持为：应用启动进入首页；首页/词汇 tab 进入关卡；关卡进入词汇选择题；完成后进入统一结算；首页另可进入拼写挑战和语法关卡地图。所有答题页采用“刷新恢复当前轮、明确退出放弃、完成后清理”的语义，所有不可用数据进入可退出的空/错误状态。实现阶段另行写入 `.agents/tasks/mvp-analysis.md`，记录审阅事实、分级建议、实际改动、命令结果和真实 APK 阻塞；本文件只规定实现设计。

## 技术栈与修改边界

技术栈锁定为 `@dcloudio/vite-plugin-uni`、uni-app 页面路由、Vue 3 `<script setup>`、TypeScript strict、Pinia（保持现有安装但不新增 store）、同步 `uni.getStorageSync`/`setStorageSync` 和静态 TypeScript 题库。首页和词汇关卡继续是 `src/pages.json` 中的 tabBar 页面，其余页面使用 `navigateTo`/`redirectTo`；不得用 `navigateTo` 打开 tabBar 页面。Android 仍由 HBuilderX 原生 App 云打包完成，仓库不新增 Android/Gradle 工程。

拟修改文件为：`src/App.vue`、`src/data/words.ts`、`src/data/grammar.ts`、`src/types/index.ts`（仅在需要表达 DTO/session 时）、`src/utils/db.ts`、`src/utils/quiz.ts`、`src/utils/tts.ts`、七个现有页面 `src/pages/{home,levels,quiz,result,spell,grammar,grammar-levels}/index.vue`、`package.json`、`scripts/build-apk.sh`、`README.md`，以及新增但不引入依赖的 `scripts/check-apk.sh`。不新增测试文件，不引入依赖，不修改 `pages.json` 的路由结构，不创建 worktree，不提交或推送 Git。

## 数据、题库与公共边界

`src/data/words.ts` 的 `getDailyWord(): Word | null` 先判断词库为空，非空时按现有日期算法选取并用 `?? null` 兜底。首页的 `dailyWord` 保持 `Word | null`；空值渲染“今日暂无可用单词”，不访问字段。分级列表只显示实际有词的级别；全部为空时显示“暂无可用词库”和返回/重试入口，不能生成空关卡或启动答题。

词汇 quiz 与独立 spell 页面明确分离：`generateQuestions()` 和 quiz session 的题型只允许 `en2cn | cn2en`，不再把 `spell` 放入 quiz snapshot；拼写只通过 `/pages/spell/index` 的文本输入、超时和独立结果卡处理。`generateQuestions(wordIds)` 只接受正整数 ID，过滤不存在的单词及缺失必填字段；选择题的正确答案必须非空且出现在 options，选项不足时使用真实可用选项，不补造答案。题目列表为空时由页面显示空状态和返回关卡按钮。

`calculateStars(correct, total)` 先把输入规范化为有限非负整数；`total <= 0` 返回 0；`correct` clamp 到 `0..total` 后按既有 50%/70%/90% 阈值计算，永不产生 NaN、Infinity、负数或超过 3 星。进度条用已作答数/总题数，并在总数为 0 时显示 0%。

语法题只使用 `verifiedGrammarData`。普通语法 session 的目标题数为最多 10 题：只从当前语法关卡对应的 focus tag 和所选难度取题，`mixed` 表示该 tag 的全部难度；不足 10 题使用该集合的全部题目，允许少于 10 题；集合为 0 才进入空状态，禁止静默跨关卡或跨难度回退。`pickGrammarQuestionsForLevel()` 应据此返回 focus tag 集合，而不是把其他 tag 混入。只刷错题是明确的独立来源：从 verified 错题 ID 中取题，并按用户当前所选 difficulty 过滤（`mixed` 不过滤）；它不再伪装成 `difficulty=wrong`，无匹配题目时进入空状态。`pickGrammarWrongQuestions(count, wrongInfo, difficulty)` 扩展 API，按错误次数、最近错误时间排序。

题库审计继续在数据模块内完成：题目 ID 重复、答案不在 options、必填字段为空或 verified=false 的项不得进入游戏。构建和报告使用审计返回的实际数量；README 不再硬编码过时的 180/60/20，改为当前数据审计数量和“语法关卡由 verified 标签动态生成”。

## 持久化边界与状态合并

`src/utils/db.ts` 是唯一 storage 访问边界。增加内部 `safeRead<T>(key, fallback, validator): T`、`safeWrite(key, value): boolean`、`safeRemove(key): boolean`：读取捕获 get、JSON 解析和 validator 异常，支持字符串 JSON 和运行时已解析对象；写入先序列化再捕获 set 异常；删除同样返回布尔值。失败只写开发日志中的 key 和错误类别，不输出原始内容、堆栈、内部路径或用户提示中的敏感信息。`initDB()` 对每个 key 独立初始化，单个 key 损坏不能阻止 `onLaunch` 完成；默认值修复失败也只记录日志。

现有业务 API 全部改为经过安全边界，至少校验以下结构：`user_progress` 的 levelId 为正整数、stars 为 0..3、completed 为 boolean、bestScore 为非负有限整数；`word_memory` 的 wordId、stage 枚举、计数和时间戳合法；grammar/vocab wrong record 的 ID、正整数 wrongCount、时间戳合法；grammar preference 只接受 `mixed|easy|medium|hard` 和 `0|1`；grammar progress 的 currentLevel clamp 到 `1..totalLevels`，levelStars 仅保留合法关卡和 0..3 星；last result 满足 `0 <= correct <= total`、准确率 0..100。无法校验的单项丢弃，整体无法识别时使用安全默认值。

新增 `pending_level_filter` 只用于 tabBar 跳转：`savePendingLevelFilter(filter): boolean` 写入白名单值，`consumePendingLevelFilter(): WordLevel | 'all'` 读取后立即删除，缺失或非法返回 `all`。首页分级入口先写入再 `switchTab`，levels 的 `onShow` 消费一次并刷新；不依赖对 tabBar 页的 query navigation。

进度合并由 db 层拥有：同一词汇关卡的 stars/bestScore 取 max，completed 取 OR；同一单词的 memory stage 按 `new < short < long < mastered` 取较强者，计数累加，本次合法 review 时间覆盖 next/last 时间；错误记录按 ID 累加，清除只删除指定 ID。语法进度由读取后的 normalize 结果合并星级。只有 `stars > 0` 才推进解锁：

```ts
progress.currentLevel = stars > 0
  ? Math.min(totalLevels, Math.max(progress.currentLevel, grammarLevel + 1))
  : progress.currentLevel
```

零题、零星和最后一关均不得越界。storage 写入失败是可恢复故障：当前内存流程继续，但调用方收到 false，每个 session 只显示一次“进度暂未保存，刷新可能丢失”；不得提示“已保存”。

## Session snapshot、刷新和离开生命周期

三个答题页面分别使用 `quiz_session`、`spell_session`、`grammar_session`，版本固定为 1，字段只保存恢复所需的题目 ID、进度、作答反馈和更新时间。每次合法状态转换后保存；页面刷新/App 重启时只有 URL 参数、模式参数和 snapshot 完全匹配才恢复。snapshot 的 `updatedAt` 必须是有限非负时间戳，不能晚于当前时间 5 分钟，且不能早于当前时间 24 小时；不满足即删除并新建，同时最多提示一次“本轮已重新开始”。状态为 `finished`/`abandoned` 的 snapshot 不恢复。

所有答题页在页面显式提供“退出本轮”操作，并注册 `onBackPress`：系统返回和显式退出都立即停止计时/延迟回调、递增 token、清理对应 snapshot，再返回其入口页；本 MVP 不弹确认框，避免异步确认与原生返回事件竞态，按钮和文案明确“退出将放弃本轮”。`onUnmounted` 只清理 timer/timeout，不擅自删除 active snapshot，因为刷新和页面重建必须可恢复。完成结算先写结果，再清理 snapshot；清理失败时将其标记为 abandoned，恢复校验拒绝该快照。

### 词汇 quiz

snapshot 的题型为 `en2cn | cn2en`，字段包括 `levelId`、每题 `{wordId,type,options,correctAnswer}`、`currentIndex`、`answeredCount`、`correctCount`、`lives`、`selectedAnswer`、`showFeedback`、`lastCorrect`、`wrongWordIds`、`updatedAt` 和 `status`。恢复时校验关卡仍存在、题目 ID 唯一且单词仍有必填字段，并校验 `0 <= currentIndex < questions.length`、`0 <= answeredCount <= currentIndex + 1`、`0 <= correctCount <= answeredCount`、`0 <= lives <= 3`。

点选只在当前题存在、未反馈、未完成且 option 属于当前 options 时生效；同题重复点击无效。有效点选只递增一次 answeredCount，更新正确/错误词记录和 memory，再保存 snapshot。生命归零使用唯一的 finish timeout；末题点击下一题、生命归零和 timeout 都进入同一个 `finishQuiz`，由 `isFinishing` 守卫确保只导航、写进度和更新打卡一次。生命归零时结果 total 为已作答数，正常做完时 total 为题目数；两者均 clamp correct/total。零题只显示空状态，不保存进度、不打卡、不跳结果页。正常结算 URL 固定为 `mode=quiz&levelId&correct&total&stars`，不传 score。

### 拼写挑战

snapshot 字段包括 `questionIds`、`currentIndex`、`answeredCount`、`correctCount`、`combo`、`bestCombo`、`answer`、`hintLevel`、`showFeedback`、`lastCorrect`、`remainSeconds`、`questionStartedAt`、`updatedAt` 和 `status`。题目从当前 `getWords()` 随机取最多 10 个；空词库显示“暂无可用单词”、重试和返回首页，不显示 `1 / 0`，不启动 interval、不更新统计。

每题固定 20 秒。恢复使用 `questionStartedAt` 重新计算剩余时间；已超时通过统一 `answerCurrent(token, 'timeout')` 处理一次。`submitAnswer` 对 trim 后的空输入直接提示“请输入答案”，不计分；非空答案大小写不敏感比较。`showFeedback`、`finished`、当前题和 question token 是提交与超时的共同守卫；一个 pending advance timeout（600ms）负责推进，restart、finish、leave、unmount 都清理 interval/timeout 并递增 token。每题只增加一次 answeredCount，完成只打卡一次；错误和提示规则保持现有产品语义。

### 语法闯关

snapshot 记录 `grammarLevel`、`difficulty`、`wrongOnly`、题目 ID、`currentIndex`、`answeredCount`、`correctCount`、`score`、`coins`、选择和反馈状态。URL 的 level 必须是 1..`getGrammarTotalLevels()`；difficulty 只接受四个枚举，wrongOnly 只接受 `0/1`，非法值回退到安全偏好。恢复时题目 ID 必须仍对应 verified 题，且 `score >= 0`、`0 <= coins <= 3`、作答范围合法。

restart 的选题规则严格为：普通模式调用 focus tag + difficulty；只刷错题调用错误 ID + difficulty；任一集合为空都进入空状态。空状态提供“关闭只刷错题/切换难度”“重试”和“返回语法关卡”操作；不计算星级、不写 last result、不推进解锁。题目不足 10 题仍可使用少量题目，地图文案使用“最多 10 题”，不宣称固定 10 题。选择受 `showFeedback` 守卫，提示只在有题、未反馈且 coins>0 时扣 1，不改变答题数。完成后按实际题目数计算，先按上述 `stars > 0` 规则保存语法进度，再保存 last result、更新打卡、清理 snapshot，并传递完整结果参数。

## 结果参数与路由错误状态

`src/pages/result/index.vue` 定义纯函数 `parseResultParams(options): ResultParams | null` 与 `isValidResult`，不直接把 `Number()` 结果当可信数据。输入数字必须是有限整数形式，拒绝空字符串、NaN、Infinity、小数和负数；公共约束为 `total >= 1`、`0 <= correct <= total`、`0 <= stars <= 3`。

字段矩阵固定如下，避免模式间歧义：

| mode | 必填字段 | 规则 |
|---|---|---|
| `quiz` | `mode, levelId, correct, total, stars` | levelId 为正整数；不读取、不校验、不渲染 score |
| `grammar` | `mode, grammarLevel, correct, total, stars, score, difficulty, wrongOnly` | grammarLevel 在动态关卡范围内；score 为 0..total*10；difficulty 为 mixed/easy/medium/hard；wrongOnly 为 0/1 |

语法结果同时展示所选难度和“只刷错题”状态，不能再用 `difficulty=wrong` 覆盖原难度。缺失或非法 mode 统一渲染“结算信息不可用”和唯一的“返回首页”按钮；只有 mode 已通过白名单但其他字段非法时，quiz 错误页返回词汇关卡 tab，grammar 错误页返回语法地图。有效结果的错误数为 `total-correct`，准确率为有限的 0..100 整数。

词汇下一关先用 `getLevelById(levelId + 1)` 和 `isLevelUnlocked` 验证存在/解锁，失败则返回关卡列表；0 星只重试当前关。语法继续按钮回语法地图，由地图重新验证解锁，不直接构造越界关卡。所有导航调用失败时写开发日志并显示“暂时无法打开，请返回首页”，不伪装已跳转。

## 路由刷新、响应式与安全区域

首页改用 `onShow` 刷新统计、每日词、错题、语法进度和级别数量；levels 也用 `onShow` 刷新 progress 并消费 pending filter。首页启动入口仍由 `pages.json` 第一页保证。页面目标不存在、关卡不存在或非法筛选时保持当前稳定页并提供返回入口，不产生白屏。

安全区选择“不依赖沉浸式 inset 的正常流布局”方案：不使用覆盖内容的 fixed 底部按钮或 fixed header，所有主要操作在可滚动内容流中，根容器底部至少保留 `48rpx` fallback；可额外使用 `constant(safe-area-inset-bottom)` 和 `env(safe-area-inset-bottom, 0px)` 增大 padding，但即使 App-Plus/WebView 返回 0 也不会遮挡最后一个按钮。顶部安全区由 uni-app 原生 navigationBar（`pages.json`）管理，不新增自绘固定状态栏。`App.vue` 和七个页面统一设置 `box-sizing:border-box`、`min-width:0`；题干、选项、例句、结果文案 `white-space:normal; word-break:break-word`，flex 子项允许收缩。手工以 360px Android 窄屏和手势导航区域验证：长文案换行、无横向溢出、页面可滚动到最后一个操作、底部操作不被系统区域覆盖。

## TTS 契约与错误处理

`src/utils/tts.ts` 采用 `speak(text, lang): Promise<boolean>`。输入 trim 后必须非空且不超过 200 字符，lang 仅接受 `en-US`，其他值使用安全默认。H5 的 SpeechSynthesis 构造、属性设置和 speak 调用捕获同步异常，`onend` resolve true、`onerror` resolve false；App-Plus 原生 TTS 调用失败才进入在线音频回退；在线音频的 create/src/play/onError/onEnded 均有 try/catch 和幂等 destroy，网络/播放错误 resolve false。所有失败只记录脱敏开发日志并可由页面显示一次“发音暂不可用”，不改变答题、计分或导航。页面使用 `void speak(...).then(ok => { if (!ok) ... })`，不留下未处理 Promise。

## 构建脚本、APK 检查与文档

`package.json` 增加不引入依赖的 `typecheck: "vue-tsc --noEmit"` 和 `check:apk: "bash ./scripts/check-apk.sh"`；不伪造 lint/test 脚本，报告明确记录项目未配置 lint/test。`npm run build:app` 仍是 uni App 资源构建，`npm run build:h5` 是 H5 生产构建。

`scripts/build-apk.sh` 只负责可验证的 App 资源准备和打开 HBuilderX：

1. 在根目录检查 `node_modules/.bin/uni`，缺失时输出 `npm install` 并退出 1。
2. 读取 `HBX_APP`，默认 `/Applications/HBuilderX.app`；校验 app 目录及内部可执行文件，否则输出 `HBX_APP=/path/to/HBuilderX.app npm run build:apk` 的最短修复方式并退出 1。
3. 执行 `npm run build:app`；失败退出 1，不打开 HBuilderX。
4. 检查 `unpackage/dist/app-plus` 为非空目录；失败退出 1，并明确这是 App 资源失败，不是 APK 失败。
5. 打开 HBuilderX 项目并输出“发行 → 原生App-云打包 → Android”的人工步骤。脚本成功只表示资源已准备并打开云打包入口，绝不宣称已生成 APK。

新增 `scripts/check-apk.sh` 不重新构建、不打开 HBuilderX，接受第一个参数或 `APK_DIR`（默认 `$HOME/Downloads`），只检查该目录及其直接文件中的 `*.apk`，要求文件存在且大小大于 0；找到后输出真实绝对路径并退出 0，未找到退出 2，其他参数/目录错误退出 1。退出 2 明确表示“资源可能已成功，但云打包 APK 尚未下载”，不是构建失败。README 给出最短闭环：`npm run build:apk`，在 HBuilderX 云打包并下载后执行 `APK_DIR="$HOME/Downloads" npm run check:apk`。只有 check 命令实际发现文件时，分析报告才记录 APK 路径；没有 Android SDK、Gradle 或原生工程时记录真实阻塞，不伪造 APK。

## 错误归属、可测试性与验证

数据模块负责题库字段和空集合；db 负责 storage 解析、schema、合并和写入结果；页面负责 URL 白名单、状态机、空/错误文案和导航；session token 负责计时竞态；构建脚本负责工具/目录前置条件。可恢复错误（storage 写失败、TTS 失败、无匹配错题、非法筛选）保留安全内存状态并提供重试/返回；不可继续错误（关卡不存在、题目缺字段、结果参数非法、零题结算）不计分、不跳转成功结果；fatal 构建错误使用非零退出码和下一步命令。

无需新增测试文件。纯函数可通过既有 typecheck/build 及可执行环境手工调用验证：`getDailyWord` 空库、`calculateStars` 边界、题目生成缺失 ID、storage 损坏 JSON/已解析对象、snapshot TTL 和范围、grammar 选题范围、进度合并、结果 parser 和 TTS 输入。集成冒烟覆盖首页刷新、tabBar 分级跳转、首题/未选择/重复提交/末题/生命耗尽、spell 空输入/超时竞态、grammar 空错题/难度过滤/最后一关、刷新恢复、显式退出和 Android 返回、非法结果 URL、360px 窄屏。

实现完成后按顺序运行并写入 `.agents/tasks/mvp-analysis.md`：`npm run typecheck`、已存在的 lint/test（若不存在明确写未配置）、`npm run build:h5`、`npm run build:app`、`npm run build:apk`、`npm run check:apk`（使用真实下载目录），检查 `dist/build/h5`、`unpackage/dist/app-plus` 和实际 APK 文件；最后重新审阅 `git diff` 和文件列表，修复验证暴露的问题，不提交/推送。

## 本轮设计评审逐条响应

1. **空词库数据层崩溃：已处理。** `getDailyWord` 改为 `Word | null` 并先处理空数组；首页和词汇入口按 null/空集合显示稳定状态。
2. **quiz snapshot 的 spell 分支：已处理。** quiz 类型和 snapshot 限定 `en2cn|cn2en`；spell 完全由独立 spell 页面负责，不允许实现者扩展第三种 quiz 交互。
3. **语法零星推进：已处理。** 明确仅 `stars > 0` 执行 `min(totalLevels, max(old.currentLevel, grammarLevel + 1))`，零星保持原 currentLevel。
4. **结果 score 契约不一致：已处理。** 固定字段矩阵：quiz 不传/不校验 score；grammar 必须传并校验 score、grammarLevel、difficulty 等字段。
5. **session 离开清理没有入口：已处理。** 三页均有退出按钮和 `onBackPress`，统一停止 timer/timeout、递增 token、清理 snapshot；不弹确认框，刷新仅由生命周期重建恢复。
6. **Android 安全区未证明：已处理。** 选择不依赖 env 生效的可滚动正常流布局，给出 48rpx fallback、原生 navigationBar 顶部来源、非 fixed 底部操作和 360px 手势导航验证条件。
7. **语法空状态/选择范围：已处理。** 普通模式严格按 verified focus tag + difficulty 取题，最多 10 题，少于 10 允许，集合为 0 才空状态，禁止跨范围回退；地图改为“最多 10 题”。
8. **错题模式与难度偏好：已处理。** 扩展 `pickGrammarWrongQuestions(..., difficulty)` 按所选难度过滤；结果独立传 difficulty 与 wrongOnly，不再使用 `difficulty=wrong`。
9. **TTS 异步失败：已处理。** 固定 `Promise<boolean>`，H5/在线音频用事件 resolve，调用方显式处理 false。
10. **非法 mode 返回路由：已处理。** 缺失/非法 mode 只有返回首页；合法 mode 的其余字段非法时才按 mode 返回对应页面。
11. **APK 检查时序：已处理。** 拆成资源构建/打开 HBuilderX 的 `build-apk.sh` 与下载目录检查的 `check-apk.sh`；退出码 2 明确表示等待下载，不把资源目录或 HBuilderX 当 APK。
12. **session TTL：已处理。** `updatedAt` 不得晚于当前时间 5 分钟，且不得早于 24 小时；无效 snapshot 删除并重新开始。
