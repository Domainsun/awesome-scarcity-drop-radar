#!/usr/bin/env node
/**
 * check-nintendo-museum.mjs — Zero-dependency CLI to inspect Kyoto Nintendo Museum 4-month ticket availability.
 *
 * Official public portal: https://museum-tickets.nintendo.com/en/calendar
 * Usage:
 *   node scripts/check-nintendo-museum.mjs
 *   node scripts/check-nintendo-museum.mjs --months 4 --json
 */

function parseArgs(argv) {
  const args = { months: 4, json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--json') args.json = true;
    else if (a === '--months' && argv[i + 1]) args.months = Math.max(1, Math.min(6, Number(argv[++i]) || 4));
  }
  return args;
}

function getTokyoToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = Number(parts.find((p) => p.type === 'year').value);
  const m = Number(parts.find((p) => p.type === 'month').value);
  const d = Number(parts.find((p) => p.type === 'day').value);
  return {
    year: y,
    month: m,
    day: d,
    iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
  };
}

export async function fetchNintendoMuseumCalendar(monthCount = 4) {
  const today = getTokyoToday();
  const months = [];

  for (let offset = 0; offset < monthCount; offset += 1) {
    const totalMonth = today.month - 1 + offset;
    const targetYear = today.year + Math.floor(totalMonth / 12);
    const targetMonth = (totalMonth % 12) + 1;
    const ym = `${targetYear}-${String(targetMonth).padStart(2, '0')}`;
    const apiUrl = `https://museum-tickets.nintendo.com/en/api/calendar?target_year=${targetYear}&target_month=${targetMonth}`;

    const res = await fetch(apiUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Nintendo Museum Calendar HTTP ${res.status} for ${ym}`);
    }
    const payload = await res.json();
    const calendar = payload?.data?.calendar || {};

    let available = 0;
    let soldOut = 0;
    let drawing = 0;
    let closed = 0;
    const availableDates = [];

    for (const [dateStr, info] of Object.entries(calendar).sort(([a], [b]) => a.localeCompare(b))) {
      if (dateStr < today.iso) continue;
      if (info.open_status === 2 || info.is_temporary_closure) {
        closed += 1;
      } else if (info.apply_type === 2) {
        drawing += 1;
      } else if (info.apply_type === 3 && info.sale_status === 1) {
        available += 1;
        availableDates.push(dateStr);
      } else if (info.apply_type === 3) {
        soldOut += 1;
      }
    }

    const phase = drawing > 0 && available === 0 && soldOut === 0 ? 'Drawing' : available + soldOut > 0 ? 'On sale' : 'Closed/Unopened';
    months.push({
      month: ym,
      phase,
      availableDays: available,
      soldOutDays: soldOut,
      drawingDays: drawing,
      closedDays: closed,
      availableDates,
    });
  }

  return {
    portalUrl: 'https://museum-tickets.nintendo.com/en/calendar',
    tokyoDate: today.iso,
    fetchedAt: new Date().toISOString(),
    totalAvailableDays: months.reduce((acc, m) => acc + m.availableDays, 0),
    totalSoldOutDays: months.reduce((acc, m) => acc + m.soldOutDays, 0),
    months,
  };
}

function printHelp() {
  console.log(`check-nintendo-museum.mjs — Check Kyoto Nintendo Museum ticket calendar status

Usage:
  node scripts/check-nintendo-museum.mjs [options]

Options:
  --months <1-6>   Number of calendar months to inspect starting today (default: 4)
  --json           Output machine-readable JSON
  --help, -h       Show this help
`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  fetchNintendoMuseumCalendar(args.months)
    .then((result) => {
      if (args.json) {
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      console.log(`🎮 京都任天堂博物馆 · 官方 ${result.months.length} 个月实时余票日历`);
      console.log(`   官方源: ${result.portalUrl}`);
      console.log(`   东京日期: ${result.tokyoDate} | 在售有票天数: ${result.totalAvailableDays} 天 | 在售已售罄: ${result.totalSoldOutDays} 天\n`);
      console.log('月份    | 阶段       | 有余票 | 已售罄 | 抽签中 | 休馆');
      console.log('--------+------------+--------+--------+--------+------');
      for (const m of result.months) {
        const phaseLabel = m.phase === 'On sale' ? '先到先得  ' : m.phase === 'Drawing' ? '抽签期    ' : '未开放    ';
        console.log(
          `${m.month} | ${phaseLabel} | ${String(m.availableDays).padEnd(6)} | ${String(m.soldOutDays).padEnd(6)} | ${String(m.drawingDays).padEnd(6)} | ${m.closedDays}`
        );
      }
      const openDates = result.months.flatMap((m) => m.availableDates);
      if (openDates.length > 0) {
        console.log(`\n✅ 当前有余票日期 (${openDates.length} 天): ${openDates.join(', ')}`);
      }
    })
    .catch((err) => {
      console.error(`Error: ${err.message}`);
      process.exit(1);
    });
}
