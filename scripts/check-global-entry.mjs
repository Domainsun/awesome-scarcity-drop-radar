#!/usr/bin/env node
/**
 * check-global-entry.mjs — Zero-dependency CLI to check US CBP Global Entry / NEXUS interview slots.
 *
 * Official public API: https://ttp.cbp.dhs.gov/schedulerapi/slots
 * Usage:
 *   node scripts/check-global-entry.mjs --location 5446 --limit 5
 *   node scripts/check-global-entry.mjs --search NEXUS
 *   node scripts/check-global-entry.mjs --location 5020 --json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATASET_PATH = path.resolve(__dirname, '../data/cbp-global-entry-144-locations.json');

function loadLocations() {
  try {
    const raw = JSON.parse(fs.readFileSync(DATASET_PATH, 'utf8'));
    return Array.isArray(raw.locations) ? raw.locations : [];
  } catch {
    return [];
  }
}

function parseArgs(argv) {
  const args = {
    location: 5446,
    search: '',
    limit: 10,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if ((a === '--location' || a === '-l') && argv[i + 1]) args.location = Number(argv[++i]) || 5446;
    else if ((a === '--search' || a === '-s') && argv[i + 1]) args.search = argv[++i].trim();
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 10);
  }
  return args;
}

export async function fetchGlobalEntrySlots(locationId = 5446, limit = 10) {
  const safeLimit = Math.max(1, Math.min(100, Number(limit) || 10));
  const url = `https://ttp.cbp.dhs.gov/schedulerapi/slots?orderBy=soonest&limit=${safeLimit}&locationId=${encodeURIComponent(locationId)}&minimum=1`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'AwesomeScarcityDropRadar/2.0 (MIT CLI)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`CBP Scheduler API HTTP ${res.status} for location ${locationId}`);
  }
  const rawSlots = await res.json();
  const activeSlots = (Array.isArray(rawSlots) ? rawSlots : []).filter((s) => s && s.active !== false);
  const locations = loadLocations();
  const center = locations.find((l) => Number(l.id) === Number(locationId)) || null;

  return {
    sourceUrl: url,
    portalUrl: 'https://ttp.cbp.dhs.gov/',
    fetchedAt: new Date().toISOString(),
    locationId: Number(locationId),
    center,
    availableCount: activeSlots.length,
    soonestSlot: activeSlots[0]?.startTimestamp || null,
    slots: activeSlots.map((s) => ({
      startTimestamp: s.startTimestamp,
      endTimestamp: s.endTimestamp,
      durationMin: s.duration,
      remote: Boolean(s.remoteInd),
    })),
  };
}

function searchCenters(keyword, limit) {
  const q = keyword.toLowerCase();
  const locations = loadLocations();
  return locations
    .filter((l) => {
      const hay = [l.id, l.name, l.shortName, l.city, l.state, l.countryCode, ...(l.programs || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    })
    .slice(0, limit);
}

function printHelp() {
  console.log(`check-global-entry.mjs — Check US CBP Global Entry / NEXUS appointment slots

Usage:
  node scripts/check-global-entry.mjs [options]

Options:
  --location, -l <id>     CBP enrollment center ID (default: 5446 San Francisco SFO)
  --search, -s <keyword>  Search the local 144-center MIT dataset (e.g. NEXUS, SFO, JFK, Blaine)
  --limit <N>             Max slots or centers to output (default: 10)
  --json                  Output machine-readable JSON
  --help, -h              Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }

  if (args.search) {
    const matches = searchCenters(args.search, args.limit);
    if (args.json) {
      console.log(JSON.stringify({ query: args.search, count: matches.length, centers: matches }, null, 2));
      process.exit(0);
    }
    console.log(`🛂 CBP Enrollment Center Lookup ("${args.search}") — ${matches.length} matches\n`);
    for (const c of matches) {
      console.log(
        `- #${String(c.id).padEnd(5)} | ${(c.city + ', ' + c.state + ' ' + c.countryCode).trim().padEnd(24)} | [${c.programs.join(', ')}] ${c.name}`
      );
    }
    process.exit(0);
  }

  fetchGlobalEntrySlots(args.location, args.limit)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      const centerLabel = result.center
        ? `${result.center.name} (${result.center.city}, ${result.center.state} · ${result.center.tzData})`
        : `Location #${result.locationId}`;
      console.log(`🛂 US CBP Global Entry / NEXUS Live Slots`);
      console.log(`   Center: ${centerLabel}`);
      console.log(`   Portal: ${result.portalUrl}`);
      if (result.slots.length === 0) {
        console.log(`   Status: No open interview appointments found right now.\n`);
        return;
      }
      console.log(`   Soonest: ${result.soonestSlot} (${result.availableCount} slots returned)\n`);
      for (const s of result.slots) {
        console.log(`- ${s.startTimestamp} -> ${s.endTimestamp} (${s.durationMin} min${s.remote ? ', remote' : ''})`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
