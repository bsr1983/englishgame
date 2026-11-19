# Android MVP 分析与优化报告

## 1. 审阅范围与现状

已审阅需求/设计/评审文档，以及 `README.md`、`package.json`、`vite.config.ts`、`src/App.vue`、`src/pages.json`、七个页面（home、levels、quiz、result、spell、grammar、grammar-levels）、`src/data/words.ts`、`src/data/levels.ts`、`src/data/grammar.ts`、`src/types/index.ts`、`src/utils/db.ts`、`src/utils/quiz.ts`、`src/utils/tts.ts` 和 `scripts/build-apk.sh`。

现有核心流程是：首页（tabBar）→词汇关卡（tabBar）→选择题→统一结算；首页另可进入拼写挑战和语法关卡地图。题库为静态 TypeScript 数据，词汇关卡按词汇级别每 10 词生成，语法关卡按已校验题目标签动态生成。进度、记忆、错题、偏好和打卡均使用 uni 本地 storage；Android 不包含原生工程，实际链路是 uni App 资源构建后由 HBuilderX 原生 App 云打包。

当前静态数组记录数为词汇 780、语法 200；运行时仍以 `getWordDatasetAudit()` 和 `getGrammarDatasetAudit()` 的实际结果为准，并过滤无效记录。

审阅确认的主要问题：storage 读取/解析/写入没有统一容错；空词库会造成每日一词取模异常；quiz 类型仍允许 `spell`；题目生成没有充分校验 ID/必填字段；计分和进度存在零题、重复提交、生命耗尽延迟竞态；语法抽题会跨标签/难度回退，错题模式会覆盖难度；结果页直接信任 query；拼写页空题库仍启动计时且提交/超时可能重复处理；页面导航和 TTS 异步失败无统一处理；固定布局未系统处理窄屏/底部安全区；APK 脚本没有真实 APK 检查，且原 App 构建实际输出是 `dist/build/app` 而不是旧脚本假设的 `unpackage/dist/app-plus`。

## 2. 分级问题与建议

### MVP 阻塞

- 无法可靠完成一轮答题：题目为空、索引越界、重复提交和生命耗尽延迟可能进入错误结果或重复计分。
- 损坏 storage 可直接导致启动或页面读取异常，刷新不能稳定恢复会话。
- 结果 URL 可被非法数字、非法 mode、越界关卡或 grammar 参数污染。
- 拼写空词库仍展示 `1 / 0` 并启动 interval；超时和提交没有共同幂等守卫。
- Android 脚本只能打开 HBuilderX，不能确认资源目录或真实 APK；本机没有 HBuilderX，因此不能形成 APK。

### 高优先级

- 语法普通模式应严格使用当前 focus tag + 当前难度，错题模式应在所选难度内筛选；动态语法关卡为 0 时必须显示稳定空状态。
- 三类答题页应使用版本/模式匹配的 session snapshot，设置 TTL，刷新恢复，退出/完成清理。
- storage API 应统一校验进度、记忆、错题、偏好、语法进度和结算结果，并在写入失败时保留内存流程。
- 主要页面需要 onShow 刷新、tabBar 入口使用 pending filter、可理解的空状态、非 fixed 的底部操作和安全区域 fallback。
- TTS 必须返回 `Promise<boolean>`，页面显式消费失败，不得影响计分和导航。

### 后续优化（本轮未实施）

- 增加真实设备矩阵冒烟、无障碍检查和更完整的单元/集成测试（本轮按要求没有新增测试文件）。
- 将 storage 写失败状态在所有页面统一为“一轮一次”的非阻塞提示，并增加开发诊断开关。
- 完善 HBuilderX 云打包自动化/产物签名和设备安装验证；这些不属于当前仓库可独立完成的前端改动。
- 继续扩充和人工复核题库内容，尤其是干扰项质量和重复语义。

## 3. 已实施改动

