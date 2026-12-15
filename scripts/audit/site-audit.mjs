import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const ARTICLES_DIR = path.resolve('src', 'content', 'articles');

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      walkHtml(full, acc);
    } else if (entry.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

function toRoute(filePath) {
  let rel = path.relative(DIST, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function countChineseChars(text) {
  const stripped = text
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\s+/g, '');
  return stripped.length;
}

const errors = [];
const warnings = [];

if (!fs.existsSync(DIST)) {
  console.error('ERROR: dist/ 目录不存在，请先运行 npm run build');
  process.exit(1);
}

// 1. Core files check
for (const reqFile of ['index.html', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'rss.xml', '404.html', 'tizifast2027indexnow9c4e7b1a6d8f3052.txt']) {
  const p = path.join(DIST, reqFile);
  if (!fs.existsSync(p)) {
    errors.push(`缺失关键构建产物: dist/${reqFile}`);
  }
}
if (!fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js'))) {
  errors.push('缺失 Pagefind 索引文件: dist/pagefind/pagefind.js');
}

// 2. HTML SEO & internal link audit
const htmlFiles = walkHtml(DIST);
const validRoutes = new Set(htmlFiles.map(toRoute));
validRoutes.add('/rss.xml');
validRoutes.add('/sitemap-index.xml');
validRoutes.add('/sitemap-0.xml');

let brokenLinks = 0;
let pagesChecked = 0;
let jsonLdCount = 0;

for (const file of htmlFiles) {
  const route = toRoute(file);
  const html = fs.readFileSync(file, 'utf8');
  pagesChecked++;

  const is404 = route === '/404.html' || route === '/404/';
  const titleMatch = html.match(/<title>(.*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

  if (!titleMatch || !titleMatch[1].trim()) errors.push(`[${route}] 缺少 <title>`);
  if (!descMatch || !descMatch[1].trim()) errors.push(`[${route}] 缺少 meta description`);
  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://tizifast.blog/')) {
    errors.push(`[${route}] canonical 异常: ${canonicalMatch?.[1]}`);
  }
  if (!is404 && robotsMatch && robotsMatch[1].includes('noindex')) {
    errors.push(`[${route}] 正常内容页意外包含 noindex`);
  }
  if (h1Matches.length !== 1) {
    errors.push(`[${route}] H1 数量应为 1，实际为 ${h1Matches.length}`);
  }
  if (ldMatches.length === 0) {
    warnings.push(`[${route}] 未检测到 JSON-LD 结构化数据`);
  }
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      jsonLdCount++;
      if (JSON.stringify(parsed).includes('AggregateRating')) {
        errors.push(`[${route}] 检测到禁止的虚假 AggregateRating`);
      }
    } catch {
      errors.push(`[${route}] JSON-LD 解析失败`);
    }
  }

  // Internal link check (exclude inline script template strings)
  const htmlNoScript = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const hrefs = [...htmlNoScript.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith('/_astro/') || href.startsWith('/images/') || href.startsWith('/favicon') || href.startsWith('/pagefind/')) continue;
    const normalized = href.endsWith('/') || href.includes('.') ? href : href + '/';
    if (!validRoutes.has(normalized)) {
      brokenLinks++;
      errors.push(`[${route}] 内部断链: ${href}`);
    }
  }
}

// 3. Article word count report
const articleFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'))
  : [];

let totalChars = 0;
let minChars = Infinity;
let maxChars = 0;
for (const f of articleFiles) {
  const txt = fs.readFileSync(path.join(ARTICLES_DIR, f), 'utf8');
  const count = countChineseChars(txt);
  totalChars += count;
  if (count < minChars) minChars = count;
  if (count > maxChars) maxChars = count;
}

console.log('========== tizifast.blog 全站审计报告 ==========');
console.log(`构建 HTML 页面总数: ${pagesChecked}`);
console.log(`原创文章总数: ${articleFiles.length}`);
if (articleFiles.length > 0) {
  console.log(`文章总字数(去空白): ${totalChars} | 平均: ${Math.round(totalChars / articleFiles.length)} | 最短: ${minChars} | 最长: ${maxChars}`);
}
console.log(`有效 JSON-LD 块数: ${jsonLdCount}`);
console.log(`内部断链数: ${brokenLinks}`);
console.log(`警告数: ${warnings.length}`);
console.log(`错误数: ${errors.length}`);

if (warnings.length) {
  console.log('\n--- 警告 ---');
  warnings.slice(0, 20).forEach((w) => console.log('WARN:', w));
}
if (errors.length) {
  console.log('\n--- 错误 ---');
  errors.slice(0, 30).forEach((e) => console.log('ERR:', e));
  process.exit(1);
}
console.log('\n✅ 全站 SEO、内链、Sitemap、Pagefind 与结构化数据审计全部通过！');
