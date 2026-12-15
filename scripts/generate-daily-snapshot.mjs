#!/usr/bin/env node
/**
 * generate-daily-snapshot.mjs — Direct-upstream daily public snapshot generator.
 *
 * Queries only official public endpoints directly (zero credentials, zero dependency on any
 * proprietary backend) and writes a reproducible MIT snapshot to data/daily-snapshot.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchAppleRefurb } from './check-apple-refurb.mjs';
import { fetchGlobalEntrySlots } from './check-global-entry.mjs';
import { fetchNintendoMuseumCalendar } from './check-nintendo-museum.mjs';
import { fetchSzHousingNotices } from './check-sz-housing.mjs';
import { fetchCisaKev } from './check-cisa-kev.mjs';
import { fetchSiliconValleyJobs } from './check-silicon-valley-jobs.mjs';
import { fetchAiGpuPrices } from './check-ai-gpu-prices.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../data/daily-snapshot.json');

async function capture(name, fn) {
  const started = Date.now();
  try {
    const data = await fn();
    return { name, ok: true, durationMs: Date.now() - started, data };
  } catch (err) {
    return { name, ok: false, durationMs: Date.now() - started, error: err?.message || String(err) };
  }
}

async function main() {
  const [apple, cbpSfo, cbpJfk, cbpBlaine, nintendo, szHousing, cisaKev, svJobs, aiGpu] =
    await Promise.all([
      capture('appleCnMacRefurb', async () => {
        const res = await fetchAppleRefurb({ product: 'mac', minRam: 24, limit: 5 });
        return {
          totalInStore: res.totalInStore,
          highRam24GbPlusCount: res.matchedCount,
          cheapestHighRamSample: res.items.slice(0, 3).map((x) => ({
            title: x.title,
            ramGb: x.ramGb,
            storageGb: x.storageGb,
            priceCny: x.priceCny,
          })),
        };
      }),
      capture('cbpSfo5446', async () => {
        const res = await fetchGlobalEntrySlots(5446, 3);
        return { locationId: 5446, name: 'San Francisco SFO', soonestSlot: res.soonestSlot, returnedSlots: res.availableCount };
      }),
      capture('cbpJfk5140', async () => {
        const res = await fetchGlobalEntrySlots(5140, 3);
        return { locationId: 5140, name: 'New York JFK', soonestSlot: res.soonestSlot, returnedSlots: res.availableCount };
      }),
      capture('cbpBlaine5020', async () => {
        const res = await fetchGlobalEntrySlots(5020, 3);
        return { locationId: 5020, name: 'Blaine WA (NEXUS)', soonestSlot: res.soonestSlot, returnedSlots: res.availableCount };
      }),
      capture('kyotoNintendoMuseum', async () => {
        const res = await fetchNintendoMuseumCalendar(4);
        return {
          tokyoDate: res.tokyoDate,
          totalAvailableDays: res.totalAvailableDays,
          totalSoldOutDays: res.totalSoldOutDays,
          months: res.months.map((m) => ({
            month: m.month,
            phase: m.phase,
            availableDays: m.availableDays,
            soldOutDays: m.soldOutDays,
            drawingDays: m.drawingDays,
          })),
        };
      }),
      capture('szHousingNotices', async () => {
        const res = await fetchSzHousingNotices({ limit: 5 });
        return {
          totalParsed: res.totalParsed,
          noiseFilteredCount: res.noiseFilteredCount,
          cleanNoticeCount: res.matchedCount,
          latestCleanSample: res.items.slice(0, 3).map((x) => ({ date: x.date, title: x.title })),
        };
      }),
      capture('cisaKevCatalog', async () => {
        const res = await fetchCisaKev({ limit: 5 });
        return {
          catalogVersion: res.catalogVersion,
          dateReleased: res.dateReleased,
          totalInCatalog: res.totalInCatalog,
          latestCves: res.items.slice(0, 3).map((x) => ({
            cveID: x.cveID,
            vendorProject: x.vendorProject,
            product: x.product,
            dateAdded: x.dateAdded,
            dueDate: x.dueDate,
          })),
        };
      }),
      capture('siliconValleyDirectJobs', async () => {
        const res = await fetchSiliconValleyJobs({ company: 'anthropic,stripe,figma,linear,perplexity', limit: 5 });
        return {
          totalOpeningsAcrossSampledBoards: res.totalOpenings,
          boards: res.companiesChecked,
        };
      }),
      capture('aiGpuOnDemandFloor', async () => {
        const [h100, a100, rtx4090] = await Promise.all([
          fetchAiGpuPrices({ gpu: 'H100', limit: 3 }),
          fetchAiGpuPrices({ gpu: 'A100', limit: 3 }),
          fetchAiGpuPrices({ gpu: '4090', limit: 3 }),
        ]);
        const summarize = (r) =>
          r.items[0]
            ? {
                cheapestPerGpuUsdHr: r.items[0].pricePerGpuUsdHr,
                provider: r.items[0].provider,
                gpuModel: r.items[0].gpuModel,
                matchedOffers: r.matchedCount,
              }
            : null;
        return {
          H100: summarize(h100),
          A100: summarize(a100),
          RTX4090: summarize(rtx4090),
        };
      }),
    ]);

  const sections = [apple, cbpSfo, cbpJfk, cbpBlaine, nintendo, szHousing, cisaKev, svJobs, aiGpu];
  const okCount = sections.filter((s) => s.ok).length;

  const snapshot = {
    schemaVersion: '2.0',
    license: 'MIT',
    generatedAt: new Date().toISOString(),
    methodology: 'Direct read-only queries to official public upstream APIs and pages. Zero credentials, zero auto-checkout.',
    health: {
      okSources: okCount,
      totalSources: sections.length,
    },
    snapshots: Object.fromEntries(
      sections.map((s) => [
        s.name,
        s.ok ? { ok: true, durationMs: s.durationMs, ...s.data } : { ok: false, durationMs: s.durationMs, error: s.error },
      ])
    ),
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(snapshot, null, 2) + '\n');
  console.log(`Generated ${OUT_PATH} (${okCount}/${sections.length} upstream public sources OK)`);
  if (okCount === 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