- `src/types/index.ts`：quiz 题型收窄为 `en2cn | cn2en`，拼写不再进入 quiz 契约。
- `src/data/words.ts`、`src/utils/quiz.ts`：空词库返回 `null`；题目只接受正整数 ID、有效单词和真实选项；星级计算对有限整数、零题和上下界进行归一化。
- `src/data/grammar.ts`：只从 verified 数据抽题；普通语法题严格限定 focus tag + difficulty；错题 API 增加 difficulty 过滤；地图标签分布与实际选题范围一致。
- `src/utils/db.ts`：新增安全读/写/删边界、schema 过滤、进度合并、记忆阶段与计数合并、错题/偏好/语法进度/结算归一化、pending tabBar filter、quiz/spell/grammar session API；损坏数据回退安全默认值。
- `src/pages/home/index.vue`、`src/pages/levels/index.vue`：改用 onShow 刷新；tabBar 跳转改为 pending filter + switchTab；空词库/空关卡有稳定提示；补充 ielts/toefl 筛选。
- `src/pages/quiz/index.vue`：加入快照恢复与 24 小时/未来 5 分钟 TTL；空题状态；题型和选项守卫；统一生命耗尽/末题结算幂等处理；显式退出和 Android 返回清理快照；结果参数固定含 `mode=quiz`。
- `src/pages/spell/index.vue`：独立 session；空词库不启动计时；空输入提示；提交/超时共用一次性答题状态机；清理 interval/advance timeout、支持恢复/退出/返回；TTS 失败不影响流程。
- `src/pages/grammar/index.vue`：加入 session 恢复/清理；严格抽题；零题不结算；星级大于 0 才推进解锁；结果独立传 `difficulty` 与 `wrongOnly`；补充退出和 Android 返回。
- `src/pages/grammar-levels/index.vue`：动态关卡为 0 时显示不可用状态；文案改为“最多 10 题”；使用受保护导航和实际数据审计。
- `src/pages/result/index.vue`：加入严格结果参数解析；区分 quiz/grammar 字段矩阵；拒绝小数、负数、NaN、Infinity、非法 mode/difficulty/wrongOnly；下一关验证关卡存在和持久化解锁状态。
- `src/utils/navigation.ts`：统一捕获导航失败并给出非敏感提示。
- `src/utils/tts.ts`：`speak()` 固定返回 `Promise<boolean>`，捕获 H5/App/在线音频同步和事件错误。
- `src/App.vue` 及核心页面样式：统一 box sizing、换行、可收缩内容和底部 safe-area fallback，避免窄屏横向裁切/底部遮挡。
- `package.json`、`scripts/build-apk.sh`、新增 `scripts/check-apk.sh`、`README.md`：增加 typecheck/APK 检查；脚本检查 Node CLI、HBuilderX 和真实 `dist/build/app`，只说明资源已准备，不伪造 APK；文档说明 HBuilderX 云打包前置和 APK 检查命令。

## 4. 验证结果

| 命令 | 结果 |
|---|---|
| `npm run typecheck` | 通过（最终代码无 TypeScript 错误） |
| lint | 未配置脚本，未伪造执行 |
| test | 未配置脚本，未新增测试文件 |
| `npm run build:h5` | 通过，生产产物 `dist/build/h5` 存在，约 560K |
| `npm run build:app` | 通过，生产 App 产物 `dist/build/app` 存在，约 1.2M |
| `npm run build:apk` | 退出码 1；本机缺少 `/Applications/HBuilderX.app`，脚本明确提示安装或设置 `HBX_APP`，因此不会虚报 APK |
| `APK_DIR="$HOME/Downloads" npm run check:apk` | 退出码 2；`/Users/fn-209/Downloads` 没有非空 `.apk`，表示云打包尚未生成/下载 |
| `bash -n scripts/build-apk.sh scripts/check-apk.sh` | 通过 |
| `git diff --check` | 通过 |

## 5. Android 产物结论

本轮没有生成 APK。原因是环境没有 HBuilderX（原生 Android/Gradle 工程和本地 SDK 不是本项目采用的打包链路），且下载目录没有 APK。生产 App 资源已经真实生成在 `dist/build/app`，但这不等于 APK。

具备 HBuilderX 后的最短命令：

