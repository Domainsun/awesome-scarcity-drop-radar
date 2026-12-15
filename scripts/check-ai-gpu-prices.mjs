#!/usr/bin/env node
/**
 * check-ai-gpu-prices.mjs — Zero-dependency CLI to compare live on-demand AI GPU cloud pricing
 * and availability from official unauthenticated public endpoints (Shadeform + Akash Network).
 *
 * Official public sources:
 *   - https://api.shadeform.ai/v1/instances/types
 *   - https://console-api.akash.network/v1/gpu-prices
 * Usage:
 *   node scripts/check-ai-gpu-prices.mjs --gpu H100 --limit 10
 *   node scripts/check-ai-gpu-prices.mjs --max-price 2.5 --json
 */

const SHADEFORM_URL = 'https://api.shadeform.ai/v1/instances/types';
const AKASH_URL = 'https://console-api.akash.network/v1/gpu-prices';

function parseArgs(argv) {
  const args = {
    gpu: '',
    maxPrice: 0,
    source: 'all',
    includeUnavailable: false,
    limit: 15,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if (a === '--include-unavailable') args.includeUnavailable = true;
    else if ((a === '--gpu' || a === '-g') && argv[i + 1]) args.gpu = argv[++i].trim();
    else if (a === '--max-price' && argv[i + 1]) args.maxPrice = Number(argv[++i]) || 0;
    else if (a === '--source' && argv[i + 1]) args.source = argv[++i].trim().toLowerCase();
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 15);
  }
  return args;
}

async function fetchShadeform() {
  const res = await fetch(SHADEFORM_URL, {
    headers: { 'User-Agent': 'AwesomeScarcityDropRadar/2.0 (MIT CLI)', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Shadeform HTTP ${res.status}`);
  const data = await res.json();
  const list = Array.isArray(data.instance_types) ? data.instance_types : [];
  return list.map((it) => {
    const cfg = it.configuration || it;
    const numGpus = Math.max(1, Number(cfg.num_gpus || it.num_gpus || 1));
    // Shadeform reports hourly_price in US cents for the full instance
    const totalUsdHr = Number(it.hourly_price || 0) / 100;
    const perGpuUsdHr = Number((totalUsdHr / numGpus).toFixed(3));
    const availRegions = (Array.isArray(it.availability) ? it.availability : [])
      .filter((a) => a.available)
      .map((a) => a.region);
    return {
      source: 'shadeform',
      provider: String(it.cloud || 'shadeform'),
      gpuModel: String(cfg.gpu_type || it.gpu_type || it.shade_instance_type || ''),
      numGpus,
      vramPerGpuGb: Number(cfg.vram_per_gpu_in_gb || 0),
      pricePerGpuUsdHr: perGpuUsdHr,
      totalInstanceUsdHr: Number(totalUsdHr.toFixed(3)),
      available: availRegions.length > 0,
      availabilityDetail: availRegions.length > 0 ? `${availRegions.length} region(s): ${availRegions.slice(0, 3).join(', ')}` : 'sold out',
      portalUrl: 'https://www.shadeform.ai/',
    };
  });
}

async function fetchAkash() {
  const res = await fetch(AKASH_URL, {
    headers: { 'User-Agent': 'AwesomeScarcityDropRadar/2.0 (MIT CLI)', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Akash HTTP ${res.status}`);
  const data = await res.json();
  const models = Array.isArray(data.models) ? data.models : [];
  return models.map((m) => {
    const avail = Number(m.availability?.available || 0);
    const total = Number(m.availability?.total || 0);
    const minPrice = Number(m.price?.min ?? m.price?.med ?? 0);
    const medPrice = Number(m.price?.med ?? minPrice);
    const ramMatch = String(m.ram || '').match(/(\d+)/);
    return {
      source: 'akash',
      provider: 'akash-network',
      gpuModel: `${String(m.model || '').toUpperCase()}${m.interface ? ` ${m.interface}` : ''}`.trim(),
      numGpus: 1,
      vramPerGpuGb: ramMatch ? Number(ramMatch[1]) : 0,
      pricePerGpuUsdHr: Number(minPrice.toFixed(3)),
      totalInstanceUsdHr: Number(minPrice.toFixed(3)),
      medianUsdHr: Number(medPrice.toFixed(3)),
      available: avail > 0,
      availabilityDetail: `${avail}/${total} GPUs available (med $${medPrice.toFixed(2)}/hr)`,
      portalUrl: 'https://akash.network/pricing/gpus/',
    };
  });
}

export async function fetchAiGpuPrices(options = {}) {
  const src = options.source || 'all';
  const tasks = [];
  if (src === 'all' || src === 'shadeform') tasks.push(fetchShadeform());
  if (src === 'all' || src === 'akash') tasks.push(fetchAkash());
  if (tasks.length === 0) {
    throw new Error(`Invalid --source "${src}". Use all, shadeform, or akash.`);
  }

  const settled = await Promise.allSettled(tasks);
  const rows = [];
  const errors = [];
  for (const r of settled) {
    if (r.status === 'fulfilled') rows.push(...r.value);
    else errors.push(r.reason?.message || String(r.reason));
  }

  const gpuNeedle = (options.gpu || '').toLowerCase();
  const filtered = rows
    .filter((r) => {
      if (!options.includeUnavailable && !r.available) return false;
      if (r.pricePerGpuUsdHr <= 0) return false;
      if (gpuNeedle && !r.gpuModel.toLowerCase().includes(gpuNeedle)) return false;
      if (options.maxPrice && r.pricePerGpuUsdHr > options.maxPrice) return false;
      return true;
    })
    .sort((a, b) => a.pricePerGpuUsdHr - b.pricePerGpuUsdHr);

  return {
    fetchedAt: new Date().toISOString(),
    sources: src === 'all' ? ['shadeform', 'akash'] : [src],
    errors,
    totalScanned: rows.length,
    matchedCount: filtered.length,
    items: filtered.slice(0, options.limit || 15),
  };
}

function printHelp() {
  console.log(`check-ai-gpu-prices.mjs — Compare live on-demand AI GPU cloud pricing & stock

Usage:
  node scripts/check-ai-gpu-prices.mjs [options]

Options:
  --gpu, -g <model>            Filter by GPU model (e.g. H100, H200, B200, A100, 4090, 5090, A6000)
  --max-price <USD/hr>         Max hourly price per GPU in USD
  --source <all|shadeform|akash>  Data source filter (default: all)
  --include-unavailable        Include currently sold-out configurations
  --limit <N>                  Max rows to display (default: 15)
  --json                       Output machine-readable JSON
  --help, -h                   Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchAiGpuPrices(args)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log(`⚡ Live On-Demand AI GPU Pricing & Availability (Shadeform + Akash Public APIs)`);
      console.log(`   Scanned: ${result.totalScanned} offers | Matched available: ${result.matchedCount} | Showing cheapest ${result.items.length}\n`);
      if (result.items.length === 0) {
        console.log('   No matching available GPU offers found.');
        return;
      }
      for (const r of result.items) {
        const vram = r.vramPerGpuGb ? `${r.vramPerGpuGb}GB` : '?GB';
        const perGpu = `$${r.pricePerGpuUsdHr.toFixed(2)}/GPU/hr`;
        const total = r.numGpus > 1 ? ` ($${r.totalInstanceUsdHr.toFixed(2)}/hr for ${r.numGpus}x)` : '';
        console.log(
          `- ${perGpu.padEnd(13)} | ${r.gpuModel.padEnd(14)} ${vram.padEnd(6)} | ${r.provider.padEnd(14)} | ${r.availabilityDetail}${total}`
        );
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
