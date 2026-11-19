# MVP 学习流程、本地持久化与 Android 构建边界审查

本次审查针对相对 `HEAD` 的未提交改动，重点核对 quiz、spell、grammar 的出题、计分、重复提交、生命耗尽、结算、session 恢复与退出清理，以及本地 storage、结果页导航、uni-app 生命周期、TTS 和 Android 构建链路。整体改动补上了 session TTL、输入校验、空题库分支、返回行为和 App 资源产物检查，但仍有几处会直接影响用户进度或让结算/构建状态失真的问题。静态验证中 `npm run typecheck`、`npm run build:h5`、`npm run build:app`、`bash -n scripts/build-apk.sh scripts/check-apk.sh` 和 `git diff --check HEAD` 通过；当前下载目录没有 APK，`npm run build:apk` 因本机缺少 HBuilderX 按脚本预期退出。`quiz` 的重复提交、生命耗尽和部分结算计算、grammar 的结束保存与退出清理未发现新增的可验证故障。

Watch for: **confirmed** 新版 storage 将 streak 和日期写成 JSON 字符串，却按原始字符串/数字读取，导致连续学习天数始终读不回且旧用户的语法偏好可能被重置；**likely** spell 在提交后进程中断并恢复时会停在无“下一题”控件的反馈态；**confirmed** 结果页接受与真实答题不一致的 stars/题数/关卡参数，且 App TTS 分支会在异步失败前返回成功。APK 检查也只验证文件非空，不验证它确实是可安装 APK。

**Verdict**: NEEDS_CHANGES

## High-level view

本地进度的读写防护覆盖了 JSON 解析异常、写入异常和多数数组成员过滤，但新旧存储格式没有兼容边界：字符串类型的 streak、日期和旧版偏好会走不同的序列化路径，造成升级后的统计和偏好回归；这是 **confirmed**。`UserProgress` 的字段校验也没有验证 `completed` 与星级之间的关系，因此损坏记录仍可能影响解锁；这是 **confirmed**。

三个答题页面都写入 active session，并在显式退出或完成时清理；quiz 和 grammar 恢复后仍有可操作的反馈/下一题路径，但 spell 把短暂反馈态持久化后没有可恢复的继续动作；这是 **likely**。结果页现在拒绝明显非法的数字格式，但还没有把 query 与真实关卡题量、星级算法或已完成 session 绑定；这是 **confirmed**。

TTS 的 H5 和在线音频路径会处理部分事件错误，但 App 原生路径同步返回成功，异步失败不会到达页面；这是 **confirmed**。页面底部增加了安全区留白，构建产物实际生成在 `dist/build/app`；脚本仍把 HBuilderX 检查放在 App 构建之前，APK 检查则没有验证 APK 内容，这两点分别是 **confirmed**。

<details>
<summary>Issues (8)</summary>