```bash
HBX_APP=/Applications/HBuilderX.app npm run build:apk
# 在 HBuilderX：发行 → 原生App-云打包 → Android → 下载 APK
APK_DIR="$HOME/Downloads" npm run check:apk
```

最终工作区未提交、未 push、未创建 worktree；`.agents/` 下保留需求/设计/本报告文档，代码 diff 仅包含本次 MVP 分析与优化相关文件。

## 6. 本次复审问题、修复与验证记录

- storage 兼容：`safeRead` 现在同时支持 JSON 和旧版 raw primitive/string；streak 以数字规范写入并兼容旧的 raw/JSON 数字字符串，日期和 grammar difficulty / wrong-only 偏好均可恢复。进度读取会过滤无效关卡并把 `completed` 与星级归一化，损坏记录不会解锁下一关。
- 拼写恢复：反馈态快照恢复后会重建唯一的 advance timer，自动进入下一题或完成结算；提交、超时、卸载和退出都会清理 timer/token，避免重复提交竞态。
- 真实结算：quiz/grammar 完成时写入带模式、关卡、题数、正确数、星级和模式参数的本地结算记录。结果页优先匹配该记录；没有可用记录时，按真实题库题量和 `calculateStars` 严格校验 query，非法组合显示稳定错误页。
- TTS：App 原生分支使用成功/失败回调并设 10 秒兜底；H5 和网络音频也设超时并统一解绑事件/销毁音频。失败只反馈发音不可用，不影响计分或导航。
- APK 链路：`build-apk.sh` 先执行独立 App 构建并确认 `dist/build/app`，之后才检查/打开 HBuilderX；缺少 HBuilderX 时保留资源并返回清晰非零状态。`check-apk.sh` 现在验证 ZIP 完整性和 `AndroidManifest.xml`，空目录仍返回 2，损坏/占位 APK 返回 1。

本次实际验证：`npm run typecheck` 通过；`npm run build:h5` 和 `npm run build:app` 通过；`bash -n scripts/build-apk.sh scripts/check-apk.sh` 通过；`git diff --check` 通过；`npm run build:apk` 在无 HBuilderX 环境先成功生成资源后退出 1；空临时目录 `check:apk` 退出 2；损坏 APK 退出 1；含 `AndroidManifest.xml` 的有效 ZIP 结构退出 0。

未解决风险：本机没有 HBuilderX，无法在当前环境完成云端 Android APK 生成、签名和真实设备安装验证；`check-apk.sh` 验证的是可读 ZIP 与 Manifest 条目，不替代 Android 签名、资源编译和设备兼容性验证。

## 7. HBuilderX/APK 复验记录（2026-10-26 17:52:49 CST）

- HBuilderX：确认安装于 `/Applications/HBuilderX.app`，可执行文件 `/Applications/HBuilderX.app/Contents/MacOS/HBuilderX` 存在；执行脚本后 HBuilderX 进程实际运行（App 版本 5.26）。未发现需要调整的安装路径或产物路径。
- `npm run build:apk`：通过，退出码 0。脚本先执行 `npm run build:app`，成功生成 `dist/build/app`（约 1.2M），随后调用 `open -a /Applications/HBuilderX.app /Users/mac/workspaceForLearn/englishgame`。脚本仅打开 HBuilderX 并输出云打包步骤，不声称已生成 APK。
- `npm run typecheck`：通过。
- `npm run build:app`：通过，App 资源仍生成于 `dist/build/app`。
- `APK_DIR="$HOME/Downloads" npm run check:apk`：退出码 2；`/Users/fn-209/Downloads` 没有非空 `.apk`。项目内 `dist/build/app`、`unpackage`、`build` 等合理输出目录也未发现 `.apk`。
- 下一步：在已打开的 HBuilderX 中登录 DCloud 账号，打开本项目后选择“发行 → 原生App-云打包 → Android”，完成云打包并点击下载 APK；下载到 `$HOME/Downloads` 后执行 `APK_DIR="$HOME/Downloads" npm run check:apk`，再记录 APK 路径和大小。