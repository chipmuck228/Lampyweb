# Lampy Web Homepage

Lampy 品牌宣传首页。这是静态可部署的 Next.js 站点，不实现记录、登录、上传或家庭业务功能。

## 环境要求

- Node.js 20 或更新版本
- npm 10 或更新版本

## 安装

在本目录执行：

```bash
cd apps/web
npm install
npx playwright install chromium
```

复制环境变量：

```bash
cp .env.example .env.local
```

## 本地启动

本机 3000 端口常被其他项目占用。请指定 3200：

```bash
npm run dev -- -H 127.0.0.1 -p 3200
```

浏览器打开 [http://127.0.0.1:3200](http://127.0.0.1:3200)。仓库根目录的 `npm run dev` 会执行同一条命令。

## 测试

```bash
npm run typecheck
npm run lint
npm test
npm run e2e
```

`npm test` 覆盖下载链接占位/正式状态，以及首页语义：单一 `h1`、主要 Sections、下载链接。

`npm run e2e` 使用 Playwright 验证首页加载、锚点导航、移动菜单、iOS/Android 占位链接，以及 320px 无横向溢出。E2E 开发服务器使用 `http://127.0.0.1:3100`，避免和其他本地 3000 端口冲突。

## 构建

```bash
npm run build
```

静态文件输出到 `out/`。本地预览：

```bash
npm start
```

`npm start` 使用 `serve` 托管 `out/`，地址为 [http://localhost:3000](http://localhost:3000)。

## 环境变量

| 变量 | 作用 | 默认/占位 |
|---|---|---|
| `NEXT_PUBLIC_IOS_APP_URL` | iOS 下载地址 | `https://example.com/lampy/ios` |
| `NEXT_PUBLIC_ANDROID_APP_URL` | Android 下载地址 | `https://example.com/lampy/android` |
| `NEXT_PUBLIC_DOWNLOADS_LIVE` | 是否显示正式下载文案 | `false` |
| `NEXT_PUBLIC_SITE_URL` | canonical / sitemap 站点地址 | `https://lampy.5sparks.ai` |

变量缺失时使用明确占位 URL。`NEXT_PUBLIC_DOWNLOADS_LIVE=false` 时不渲染商店外链，只显示“iOS / 即将开放”和“Android / 正在准备”，不会出现“立即下载”。

## 替换下载地址

1. 将 `.env.local` 中的 iOS / Android URL 改为正式商店地址。
2. 确认商店页面已真实可访问后，设置 `NEXT_PUBLIC_DOWNLOADS_LIVE=true`。
3. 重新构建并部署。

不要伪造 App Store / Google Play 徽章，也不要在未上架时使用正式下载文案。

## 替换 favicon / OG image

- Favicon：`public/icon.svg`
- Apple touch icon：`public/apple-touch-icon.png`（180×180；SVG 源图保留同名 `.svg`）
- 分享图占位：`public/og.svg`
- 构建时 Open Graph PNG：`app/opengraph-image.tsx`

替换后保持本地资产，不要依赖远程图片。

## 部署说明

站点使用 `output: "export"`，可部署到任何静态托管。

### Vercel

仓库根目录的 `vercel.json` 会：

1. 在 `apps/web` 安装依赖并构建；
2. 发布 `apps/web/out`；
3. 开启 `cleanUrls`，让 `/en` 和 `/zh-cn` 对应导出的 HTML。

在 Vercel 项目里把 Root Directory 留在仓库根，或设为 `apps/web` 并使用该目录下的 `vercel.json`。不要按默认 Next.js Serverless 输出部署，否则会出现平台级 “This page doesn’t exist”。

生产环境请设置 `NEXT_PUBLIC_SITE_URL` 为正式域名。

### 其他静态托管

1. 设置生产环境的 `NEXT_PUBLIC_SITE_URL`。
2. 运行 `npm run build`。
3. 上传 `out/` 目录。

不要在此站点接入分析、广告或用户上传接口。

## 当前占位内容

- iOS / Android 下载地址为 example.com 占位。
- 隐私政策、服务条款和联系页按 Lampy 1.0.0 提供中英文分节说明；运营资料及生产部署仍需按 `spec/LEGAL-CONTENT-V1.md` 核对。
- LifeFragments 使用本地 SVG 色面，不模拟真实 App。
- Favicon、页眉和页脚使用正式 Lampy L 标记（深松绿 #40564A／暖米白 #F6F0E3）；OG 文件仍为独立旧占位资产，当前页面元数据未引用。
- 家庭功能标注为“正在准备中”。

## 已验证和未验证浏览器

已通过自动化检查：Playwright Chromium、首页语义测试、生产构建。

未人工验证：Safari、Firefox、真实 iOS/Android 浏览器、屏幕阅读器真机、生产域名下的分享卡片。


### 正式 Logo（2026-10-26）

与 iOS 正式图标保持同一组 L 路径和配色。`public/logo-symbol.svg` 为页眉／页脚透明标记，`public/icon.svg` 为完整方形图标，Apple 主屏幕使用不透明 PNG。图标链接附带版本参数以刷新旧缓存。中英文页面共用组件，无需分别维护。此次不更改下载链接、政策正文或域名关联文件。
