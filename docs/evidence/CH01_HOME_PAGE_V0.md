# 第 1 章证据：首页 v0（1.5 实现与验收）

> 记录日期：2026-12-10。本文件是第一章首页 v0 的实现证据，覆盖请求、人工决定、截图、构建输出、Review 与未解决事项。
> 与本次提交分离的两项独立内容：1.1 环境检查页的欢迎语修改（提交 `13a4765`）、本仓库根目录的 `profile.md` 人物资料。

## 1. 请求

| 项目 | 内容 | 来源 |
| --- | --- | --- |
| 目标 | 生成个人主页的首屏与项目展示区（第一版只做首屏与项目区） | PROJECT_BRIEF.md §1.5 |
| 任务描述 | Goal / Context / Constraints / Done when 四段式任务书 | PROMPT_V1.md |
| 技术约束 | React + TypeScript + Vite，在仓库根目录创建正式应用 | PROJECT_BRIEF.md §已确定的目标与范围 |
| 写入范围 | `index.html`、`package.json`、`package-lock.json`、`vite.config.ts`、`tsconfig*.json`、`src/` | PROJECT_BRIEF.md §1.5 |
| 排除项 | 不修改 `setup-check/`；不加账号、后端、数据库、发布；不增加依赖 | PROJECT_BRIEF.md §1.5 |
| 工具链 | 依赖版本按 `docs/setup/TOOLCHAIN.md` 固定；本地构建使用当前 Node 26.13.1 / npm 11.20.0（方案 A），与表中冻结版本的差异记入待补做 | PROMPT_V1.md §人工决定 |

## 2. 人工决定

全部 8 项来自 1.4 的逐条确认，逐字引用 PROMPT_V1.md §人工决定：

| 决定 | 内容 |
| --- | --- |
| 姓名与简介 | 「示例同学」/「正在学习 AI 协作开发。」 |
| 项目区 | 1 张卡：「学习笔记 —— 记录课程练习」 |
| 首屏按钮 | 「查看项目」，锚点跳到本页项目区 `#projects` |
| 项目卡行为 | 不跳转、不含链接，也不加「暂无链接」之类的说明文字 |
| 视觉 | 无额外要求，沿用 setup-check 的配色与系统字体 |
| 标题 | 标签页标题「示例同学 · 个人主页」；项目区标题「项目」 |
| 实施位置 | 本仓库根目录创建正式应用；练习本地进行，不向课程仓库提 PR、不推送 |
| 提交方式 | 1.1 的改动单独提交，不与 1.5 的应用提交混在一起 |

## 3. 实现范围与文件清单

应用提交：`ceec5c5 Add home page v0 built from PROMPT_V1`（12 个文件，+2193 行），标签 `ch01-prompt-baseline` 指向同一提交。

