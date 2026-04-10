<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/97ae102a-965c-4873-9341-5454429c5287

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## 推送到 GitHub

本仓库已 `git init` 并完成首次提交（分支 `main`）。远程需你在 GitHub 上创建并推送：

**方式 A — GitHub CLI（已在本机安装 `gh`）**

```bash
# 在仓库根目录执行
gh auth login          # 浏览器或 token 登录，一次性
gh repo create sbti-人格测试 --public --source=. --remote=origin --push
```

仓库名可改成你喜欢的英文名（如 `sbti-test`）。若远程已存在空仓库：

```bash
gh auth login
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

**方式 B — 网页创建**

1. 打开 [github.com/new](https://github.com/new)，新建空仓库（不要勾选添加 README）。
2. 在项目目录执行：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

`.env.local` 已在 `.gitignore` 中，不会被推送。

## 部署（与 sbti.unun.dev 同类：Cloudflare Pages 静态站）

构建产物为纯静态文件（`dist/`），适合 **Cloudflare Pages**（免费）+ 任意注册商域名（如 Spaceship）解析到 Cloudflare。

### 在 Cloudflare Dashboard 里接 Git（推荐）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库，构建设置：
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Root directory**：`/`（默认）
3. **Environment variables**（构建时需要）：添加 `GEMINI_API_KEY`，与本地 `.env.local` 相同（Vite 在 build 时注入）。若暂不调用 Gemini，可先留空或占位，但相关 AI 功能不可用。
4. 保存并首次部署。默认会获得 `*.pages.dev` 子域名。

### 绑定自己的域名（例如 `sbti.example.com`）

1. 在 Pages 项目 → **Custom domains** 里添加域名。
2. 按 Cloudflare 提示，在域名注册商（Spaceship、Cloudflare Registrar 等）为根域或子域添加 **CNAME** 指向 Pages 提供的目标。
3. 若整个域已托管在 Cloudflare，按向导一键验证即可。

### 本地上传（不用 Git）

```bash
npm run build
npx wrangler pages deploy dist --project-name=你的项目名
```

需已登录 Wrangler（`npx wrangler login`）。也可在 Dashboard 里用 **Direct Upload** 上传 `dist` 压缩包。

### 说明

- 项目根目录的 `public/_redirects` 会在构建时复制到 `dist`，用于 SPA 路由回退（与常见 Cloudflare Pages 配置一致）。
- `GEMINI_API_KEY` 经 Vite 打进前端包，**会暴露在浏览器中**；若需保密，应改为后端或 Worker 代理调用，与「纯静态托管」是不同架构。