1. **[MEDIUM, confirmed] Streak 与偏好存储格式回归** — `src/utils/db.ts` 用 `JSON.stringify` 写入字符串，但 streak/date 仍按原始数字/日期读取，导致 streak 显示为 0 且每天无法识别“今日已打卡”；兼容读取旧版 raw 偏好或统一所有读写格式，并补迁移测试。
2. **[MEDIUM, likely] Spell session 恢复卡在反馈态** — `src/pages/spell/index.vue` 在 600ms 自动切题前持久化 `showFeedback: true`，恢复后计时器主动暂停且页面没有下一题按钮；恢复时应重新安排切题、增加继续控件或不要持久化瞬时反馈态。
3. **[MEDIUM, confirmed] 结算 query 未绑定真实答题结果** — `src/pages/result/index.vue` 只校验整数范围，`stars`、`total`、quiz `levelId` 等仍可任意组合，URL 可以展示不可能的成绩；应从 session/本地结果读取，至少按实际关卡题量重新计算并校验星级。
4. **[MEDIUM, confirmed] App TTS 异步失败被报告为成功** — `src/utils/tts.ts` 的 `plus.speech.textToSpeech` 分支调用后立即 `Promise.resolve(true)`，原生异步错误不会触发页面的失败提示；应使用平台回调/错误事件并设置超时兜底。
5. **[MEDIUM, confirmed] APK 脚本顺序与 README 不一致** — `scripts/build-apk.sh` 在 `npm run build:app` 前就要求 HBuilderX 存在，因此无 HBuilderX 的机器无法生成本地 `dist/build/app`，与 README 所述“先构建资源再打开 HBuilderX”不符；应先完成可独立运行的 App 构建，再检查/打开 HBuilderX。
6. **[LOW, confirmed] APK 检查只接受非空同名文件** — `scripts/check-apk.sh` 对任意非空 `*.apk` 返回成功，损坏文件或占位文件也会通过；至少验证 ZIP/APK 结构和 Android manifest，或明确把脚本降级为文件存在性检查。
7. **[LOW, confirmed] Progress schema 允许损坏记录参与解锁** — `src/utils/db.ts` 的 `isUserProgress` 接受 `completed: true, stars: 0` 等不一致记录，而 `src/pages/levels/index.vue` 仅依据 `completed` 解锁下一关；应校验星级/完成状态关系、实际关卡范围，并丢弃或修复不一致记录。
8. **[LOW, confirmed] 核心行为没有自动化回归覆盖** — `package.json` 没有 test/lint 脚本，README 也确认仅依赖 typecheck、构建和手工验证；应至少加入 session 恢复、重复提交、生命耗尽、结果参数和 storage 迁移的纯函数/页面逻辑测试。

</details>

<details>
<summary>Details</summary>

### [MEDIUM] Storage 字符串序列化与旧数据兼容

`src/utils/db.ts:44-46` 让 `safeWrite` 对所有值执行 `JSON.stringify`。但 `updateStreak` 在 `:212` 继续以 `String(next)` 写入 streak，`getStreak` 在 `:196` 直接执行 `Number(uni.getStorageSync(...))`；例如写入值是 JSON 字符串 `"1"` 时，`Number('"1"')` 为 `NaN`，页面回退到 0。`last_study_date` 同样通过 `safeWrite` 写成带引号的 JSON 字符串，而 `:207` 直接与未加引号的 `today` 比较，所以“今天已打卡”分支也不会命中。quiz、spell、grammar 完成时都会调用 `updateStreak`，这是 **confirmed** 的用户可见回归。

该改动还改变了旧版偏好的读取约定：HEAD 版本直接写入 `mixed`、`easy` 或 `0`/`1`，当前 `safeRead` 会先对这些 raw 字符串执行 `JSON.parse`，解析失败后回退默认值。已有用户首次启动新版时，`initDB` 会把无法读取的偏好重新写成默认值，语法难度和“只刷错题”偏好会丢失；这是 **confirmed** 的升级兼容问题。

### [MEDIUM] Spell 的瞬时反馈状态不可恢复

`src/pages/spell/index.vue:165-178` 在回答后先设置 `showFeedback` 并调用 `persistSession`，再安排 600ms 后的 `moveNext`。如果 App 在这段时间被系统杀死、挂起后状态被保存，`:118` 会恢复 `showFeedback: true`。恢复后 `startTimer` 的回调在 `showFeedback` 为真时直接返回，而模板只显示反馈文本，没有“下一题”按钮；持久化的 `advanceTimer` 本身也不会恢复。这条恢复路径是 **likely** 会把用户留在当前题的反馈态，只能退出本轮并丢弃 session。

### [MEDIUM] 结果页只做表面参数校验

`src/pages/result/index.vue:58-74` 对 `correct`、`total`、`stars`、`score` 做了类型和范围检查，这是对旧版任意 `Number(...)` 解析的改进，但没有验证它们之间的业务关系。例如 `correct=0&total=1&stars=3` 会通过，quiz 的任意正整数 `levelId` 也会通过，即使关卡不存在或本轮题量完全不同。结果页随后直接用这些值渲染星级、正确率和得分；因此用户可以通过手工 URL 看到伪造的结算，属于 **confirmed** 的 query 信任边界缺口。结果页应使用完成 session 中的结果，或至少从实际关卡/题库重算允许的总题数和星级。

