# Android MVP 复审修复记录

## 范围

依据 `.agents/reviews/single-mvp-review.md`，本次继续修复 storage 迁移兼容、答题恢复、真实结算、TTS 异步边界、APK 构建检查和进度解锁。未新增测试文件，未新增依赖，未提交或推送。

## 修复结果

1. **storage 与进度 schema**
   - `src/utils/db.ts` 的读取层兼容 JSON 值与旧版 raw 字符串/数字，保留旧的 `mixed`、`easy`、`0`、`1` 偏好。
   - streak 改为规范数字写入，同时兼容旧版 JSON/raw 数字字符串；最后学习日期兼容旧版 raw 和新版 JSON 字符串。
   - 进度读取按实际词汇关卡过滤无效 `levelId`，并将星级与 `completed` 归一化；`completed=true, stars=0` 会被修复为未完成，不能参与解锁。
   - `levels` 页和 `isLevelUnlocked` 同步使用有效关卡及正星级完成记录。

2. **spell 恢复与计时**
   - 反馈态快照恢复后自动重建一次性切题 timer，末题自动完成。
   - 提交、超时、退出、卸载统一使用 timer 清理和 token 守卫，恢复流程不会卡在没有下一题控件的反馈页，也不会重复计分。

3. **result 真实性**
   - quiz/grammar 完成时写入本地结算记录，包含真实模式、关卡、题量、正确数、星级及 grammar 难度/错题模式参数。
   - 结果页优先匹配近期本地结算记录；无记录时，quiz 按关卡实际生成题量、grammar 按对应题库筛选题量，并统一按 `calculateStars`、grammar 得分算法验证 query。非法或伪造组合不展示成绩。
   - 保留现有 `mode=quiz` / `mode=grammar` 路由字段兼容。

4. **TTS**
   - App plus.speech 使用成功/失败回调和 10 秒超时；H5 使用事件和 15 秒超时；在线音频使用结束/错误事件和 15 秒超时。
   - 所有分支统一清理 timer、事件和音频资源，失败返回 `false`，不阻断答题计分和页面导航。

5. **Android 构建与 APK 检查**
   - `scripts/build-apk.sh` 先运行 `npm run build:app` 并确认 `dist/build/app`，再检查 HBuilderX。缺少 HBuilderX 时保留 App 资源并返回清晰的退出码 1。
   - `scripts/check-apk.sh` 使用系统 `unzip` 验证 ZIP 完整性及 `AndroidManifest.xml`。无非空 APK 仍返回 2，损坏或占位 APK 返回 1，合法 ZIP 结构返回 0。
   - README 已同步说明资源构建与 HBuilderX 云打包边界及检查强度。

## 验证

| 命令/场景 | 结果 |
|---|---|
| `npm run typecheck` | 通过 |
| `npm run build:h5` | 通过，生成 `dist/build/h5` |
| `npm run build:app` | 通过，生成 `dist/build/app` |
| `bash -n scripts/build-apk.sh scripts/check-apk.sh` | 通过 |
| `git diff --check` | 通过 |
| `npm run build:apk`（无 HBuilderX） | 先完成 App 构建，保留资源，退出 1 |
| `check:apk` 空临时目录 | 退出 2，保持无 APK 语义 |
| `check:apk` 损坏 `.apk` | 退出 1 |
| `check:apk` 含 `AndroidManifest.xml` 的 ZIP | 退出 0 |

## 未解决风险

当前环境没有 HBuilderX，因此没有生成云端签名 APK，也没有完成真实 Android 设备安装、启动和兼容性验证。APK 检查脚本确认的是 ZIP/Manifest 基础结构，不替代 Android 签名、原生资源编译或设备验证。工作区按要求保持未提交、未推送、未创建 worktree。
