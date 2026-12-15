#!/usr/bin/env node
/**
 * check-sz-housing.mjs — Zero-dependency CLI to check Shenzhen Housing Bureau public announcements
 * while filtering out routine procurement/bidding noise.
 *
 * Official public portal: https://zjj.sz.gov.cn/ztfw/zfbz/tzgg2017/index.html
 * Usage:
 *   node scripts/check-sz-housing.mjs --keyword 安居 --limit 10
 *   node scripts/check-sz-housing.mjs --json
 */

const PORTAL_URL = 'https://zjj.sz.gov.cn/ztfw/zfbz/tzgg2017/index.html';
const DEFAULT_NOISE_WORDS = ['采购', '招标', '中标', '成交', '竞价', '废标', '单一来源', '决算', '预算'];

function parseArgs(argv) {
  const args = {
    keyword: '',
    includeNoise: false,
    limit: 15,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if (a === '--include-noise') args.includeNoise = true;
    else if ((a === '--keyword' || a === '-k') && argv[i + 1]) args.keyword = argv[++i].trim();
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 15);
  }
  return args;
}

function normalizeDate(raw) {
  const m = String(raw || '').trim().match(/^(\d{2,4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  const year = m[1].length === 2 ? `20${m[1]}` : m[1];
  return `${year}-${m[2]}-${m[3]}`;
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function fetchSzHousingNotices(options = {}) {
  const res = await fetch(PORTAL_URL, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      'Accept-Language': 'zh-CN,zh;q=0.9',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Shenzhen Housing Portal HTTP ${res.status}`);
  }
  const html = await res.text();
  const notices = [];
  const seen = new Set();

  const liRegex = /<li[^>]*>\s*<a[^>]+href="([^"]+post_\d+\.html)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<span>\s*(\d{2,4}-\d{2}-\d{2})\s*<\/span>\s*<\/li>/gi;
  for (const m of html.matchAll(liRegex)) {
    const rawHref = m[1].trim();
    const url = rawHref.startsWith('http') ? rawHref : new URL(rawHref, PORTAL_URL).toString();
    const title = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, ''));
    const date = normalizeDate(m[3]);
    if (!title || seen.has(url)) continue;
    seen.add(url);
    const isNoise = DEFAULT_NOISE_WORDS.some((w) => title.includes(w));
    notices.push({ date, title, url, isNoise });
  }

  const filtered = notices.filter((n) => {
    if (!options.includeNoise && n.isNoise) return false;
    if (options.keyword && !n.title.toLowerCase().includes(options.keyword.toLowerCase())) return false;
    return true;
  });

  return {
    sourceUrl: PORTAL_URL,
    fetchedAt: new Date().toISOString(),
    totalParsed: notices.length,
    noiseFilteredCount: notices.filter((n) => n.isNoise).length,
    matchedCount: filtered.length,
    items: filtered.slice(0, options.limit || 15),
  };
}

function printHelp() {
  console.log(`check-sz-housing.mjs — Inspect Shenzhen Housing Bureau public notices with procurement denoising

Usage:
  node scripts/check-sz-housing.mjs [options]

Options:
  --keyword, -k <text>  Filter notices by keyword (e.g. 安居, 公租房, 保租房, 人才)
  --include-noise       Include routine procurement/bidding notices
  --limit <N>           Max notices to display (default: 15)
  --json                Output machine-readable JSON
  --help, -h            Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchSzHousingNotices(args)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log(`🏠 深圳住建局住房保障署 · 公开通告实时去噪查看`);
      console.log(`   官方源: ${result.sourceUrl}`);
      console.log(
        `   抓到公告: ${result.totalParsed} 条 | 自动滤除采购/招标杂讯: ${result.noiseFilteredCount} 条 | 命中: ${result.matchedCount} 条\n`
      );
      if (result.items.length === 0) {
        console.log('   当前无符合筛选条件的公开通告。');
        return;
      }
      for (const item of result.items) {
        console.log(`- [${item.date || '未知日期'}] ${item.title}`);
        console.log(`  ${item.url}`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
