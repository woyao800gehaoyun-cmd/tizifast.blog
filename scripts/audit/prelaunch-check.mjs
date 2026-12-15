import fs from 'node:fs';
import path from 'node:path';

const expected = {
  guangnianti: { rank: 1, url: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu', code: 'GNT80' },
  jilianyun: { rank: 2, url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW', code: 'JLY888' },
  bianyuan: { rank: 3, url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL', code: 'xk808' },
  kuaili: { rank: 4, url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY', code: 'kl888' },
  sujie: { rank: 5, url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w', code: 'sujie888' },
  kexinyun: { rank: 6, url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6', code: 'kxy80' },
};

console.log('=== 1. 品牌 JSON 跳转链接 / 优惠码 / 排名核验 ===');
let issues = 0;
for (const [slug, exp] of Object.entries(expected)) {
  const data = JSON.parse(fs.readFileSync(path.join('src/data/airports', `${slug}.json`), 'utf8'));
  const okUrl = data.registrationUrl === exp.url;
  const okCode = data.promoCode === exp.code;
  const okRank = data.sortOrder === exp.rank;
  console.log(
    slug.padEnd(12),
    `rank:${data.sortOrder}`,
    okRank ? 'OK' : 'ERR',
    `| code:${data.promoCode}`,
    okCode ? 'OK' : 'ERR',
    '| url:',
    okUrl ? 'OK' : 'ERR'
  );
  if (!okUrl || !okCode || !okRank) issues++;
}

console.log('\n=== 2. 全部 46 篇文章旧排名 / 串站 / 异常链接 / 未闭合代码块扫描 ===');
const artDir = 'src/content/articles';
const files = fs.readdirSync(artDir).filter((f) => f.endsWith('.md'));
const stalePatterns = [
  { name: '旧排名(边缘节点)', re: /边缘节点[^。\n→v]{0,12}(排在\s*第?\s*[5五]|位列\s*第?\s*[5五]|05\s*号|TF-005)/g },
  { name: '旧排名(快狸)', re: /快狸[^。\n→v]{0,12}(排在\s*第?\s*[3三]|位列\s*第?\s*[3三]|03\s*号|TF-003)/g },
  { name: '旧排名(速界)', re: /速界[^。\n→v]{0,12}(排在\s*第?\s*[4四]|位列\s*第?\s*[4四]|04\s*号|TF-004)/g },
  { name: '旧编号(NC-)', re: /NC-00[1-6]/g },
  { name: '串站词', re: /nodechoice|airportmap|jichangwatch/gi },
];

let staleHits = 0;
let unclosedFences = 0;
let badAffLinks = 0;
const validAffUrls = new Set(Object.values(expected).map((e) => e.url));

for (const f of files) {
  const txt = fs.readFileSync(path.join(artDir, f), 'utf8');
  for (const { name, re } of stalePatterns) {
    const m = txt.match(re);
    if (m) {
      console.log(`[STALE:${name}] ${f} =>`, m.slice(0, 3));
      staleHits++;
    }
  }
  const fences = (txt.match(/^```/gm) || []).length;
  if (fences % 2 !== 0) {
    console.log(`[UNCLOSED CODE FENCE] ${f} (${fences})`);
    unclosedFences++;
  }
  const affMatches = txt.match(/https?:\/\/[^\s)"'>]+aff\.[^\s)"'>]+/gi) || [];
  for (const u of affMatches) {
    if (!validAffUrls.has(u)) {
      console.log(`[BAD AFF URL] ${f} => ${u}`);
      badAffLinks++;
    }
  }
}
console.log(
  `扫描文章数: ${files.length} | 旧排名/串站命中: ${staleHits} | 异常推广链接: ${badAffLinks} | 未闭合代码块: ${unclosedFences}`
);

console.log('\n=== 3. dist 渲染 HTML 跳转链接核验（首页 / 品牌详情 / 对比页 / 排行榜）===');
const indexHtml = fs.readFileSync('dist/index.html', 'utf8');
const compareHtml = fs.readFileSync('dist/compare/index.html', 'utf8');
const rankingsHtml = fs.readFileSync('dist/rankings/index.html', 'utf8');
for (const [slug, exp] of Object.entries(expected)) {
  const detailHtml = fs.readFileSync(path.join('dist/airports', slug, 'index.html'), 'utf8');
  const checks = [
    indexHtml.includes(exp.url),
    detailHtml.includes(exp.url),
    compareHtml.includes(exp.url),
    rankingsHtml.includes(exp.url),
  ];
  const allOk = checks.every(Boolean);
  console.log(
    slug.padEnd(12),
    `首页:${checks[0] ? 'OK' : 'ERR'} 详情:${checks[1] ? 'OK' : 'ERR'} 对比:${checks[2] ? 'OK' : 'ERR'} 榜单:${checks[3] ? 'OK' : 'ERR'}`
  );
  if (!allOk) issues++;
}

const total = issues + staleHits + unclosedFences + badAffLinks;
console.log(`\n总计问题数: ${total}`);
if (total > 0) process.exit(1);
