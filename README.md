# 英语闯关游戏

基于 uni-app (Vue3 + TypeScript) 开发的英语学习闯关游戏，当前 MVP 以静态题库、本地进度和 HBuilderX 云打包为边界。

## 数据规模

词汇和语法数量以代码内审计结果为准（`getWordDatasetAudit()` / `getGrammarDatasetAudit()`）；语法关卡由已校验题目的标签动态生成，不在文档中硬编码过时数量。

## 运行与验证

```bash
npm install
npm run dev:h5          # H5 开发预览
npm run typecheck       # TypeScript/Vue 类型检查
npm run build:h5        # H5 生产构建，检查 dist/build/h5
npm run build:app       # App 资源构建，检查 dist/build/app
```

项目目前未配置独立 lint 或 test 脚本；MVP 使用 typecheck、生产构建和手工流程验证。


## 目录结构

```
src/
├── data/           # 词库和关卡数据
├── pages/          # 页面
│   ├── home/       # 首页（每日一词、统计概览）
│   ├── levels/     # 关卡选择
│   ├── quiz/       # 答题
│   ├── spell/      # 拼写挑战
│   ├── grammar/    # 语法闯关
│   ├── grammar-levels/ # 语法关卡地图
│   └── result/     # 结算
├── types/          # TypeScript 类型
├── utils/          # 工具函数
└── static/         # 静态资源
```

## 构建 APK

仓库不包含 Android/Gradle 原生工程，Android 使用 HBuilderX 原生 App 云打包；本地 Android SDK 和 Gradle 不是本项目的打包前置条件。

1. 安装 [HBuilderX](https://www.dcloud.io/hbuilderx.html)，登录 DCloud 账号并确保网络可用。
2. 执行 `npm run build:apk`。脚本会先独立构建并保留 `dist/build/app`，再检查 HBuilderX；如果缺少 HBuilderX，资源构建仍会完成，但脚本会以非零状态清晰提示 APK 步骤无法继续。
3. 在 HBuilderX 点击：发行 → 原生App-云打包 → Android，等待云端完成并下载 APK。
4. 用 `APK_DIR="$HOME/Downloads" npm run check:apk` 检查下载目录中的真实 `.apk` 文件；检查会验证 ZIP 完整性和根目录 `AndroidManifest.xml`，不会把占位或损坏文件当作成功。

如果缺少 Node 依赖，执行 `npm install`；如果 HBuilderX 不在默认路径，执行 `HBX_APP=/path/to/HBuilderX.app npm run build:apk`。`check:apk` 找不到 APK 时返回 2，表示尚未下载/生成，不代表 APK 已成功。


## 功能清单

### 词汇模块
1. 6级词汇体系（小学/初中/高中/高考/雅思/托福）
2. 当前审计通过的词汇，含音标、释义、例句
3. 闯关模式（英译中/中译英多选）
4. 拼写挑战（限时20秒 + 3级提示）
5. 记忆曲线追踪（new → short → long → mastered）
6. 星级评定（50%→1星 / 70%→2星 / 90%→3星）
7. 每日一词（首页展示，基于日期确定性选取）
8. 词库数据审计（重复ID / 空字段自动检测）

### 语法模块
1. 当前审计通过的语法题，覆盖题库中的多个语法标签
2. 难度分层抽题（基础/进阶/冲刺/混合）
3. 错题自动入库 + "只刷错题"模式
4. 语法关卡地图（由已校验题目标签动态生成，题目数按关卡实际可用数量）
5. 地图筛选（未满星/已满星/已锁定）+ 推荐关卡一键开始
6. 关卡训练重点由题库标签驱动
7. 难度预览与闯关联动（所见即所练）
8. 题目反馈展示解析 + 来源注释
9. 提示系统（消耗金币获取首字母提示）
10. 题库自动审计（重复ID / 答案校验 / 校验通过数展示）

### 通用能力
1. 偏好记忆（难度、练习模式持久化）
2. 连续打卡天数追踪
3. 统一结算页（词汇/语法/拼写共用）
4. 首页统计面板（已学/已掌握/连续天数/语法进度）
