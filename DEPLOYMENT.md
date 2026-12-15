# tizifast.blog（梯子快选）部署与搜索引擎提交指南

## 1. GitHub + Cloudflare Pages 部署配置

- **Framework preset**: Astro
- **Build command**: `npm run build`（自动执行 `astro build && npx pagefind --site dist --force-language zh`）
- **Build output directory**: `dist`
- **Root directory**: `/`
- **Node.js version**: `22`（建议在 Cloudflare Pages 环境变量中设置 `NODE_VERSION=22`）
- **Custom Domain**: `tizifast.blog`（在 Cloudflare DNS 中完成绑定后启用 HTTPS）

## 2. Bing Webmaster Tools 与 IndexNow

1. 在 Bing Webmaster Tools 添加 `https://tizifast.blog/` 并完成验证。
2. 提交 Sitemap：`https://tizifast.blog/sitemap-index.xml`。
3. 网站根目录已内置 IndexNow 密钥验证文件：
   `https://tizifast.blog/tizifast2027indexnow9c4e7b1a6d8f3052.txt`
4. 正式上线后运行以下命令批量向 Bing/IndexNow 推送全部 Canonical URL：
   ```bash
   npm run indexnow
   ```
   （先测试可加 `-- --dry-run`）。

## 3. Google Search Console

1. 在 Google Search Console 添加域属性 `tizifast.blog` 或网址前缀 `https://tizifast.blog/`。
2. 提交 `https://tizifast.blog/sitemap-index.xml`。
3. 核验 `robots.txt` 与核心页面 Canonical 是否正常收录。
