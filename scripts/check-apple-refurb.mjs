#!/usr/bin/env node
/**
 * check-apple-refurb.mjs — Zero-dependency CLI to inspect Apple China Certified Refurbished stock.
 *
 * Official public source: https://www.apple.com.cn/shop/refurbished/{mac|ipad|accessories}
 * Usage:
 *   node scripts/check-apple-refurb.mjs --product mac --min-ram 24 --limit 10
 *   node scripts/check-apple-refurb.mjs --product mac --chip M4 --max-price 12000 --json
 */

const PRODUCT_URLS = {
  mac: 'https://www.apple.com.cn/shop/refurbished/mac',
  ipad: 'https://www.apple.com.cn/shop/refurbished/ipad',
  accessories: 'https://www.apple.com.cn/shop/refurbished/accessories',
};

function parseArgs(argv) {
  const args = {
    product: 'mac',
    minRam: 0,
    minStorage: 0,
    maxPrice: 0,
    chip: '',
    query: '',
    limit: 15,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if (a === '--product' && argv[i + 1]) args.product = argv[++i].toLowerCase();
    else if (a === '--min-ram' && argv[i + 1]) args.minRam = Number(argv[++i]) || 0;
    else if (a === '--min-storage' && argv[i + 1]) args.minStorage = Number(argv[++i]) || 0;
    else if (a === '--max-price' && argv[i + 1]) args.maxPrice = Number(argv[++i]) || 0;
    else if (a === '--chip' && argv[i + 1]) args.chip = argv[++i].trim();
    else if ((a === '--query' || a === '-q') && argv[i + 1]) args.query = argv[++i].trim();
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 15);
  }
  return args;
}

function parseCapacityGb(raw) {
  if (!raw) return 0;
  const s = String(raw).toLowerCase();
  const tb = s.match(/(\d+(?:\.\d+)?)\s*tb/);
  if (tb) return Math.round(Number(tb[1]) * 1024);
  const gb = s.match(/(\d+)\s*gb/);
  if (gb) return Number(gb[1]);
  return 0;
}

function extractChip(title) {
  const m = String(title || '').match(/\b(M\d+(?:\s+(?:Pro|Max|Ultra))?|A\d+(?:\s+Pro)?)\b/i);
  return m ? m[1] : '';
}

function parseBootstrapTiles(html) {
  const match = html.match(/window\.REFURB_GRID_BOOTSTRAP\s*=\s*(\{[\s\S]*?\});/);
  if (!match) {
    throw new Error('Could not locate window.REFURB_GRID_BOOTSTRAP in Apple refurbished page');
  }
  const data = JSON.parse(match[1]);
  const tiles = Array.isArray(data.tiles) ? data.tiles : [];
  return tiles.map((t) => {
    const dims = t?.filters?.dimensions || {};
    const title = String(t?.title || '').trim();
    const rawPrice = Number(t?.price?.currentPrice?.raw_amount || 0);
    const ramGb =
      parseCapacityGb(dims.tsMemorySize) ||
      parseCapacityGb((title.match(/(\d+\s*GB)\s*(?:统一内存|内存)/i) || [])[1]);
    const storageGb =
      parseCapacityGb(dims.dimensionCapacity) ||
      parseCapacityGb((title.match(/(\d+(?:\.\d+)?\s*(?:TB|GB))\s*(?:固态硬盘|SSD|存储)/i) || [])[1]);
    const path = String(t?.productDetailsUrl || '').split('?')[0];
    return {
      partNumber: String(t?.partNumber || t?.price?.partNumber || ''),
      title,
      chip: extractChip(title),
      ramGb,
      storageGb,
      priceCny: Number.isFinite(rawPrice) ? rawPrice : 0,
      priceText: String(t?.price?.currentPrice?.amount || `RMB ${rawPrice}`),
      model: String(dims.refurbClearModel || ''),
      releaseYear: String(dims.dimensionRelYear || ''),
      url: path ? `https://www.apple.com.cn${path}` : PRODUCT_URLS.mac,
    };
  });
}

export async function fetchAppleRefurb(options = {}) {
  const product = PRODUCT_URLS[options.product] ? options.product : 'mac';
  const sourceUrl = PRODUCT_URLS[product];
  const res = await fetch(sourceUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Apple Refurb HTTP ${res.status} (${sourceUrl})`);
  }
  const html = await res.text();
  const allItems = parseBootstrapTiles(html);
  const filtered = allItems
    .filter((item) => {
      if (options.minRam && item.ramGb < options.minRam) return false;
      if (options.minStorage && item.storageGb < options.minStorage) return false;
      if (options.maxPrice && item.priceCny > options.maxPrice) return false;
      if (options.chip && !item.title.toLowerCase().includes(options.chip.toLowerCase())) return false;
      if (options.query && !item.title.toLowerCase().includes(options.query.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => a.priceCny - b.priceCny);

  return {
    sourceUrl,
    product,
    fetchedAt: new Date().toISOString(),
    totalInStore: allItems.length,
    matchedCount: filtered.length,
    items: filtered.slice(0, options.limit || 15),
  };
}

function printHelp() {
  console.log(`check-apple-refurb.mjs — Inspect Apple China Certified Refurbished stock

Usage:
  node scripts/check-apple-refurb.mjs [options]

Options:
  --product <mac|ipad|accessories>  Product category (default: mac)
  --min-ram <GB>                    Minimum RAM in GB (e.g. 24, 32, 48)
  --min-storage <GB>                Minimum SSD storage in GB (e.g. 512, 1024)
  --max-price <CNY>                 Maximum price in CNY
  --chip <text>                     Filter by chip string (e.g. "M4", "M4 Pro")
  --query, -q <text>                Substring filter against product title
  --limit <N>                       Max rows to display (default: 15)
  --json                            Output machine-readable JSON
  --help, -h                        Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchAppleRefurb(args)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log(`🍎 Apple 中国官网翻新现货 (${result.product.toUpperCase()})`);
      console.log(`   官方源: ${result.sourceUrl}`);
      console.log(`   全店在售: ${result.totalInStore} 款 | 命中筛选: ${result.matchedCount} 款 | 展示前 ${result.items.length} 款\n`);
      if (result.items.length === 0) {
        console.log('   当前无符合筛选条件的在售官翻机型。');
        return;
      }
      for (const item of result.items) {
        const specs = [
          item.ramGb ? `${item.ramGb}GB RAM` : '',
          item.storageGb ? `${item.storageGb >= 1024 ? `${item.storageGb / 1024}TB` : `${item.storageGb}GB`} SSD` : '',
        ]
          .filter(Boolean)
          .join(' / ');
        console.log(`- ¥${item.priceCny.toLocaleString('en-US').padStart(7)} | ${specs.padEnd(20)} | ${item.title}`);
        console.log(`  ${item.url}`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
