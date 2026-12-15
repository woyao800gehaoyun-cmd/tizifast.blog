import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizifast.blog';
const KEY = 'tizifast2027indexnow9c4e7b1a6d8f3052';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINTS = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
];

function collectUrlsFromSitemap() {
  const sitemapPath = path.resolve('dist', 'sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('dist/sitemap-0.xml 不存在，请先运行 npm run build');
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}

async function submitToEndpoint(endpoint, payload) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.text().catch(() => '');
  return { endpoint, status: res.status, statusText: res.statusText, body };
}

async function main() {
  const urlList = collectUrlsFromSitemap();
  console.log(`[IndexNow] 准备提交 ${urlList.length} 个 Canonical URL (Key: ${KEY_LOCATION})`);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  if (process.argv.includes('--dry-run')) {
    console.log('[IndexNow DRY RUN] Payload preview:', JSON.stringify({ ...payload, urlList: urlList.slice(0, 5) }, null, 2));
    return;
  }

  let anySuccess = false;
  for (const ep of ENDPOINTS) {
    try {
      const result = await submitToEndpoint(ep, payload);
      console.log(`[IndexNow] ${result.endpoint} => HTTP ${result.status} ${result.statusText}${result.body ? ' | ' + result.body.slice(0, 200) : ''}`);
      if (result.status === 200 || result.status === 202) {
        anySuccess = true;
        break;
      }
    } catch (err) {
      console.warn(`[IndexNow] ${ep} 请求异常: ${err.message}`);
    }
  }

  if (!anySuccess && !process.argv.includes('--soft')) {
    console.warn('[IndexNow] 未收到 200/202（若域名尚未在 Cloudflare Pages 上线，待部署生效后会自动成功）。');
  }
}

main().catch((err) => {
  console.error('[IndexNow] 执行失败:', err.message);
  if (!process.argv.includes('--soft')) process.exit(1);
});
