# Codex 中文文档站

OpenAI Codex 中文教程与文档站（静态站点），部署到 **https://codex.hermesai.top/**。

视觉风格对齐参考站 [`/Users/lvy/claudecode/play`](https://hermesai.top)（深色主题、卡片、网格、渐变、按钮），内容整理自官方文档与社区实战课。

> ⚠️ 本站为社区整理的非官方中文文档站，仅供学习交流。

---

## 目录结构

```
codex/
├── index.html              # 首页
├── start.html              # 快速上手总览（9 步 + 开发者路径）
├── start-01.html          #   子页：Codex 是什么
├── start-02.html          #   子页：桌面 App 安装
├── start-06.html          #   子页：第一个任务
├── start-10.html          #   子页：安装 CLI
├── office.html             # 办公实战总览（8 篇卡片）
├── office-01.html … office-08.html   # 8 个实战子页
├── docs.html               # 文档中心总览
├── docs-quickstart.html    #   子页：快速开始
├── docs-cli.html           #   子页：Codex CLI
├── docs-pricing.html       #   子页：定价
├── docs-models.html        #   子页：模型
├── docs-skills.html        #   子页：技能与插件
├── nav.js                  # 统一导航（注入式，复用 play 模式）
├── assets/site.css         # 设计系统（复用 play，品牌色微调为 Codex 青绿）
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .github/workflows/deploy.yml   # git-push CI 部署
└── nginx/codex.hermesai.top.conf  # 服务器 nginx 虚拟主机配置
```

---

## 本地预览

纯静态，直接用浏览器打开 `index.html` 即可；或起一个本地服务器：

```bash
python3 -m http.server 8080
# 浏览器访问 http://localhost:8080/
```

---

## 部署说明（git-push 自动部署）

部署方式与参考站 `play` 完全一致：把仓库 push 到 `main` 分支，GitHub Actions 通过 SSH 把生成的文件同步到服务器 `/var/www/codex/`。

### 1. 配置 SSH 私钥

在 GitHub 仓库 **Settings → Secrets and variables → Actions → New repository secret**：

- Name: `SSH_PRIVATE_KEY`
- Value: 能登录服务器 `47.253.230.255`（root）的 **私钥**（对应公钥已放入服务器 `~/.ssh/authorized_keys`）

> 仓库地址占位为 `git@github.com:leaarningthinking/codex.git`；若你用自己的仓库，请修改 `.github/workflows/deploy.yml` 中的 `REPO_URL`。

### 2. 触发部署

```bash
git add -A
git commit -m "deploy codex site"
git push origin main
```

`deploy.yml` 会：

1. 若 `/tmp/codex_repo/.git` 不存在 → `git clone` 到 `/tmp/codex_repo`；
2. `git fetch --prune origin main && git reset --hard origin/main`；
3. `git clean -fd`；
4. 将 `index.html / start*.html / office*.html / docs*.html / nav.js / assets/ / robots.txt / sitemap.xml / favicon.svg` 复制到 `/var/www/codex/`。

### 3. DNS

确保 `codex.hermesai.top` 的 A 记录已指向 `47.253.230.255`（已设则可跳过）。

### 4. 服务器侧预置（一次性）

部署前在服务器上手动准备目录与 nginx 虚拟主机：

```bash
# 建站点目录
mkdir -p /var/www/codex

# 放入 nginx 虚拟主机
cp nginx/codex.hermesai.top.conf /etc/nginx/conf.d/
nginx -t && systemctl reload nginx
```

`nginx/codex.hermesai.top.conf` 已写好 `listen 80`、`root /var/www/codex`、`index index.html`、
`try_files $uri $uri/ =404` 及访问/错误日志。文件底部附有 **HTTPS / 重定向** 的注释示例，
配置好证书后取消对应行注释即可启用 443。

---

## 内容来源

| 板块 | 来源 |
|------|------|
| 快速上手 9 步 + 开发者路径 | https://codexguide.ai/start/ 及各子页 |
| 办公实战 8 篇（问补做） | https://focuxdot.github.io/codex-zh/office-tutorials/ |
| 文档中心各主题 | https://www.codex-docs.com/docs 及导航主题页 |

所有页面内容均基于上述来源抓取整理，非占位虚构。

---

© 2026 Codex 中文文档站 · 内容整理自官方文档与社区翻译。
