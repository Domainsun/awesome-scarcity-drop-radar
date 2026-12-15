#!/usr/bin/env node
/**
 * check-silicon-valley-jobs.mjs — Zero-dependency CLI to inspect live direct career postings
 * from top Silicon Valley AI & tech companies via official public Greenhouse & Ashby JSON boards.
 *
 * Usage:
 *   node scripts/check-silicon-valley-jobs.mjs --company anthropic --query Engineer --limit 10
 *   node scripts/check-silicon-valley-jobs.mjs --query "Staff" --location "San Francisco" --limit 15
 *   node scripts/check-silicon-valley-jobs.mjs --company all --query "Security" --json
 */

export const SUPPORTED_COMPANIES = {
  anthropic: { name: 'Anthropic', ats: 'greenhouse', slug: 'anthropic', portal: 'https://www.anthropic.com/careers' },
  stripe: { name: 'Stripe', ats: 'greenhouse', slug: 'stripe', portal: 'https://stripe.com/jobs' },
  databricks: { name: 'Databricks', ats: 'greenhouse', slug: 'databricks', portal: 'https://www.databricks.com/company/careers' },
  figma: { name: 'Figma', ats: 'greenhouse', slug: 'figma', portal: 'https://www.figma.com/careers/' },
  airbnb: { name: 'Airbnb', ats: 'greenhouse', slug: 'airbnb', portal: 'https://careers.airbnb.com/' },
  coinbase: { name: 'Coinbase', ats: 'greenhouse', slug: 'coinbase', portal: 'https://www.coinbase.com/careers' },
  cloudflare: { name: 'Cloudflare', ats: 'greenhouse', slug: 'cloudflare', portal: 'https://www.cloudflare.com/careers/' },
  linear: { name: 'Linear', ats: 'ashby', slug: 'linear', portal: 'https://linear.app/careers' },
  perplexity: { name: 'Perplexity', ats: 'ashby', slug: 'perplexity', portal: 'https://www.perplexity.ai/hub/careers' },
  ramp: { name: 'Ramp', ats: 'ashby', slug: 'ramp', portal: 'https://ramp.com/careers' },
};

const DEFAULT_BATCH = ['anthropic', 'stripe', 'figma', 'linear', 'perplexity'];

function parseArgs(argv) {
  const args = {
    company: '',
    query: '',
    location: '',
    limit: 15,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if ((a === '--company' || a === '-c') && argv[i + 1]) args.company = argv[++i].trim().toLowerCase();
    else if ((a === '--query' || a === '-q') && argv[i + 1]) args.query = argv[++i].trim();
    else if ((a === '--location' || a === '-l') && argv[i + 1]) args.location = argv[++i].trim();
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Number(argv[++i]) || 15);
  }
  return args;
}

async function fetchCompanyBoard(key) {
  const cfg = SUPPORTED_COMPANIES[key];
  if (!cfg) throw new Error(`Unsupported company "${key}"`);
  const url =
    cfg.ats === 'greenhouse'
      ? `https://boards-api.greenhouse.io/v1/boards/${cfg.slug}/jobs`
      : `https://api.ashbyhq.com/posting-api/job-board/${cfg.slug}`;

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'AwesomeScarcityDropRadar/2.0 (MIT CLI)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`${cfg.name} (${cfg.ats}) HTTP ${res.status}`);
  }
  const data = await res.json();
  const rawJobs = Array.isArray(data.jobs) ? data.jobs : [];
  const jobs = rawJobs.map((j) => {
    if (cfg.ats === 'greenhouse') {
      return {
        company: cfg.name,
        companySlug: key,
        ats: 'greenhouse',
        title: String(j.title || '').trim(),
        location: String(j.location?.name || '').trim(),
        updatedAt: String(j.updated_at || '').slice(0, 10),
        url: String(j.absolute_url || cfg.portal),
      };
    }
    return {
      company: cfg.name,
      companySlug: key,
      ats: 'ashby',
      title: String(j.title || '').trim(),
      location: String(j.location || j.address?.postalAddress?.addressLocality || '').trim(),
      updatedAt: String(j.publishedAt || j.updatedAt || '').slice(0, 10),
      url: String(j.jobUrl || j.applyUrl || cfg.portal),
    };
  });

  return {
    company: cfg.name,
    companySlug: key,
    ats: cfg.ats,
    portal: cfg.portal,
    totalOpenings: jobs.length,
    jobs,
  };
}

