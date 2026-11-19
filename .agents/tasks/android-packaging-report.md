# Android MVP 打包验证报告

## 本次尝试

- 时间：2026-10-26 17:52:49 CST（UTC 2026-10-26T09:52:49Z）
- 项目：`/Users/mac/workspaceForLearn/englishgame`
- 目标：使用 HBuilderX 完成 Android MVP 云打包验证，确认真实 APK 产物；不将 `dist/build/app` 误认为 APK。

## HBuilderX 环境

已检查 macOS 常见安装位置，确认 HBuilderX 位于：

```text
/Applications/HBuilderX.app
/Applications/HBuilderX.app/Contents/MacOS/HBuilderX
```

可执行文件存在且可运行。执行 `build:apk` 后确认 HBuilderX 进程已启动，实际主进程为 `/Applications/HBuilderX.app/Contents/MacOS/HBuilderX`，版本信息显示为 5.26。

## 命令与结果

### 1. App 资源与 HBuilderX 启动

```bash
npm run build:apk
```

结果：通过，退出码 0。

- 内部 `npm run build:app` 通过。
- 真实 App 资源生成于：`/Users/mac/workspaceForLearn/englishgame/dist/build/app`
- 资源目录大小约：`1.2M`
- 脚本成功调用 `open -a /Applications/HBuilderX.app /Users/mac/workspaceForLearn/englishgame`。
- 该目录是 uni-app App 资源，不是 APK；脚本没有伪造 APK 已生成的结论。

### 2. 最终资源验证

```bash
npm run typecheck
npm run build:app
```

结果：两条命令均通过。`npm run build:app` 再次生成 `dist/build/app`。

### 3. APK 检查

```bash
APK_DIR="$HOME/Downloads" npm run check:apk
```

结果：退出码 2，并提示：

```text
No non-empty APK found in /Users/fn-209/Downloads.
```

随后检查了 `$HOME/Downloads` 以及项目内的 `dist/build/app`、`unpackage`、`build` 输出目录，均未找到真实 `.apk` 文件，因此当前没有可记录的 APK 路径或文件大小。没有执行 `check:apk` 的成功校验，也没有将 App 资源目录当作 APK。

## 当前结论

本次没有生成 APK。构建脚本和 HBuilderX 路径匹配，App 资源已成功重建，HBuilderX 已打开；尚未完成云打包和下载阶段。当前阻塞点是需要在 HBuilderX GUI 中完成发行操作：

1. 在 HBuilderX 登录 DCloud 账号，并打开 `/Users/mac/workspaceForLearn/englishgame`。
2. 选择 **发行 → 原生App-云打包**。
3. 选择 **Android**，按界面要求提交云打包。
4. 云端完成后点击 **下载 APK**，保存到 `$HOME/Downloads`（或记下实际保存目录）。
5. 回到项目目录执行：

```bash
APK_DIR="$HOME/Downloads" npm run check:apk
```

该检查通过后，再用 `stat -f 'SIZE_BYTES=%z PATH=%N' "$HOME/Downloads"/*.apk` 记录真实文件大小和路径。若保存到其他目录，将 `APK_DIR` 改为对应目录。

## 本次未做的操作

未修改业务代码，未安装软件，未提交、未推送，也未创建 worktree。
