#!/usr/bin/env node
/**
 * check-cisa-kev.mjs — Zero-dependency CLI to inspect the official CISA Known Exploited Vulnerabilities (KEV) Catalog.
 *
 * Official public source: https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
 * Usage:
 *   node scripts/check-cisa-kev.mjs --days 30 --limit 10
 *   node scripts/check-cisa-kev.mjs --vendor Apple --ransomware --json
 */

const CISA_KEV_URL =
  'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';

function parseArgs(argv) {
  const args = {
    vendor: '',
    product: '',
    days: 0,
    ransomware: false,
    limit: 15,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if (a === '--ransomware') args.ransomware = true;
    else if (a === '--vendor' && argv[i + 1]) args.vendor = argv[++i].trim();
    else if (a === '--product' && argv[i + 1]) args.product = argv[++i].trim();
    else if (a === '--days' && argv[i + 1]) args.days = Math.max(0, Number(argv[++i]) || 0);
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 15);
  }
  return args;
}

export async function fetchCisaKev(options = {}) {
  const res = await fetch(CISA_KEV_URL, {
    headers: {
      'User-Agent': 'AwesomeScarcityDropRadar/2.0 (MIT CLI)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    throw new Error(`CISA KEV HTTP ${res.status}`);
  }
  const data = await res.json();
  const vulns = Array.isArray(data.vulnerabilities) ? data.vulnerabilities : [];
  const cutoffIso = options.days
    ? new Date(Date.now() - options.days * 86400_000).toISOString().slice(0, 10)
    : '';

  const filtered = vulns
    .filter((v) => {
      if (cutoffIso && String(v.dateAdded || '') < cutoffIso) return false;
      if (options.ransomware && String(v.knownRansomwareCampaignUse || '').toLowerCase() !== 'known') {
        return false;
      }
      if (options.vendor && !String(v.vendorProject || '').toLowerCase().includes(options.vendor.toLowerCase())) {
        return false;
      }
      if (options.product && !String(v.product || '').toLowerCase().includes(options.product.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => String(b.dateAdded || '').localeCompare(String(a.dateAdded || '')));

  return {
    sourceUrl: CISA_KEV_URL,
    portalUrl: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    catalogVersion: data.catalogVersion || '',
    dateReleased: data.dateReleased || '',
    totalInCatalog: Number(data.count) || vulns.length,
    matchedCount: filtered.length,
    fetchedAt: new Date().toISOString(),
    items: filtered.slice(0, options.limit || 15).map((v) => ({
      cveID: v.cveID,
      vendorProject: v.vendorProject,
      product: v.product,
      vulnerabilityName: v.vulnerabilityName,
      dateAdded: v.dateAdded,
      dueDate: v.dueDate,
      knownRansomwareCampaignUse: v.knownRansomwareCampaignUse,
      requiredAction: v.requiredAction,
      nvdUrl: `https://nvd.nist.gov/vuln/detail/${v.cveID}`,
    })),
  };
}

function printHelp() {
  console.log(`check-cisa-kev.mjs — Inspect CISA Known Exploited Vulnerabilities (KEV) Catalog

Usage:
  node scripts/check-cisa-kev.mjs [options]

Options:
  --vendor <text>    Filter by vendor/project (e.g. Microsoft, Apple, Cisco, Ivanti)
  --product <text>   Filter by product name (e.g. Chrome, Windows, PAN-OS)
  --days <N>         Only include CVEs added within the last N days
  --ransomware       Only show CVEs with known ransomware campaign use
  --limit <N>        Max CVEs to display (default: 15)
  --json             Output machine-readable JSON
  --help, -h         Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchCisaKev(args)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log(`🛡️  CISA Known Exploited Vulnerabilities (KEV) Catalog`);
      console.log(`   Catalog: v${result.catalogVersion} | Total CVEs: ${result.totalInCatalog} | Matched: ${result.matchedCount}`);
      console.log(`   Portal : ${result.portalUrl}\n`);
      if (result.items.length === 0) {
        console.log('   No CVEs matched your filter criteria.');
        return;
      }
      for (const v of result.items) {
        const ransom = v.knownRansomwareCampaignUse === 'Known' ? ' [RANSOMWARE]' : '';
        console.log(`- [${v.dateAdded}] ${v.cveID} | ${v.vendorProject} — ${v.product}${ransom} (Due: ${v.dueDate})`);
        console.log(`  ${v.vulnerabilityName}`);
        console.log(`  ${v.nvdUrl}`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