export async function fetchSiliconValleyJobs(options = {}) {
  let keys;
  if (!options.company) {
    keys = DEFAULT_BATCH;
  } else if (options.company === 'all') {
    keys = Object.keys(SUPPORTED_COMPANIES);
  } else {
    keys = options.company
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter((k) => Boolean(SUPPORTED_COMPANIES[k]));
    if (keys.length === 0) {
      throw new Error(
        `Unknown company "${options.company}". Valid values: all, ${Object.keys(SUPPORTED_COMPANIES).join(', ')}`
      );
    }
  }

  const settled = await Promise.allSettled(keys.map((k) => fetchCompanyBoard(k)));
  const boardStats = [];
  const allJobs = [];

  for (let i = 0; i < settled.length; i += 1) {
    const r = settled[i];
    if (r.status === 'fulfilled') {
      boardStats.push({
        company: r.value.company,
        companySlug: r.value.companySlug,
        ats: r.value.ats,
        totalOpenings: r.value.totalOpenings,
        ok: true,
      });
      allJobs.push(...r.value.jobs);
    } else {
      boardStats.push({
        companySlug: keys[i],
        ok: false,
        error: r.reason?.message || String(r.reason),
      });
    }
  }

  const q = (options.query || '').toLowerCase();
  const loc = (options.location || '').toLowerCase();
  const matched = allJobs
    .filter((j) => {
      if (q && !`${j.title} ${j.company}`.toLowerCase().includes(q)) return false;
      if (loc && !j.location.toLowerCase().includes(loc)) return false;
      return true;
    })
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

  return {
    fetchedAt: new Date().toISOString(),
    companiesChecked: boardStats,
    totalOpenings: allJobs.length,
    matchedCount: matched.length,
    items: matched.slice(0, options.limit || 15),
  };
}

function printHelp() {
  console.log(`check-silicon-valley-jobs.mjs — Query direct Silicon Valley AI/Tech official ATS boards

Usage:
  node scripts/check-silicon-valley-jobs.mjs [options]

Options:
  --company, -c <slug|csv|all>  Company board(s): ${Object.keys(SUPPORTED_COMPANIES).join(', ')}, or "all"
                                (default: ${DEFAULT_BATCH.join(',')})
  --query, -q <text>            Filter role title (e.g. "Staff", "Inference", "Security", "Intern")
  --location, -l <text>         Filter location (e.g. "San Francisco", "Remote", "New York")
  --limit <N>                   Max postings to display (default: 15)
  --json                        Output machine-readable JSON
  --help, -h                    Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchSiliconValleyJobs(args)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      const summary = result.companiesChecked
        .map((c) => (c.ok ? `${c.company}(${c.totalOpenings})` : `${c.companySlug}(ERR)`))
        .join(' · ');
      console.log(`💼 Silicon Valley Direct Career Boards (Greenhouse & Ashby Official APIs)`);
      console.log(`   Boards : ${summary}`);
      console.log(`   Matched: ${result.matchedCount} / ${result.totalOpenings} open roles (showing top ${result.items.length})\n`);
      if (result.items.length === 0) {
        console.log('   No roles matched your filter criteria.');
        return;
      }
      for (const j of result.items) {
        console.log(`- [${j.updatedAt || 'live'}] ${j.company} | ${j.title}${j.location ? ` (${j.location})` : ''}`);
        console.log(`  ${j.url}`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
