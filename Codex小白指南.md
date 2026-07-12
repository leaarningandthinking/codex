# Codex 使用指南 · 小白版

> **重要声明**：本指南基于《Codex 橙皮书》（非官方开源指南，编著：泊舟）整理重写，并结合 Codex 中文文档站已有资料补充了模型名称、套餐价格等具体信息。Codex 更新很快，安装方式、模型名称、额度、价格、入口位置都可能变化；涉及具体功能与价格，请以 OpenAI 官方文档和你账号的实际显示为准。CC Switch、DeepSeek 等第三方接入方案仅为扩展方法记录，不属于 OpenAI 官方功能。

---

## 目录

1. [先搞懂 Codex 是什么](#一先搞懂-codex-是什么)
2. [安装前准备](#二安装前准备)
3. [选哪个入口：四种形态对比](#三选哪个入口四种形态对比)
4. [第一次上手](#四第一次上手)
5. [安全与权限（一定要看）](#五安全与权限一定要看)
6. [模型、推理强度与额度](#六模型推理强度与额度)
7. [核心功能详解](#七核心功能详解)
8. [标准工作流：六步法](#八标准工作流六步法)
9. [实战案例库](#九实战案例库)
10. [附录：排查、第三方模型、术语表](#十附录)

---

## 一、先搞懂 Codex 是什么

### 1.1 一句话理解

很多人第一次听到 Codex，会下意识把它当成"又一个 AI 写代码工具"。但如果只把它当成"帮我写代码的 ChatGPT"，你很容易低估它。

> **Codex 不是一个"代码生成按钮"，而是一个可以进入项目现场的 AI 工程助手。**

它能读项目、找文件、理解上下文、制定计划、修改代码、运行命令、检查结果，最后把改动整理成可以 review（检查）的结果。

AI 编程工具的进化，简单说就是四步走：

| 时代 | 代表 | 它像什么 | 你能得到什么 |
|------|------|---------|------------|
| 2021 | Copilot 补全 | 更聪明的输入法 | 补全下一行代码 |
| 2022 | ChatGPT 对话 | 问答伙伴 | 解释报错、给思路，但要自己搬回项目 |
| 2023-2024 | Cursor 协作 | 并肩改代码的同事 | 在编辑器里改函数、跨文件重构 |
| 2025 | **Codex Agent** | **可以被交代任务的工程执行者** | 读项目、修 bug、加功能、跑测试、整理 PR |

一句话总结：

> **Copilot 帮你补代码，ChatGPT 帮你想代码，Cursor 陪你改项目，而 Codex 开始帮你执行工程任务。**

### 1.2 它和别的 AI 工具有什么区别

**Codex vs ChatGPT**
- ChatGPT 像"顾问"：你问它，得到答案，然后自己去执行。
- Codex 像"实习生"：你交代任务，它真的去干活、把活干完。
- 合理用法：**先用 ChatGPT 想清楚，再用 Codex 做项目执行。**

**Codex vs Cursor**
- Cursor 像"AI 编辑器"，Codex 像"工程 Agent"。
- 合理用法：**用 Cursor 做日常编码和局部修改，用 Codex 做任务推进和工程交付。**

**Codex vs Claude Code**
- Claude Code 更像"终端里长期协作的 AI 工程搭档"（命令行、深度上下文、hooks/subagents 扩展）。
- Codex 更偏"OpenAI 生态里的多端工程 Agent"：App、CLI、IDE、Web 多个入口流转。
- 两者没有谁替代谁，看你的开发习惯。通常：**喜欢终端长期协作选 Claude Code；已在用 ChatGPT/OpenAI 生态、想多端切换选 Codex。**

### 1.3 Codex 能做什么（适合的任务）

Codex 真正擅长的，是在**真实项目里完成一组工程任务**，大致分几类：

- **读懂陌生项目**：技术栈、入口文件、核心模块、测试/构建命令、哪些文件不能随便动。
- **解释代码、梳理逻辑**：这个函数干嘛的、接口调用链路、状态从哪来、这个 bug 可能和哪些文件有关。
- **修 bug / 加功能**：可复现 bug、新增设置页、加表单校验、加接口、加导出按钮、优化前端页面。
- **写测试、做重构**：补单元测试、提取重复逻辑、拆分过长函数、封装 API 请求（但必须加边界，见下）。
- **写文档、整理 PR**：README、安装说明、接口文档、PR 描述、commit message、更新日志。
- **跑命令、看 diff、做 review**：运行测试/lint/typecheck/build，查看 git 状态与改动，检查修改结果。

> 适合 Codex 的任务，通常有 6 个特点：**目标明确、范围可控、上下文清楚、结果能验证、失败能回滚、风险可接受。**

### 1.4 什么时候不适合直接交给它

不建议直接让 Codex 处理：

- 生产数据库、真实用户数据
- 支付核心逻辑、权限和安全核心模块
- 大规模架构迁移
- 没有备份的重要项目、没有测试的核心业务
- **你自己也无法验收的任务**

> Codex 可以提高效率，但不能替你做判断。如果你判断不了结果对不对，就不要让它独立完成。

### 1.5 四个使用入口

| 入口 | 是什么 | 适合谁 |
|------|--------|--------|
| **Codex App** | 桌面图形界面（Windows / macOS） | **小白首选，也是功能最强的** |
| **Codex CLI** | 终端命令行版本 | 稍微懂终端的开发者 |
| **Codex IDE Extension** | 装进 VS Code / Cursor / Windsurf 的插件 | 喜欢在编辑器里干活的人 |
| **Codex Web / Cloud** | 网页版，连接 GitHub 在云端处理 | 想让 Codex 远程处理 GitHub 项目的人 |

---

## 二、安装前准备

### 2.1 账号准备（个人用户）

- 一个 **ChatGPT 账号**
- 能正常访问 ChatGPT / OpenAI 服务的网络
- 选择当前**包含 Codex 的 ChatGPT 套餐**（名称、额度、功能范围会变化，以官方页面和你账号显示为准）

> 小贴士：本地学习优先用 **ChatGPT 账号登录**，比 API Key 登录更简单、更适合小白。

### 2.2 系统准备

- **Codex App**：支持 macOS 和 Windows
- **Codex CLI**：支持 macOS、Windows 和 Linux

### 2.3 软件工具准备

| 工具 | 作用 | 说明 |
|------|------|------|
| Git | 让 Codex 能看代码变更、生成 diff、回滚 | 必装 |
| VS Code / Cursor | 查看和编辑代码 | 推荐 |
| 终端 | PowerShell（Windows）/ Terminal（Mac） | 系统自带 |
| 浏览器 | 登录 ChatGPT / OpenAI / GitHub | Chrome 等 |
| Node.js | 前端、Next.js、Vite 项目常用 | 按需 |
| Python | 脚本、自动化、数据处理 | 按需 |
| GitHub 账号 | 用 Codex Cloud 或推送代码时需要 | 按需 |

### 2.4 项目目录准备（很重要）

Codex 不是单纯聊天工具，它需要进入一个**具体项目目录**工作。官方入门流程也是：登录后选择电脑上的文件夹或 Git 仓库，再开始第一个任务。

建议提前建一个专门练习目录，例如 `D:\AI-Codex-Projects`（Windows）或 `~/AI-Codex-Projects`（Mac），里面放练习项目：

```
AI-Codex-Projects/
├── hello-web/
├── ai-tools-page/
└── landing-page-demo/
```

> **不要一开始就让 Codex 操作你最重要的真实项目。** 先用练习项目熟悉它怎么改文件、跑命令、生成结果。

### 2.5 权限与安全准备（必看）

Codex 可以读取、修改文件，还能在项目目录里运行命令。所以安装前要注意：

| 注意点 | 建议 |
|--------|------|
| 不要直接放重要文件 | 先用测试项目 |
| 不要把密码 / API Key 写在代码里 | 用 `.env` 文件，并避免上传 |
| 操作前先 Git 提交 | 方便回滚 |
| 看清 Codex 要执行的命令 | 不懂的命令先让它解释 |
| 不要给它整个 C 盘权限 | 只选择具体项目文件夹 |

推荐每个项目先初始化 Git：

```bash
git init
git add .
git commit -m "initial commit"
```

这样 Codex 改坏了也可以回退。

---

## 三、选哪个入口：四种形态对比

| 方式 | 适合谁 | 需要准备 |
|------|--------|---------|
| Codex App（桌面版） | 小白、想要图形界面的人 | Windows 或 macOS |
| Codex CLI | 稍微懂终端的人 | 终端、Git、项目环境 |
| Codex IDE Extension | 用 VS Code / Cursor / Windsurf 的人 | 编辑器 + 插件 |
| Codex Web / Cloud | 想让 Codex 远程处理 GitHub 项目的人 | GitHub 仓库 |

**新手的阅读与下手建议：**

> 如果你主要做本地项目、网页练习和日常开发，**优先从 Codex App 开始通常就够用了**；等你熟悉 Git、终端和团队协作后，再逐步补 CLI、IDE Extension 和 Web / Cloud。

---

## 四、第一次上手

### 4.1 Codex App（新手最推荐）

#### 下载与安装

**macOS 安装**
1. 点击左上角苹果图标 →「关于本机」，确认芯片类型：
   - Apple M1/M2/M3/M4 → 选 **Apple Silicon 版本**
   - Intel → 选 **Intel 版本**
2. 进入 Codex App 官方页面，下载对应版本，打开安装包，把 Codex 拖进「应用程序」文件夹。
3. 第一次打开若提示"从互联网下载的应用"，选择「打开」即可。

**Windows 安装**
1. 进入 Codex App 官方页面，选择 Windows 版本。
2. 一般会跳转到 Microsoft Store 安装，点击「获取」或「安装」即可。

#### 第一次打开

登录完成后，系统会让你**选择一个项目目录**。可以理解为：Codex 要进哪个文件夹工作。

- 新手建议第一次选一个干净的练习目录（如 `hello-codex`），不要直接选 C 盘，也不要一上来就选重要工作项目。
- 推荐结构：
  ```
  AI-Codex-Projects/
  └── hello-codex/
      └── index.html
  ```

#### 必须懂的 6 个概念（用"公司"来类比）

| 概念 | 简单理解 | 公司类比 |
|------|---------|---------|
| **项目目录** | Codex 要进哪个文件夹工作 | 公司的地址 |
| **项目列表** | 你交给 Codex 的不同代码文件夹 | 公司的项目部 |
| **Thread（对话）** | 同一个项目里的一个任务对话 | 项目部里的一个员工 |
| **任务窗口** | 你和 Codex 对话、下指令的地方 | 给员工下指令的地方 |
| **Review Pane** | 检查 Codex 改了什么的地方 | 作业检查区 |
| **Diff** | 新增和删除的代码对比 | 作业前后对照 |

> **小白记住：项目 = 一个公司，thread = 公司里的一个员工。一个清楚的任务，开一个 thread。** 不要把所有事情都塞进同一个 thread，否则项目会乱、Codex 也容易理解错边界。

#### 第一次推荐操作流程

1. 登录 ChatGPT
2. 选择一个练习项目目录
3. 新建或选择一个 thread
4. 在任务窗口输入一个简单任务
5. 等 Codex 修改文件
6. 打开 Review Pane
7. 查看 diff
8. 确认没问题后再继续修改

**推荐第一个任务**（足够简单，用来熟悉流程）：

```
请帮我做一个简单网页，要求：
1. 黑色背景
2. 页面中间显示大字 Hello, Codex
3. 字体白色
4. 页面整体水平和垂直居中
5. 只使用 HTML 和 CSS
```

#### 关于 Diff（最重要的一步）

Diff 是代码改动对比。**绿色 = 新增内容，红色 = 删除内容。**

> 每次 Codex 完成任务后，**先看 diff，再决定要不要接受**。不要只看它的文字总结，也不要只看最终页面。因为 Codex 有时候可能会：顺手改了你没要求改的地方、删除了某些你还需要的代码、把简单代码改复杂、修改了多个文件但没说清楚。

#### 等待批准 / 归档

- **等待批准**：Codex 执行任务时经常需要你权限批准，会在对话处提示"等待批准"，点击允许后继续。
- **归档（Archive）**：把已完成、暂时不用的 thread 收起来，让任务列表更干净（不是删除代码，也不是合并代码）。

#### 设置里要关注的两点

- **剩余额度**：查看当前账号额度、速率限制或使用情况（具体以界面为准）。
- **对话窗口 / 权限控制**：见下一章。

---

### 4.2 Codex CLI（命令行版）

#### 安装

**macOS / Linux（两种常见方式）**

方式一：npm 安装（已装 Node.js 推荐）
```bash
node -v      # 确认 Node.js 已装
npm -v
npm install -g @openai/codex
codex --version
```

方式二：Homebrew（Mac）
```bash
brew install --cask codex
codex
```

**Windows**
```powershell
node -v
npm -v
npm install -g @openai/codex
codex --version
```
> Windows 用户第一次使用时，建议不要在系统目录（C:\、桌面、下载文件夹、重要资料文件夹）里运行 Codex，先建练习目录如 `D:\AI-Codex-Projects\hello-codex`。

另一种安装方式（来自官方文档站）：
```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

#### 第一次运行与登录

```bash
codex          # 启动，首次会提示登录
```
两种登录方式：
1. **用 ChatGPT 账号登录**（小白首选）：`codex login` → 选 `Sign in with ChatGPT` → 浏览器打开登录页 → 登录后回传终端。
2. **用 OpenAI API Key 登录**（开发者/自动化/CI）：设置环境变量后 `codex login --with-api-key`。

> API Key 很敏感：不要写进代码、不要发别人、不要截图公开、不要上传 GitHub、不要放进 README 或前端网页。泄露了立刻去 OpenAI Platform 删除或重新生成。

查看/退出登录：
```bash
codex login status
codex logout
```

#### 新手最该记住的 10 个终端命令

| 排名 | 命令 | 为什么重要 |
|------|------|-----------|
| 1 | `codex` | 启动 Codex CLI |
| 2 | `codex login` | 登录账号 |
| 3 | `codex login status` | 检查登录状态 |
| 4 | `codex doctor` | 排查环境问题 |
| 5 | `codex --version` | 查看版本 |
| 6 | `codex resume --last` | 接着上次任务继续 |
| 7 | `codex archive` | 归档不用的任务 |
| 8 | `codex update` | 更新 Codex |
| 9 | `codex exec "任务"` | 一次性执行任务 |
| 10 | `codex logout` | 退出登录 |

推荐新手工作流：
```bash
cd 项目目录
git status
codex                 # 启动，输入任务
/diff                 # 看改动
git diff              # 再在 Git 里检查一次
git add .
git commit -m "说明"
codex archive         # 或 /quit 退出
```

#### 斜杠命令（进入 Codex 后输入，以 `/` 开头）

新手最该记住的 8 个：

| 命令 | 作用 |
|------|------|
| `/diff` | 看 Codex 实际改了什么 |
| `/plan` | 复杂任务先让它给计划 |
| `/permissions` | 控制权限，避免乱改 |
| `/model` | 切换模型和推理强度 |
| `/status` | 查看当前模型、权限、上下文 |
| `/init` | 生成项目规则文件 AGENTS.md |
| `/compact` | 长对话压缩重点 |
| `/quit` | 退出 Codex |

推荐 CLI 使用流程：
```
/init → /permissions → /model → /plan → 输入任务 → /diff → /review → /status → /compact → /quit
```

#### 危险命令与危险参数（看到先问）

| 命令 / 参数 | 为什么危险 | 新手建议 |
|------------|-----------|---------|
| `--sandbox danger-full-access` | 放开文件和网络限制 | 不要用 |
| `--dangerously-bypass-approvals-and-sandbox` | 跳过审批和沙盒 | 不要用 |
| `--yolo` | 上面那个危险参数的别名 | 不要用 |
| `--ask-for-approval never` | 操作时不再问你 | 新手不要用 |
| `sudo` | 可能修改系统级内容 | 不懂不要允许 |
| `rm -rf` | 可能删除大量文件 | 高危 |
| `git reset --hard` | 可能丢失未保存改动 | 先确认 |
| `git clean -fd` | 可能删除未跟踪文件 | 先确认 |
| `curl xxx \| sh` | 下载脚本并直接执行 | 高危 |

看到这些内容，先让 Codex 解释：
```
请解释这条命令的作用、风险，以及有没有更安全的替代方案。
```

---

### 4.3 Codex IDE Extension（编辑器插件）

把 Codex 直接装进 VS Code / Cursor / Windsurf 的侧边栏里使用。

**安装步骤**：打开编辑器 → 扩展市场 → 搜索 Codex → 安装 OpenAI 的 Codex 扩展 → 重启编辑器 → 侧边栏找到 Codex → 登录账号 → 打开项目文件夹开始使用。

**能做什么**：读当前文件、读选中代码、直接改代码、运行命令、修复报错、生成文档、切换模型、调整推理、控制权限、委托云端。

**支持编辑器**：VS Code、VS Code Insiders、Cursor、Windsurf、JetBrains 系列（IntelliJ / PyCharm / WebStorm / Rider）。新手优先推荐 VS Code 或 Cursor。

### 4.4 Codex Web / Cloud（网页云端）

在网页里使用，连接 GitHub 仓库，让 Codex 在云端环境读取代码、执行任务、修改文件，并生成可 review 的结果。

- 入口：`chatgpt.com/codex`
- 流程：登录 ChatGPT → 连接 GitHub → 选仓库 → 选分支 → 输入任务 → 等云端运行 → 看结果和 diff → 满意后创建 Pull Request（PR）
- **小白建议**：刚开始做本地练习用 Codex App；项目放到 GitHub 后，再学 Codex Web。
- 关键概念：**Repository（仓库）= 放在 GitHub 上的项目文件夹；Branch（分支）= 代码的独立版本；PR = 把修改后的版本提交给你检查。**

> Codex Web 安全规则：不要一上来授权所有 GitHub 仓库；不要让 Codex 自动合并 PR；不要把 API Key、密码、token 写进任务；PR 里一定要看 diff；看不懂的改动不要合并。

---

## 五、安全与权限（一定要看）

### 5.1 沙盒（Sandbox）= Codex 的安全围栏

Codex App 不是普通聊天工具，它能读文件、改文件、运行命令，所以必须有一个"围栏"限制它能碰哪里、能不能联网、能不能改项目外的文件。

官方 sandbox 模式包括 `read-only`、`workspace-write`、`danger-full-access` 几类。对应关系：

| 你看到的选项 | 和 Sandbox 的关系 | 建议 |
|------------|-----------------|------|
| 请求批准 | 有沙盒限制，越界操作先问你 | ✅ 新手推荐 |
| 替我审批 | 系统帮你自动判断一部分审批 | 可用 |
| 完全访问权限 | 放开沙盒，可在电脑上执行任何操作 | ❌ 风险最高，别开 |

> **一句话：Sandbox 决定 Codex 能不能看文件、改文件、访问项目外目录、联网、运行命令。新手不要一开始开完全访问权限。**

### 5.2 推荐的权限组合

CLI 新手推荐：
```bash
codex --sandbox workspace-write --ask-for-approval on-request
```
意思是：Codex 可以在当前项目里工作，但敏感操作要先问我。

对应设置：
- `sandbox: workspace-write` = 允许在当前项目里工作
- `approval: on-request` = 敏感操作先问你

**不要随便用**：`danger-full-access`、`--yolo`、`--dangerously-bypass-approvals-and-sandbox`。

### 5.3 API Key 保护

- 用 `.env` 文件存放密钥，且**不要上传到 Git/GitHub**（配合 `.gitignore`）。
- 不要把 API Key：写进代码、发别人、截图公开、上传 GitHub、放进 README、放进前端网页、提交 Git 仓库。
- 泄露立刻去 OpenAI Platform 删除或重新生成。

### 5.4 用 Git 兜底（最重要的一条安全习惯）

没有 Git，Codex 改错了你很难回退；有了 Git，你可以随时检查和恢复。

```bash
git init
git add .
git commit -m "initial commit"
# Codex 每次改完：
git status      # 看哪些文件变了
git diff        # 看具体变了什么
# 不满意：git checkout / 让 Codex revert
```

---

## 六、模型、推理强度与额度

> 以下内容整理自 Codex 中文文档站，具体以你账号显示为准。

### 6.1 推荐模型（当前）

| 模型 | 定位 |
|------|------|
| **gpt-5.6-sol** | 旗舰，复杂编码 / Computer Use / 研究 / 网安最强（Codex 云端） |
| **gpt-5.6-terra** | 均衡日常，低成本媲美 GPT-5.5（Codex 云端） |
| **gpt-5.6-luna** | 快速经济，适合边界清晰、可重复工作（Codex 云端） |
| **gpt-5.5** | 上一代前沿，复杂编码 / 知识工作 / 研究 |

桌面 App、CLI、IDE 扩展共用同一个 `config.toml`，可指定 `model = "gpt-5.6"`；未指定时用推荐模型。云端任务目前无法更改默认模型。

> 已弃用提醒：通过 ChatGPT 登录时，`gpt-5.2` 与 `gpt-5.3-codex` 已弃用，请更新到最新模型。

### 6.2 推理强度（四档）

| 强度 | 简单来说 | 适合任务 |
|------|---------|---------|
| 低 / Light | 想得少，速度快，省额度 | 改文案、改颜色、小问题 |
| 中 / Medium | 平衡速度和质量 | 普通网页、简单 bug、日常开发 |
| 高 / High / Extra High | 想得更深，适合复杂问题 | 多文件修改、复杂 bug、重构 |
| Max / Ultra | 最认真、最慢、最耗 | 最难的问题、架构分析、可拆分复杂任务并行处理 |

> 新手建议：**普通任务用默认模型 + 中推理；复杂 bug 用高推理；简单改文案用低推理。不要所有任务都开最高推理。**

### 6.3 套餐与价格

Codex 已包含在你的 ChatGPT Free / Go / Plus / Pro / Business / Edu / Enterprise 套餐中，两者共享使用量。

| 套餐 | 价格 | Codex 能力要点 |
|------|------|--------------|
| Free | $0 / 月 | 简短编码任务体验 |
| Go | $8 / 月 | 轻量编码任务 |
| Plus | $20 / 月 | Web / CLI / IDE / iOS 中使用；GPT-5.6 系列；可用 credits 扩展 |
| Pro | $100 / 月起 | 可用 GPT-5.3-Codex-Spark 研究预览；用量可达 Plus 的 5 倍或 20 倍 |
| Business | $20–25 / 用户 / 月 | 安全专用工作区，SAML SSO、MFA 等 |
| Enterprise / Edu | 联系销售 | SCIM、EKM、RBAC、审计日志等 |

**API Key 按 token 计费**（CLI / SDK / IDE 中使用，不含云端功能）。示例费率（每百万 token）：

| 模型 | 输入 | 缓存输入 | 输出 |
|------|------|---------|------|
| gpt-5.6 Sol | 125 | 12.5 | 750 |
| gpt-5.6 Terra | 62.5 | 6.25 | 375 |
| gpt-5.6 Luna | 25 | 2.5 | 150 |

> 额度规则：能发多少条消息取决于模型、任务规模、本地还是云端。本地消息与云端任务共享一个**五小时窗口**，可能还有额外每周限制。Plus / Pro 达到限制后可购买额外 credits，无需升级计划。

**省额度建议**：小任务不要开最高推理；不要一次让 Codex 扫整个项目；不要反复让它大范围重构；能指定文件就指定文件；复杂任务先 `/plan` 再修改。

---

## 七、核心功能详解

### 7.1 自动化

Codex 自动化 = 让 Codex 不只是"听你指挥"，而是能按规则定期帮你巡查项目、发现问题、处理问题。就像给项目请了一个"AI 值班工程师"：平时不打扰你，有问题来提醒，简单问题先尝试修，最后让你审核决定。

示例：让 Codex 每周复盘近期会话记录，沉淀成可复用的工作流档案（注意：不要复现原始日志、隐私内容、密钥、长对话原文）。

### 7.2 插件 / Skill / MCP —— 最容易混淆的三个概念

记住一张总表：

| 对比 | 插件 Plugin | Skill | MCP |
|------|-----------|-------|-----|
| 一句话 | 能力安装包 | 一套固定工作方法 | 连接外部工具的标准接口 |
| 解决什么 | 安装、打包、分发能力 | 同类任务"怎么做" | "连接什么工具或数据" |
| 范围 | 最大，可打包 Skill、MCP | 较小，单类任务流程 | 单个外部工具或数据源 |
| 类比 | 工具箱 | 工具箱里的说明书 | 给工具箱接电的插座 |
| 谁来用 | 普通用户一键安装 | 普通用户也能用 | 更偏开发者和团队配置 |
| 举例 | GitHub 插件、Figma 插件 | README Skill、代码 Review Skill | 数据库 MCP、文档 MCP |

> **一句话记住：插件可以把 Skill 和 MCP 打包成更容易安装的能力包；Skill 管"怎么做"，MCP 管"连什么工具"。**
> 需求判断：**"怎么做"的问题用 Skill，"连接什么工具"的问题用 MCP。**

### 7.3 Skill（固定工作方法）

如果你经常让 Codex 做同一类任务（写 README、做代码 Review、生成网页、整理文档），就可以把这套流程做成 Skill。

**最简单的 SKILL.md 结构**：
```
# Skill 名称
## 适用场景
## 工作目标
## 工作流程
## 输出格式
## 注意事项
```

**怎么用**：
- 用已有 Skill：在 Codex CLI 输入 `/skills`，或直接用 `$readme-skill` 这样的名字调用。
- 用 `$skill-creator` 创建：告诉它你想创建什么 Skill、触发场景、工作流程、输出格式、限制，它会帮你生成 SKILL.md。
- 手动创建：在项目 `.agents/skills/技能名/SKILL.md` 写文件。

**放置位置**：
- 项目里的 `.agents/skills` → 只给当前项目用
- 用户级 Skill 目录 → 多个项目通用
- 团队 / 管理员配置 → 团队共享
- 插件里 → 打包分发给别人安装

### 7.4 插件（能力包）

在 Codex App 里：打开 App → 搜索/浏览插件 → 点开详情 → 点 Add to Codex → 新开一个 thread 使用。
在 Codex CLI 里：启动 `codex` → 输入 `/plugins` → 搜索、Install、Uninstall、Space（启停）。

常见能力方向：Chrome（操作浏览器）、GitHub（仓库协作）、Computer Use（操作电脑）、Build Web Apps（一句话生成网页）、Figma（设计稿转代码）、Documents / Presentations / Spreadsheets（办公交付）、HyperFrames / Remotion（视频生成）。

### 7.5 MCP（连接外部工具的接口）

MCP 让 Codex 连接更多外部工具、数据源或服务（文档 MCP、数据库 MCP、GitHub MCP、Figma MCP、Notion MCP、浏览器 MCP 等）。

CLI 常用命令：
```bash
codex mcp list                       # 查看已配置
codex mcp add context7 -- npx -y @upstash/context7-mcp   # 添加
codex mcp remove context7            # 删除
/mcp                                 # 会话内查看可用工具
```
配置写在 `~/.codex/config.toml`。新手建议先用于不需要复杂授权的文档类 MCP。

### 7.6 记忆系统（AGENTS.md）

让 Codex 记住长期有用的信息。**AGENTS.md 是写给 Codex 看的项目规则说明书。**

| 文件 | 主要读者 | 作用 |
|------|---------|------|
| README.md | 人 | 告诉人项目是什么、怎么装、怎么用 |
| AGENTS.md | Codex / AI Agent | 告诉 AI 在这个项目里应该怎么工作 |
| .gitignore | Git | 告诉 Git 哪些文件不要上传 |

**放在哪里**：
- 项目根目录 `AGENTS.md` → 整个项目的总规则
- 子目录里的 `AGENTS.md` → 某个模块的专属规则
- 用户级 `~/.codex/AGENTS.md` → 你所有项目的个人通用规则

可以在 Codex App 设置里找到"个性化 / 指令"，输入个人通用偏好（例如：**禁止批量删除文件或目录**，需要删除时一次只删一个明确路径的文件）。

一个前端项目 AGENTS.md 模板要点：写清技术栈、常用命令（install/dev/build）、项目结构、代码规范、UI 规则、禁止事项（不改 .env、不输出密钥、不删核心功能、不随便加依赖）、完成任务后输出"改了哪些文件 / 为什么 / 是否要 build / 提醒检查 diff"。

### 7.7 代码管理（Git 与 GitHub）

| 概念 | 简单来说 | 作用 |
|------|---------|------|
| Repository | 一个代码仓库 | 存放整个项目 |
| Commit | 一次代码存档 | 记录这次改了什么 |
| Branch | 分支 | 不影响主线的情况下改代码 |
| Diff | 改动对比 | 看新增、删除、修改了什么 |
| Stage | 暂存区 | 准备把哪些改动保存进 commit |
| Merge | 合并 | 把一个分支的改动合到另一个 |
| Conflict | 冲突 | 两边改了同一处，需手动选择 |
| Push / Pull | 推送 / 拉取 | 上传到 GitHub / 同步最新代码 |
| Clone | 克隆 | 从 GitHub 下载项目到本地 |

**Git Worktree**：给同一个 Git 项目额外开一个独立工作副本（像草稿本），效果满意后再合并回正式项目。适合让 Codex 大胆改代码、同时做多个任务、比较大方案 A/B/C、降低污染主项目的风险。

在 Codex 中使用 Git 的标准流程：
```
初始化 Git → 写好 .gitignore → 先 commit 一次 → 新建分支 → 让 Codex 修改 → 查看 diff →
运行项目/构建 → 满意后 commit → push 到 GitHub → 创建 PR
```

### 7.8 云端运行（Cloud）

| 模式 | 运行位置 | 简单来说 |
|------|---------|---------|
| Local | 你的电脑本地项目 | Codex 直接改你电脑里的代码 |
| Worktree | 你的电脑本地副本 | Codex 在安全副本里改代码 |
| Cloud | OpenAI 云端环境 | Codex 在云端拉取 GitHub 仓库并处理任务 |

云端运行适合：你不方便一直开着本地电脑时继续处理；适合修 bug、改功能、写文档、代码 review、处理 issue。不适合：本地私密文件、没上传 GitHub 的项目、高风险生产操作。

---

## 八、标准工作流：六步法

很多人刚开始用 Codex，会直接一句话丢给它"帮我做个网站 / 改这个功能"。这样不是不行，但容易出问题：AI 改得很快，你却不知道它到底改了什么，也不敢放心交付。

真正稳定的方式，是让需求经过 **"理解 → 计划 → 修改 → 验证 → 检查 → 验收"** 这几步。

### 标准六步

| 步骤 | 名称 | 目的 |
|------|------|------|
| 1 | 需求拆解 | 先让 Codex 知道项目是什么，避免不了解结构就乱改 |
| 2 | 制定计划 | 先列要做什么，确认后再动手，避免一步改太多 |
| 3 | 小步实现 | 一次只改一小块，降低出错概率，方便回滚 |
| 4 | 测试 | 改完运行检查并手动验证 |
| 5 | 代码审查 | 看 diff，检查改得对不对、有没有风险 |
| 6 | 提交与复盘 | 提交代码并沉淀经验 |

### 第一步：需求拆解

别只说"优化首页"。先把需求拆成关键问题：
- **背景是什么**：项目处于什么阶段、遇到什么情况、为什么现在要改、属于什么类型（UI / Bug / 新功能 / 重构）。
- **要解决什么具体问题**：把"优化首页"改成"优化首页首屏标题、副标题和 CTA 按钮"。
- **哪些文件可能相关**：提前告诉 Codex（如 `app/page.tsx`、`components/Hero.tsx`）。
- **哪些功能不能动**：登录逻辑、接口地址、数据结构、路由结构、已有组件、依赖版本。
- **什么结果算完成**：UI 优化 / Bug 修复 / 新功能 / 性能优化 各自的完成标准。
- **需要哪些测试**：页面预览、控制台检查、构建测试、单元测试、手动流程、移动端。
- **有哪些风险**：影响范围过大、样式污染、依赖风险、逻辑风险、数据风险、兼容风险。

### 第二步：让 Codex 制定计划

先不要写代码。让 Codex 先输出计划，你确认后再执行：
```
先不要写代码，也不要修改任何文件。
请先根据当前需求和项目结构，制定一个修改计划。等我确认后，再开始执行。
```
（也可以在 App / CLI 里用 `/plan` 进入计划模式。）

### 第三步：小步实现

**一次只改一个功能点。** 比如优化首页拆成：①只优化首屏标题副标题 ②只调整 CTA 按钮 ③只优化移动端布局 ④只补充卖点卡片 ⑤只处理最终样式细节。

明确限制：
```
本次只实现当前功能点。
不要顺手重构无关代码。
不要修改命名、目录结构、依赖版本和全局配置。
如果遇到不确定，请先停下来问我，不要自行决定。
```

### 第四步：测试

不是相信 Codex 说"完成"，而是用结果证明它真的完成。按顺序：
1. **单元测试**：`npm test` / `pnpm test`
2. **类型检查**：`npm run typecheck` / `tsc --noEmit`
3. **lint**：`npm run lint`
4. **构建**：`npm run build`
5. **手动测试**：UI、表单、登录、支付、上传必须手动点一遍
6. **浏览器测试**：看页面显示、Console 报错、Network、移动端
7. **回归测试**：不只测新功能，还要测旧功能有没有被改坏

### 第五步：代码审查

两轮审查：**Codex 自审 + 人工审查**。最终交付的人是你，不是 Codex。重点盯 diff 的四类高风险：
- **边界条件**：空数据、接口失败、未登录、权限不足、移动端尺寸、重复点击
- **安全问题**：是否暴露密钥/token、权限判断是否缺失、输入是否校验
- **是否误删**：看似没用、实际有用的代码被删（旧组件、fallback、配置项）
- **业务逻辑**：代码能跑但逻辑错（跳错页、价格算错、越权）

> 涉及登录、支付、权限、数据库、鉴权等重要代码，建议用第二个模型做交叉审查（一个写、一个挑错），但它的建议同样不能全盘接受。

### 第六步：提交与复盘

交付不是结束，复盘才是下一次效率提升的开始。
- **生成 commit**：用 conventional commit 格式（`feat:` / `fix:` / `style:` / `refactor:` / `docs:`），说明改了什么、为什么、影响哪里、是否通过测试。
- **写 PR**：说明本次修改、原因、涉及文件、测试结果、风险、需要 reviewer 重点看的地方。
- **记录问题**：这次过程中遇到什么问题、原因、如何解决、下次如何避免。
- **沉淀 Prompt**：好用的提示词（如"不要顺手重构无关代码"）记下来，以后作为固定规则。
- **更新 AGENTS.md**：以后每次都要遵守的规则，写进项目级 AGENTS.md。

---

## 九、实战案例库

以下案例来自《Codex 橙皮书》，均以"宠物零零食"项目演示，核心流程一致，供你照搬。

### 案例一：制作宠物零零食前端页面网站
1. 本地创建文件夹 `Pet treats`，选择该文件夹。
2. 开启计划模式，生成初步项目计划，确认后执行。
3. 打开 `index.html` 预览，用注释功能在页面做细节修改。
4. 创建 Git 仓库管理代码。
5. 新增"月销量 / 热销榜"等功能。
6. 检查没问题后 push 代码，上传到 GitHub 仓库。
7. 通过 **GitHub Pages** 发布（Settings → Pages → 保存，等几分钟得到链接）。
   > GitHub Pages 适合托管静态网站（HTML/CSS/JS/静态资源），不适合需要后端、数据库或敏感交易的逻辑。

### 案例二：给网站增加功能和优化页面
- 新建用户登录注册页面（购买需保存地址信息）。
- 创建宠物分类并在分类下做食品分类（先用计划模式确认 AI 理解需求）。
- 用注释功能优化细节；加入购物车后点击购买提示确认地址；提交 Git 保存。

### 案例三：制作管理后台
- 先使用计划模式 → 检查效果 → 提交 Git 保存代码。

### 案例四：制作品牌招商 PPT
- 安装 PPT Skill（把 GitHub 上对应 Skill 地址发给 Codex 让它安装）。
- 用 `/` 选择对应 Skill，生成完整招商 PPT，下载查看。

### 案例五：制作宣传视频
- 安装视频插件（如 HyperFrames）。
- 计划生成视频 → 效果预览 → 得到成品宣传视频。

---

## 十、附录

### 10.1 常见问题排查

**安装类**
- `codex --version` 没输出 → 没装好，重新安装
- `command not found` → 命令没加入 PATH，重开终端或重装
- Windows 安装后找不到命令 → PowerShell 没刷新环境变量，关闭重开

**登录类**
- 不知道有没有登录 → `codex login status`
- 浏览器没自动打开 → `codex login --device-auth`
- API Key 登录失败 → 检查 `OPENAI_API_KEY` 环境变量

**项目目录类**
- Codex 看不到项目文件 → 先 `cd 项目目录`
- Codex 读错文件 → 退出后进入正确目录重启
- 一句话：**你在哪个目录运行 `codex`，它就默认把那个目录当项目。**

**权限和沙盒类**
- 提示需要批准 → 看懂后再允许
- 不能联网 → 沙盒限制，需要时手动批准
- 推荐设置：`sandbox: workspace-write` + `approval: on-request`

**命令运行类**
- `npm run dev` 失败 → 先看 `package.json`
- 命令卡住 → 用 `/ps` 查看后台任务，`/stop` 停止

**Diff 和改动类**
- 不知道改了什么 → 输入 `/diff`
- 改动太多 → 要求最小改动
- 删了重要代码 → 用 Git 恢复或让它 revert

**通用排查流程**：
```
codex --version → codex login status → pwd/cd 确认目录 → git status →
codex doctor → /permissions → /diff → /ps → /stop → /compact
```

### 10.2 第三方模型接入（CC Switch + DeepSeek，非官方）

> 这类方式不属于 OpenAI 官方功能，兼容性、稳定性、隐私和费用以第三方工具与模型服务商为准。重要项目建议先用测试仓库验证。

**CC Switch** 是第三方开源桌面工具，用来统一管理不同 Agent 工具（Claude Code、Codex、Gemini CLI 等）的配置，核心用途：Provider 切换、MCP 统一管理、Skills 管理。

以接入 DeepSeek 为例：
1. 进入官网 `https://ccswitch.io/zh/` 下载安装。
2. 在 DeepSeek 官网创建 API Key。
3. 打开 CC Switch → 添加模型 → 粘贴 API Key。
4. 开启本地路由映射（设置里将路由全部打开）→ 启用。
5. 若 CC Switch 路由、模型服务和 Codex 侧配置都兼容，再打开 Codex 就可能通过这套非官方路由使用 DeepSeek 等第三方模型。

### 10.3 术语表

| 术语 | 意思 |
|------|------|
| Codex | OpenAI 的 AI 工程编程助手（Agent） |
| Thread | 同一个项目里的一个任务对话 |
| Diff | 代码改动对比（绿=新增，红=删除） |
| Review Pane | 检查 Codex 改了什么的地方 |
| Sandbox（沙盒） | 限制 Codex 能碰哪里的安全围栏 |
| AGENTS.md | 写给 Codex 看的项目规则说明书 |
| Skill | 一套固定工作方法（"怎么做"） |
| Plugin（插件） | 可安装的能力包（可含 Skill / MCP） |
| MCP | 连接外部工具的标准接口（"连什么"） |
| Worktree | Git 项目的独立工作副本（草稿本） |
| PR（Pull Request） | 把修改提交给你检查的"修改申请" |
| conventional commit | `feat:`/`fix:`/`style:` 等规范提交格式 |

---

> **最后一句给小白的话**：Codex 的强大不在于"一句话生成整个项目"，而在于你能用清晰的边界、小步的节奏、看完 diff 再接受的纪律，把它变成可靠的工程执行伙伴。先从一个 `Hello, Codex` 网页开始，再慢慢打开 Skill、自动化和云端能力。