| 文件 | 作用 |
| --- | --- |
| `index.html` | HTML 入口，含 `<title>示例同学 · 个人主页</title>`，挂载 `#root` |
| `src/main.tsx` | React 挂载入口，`createRoot(document.getElementById('root'))` |
| `src/App.tsx` | 首屏 `header.hero`（姓名 / 简介 / 按钮）与项目区 `section#projects`（1 张卡片） |
| `src/index.css` | 全部样式：米白底 `#f7f4ee`、深绿主色 `#17664e`、系统字体、`scroll-behavior: smooth`、`scroll-margin-top: 32px`、窄屏断点 600px |
| `src/vite-env.d.ts` | Vite 类型引用 |
| `vite.config.ts` | `@vitejs/plugin-react` 插件配置 |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` | TypeScript 工程配置 |
| `package.json` / `package-lock.json` | 依赖与锁定版本；仅 react、react-dom 及构建期依赖，无新增第三方库 |
| `PROMPT_V1.md` | 1.4 澄清记录与任务书 |

未改动：`setup-check/`、`README.md`、`PROJECT_BRIEF.md`、`PLACEHOLDER_CONTENT.md`、`docs/setup/*`、`.nvmrc`。

## 4. 截图证据

目录：`docs/evidence/screenshots/`。全部由本地 `vite preview`（构建产物）+ 无头 Chrome 通过 CDP 采集，deviceScaleFactor = 2。

| 文件 | 视口 | 内容 |
| --- | --- | --- |
| `homepage-v0-desktop.png` | 1280 × 800 | 首屏与项目区同屏可见：姓名、简介、「查看项目」按钮、分隔线、「项目」标题与「学习笔记」卡片 |
| `homepage-v0-narrow.png` | 375 × 812 | 窄屏（mobile 模拟）布局，无横向溢出（`scrollWidth` = 375 = `innerWidth`） |
| `homepage-v0-after-click.png` | 1280 × 520 | 点击「查看项目」后：锚点生效，页面滚动 32px，项目区进入视口 |

原先另有 `homepage-v0-hero.png` 与 `homepage-v0-full.png` 两张字节完全相同的截图（同一 900×900 视口下整页恰好未溢出），已删除以免重复计入证据。

## 5. 构建输出

环境：macOS 15.5 (24F74)、arm64、Node v26.13.1、npm 11.20.0（方案 A，未升级依赖）。

```console
$ npm run build

> personal-homepage@0.1.0 build
> tsc -b && vite build

vite v7.3.6 building client environment for production...
transforming...
✓ 29 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.42 kB │ gzip:  0.31 kB
dist/assets/index-CjicN2Qw.css    1.59 kB │ gzip:  0.76 kB
dist/assets/index-B8UXRfCo.js   186.86 kB │ gzip: 59.13 kB
✓ built in 280ms
```

退出码 0，无 TypeScript 报错、无构建警告。

产物清单：

```text
dist/index.html
dist/assets/index-B8UXRfCo.js
dist/assets/index-CjicN2Qw.css
```

产物核对（在 `dist/` 内全文检索）：

| 检查项 | 结果 |
| --- | --- |
| 是否包含环境检查页 | 否，无 `setup-check` 引用，无「练习页面」字样 |
| 是否包含 1.1 的欢迎语 | 否，无「你好，欢迎来到」字样 |
| 是否包含密钥或私人资料 | 否，无 `sk-` / `ghp_` / `AKIA` / 私钥头 / `api_key=` 等样式，无邮箱地址 |
| 是否包含首页文案 | 是，五段文案（示例同学、正在学习 AI 协作开发。、查看项目、学习笔记、记录课程练习）各出现 1 次 |

## 6. 浏览器实测

在 `http://127.0.0.1:4173/`（`vite preview`）上用 CDP 读取真实 DOM：

```json
{
  "title": "示例同学 · 个人主页",
  "h1": "示例同学",
  "intro": "正在学习 AI 协作开发。",
  "btn": "查看项目",
  "btnHref": "#projects",
  "h2": "项目",
  "cardName": "学习笔记",
  "cardDesc": "记录课程练习",
  "cardCount": 1,
  "anchorCount": 1,
  "cardAnchorCount": 0,
  "setupCheckInDom": false,
  "scrollHeight": 800,
  "viewport": "1280x800"
}
```

点击「查看项目」后（1280 × 520 视口，页面总高 552px，可滚动上限 32px）：

```json
{
  "hash": "#projects",
  "scrollY": 32,
  "projectsTop": 241,
  "projectsVisible": true,
  "h2": "项目",
  "card": "学习笔记"
}
```

控制台与日志：仅一条 `Failed to load resource: 404 (Not Found) http://127.0.0.1:4173/favicon.ico`，为浏览器自动请求站点图标导致的 404，不是应用脚本错误（应用无 favicon 文件，见第 8 节）。

## 7. Review

对照 PROJECT_BRIEF.md「首页 v0 的验收依据」逐条核对：

| 验收项 | 结论 | 依据 |
| --- | --- | --- |
| 显示文字与已确认内容逐项一致 | 通过 | 第 6 节 DOM 实测，五段文案逐字一致 |
| 按钮和项目卡行为与人工决定一致 | 通过 | 按钮 `href="#projects"`，点击后滚动且项目区可见；`.project-card a` 数量为 0，卡片不可跳转 |
| 能启动页面，`npm run build` 成功，无明显浏览器控制台错误 | 通过 | 第 5 节构建输出退出码 0；控制台仅 favicon 404 |
| 能说明应用入口、主要组件和样式的位置 | 通过 | 第 3 节文件清单：`index.html` → `src/main.tsx` → `src/App.tsx`，样式集中在 `src/index.css` |
| 完整 diff 与批准范围一致 | 通过 | 应用提交 `ceec5c5` 仅含第 3 节列出的 12 个文件；`setup-check/` 等既有材料未出现在 diff 中 |
| 正式应用与构建产物不含环境检查页、密钥或私人资料 | 通过 | 第 5 节产物核对三项检索全部无匹配 |
| 保留请求、决定、截图、构建输出、Review 和未解决事项 | 通过 | 本文件第 1、2、4、5、7、8 节 |
| 通过后保存本地提交及 `ch01-prompt-baseline` | 通过 | 提交 `ceec5c5`，`git rev-parse ch01-prompt-baseline` 指向同一提交，未推送远端 |

Review 结论：1.5 范围内各项通过；范围外的已知问题记入第 8 节，不做掩盖。

## 8. 未解决事项与待补做

| 事项 | 状态 | 说明 |
| --- | --- | --- |
| `vite@7.3.6` 存在 high 级漏洞（需升级至 7.3.8） | 待补做 | 依赖版本由 `docs/setup/TOOLCHAIN.md` 冻结，升级超出本次授权范围 |
| 站点图标缺失导致 `/favicon.ico` 404 | 待补做 | 属视觉完善项，不影响 1.5 验收；是控制台唯一错误来源 |
| npm 11.20.0 拦截 esbuild 的 install script | 已记录 | 构建仍成功（esbuild 二进制已就位）；冻结版本 npm 12.2.0 下行为需复核 |
| 构建环境与冻结工具链不一致 | 待补做 | 本次为 Node 26.13.1 / npm 11.20.0，冻结版本为 24.22.0 / 12.2.0，冻结版本下的构建尚未验证 |
| `docs/setup/ENVIRONMENT.md` 仍为「待填写」 | 待补做 | 需在正式授课环境由本人补齐日期、平台、工具版本与模型接入验证记录 |
| `docs/evidence/CH01_ENVIRONMENT_AND_FIRST_LOOP.md` 尚未创建 | 待补做 | 属 1.1 / 1.2 的证据文件，由学员另行创建，不在本次授权内 |
| `docs/evidence/CH01_PROMPT_EXPERIMENT.md` 尚未创建 | 待补做 | 课件提示词实验记录，待本人整理 |
| 页面内容仍为占位素材 | 已确认 | 按 1.4 决定采用占位文案，后续章节再替换 |

## 9. 复现与检查方法

页面检查：

```bash
npm run dev      # 开发模式，打开提示的本地地址
npm run preview  # 预览 dist 产物（先执行 npm run build）
```

人工核对：首屏依次显示「示例同学」「正在学习 AI 协作开发。」「查看项目」按钮；点击按钮后页面滚动到「项目」标题与「学习笔记」卡片；卡片本身不可点击、无链接。

Git 检查：

```bash
git status --short        # 应无未提交改动
git diff                  # 工作区与暂存区的差异
git diff --cached         # 暂存区内容
git show --stat ceec5c5   # 1.5 应用提交涉及的文件
git show --stat 13a4765   # 1.1 环境检查页单独提交
```