### [MEDIUM] App 原生 TTS 没有异步失败通道

`src/utils/tts.ts:24-32` 在 `plus.speech` 存在时调用原生 `textToSpeech` 后立即返回 `Promise.resolve(true)`。页面依赖这个 Promise 的 `false` 结果显示“发音暂不可用”，但该分支没有成功/失败回调，也没有超时，所以原生引擎稍后失败时不会进入错误提示；这是 **confirmed** 的错误处理缺口。在线 fallback 也只有 `onEnded`/`onError`，没有网络卡住时的超时，属于 **likely** 的异步悬挂风险，应一并加超时和统一清理。

### [MEDIUM] 构建脚本与实际产物边界

当前 `dist/build/app` 和 `dist/build/h5` 已由独立构建命令真实生成，且 `dist/build/app/pages` 包含七个页面资源；这与 README 的产物路径一致。问题在于 `scripts/build-apk.sh:12-21` 先检查 `/Applications/HBuilderX.app`，通过后才执行 `npm run build:app`。本机实际运行 `npm run build:apk` 在 HBuilderX 检查处以 1 退出，未执行 App 构建；而 README 第 2 步描述为脚本会构建 `dist/build/app` 后再打开 HBuilderX。该顺序差异是 **confirmed**，会让没有 HBuilderX 的开发机失去本可独立完成的资源构建步骤。

`check-apk.sh:14-23` 只用 `find` 和 `-s` 检查扩展名和文件大小。它没有读取 ZIP 中的 Android manifest、签名或 APK 文件头，因此成功并不等于下载的是可安装 APK；这是 **confirmed** 的验证强度不足。当前 `/Users/fn-209/Downloads` 没有非空 `.apk`，脚本返回 2，未声称 APK 已生成。

### [LOW] Progress schema 与行为约束不完整

`src/utils/db.ts:71-74` 只校验各字段的基本类型/非负范围，`getProgress()` 过滤掉非对象成员，但不会拒绝 `completed: true` 且 `stars: 0` 的记录，也不限制 `levelId` 属于当前关卡集合。`src/pages/levels/index.vue` 的解锁判断使用 `completed` 而不是星级，因此这类损坏记录会直接解锁下一关；这是 **confirmed** 的 schema 与业务约束脱节。session 基础 validator 也只检查版本、模式、时间和状态，这个完整性边界同样是 **confirmed**，页面级 validator 应继续保证恢复数据的字段关系。

### [LOW] 自动化验证缺口

`package.json` 没有 test 或 lint script，README 明确把 typecheck、生产构建和手工流程作为验证边界。此次变更同时重写了 session、计时、结算 query 和 storage 序列化，但没有自动化回归来覆盖这些状态转换；这是 **confirmed** 的覆盖缺口，不影响已通过的静态构建结论，但会让上述回归容易再次出现。

</details>

<details>
<summary>File map</summary>

- `src/utils/db.ts` — storage 安全读写、进度/错题/偏好和三类 session。
- `src/pages/quiz/index.vue` — 选择题答题、生命耗尽、结算和 session 恢复。
- `src/pages/spell/index.vue` — 限时拼写、反馈自动切题和 session 恢复。
- `src/pages/grammar/index.vue` — 语法抽题、计分、解锁、结算和 session 恢复。
- `src/pages/result/index.vue` — 结算 query 校验及后续导航。
- `src/utils/tts.ts` — H5、App 原生和在线 TTS。
- `scripts/build-apk.sh` — App 资源构建与 HBuilderX 云打包入口。
- `scripts/check-apk.sh` — 下载目录 APK 文件检查。
- `package.json` / `README.md` — scripts、验证命令和构建边界说明。
- `src/App.vue`、`src/pages/home/index.vue`、`src/pages/levels/index.vue`、`src/pages/grammar-levels/index.vue`、`src/utils/navigation.ts` — 生命周期刷新、移动端留白和导航封装。

完整改动可用 `git diff HEAD` 查看。

</details>
