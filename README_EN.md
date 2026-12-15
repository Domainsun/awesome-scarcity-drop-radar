# 📅 Awesome Scarcity & Drop Radar — The Global Official Release Calendar & Cancellation-Drop Encyclopedia

<p align="center">
  <strong>English Encyclopedia</strong> | <a href="./README.md">简体中文百科</a>
</p>

> **A human-first encyclopedia of official release schedules, cancellation refund cliffs, restock windows, and booking rules across 50 high-stakes scarcity & critical-alert categories.**
> Covering Global Entry / NEXUS, US & Canadian national parks, European alpine huts, Kyoto Nintendo Museum, Apple refurbished hardware (US/HK/JP/CN), UniFi & PS5 Direct restocks, bare-metal & GPU cloud drops, Silicon Valley direct career openings, SEC/FDA/central-bank schedules, global research grants, China public services, and severe weather / safety recalls — with **official user portals and zero hype**.

<p align="center">
  <img src="https://img.shields.io/badge/Scarcity%20Categories-50-emerald.svg" alt="50 Scarcity Categories" />
  <img src="https://img.shields.io/badge/Zero--Dep%20CLIs-7%20Tools-orange.svg" alt="7 Zero-Dep CLIs" />
  <img src="https://img.shields.io/badge/MIT%20JSON%20Datasets-5%20Files-teal.svg" alt="5 MIT JSON Datasets" />
  <img src="https://img.shields.io/badge/Field%20Guides-50%20EN%20%2F%2079%20ZH-indigo.svg" alt="129 Field Guides" />
  <img src="https://img.shields.io/badge/Daily%20Auto--Snapshot-GitHub%20Actions-purple.svg" alt="Daily Auto-Snapshot" />
  <img src="https://img.shields.io/badge/License-MIT-slate.svg" alt="License: MIT" />
</p>

---

### 🚀 Don't Want to Refresh Official Portals Every Day?

If you want to browse live availability calendars, filter by dates, RAM, budget, or keywords, and get instant alerts via **iOS Bark critical alerts (bypass silent mode), Email, Telegram Bot, WxPusher App, or Voice Call** the moment a scarce slot or restock opens:

- 📡 **Live Interactive Radar Hub**: [slot.luckhub.cc (All 50 Live Trackers)](https://slot.luckhub.cc/?lang=en)
- 🌍 **50 English In-Depth Field Guides**: [slot.luckhub.cc/articles?lang=en (Step-by-step release calendars, refund cliffs & booking checklists)](https://slot.luckhub.cc/articles?lang=en)
- 📖 **79 Chinese In-Depth Field Guides**: [slot.luckhub.cc/articles (中文深度攻略与时间窗避坑指南)](https://slot.luckhub.cc/articles)

---

## 📖 Table of Contents

- [0. 7 Zero-Dependency Node.js 18+ CLIs & 5 MIT Open Datasets](#0-7-zero-dependency-nodejs-18-clis--5-mit-open-datasets)
- [1. Complete 50-Category Scarcity & Release Calendar Directory (8 Groups)](#1-complete-50-category-scarcity--release-calendar-directory-8-groups)
  - [Group 1: Travel, Visas & Immigration (3 Categories)](#group-1-travel-visas--immigration-3-categories)
  - [Group 2: National Parks, Landmarks & Endurance Races (7 Categories)](#group-2-national-parks-landmarks--endurance-races-7-categories)
  - [Group 3: Refurbished Hardware, Tech Drops & Surplus Auctions (7 Categories)](#group-3-refurbished-hardware-tech-drops--surplus-auctions-7-categories)
  - [Group 4: Developer Ecosystem, Cloud Outages & Security (8 Categories)](#group-4-developer-ecosystem-cloud-outages--security-8-categories)
  - [Group 5: Finance, Policy, Biotech & Web3 (8 Categories)](#group-5-finance-policy-biotech--web3-8-categories)
  - [Group 6: Academic Preprints, Research Grants & Grad Admissions (4 Categories)](#group-6-academic-preprints-research-grants--grad-admissions-4-categories)
  - [Group 7: China Public Services, Recruitment, Exams & Policy (10 Categories)](#group-7-china-public-services-recruitment-exams--policy-10-categories)
  - [Group 8: Extreme Weather, Space Aurora & Safety Recalls (3 Categories)](#group-8-extreme-weather-space-aurora--safety-recalls-3-categories)
- [2. Four Flagship Field Playbooks (Bookmark-Worthy Cheat Sheets)](#2-four-flagship-field-playbooks-bookmark-worthy-cheat-sheets)
  - [Playbook A: Global Entry / NEXUS — Cancellation Drops vs. Enrollment on Arrival (EoA)](#playbook-a-global-entry--nexus--cancellation-drops-vs-enrollment-on-arrival-eoa)
  - [Playbook B: US National Parks (Recreation.gov) & Kyoto Nintendo Museum](#playbook-b-us-national-parks-recreationgov--kyoto-nintendo-museum)
  - [Playbook C: Apple Certified Refurbished (US / HK / JP / CN) Facts & Regional Trade-offs](#playbook-c-apple-certified-refurbished-us--hk--jp--cn-facts--regional-trade-offs)
  - [Playbook D: China Housing, Civil Service & Admissions 24–72h Survival Rules](#playbook-d-china-housing-civil-service--admissions-2472h-survival-rules)
- [3. Browse All 50 English & 79 Chinese Field Guides](#3-browse-all-50-english--79-chinese-field-guides)
- [4. Contributing & Compliance Principles](#4-contributing--compliance-principles)

---

## 0. 7 Zero-Dependency Node.js 18+ CLIs & 5 MIT Open Datasets

Clone and run immediately — **no `npm install` required** (pure Node.js 18+ built-in `fetch`, zero external packages). Every CLI queries **official public portals or unauthenticated public JSON feeds directly**, supports `--json` for cron/jq/webhook pipelines, and includes `--help`:

```bash
git clone https://github.com/Domainsun/awesome-scarcity-drop-radar.git
cd awesome-scarcity-drop-radar

# 1) Apple China Certified Refurbished filter (--product / --min-ram / --min-storage / --max-price / --chip)
node scripts/check-apple-refurb.mjs --product mac --min-ram 24 --limit 5

# 2) US CBP Global Entry / NEXUS live interview slot check + 144-center lookup
node scripts/check-global-entry.mjs --location 5446 --limit 5
node scripts/check-global-entry.mjs --search NEXUS

# 3) Kyoto Nintendo Museum 4-month ticket availability & lottery calendar
node scripts/check-nintendo-museum.mjs

# 4) Shenzhen Housing Bureau public announcements with procurement denoising
node scripts/check-sz-housing.mjs --keyword 安居 --limit 5

# 5) CISA Known Exploited Vulnerabilities (KEV) live catalog (--vendor / --product / --days / --ransomware)
node scripts/check-cisa-kev.mjs --days 30 --limit 10

# 6) Silicon Valley AI & Tech direct career boards (Greenhouse + Ashby official public APIs)
node scripts/check-silicon-valley-jobs.mjs --company anthropic,stripe,linear --query Engineer --limit 10

# 7) Live on-demand AI GPU cloud pricing & availability (Shadeform + Akash official public APIs)
node scripts/check-ai-gpu-prices.mjs --gpu H100 --limit 10
```

### 7 Zero-Dependency CLIs (MIT)

| Script | Domain | Direct Official Public Source | Key Flags |
| :--- | :--- | :--- | :--- |
| [`scripts/check-apple-refurb.mjs`](./scripts/check-apple-refurb.mjs) | Apple China Refurbished | `apple.com.cn/shop/refurbished` | `--product` `--min-ram` `--min-storage` `--max-price` `--chip` `--json` |
| [`scripts/check-global-entry.mjs`](./scripts/check-global-entry.mjs) | Global Entry / NEXUS | `ttp.cbp.dhs.gov/schedulerapi` | `--location 5446` `--search NEXUS` `--limit` `--json` |
| [`scripts/check-nintendo-museum.mjs`](./scripts/check-nintendo-museum.mjs) | Kyoto Nintendo Museum | `museum-tickets.nintendo.com` | `--months 4` `--json` |
| [`scripts/check-sz-housing.mjs`](./scripts/check-sz-housing.mjs) | Shenzhen Public Housing | `zjj.sz.gov.cn` public announcements | `--keyword` `--include-noise` `--limit` `--json` |
| [`scripts/check-cisa-kev.mjs`](./scripts/check-cisa-kev.mjs) | CISA KEV Zero-Days | `cisa.gov` official KEV JSON feed | `--vendor` `--product` `--days` `--ransomware` `--json` |
| [`scripts/check-silicon-valley-jobs.mjs`](./scripts/check-silicon-valley-jobs.mjs) | Silicon Valley Direct Roles | Greenhouse & Ashby public board APIs | `--company all` `--query` `--location` `--json` |
| [`scripts/check-ai-gpu-prices.mjs`](./scripts/check-ai-gpu-prices.mjs) | Cloud AI GPU Pricing | Shadeform + Akash public APIs | `--gpu H100` `--max-price` `--source` `--json` |

### 5 MIT Structured JSON Datasets (`data/`) & Daily Auto-Snapshot

| Dataset | Contents | Maintenance |
| :--- | :--- | :--- |
| [`data/cbp-global-entry-144-locations.json`](./data/cbp-global-entry-144-locations.json) | 144 official US/Canada CBP centers (135 Global Entry + 18 NEXUS) with IDs, cities, timezones & addresses | Synced from official CBP API |
| [`data/apple-cn-19-stores.json`](./data/apple-cn-19-stores.json) | 19 official Apple Store China retail codes across Shanghai, Beijing, Shenzhen & Guangzhou | Curated & verified |
| [`data/us-national-park-camps-12.json`](./data/us-national-park-camps-12.json) | 12 flagship Recreation.gov campgrounds with facility IDs, release rules & monthly API template | Curated & verified |
| [`data/china-official-portals.json`](./data/china-official-portals.json) | 15 human-facing Chinese public portals (housing, recruitment, admissions) & starter denoising keywords | Curated & verified |
| [`data/daily-snapshot.json`](./data/daily-snapshot.json) | Daily public upstream availability snapshot refreshed via GitHub Actions ([`daily-snapshot.yml`](./.github/workflows/daily-snapshot.yml)) | Auto-committed daily |

---

## 1. Complete 50-Category Scarcity & Release Calendar Directory (8 Groups)

> Every category below documents real-world official release schedules, cancellation patterns, and best human check windows. All official links point strictly to **human-facing booking homepages** — when an opening appears, you always book directly on the official portal at retail price.

### Group 1: Travel, Visas & Immigration (3 Categories)

| Category & Scope | Official Release Schedule, Cancellation Patterns & Best Check Windows | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **US Global Entry & NEXUS Interviews** | Major hubs (SFO, LAX, JFK, EWR, BOS, SEA, ORD, IAD, Blaine WA) frequently book out 1–3+ months ahead. **Cancellations cluster on weekday mornings and the first Monday of each month**, often vanishing in 1–3 minutes. Travelers flying internationally into the US can complete free walk-in interviews via **Enrollment on Arrival (EoA)**. | `ttp.cbp.dhs.gov` | [Check 144 Centers](https://slot.luckhub.cc/global-entry?lang=en) |
| **6-Country Visas & Immigration Draws** | **US Visa Bulletin** drops mid-to-late each month announcing next month's Final Action vs. Dates for Filing charts; **Canada Express Entry** typically draws bi-weekly mid-week; **Australia WHV 462** enforces annual country caps & pre-application ballots; **UK YMS** opens rare 48-hour ballot windows; also covers HK QMAS/TTPS & Japan ISA notices. | `uscis.gov` · `canada.ca` · `gov.uk` · `immi.homeaffairs.gov.au` · `hkengage.gov.hk` · `moj.go.jp` | [Track Visa Draws](https://slot.luckhub.cc/scene/visa-immigration?lang=en) |
| **FAA Flight Ground Stops, Travel Advisories & CDC/WHO Alerts** | **US FAA** Ground Stops and Ground Delay Programs shift minute-by-minute during convective storms and winter weather — often surfacing before airline apps push rebooking alerts. **US / UK FCDO / Canada** advisory level upgrades (which directly govern travel insurance coverage) and **CDC / WHO** health notices are essential to re-verify 72 hours pre-departure. | `faa.gov` · `travel.state.gov` · `gov.uk` · `travel.gc.ca` · `cdc.gov` · `who.int` | [Track Travel Alerts](https://slot.luckhub.cc/scene/global-travel-alerts?lang=en) |

---

### Group 2: National Parks, Landmarks & Endurance Races (7 Categories)

| Category & Scope | Official Release Schedule, Cancellation Patterns & Best Check Windows | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **Kyoto Nintendo Museum Tickets** | Two strict phases: **`Drawing` (lottery)** opens 3 months ahead for a full calendar month and draws on the 1st of the following month; **`On sale`** sporadically drops unpaid lottery forfeits and rescheduled tickets. Highest catch rates: **7–15 days after the 1st-of-month draw** and **3–14 days before your Kyoto visit**. Strict passport ID check; resale is prohibited. | `museum-tickets.nintendo.com` | [View 4-Month Calendar](https://slot.luckhub.cc/scene/nintendo-museum?lang=en) |
| **US Top 12 National Park Campgrounds** | Most flagship campgrounds (Zion, Grand Canyon, Glacier, Arches, Rocky Mountain, Joshua Tree) release **daily on a rolling 6-month window at 7:00 AM PT**; Yosemite Valley (Upper/Lower Pines) releases **monthly blocks 5 months ahead on the 15th at 7:00 AM PT**; Acadia releases 2 months ahead. Missed opening morning? Target the **2–7 day pre-arrival cancellation refund cliff**. | `recreation.gov` | [Check 12 Campgrounds](https://slot.luckhub.cc/scene/us-camp?lang=en) |
| **US National Park Hiking Permits & Timed Entry** | **Half Dome Cables** holds a spring preseason lottery plus a **2-day rolling daily lottery**; **Mt. Whitney** drops unpaid lottery forfeits in late April; **Haleakalā Sunrise** releases 60 days ahead and 2 days ahead at **7:00 AM HST** (gone in seconds); **Rocky Mountain Bear Lake** drops next-day passes at **7:00 PM MDT**. Also covers Yosemite Wilderness, Enchantments, Acadia Cadillac & Red Rock. | `recreation.gov` | [Check Park Permits](https://slot.luckhub.cc/scene/us-permits?lang=en) |
| **US Top State Parks (WA / MI / WI)** | Not listed on Recreation.gov! **Washington State Parks** (Deception Pass, Moran, Cape Disappointment, Fort Worden) open **9 months ahead**; **Michigan** (Ludington, Tahquamenon, Warren Dunes, Holland) open **6 months ahead**; **Wisconsin** (Devil's Lake, Peninsula/Door County) open **11 months ahead**. Summer weekends rely heavily on 3–10 day pre-arrival cancellations. | `washington.goingtocamp.com` · `midnrreservations.com` · `wisconsin.goingtocamp.com` | [Check State Parks](https://slot.luckhub.cc/scene/us-state-parks?lang=en) |
| **Canada National/Provincial Parks & European Alpine Huts** | **Parks Canada** (Banff / Lake Louise / Bruce Peninsula) opens full-season launch days in winter; **BC Parks Garibaldi** rolls **4 months ahead at 7:00 AM PT**; **Ontario Parks** (Algonquin / Killarney) rolls **5 months ahead**. **Swiss, Austrian & Dolomites alpine huts** book out fast for Jun–Sep; cancellations spike right before the **3–7 day free-cancellation deadline**. | `reservation.pc.gc.ca` · `camping.bcparks.ca` · `reservations.ontarioparks.ca` · `hut-reservation.org` | [Check Banff & Alps Huts](https://slot.luckhub.cc/scene/intl-parks?lang=en) |
| **Global UNESCO Landmarks & Japan Imperial Villas** | **Kyoto Katsura / Shugakuin Imperial Villas, Sento Palace & Tokyo Imperial Palace** release on the **1st of the month 3 months ahead**, with cancellations returning live; **Washington Monument** drops 30 days ahead + next-day at **10:00 AM ET**; **Pearl Harbor USS Arizona** ($1 official boat) drops 8 weeks ahead + next-day at **3:00 PM HST**; also Independence Hall, Fiery Furnace & Mesa Verde. | `sankan.kunaicho.go.jp` · `recreation.gov` | [Check Landmark Slots](https://slot.luckhub.cc/scene/global-landmarks?lang=en) |
| **North America & Global Marathons, Ultras, Triathlons & Gravel** | Major marathons, 50K–100M trail ultras, triathlons, and gravel rides use **tiered early-bird price hikes** — entry fees jump sharply 30–90 days out, and popular waves frequently sell out on the eve of a price tier cutoff. | `runsignup.com` | [Track Race Cutoffs](https://slot.luckhub.cc/scene/global-races?lang=en) |

---

### Group 3: Refurbished Hardware, Tech Drops & Surplus Auctions (7 Categories)

| Category & Scope | Official Release Schedule, Restock Patterns & Buyer Tips | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **Apple China Certified Refurbished & 19 Retail Stores** | Official refurb saves **~15%** with a brand-new battery, new outer shell, and full **1-year Apple warranty** (+ AppleCare+ eligible). **24GB / 32GB / 48GB custom Macs** drop unpredictably and sell out in **3–10 minutes** (note: Apple China refurb does not sell iPhones). During Sep–Nov launches, 19 retail stores restock same-day pickup units in early morning & hourly waves. | `apple.com.cn` | [Check Apple CN Stock](https://slot.luckhub.cc/apple-refurb?lang=en) |
| **Cross-Region Apple Refurbished (US / HK / JP) + DJI & Bose** | **Apple US Refurb** uniquely sells factory-unlocked refurbished iPhones (note US iPhone 14+ models are **eSIM-only**); **Apple HK Refurb** is tax-free with US keyboards; **Apple JP Refurb** offers strong FX value — always check listing titles for **JIS vs. US keyboard**. Also tracks DJI & Bose official refurbished storefronts. | `apple.com` · `store.dji.com` · `bose.com` | [Compare Cross-Region](https://slot.luckhub.cc/scene/global-hardware?lang=en) |
| **Ubiquiti UniFi & PlayStation Direct Hardware Drops** | High-demand **UniFi** home-lab gear (UCG-Fiber, UNAS Pro, WiFi 7 APs, G4 Doorbell Pro PoE) restocks in small US weekday morning batches; **PlayStation Direct** retail-MSRP drops (PS5 Pro, Disc Drive, DualSense Edge, PS VR2 PC Adapter) often sell out within minutes of returning to stock. | `store.ui.com` · `direct.playstation.com` | [Track UniFi & PS5](https://slot.luckhub.cc/scene/pro-geek-drops?lang=en) |
| **Cloud AI GPU Pricing & Raspberry Pi 5 / CM5 Restocks** | On-demand hourly pricing for **B200 / H200 / H100 / RTX 5090 / 4090** fluctuates sharply with off-peak US hours and new host onboarding; authorized **Raspberry Pi 5 / CM5 (8GB/16GB)** distributors restock in irregular batches at official MSRP. | `vast.ai` · `runpod.io` · `shadeform.ai` · `akash.network` · `rpilocator.com` · `thepihut.com` | [Compare GPU & Pi Stock](https://slot.luckhub.cc/scene/ai-gpu-stock?lang=en) |
| **Bare-Metal Auctions & Scarce VPS Restocks** | **Hetzner Server Auction** uses a zero-setup-fee Dutch auction that automatically drops prices on fixed hourly intervals — AMD Ryzen / ECC / NVMe sweet-spot servers disappear fast; **OVH Eco** APAC/EU budget racks, **BandwagonHost CN2 GIA**, and **BuyVM Luxembourg / Storage Slabs** restock sporadically at top-of-hour or start-of-month windows. | `hetzner.com` · `eco.ovhcloud.com` · `bwh81.net` · `buyvm.net` | [Check Bare-Metal/VPS](https://slot.luckhub.cc/scene/cloud-stock?lang=en) |
| **US Federal GSA Surplus Property Auctions** | Retired low-mileage federal fleet pickups/SUVs, trailers, USCG boats, bulk IT pallets, and lab/medical equipment across 49+ states. Auctions run **7–14 days**, typically sold **`As-Is, Where-Is`** for local pickup — final 24 hours and zero-bid lots offer the strongest bargains. | `gsaauctions.gov` | [Browse GSA Auctions](https://slot.luckhub.cc/scene/us-gov-auctions?lang=en) |
| **Global Esports Patches, Rust Force Wipes & Server Status** | **Rust** executes a global mandatory **Force Wipe on the first Thursday of every month at 2:00 PM ET**; major updates & seasons for CS2, Dota 2, Path of Exile 2, Apex Legends, and PUBG often trigger login queues and limited-time Twitch Drops; also tracks Epic/Fortnite & Twitch live service disruptions. | `store.steampowered.com` · `epicgames.com` · `twitch.tv` | [Track Game Patches](https://slot.luckhub.cc/scene/global-gaming-patches?lang=en) |

---

### Group 4: Developer Ecosystem, Cloud Outages & Security (8 Categories)

| Category & Scope | Official Release Rhythm, Outage Dynamics & Best Check Windows | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **AI Open-Weight Trending & AI / Cloud Service Outages** | Frontier open-weight model releases tend to drop US/EU weekday afternoons; checking live outage boards for **OpenAI, Anthropic, GitHub, Vercel, Supabase, Cursor & AWS** first saves engineering teams hours of chasing phantom local bugs during upstream 5xx/latency spikes. | `huggingface.co` · `openai.com` · `anthropic.com` · `github.com` · `vercel.com` · `supabase.com` · `cursor.com` · `aws.amazon.com` | [Check AI & Cloud Status](https://slot.luckhub.cc/scene/ai-cloud-radar?lang=en) |
| **Global Core SaaS, Payments & Package Registry Outages** | **Cloudflare, Stripe & Shopify** incidents immediately hit checkout revenue and edge traffic; **npm & PyPI** degradations break CI/CD pipelines globally; **Discord, Figma & Notion** disruptions stall remote teams. Spotting upstream degradation minutes before customer tickets flood in is critical. | `cloudflare.com` · `stripe.com` · `shopify.com` · `npmjs.com` · `pypi.org` · `discord.com` · `figma.com` · `notion.so` | [Check SaaS Outages](https://slot.luckhub.cc/scene/global-saas-status?lang=en) |
| **Core OSS Frameworks & AI Runtime Releases** | **Next.js, React, Node.js, Rust, Kubernetes, PyTorch, vLLM & Ollama** generate constant canary/RC chatter — production teams care about **clean stable cuts** and **urgent security point releases** (such as coordinated Node.js LTS security drops). | `nextjs.org` · `react.dev` · `nodejs.org` · `rust-lang.org` · `kubernetes.io` · `pytorch.org` · `vllm.ai` · `ollama.com` | [Track OSS Releases](https://slot.luckhub.cc/scene/oss-framework-releases?lang=en) |
| **Core Database, Mesh Networking & DevOps Releases** | **PostgreSQL** ships coordinated minor/security updates on the **second Thursday of Feb/May/Aug/Nov**; **ClickHouse, Redis, Terraform, Tailscale, Grafana, Bun & uv** move rapidly — separating security patches from pre-releases speeds up SRE triage. | `postgresql.org` · `clickhouse.com` · `redis.io` · `terraform.io` · `tailscale.com` · `grafana.com` · `bun.sh` · `astral.sh` | [Track DB & DevOps](https://slot.luckhub.cc/scene/devops-db-releases?lang=en) |
| **Internet Core Protocols & Kernel Standards** | Tracks **Linux Kernel** LTS & mainline milestones, **IETF RFC** final publications, **W3C** Recommendations, **Python PEPs**, **TC39** Stage 4 JavaScript proposals, and **CNCF** project graduations — helping architects spot multi-year platform shifts early. | `kernel.org` · `rfc-editor.org` · `ietf.org` · `w3.org` · `peps.python.org` · `tc39.es` · `cncf.io` | [Track Core Standards](https://slot.luckhub.cc/scene/internet-kernel-standards?lang=en) |
| **Global Zero-Day & Vendor Defense Advisories** | **Microsoft Patch Tuesday** hits the **second Tuesday of every month at 10:00 AM PT**; **CISA KEV** flags actively exploited CVEs with mandatory federal patch deadlines; **Apple, Chrome, GitHub, Ubuntu & Debian** emergency advisories drop mid-week for Day-0 defensive patching. | `cisa.gov` · `github.com` · `msrc.microsoft.com` · `support.apple.com` · `chromereleases.googleblog.com` · `ubuntu.com` · `debian.org` | [Track Defense Patches](https://slot.luckhub.cc/scene/zero-day-advisories?lang=en) |
| **Authorized White-Hat Audit Contests & Paid Bug Bounties** | Time-boxed smart-contract audit competitions (**Cantina, Sherlock, Code4rena, Immunefi**) typically last **3–14 days**, making **Day-1 entry** decisive for first-to-file high-severity findings. Also covers paid programs on **Bugcrowd, Intigriti & YesWeHack** (strictly authorized scope only). | `immunefi.com` · `cantina.xyz` · `sherlock.xyz` · `code4rena.com` · `bugcrowd.com` · `intigriti.com` · `yeswehack.com` | [Browse Bounty Pools](https://slot.luckhub.cc/scene/security-bounties?lang=en) |
| **Silicon Valley AI, Quant & Tech Direct Career Drops** | Official career portals at **OpenAI, Anthropic, Jane Street, Stripe, Databricks, Perplexity, Ramp, Linear, Figma, Airbnb, Coinbase & Cloudflare** routinely publish new reqs **6–24 hours before aggregators**, and coveted New Grad / Intern roles often close after the initial applicant wave. | `openai.com` · `anthropic.com` · `janestreet.com` · `stripe.com` · `databricks.com` · `figma.com` | [Check Direct Roles](https://slot.luckhub.cc/scene/ats-job-drops?lang=en) |

---

### Group 5: Finance, Policy, Biotech & Web3 (8 Categories)

| Category & Scope | Official Disclosure Cadence, Statutory Windows & Notes | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **US SEC EDGAR Major Filings** | **IPO S-1/F-1**, **activist 5%+ SC 13D**, **insider Form 4** (due within 2 business days), **material 8-K** (4 business days), **Form D** private raises, and **quarterly 13F-HR** (clustered 45 days after quarter-end) predominantly hit pre-market or **4:00–5:30 PM ET** after market close. *(Informational only; not investment advice.)* | `sec.gov` | [Browse SEC Filings](https://slot.luckhub.cc/scene/us-sec-filings?lang=en) |
| **Central Bank Rates, US Treasury Auctions & EIA Energy** | **Fed FOMC** meets 8 times/year (**2:00 PM ET** announcements); **ECB, BoE, BoJ, BoC & RBA** follow published annual policy calendars; **US Treasury Auctions** have two milestones (announcement date + auction yield result date); **EIA** publishes weekly & daily energy supply updates. *(Not investment advice.)* | `treasurydirect.gov` · `federalreserve.gov` · `ecb.europa.eu` · `bankofengland.co.uk` · `boj.or.jp` · `eia.gov` | [Track Macro & Rates](https://slot.luckhub.cc/scene/global-macro-treasury?lang=en) |
| **US Federal Register Rules & Executive Orders** | Publishes every federal business morning covering **Section 301/232 tariffs & export controls, USCIS immigration rules, Presidential Executive Orders, FinTech/crypto, AI & energy regulations**. Proposed Rules typically offer only **30–60 day public comment periods**. *(Not legal/immigration advice.)* | `federalregister.gov` | [Browse Federal Rules](https://slot.luckhub.cc/scene/us-fed-policy?lang=en) |
| **Global FinTech Licensing, Antitrust & EU GDPR Enforcement** | Tracks **HK SFC & HKMA** virtual-asset licensing/enforcement, **UK FCA & CMA** merger probes, **US DOJ Antitrust, FTC & CFPB** actions, and **EU EDPB** GDPR cross-border privacy decisions. *(Strictly informational; not legal advice.)* | `sfc.hk` · `hkma.gov.hk` · `fca.org.uk` · `gov.uk` · `justice.gov` · `ftc.gov` · `edpb.europa.eu` | [Track Global Regulators](https://slot.luckhub.cc/scene/global-fintech-antitrust?lang=en) |
| **EU / UK / US Clean Energy, CBAM Carbon Tariffs & Agri Policy** | Covers **EU DG ENER / CLIMA / MOVE** (EU ETS & CBAM carbon border rules), **UK DESNZ / DfT / DEFRA**, and **US DOE & USDA NASS** (major crop acreage & quarterly grain stocks release on fixed lock-up dates). *(Not legal, certification, or investment advice.)* | `ec.europa.eu` · `gov.uk` · `energy.gov` · `nass.usda.gov` | [Track Energy & CBAM](https://slot.luckhub.cc/scene/global-energy-climate?lang=en) |
| **US FDA Approvals, Shortages, Recalls & NIH Clinical Trials** | Tracks **Drugs@FDA** NDA/BLA approvals, **CDER drug shortage** recovery dates, **Class I** drug/device/food safety recalls, and actively recruiting oncology, metabolic & rare-disease studies on **ClinicalTrials.gov**. *(Informational only; never medical or investment advice.)* | `fda.gov` · `clinicaltrials.gov` | [Check FDA & NIH Trials](https://slot.luckhub.cc/scene/fda-clinical-radar?lang=en) |
| **Crypto Exchange Status, L1/L2 Infra & Core Node Upgrades** | Consolidates **Coinbase & Kraken** fiat rail / withdrawal incidents, **Solana, Base, Polygon & Alchemy** network health, and mandatory pre-fork upgrades for **Bitcoin Core & Go-Ethereum (Geth)**. *(Operational info only; not financial advice.)* | `coinbase.com` · `kraken.com` · `solana.com` · `base.org` · `polygon.technology` · `alchemy.com` · `bitcoincore.org` · `geth.ethereum.org` | [Check Crypto Infra](https://slot.luckhub.cc/scene/crypto-exchange-infra?lang=en) |
| **Web3 DeFi Exploit Alerts & Top DAO Governance / Grants** | Surfaces live DeFi & cross-chain bridge security incidents alongside **Arbitrum, Aave, Uniswap, Optimism, Lido & ENS** ecosystem grant windows and Snapshot governance votes (key votes often close within **3–7 days**). *(Not investment advice.)* | `defillama.com` · `snapshot.org` · `arbitrum.foundation` · `aave.com` · `uniswap.org` · `optimism.io` | [Track DeFi & DAOs](https://slot.luckhub.cc/scene/web3-dao-alerts?lang=en) |

---

### Group 6: Academic Preprints, Research Grants & Grad Admissions (4 Categories)

| Category & Scope | Official Release Rhythm, Submission Deadlines & Planning Notes | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **Cornell arXiv 8-Category Frontier Preprints** | New arXiv announcements release **Sunday through Thursday at 8:00 PM ET** (no releases Friday/Saturday). Covers AI, Machine Learning, NLP, Computer Vision, Robotics, Security, Quantum Physics & Quantitative Biology — highlighting papers that include open-source code repositories. | `arxiv.org` | [Browse arXiv Preprints](https://slot.luckhub.cc/scene/arxiv-frontier-papers?lang=en) |
| **Global Research Grants & Postdoc Fellowships** | Flagship programs across **US NSF, Simons Foundation, UKRI, EU ERC, MSCA Postdoc, Dutch NWO, EMBO & Hong Kong RGC (HKPFS / GRF / ECS)** operate on strict annual cycles — host university internal sign-off deadlines typically close **2–4 weeks earlier** than the funder's official portal cutoff. | `nsf.gov` · `simonsfoundation.org` · `ukri.org` · `erc.europa.eu` · `nwo.nl` · `embo.org` · `ugc.edu.hk` | [Track Research Grants](https://slot.luckhub.cc/scene/intl-academic-grants?lang=en) |
| **China, Hong Kong (ITF) & US Federal (Grants.gov) Tech Grants** | Municipal compute vouchers and high-tech enterprise subsidies in Shenzhen, Beijing, Shanghai, Guangzhou & Hong Kong ITF often open for just **7–15 days**; US federal **Grants.gov** lists live SBIR/STTR, NIH, NSF & DOE solicitation due dates. | `gxj.sz.gov.cn` · `jxj.beijing.gov.cn` · `sheitc.sh.gov.cn` · `itf.gov.hk` · `grants.gov` | [Check B2B & Fed Grants](https://slot.luckhub.cc/scene/gov-biz-grants?lang=en) |
| **China C9 & Top-985 University Grad / PhD Admissions** | Eight flagship universities (Tsinghua, Peking, Fudan, SJTU, Zhejiang, Nanjing, USTC, Sun Yat-sen) follow 4 annual waves: **Apr–Jul** Summer Camps (often open only 5–10 days), **Aug–Sep** Pre-Exemption (Tuimian), **Oct–Dec** PhD Application-Assessment, and **Feb–Apr** Graduate Transfer windows. | `yz.tsinghua.edu.cn` · `admission.pku.edu.cn` · `gsao.fudan.edu.cn` · `yzb.sjtu.edu.cn` · `grs.zju.edu.cn` | [Track C9 Grad/PhD](https://slot.luckhub.cc/scene/cn-grad-phd?lang=en) |

---

### Group 7: China Public Services, Recruitment, Exams & Policy (10 Categories)

| Category & Scope | Official Release Schedule, Ultra-Short Windows & Survival Tips | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **China Public Rental, Subsidized & Talent Housing** | After 3–8 years on municipal waitlists (Shenzhen, Beijing, Shanghai, Guangzhou, Chengdu, Nanjing), families face **5–7 day online application windows** easily buried under municipal procurement announcements. Focus strictly on real allocation notices (`认租 / 配租 / 配售 / 选房`). | `zjj.sz.gov.cn` · `zjw.beijing.gov.cn` · `fgj.sh.gov.cn` · `zfcj.gz.gov.cn` · `cdzj.chengdu.gov.cn` · `fcj.nanjing.gov.cn` | [Check Housing Notices](https://slot.luckhub.cc/scene/housing-rent?lang=en) |
| **China Civil Service, Public Institutions & Top Hospitals** | Prep schools broadcast major exam announcements, but secondary **qualification review, waitlist replacement (`递补`), and hospital shortlist notices** frequently enforce strict **24–48 hour confirmation deadlines**. | `rsj.beijing.gov.cn` · `rsj.sh.gov.cn` · `hrss.sz.gov.cn` · `rsj.gz.gov.cn` · `rsks.gd.gov.cn` · `jshrss.jiangsu.gov.cn` | [Check Shortlist Notices](https://slot.luckhub.cc/scene/gov-recruit?lang=en) |
| **China Gaokao / Adult Exam Clearing & Grad Transfers** | Three high-pressure spikes: **Mar–Apr** grad school transfer windows (some open just 12 hours), **Jun–Aug** Gaokao clearing admissions, and **Nov–Dec** adult exam clearing (often 32-hour windows). Regional term trap: Guangdong uses `征集志愿` while Zhejiang uses `征求志愿`. | `yz.chsi.com.cn` · `eea.gd.gov.cn` · `zjzs.net` | [Check Clearing Windows](https://slot.luckhub.cc/scene/edu-admission?lang=en) |
| **China 8-City K-12 Primary, Middle & High School Admissions** | Concentrated heavily in **Mar–Jul** across Beijing, Shanghai, Shenzhen, Guangzhou, Nanjing, Wuhan, Suzhou & Changsha — zoning maps, degree alerts, private-school lotteries, and point-based enrollment typically allow **3–7 days** to register. | `jw.beijing.gov.cn` · `edu.sh.gov.cn` · `szeb.sz.gov.cn` · `jyj.gz.gov.cn` · `edu.nanjing.gov.cn` · `jyj.wuhan.gov.cn` | [Check K-12 Admissions](https://slot.luckhub.cc/scene/k12-school-enroll?lang=en) |
| **China National Qualification & Licensing Exams** | **CICPA** splits registration (April) and payment (June) — missing the payment window voids registration; **Bar, RuanKao, Teaching (NTCE), CET-4/6 & Constructor exams** enforce provincial post-exam verification cutoffs. | `cicpa.org.cn` · `ntce.neea.edu.cn` · `cet.neea.edu.cn` · `kzp.mof.gov.cn` · `sfj.gz.gov.cn` | [Check Exam Notices](https://slot.luckhub.cc/scene/exam-cert?lang=en) |
| **China Health Commissions (Residency, Medical Jobs & Senior Titles)** | Four rigid annual medical milestones across 8 major provinces/cities: **Nov–Jan** national medical/nursing exam registration, **Jan–May** residency & hospital hiring, **May–Aug** senior title exams & residency clearing, and **Sep–Dec** review board announcements. | `wjw.beijing.gov.cn` · `wsjkw.sh.gov.cn` · `wjw.sz.gov.cn` · `wjw.gz.gov.cn` · `wsjkw.gd.gov.cn` · `wjw.jiangsu.gov.cn` | [Check Health Notices](https://slot.luckhub.cc/scene/cn-health-med?lang=en) |
| **China Major-City Hukou Settlement & Talent Subsidies** | Residency settlement lists and PhD / graduate housing subsidies across Shanghai, Beijing, Shenzhen, Guangzhou, Suzhou, Changsha & Tianjin typically run **5–7 business day public-notice periods** requiring prompt verification or claim confirmation. | `rsj.sh.gov.cn` · `rsj.beijing.gov.cn` · `bjrcgz.gov.cn` · `hrss.sz.gov.cn` · `rsj.gz.gov.cn` · `hrss.suzhou.gov.cn` | [Check Talent & Hukou](https://slot.luckhub.cc/scene/talent-settle?lang=en) |
| **China Tier-1 Auto Trade-In Subsidies & Beijing Plate Lottery** | Vehicle trade-in subsidies (up to ¥20,000) operate on capped funding pools that frequently close abruptly in **Nov–Dec** as funds exhaust; Beijing vehicle license plate quotas draw on fixed dates in **May, June & December**. | `xkczb.jtw.beijing.gov.cn` · `sw.beijing.gov.cn` · `sww.sh.gov.cn` · `commerce.sz.gov.cn` · `sw.gz.gov.cn` | [Check Auto Subsidies](https://slot.luckhub.cc/scene/city-subsidy?lang=en) |
| **China Provincial/City Science & Tech R&D Grants** | Provincial NSF, Key R&D programs, and tech awards across 8 major hubs often carry university internal screening quotas closing **5–10 business days ahead** of the official bureau deadline. | `gdstc.gd.gov.cn` · `kjj.gz.gov.cn` · `kxjst.jiangsu.gov.cn` · `kjt.fujian.gov.cn` · `kjt.hunan.gov.cn` · `kjt.sc.gov.cn` | [Check S&T R&D Calls](https://slot.luckhub.cc/scene/cn-sci-rd?lang=en) |
| **China Provincial/City DRC Industrial & Energy Policies** | Ultra-long special treasury bonds, large-scale equipment upgrades, low-altitude economy, energy storage, and power tariff tenders frequently run **7–15 day project-entry windows**. | `fgw.beijing.gov.cn` · `fgw.sh.gov.cn` · `fgw.sz.gov.cn` · `fgw.gz.gov.cn` · `drc.gd.gov.cn` · `fzggw.jiangsu.gov.cn` | [Check DRC Policies](https://slot.luckhub.cc/scene/cn-drc-policy?lang=en) |

---

### Group 8: Extreme Weather, Space Aurora & Safety Recalls (3 Categories)

| Category & Scope | Official Warning Cadence, Severity Tiers & Safety Reminders | Official Portal | Live Tracker |
| :--- | :--- | :--- | :--- |
| **Global Typhoon, Severe Weather & Seismic Alerts** | Tracks **Hong Kong Observatory (HKO)** Typhoon Signal No. 8/10 & Black Rainstorm warnings, **Japan JMA** weather, seismic & volcanic ash notices, **US NWS / NHC** hurricanes, and **UK Met Office**. *(Supplemental awareness only — always follow local official emergency directives.)* | `hko.gov.hk` · `jma.go.jp` · `weather.gov` · `nhc.noaa.gov` · `metoffice.gov.uk` | [Check Weather Alerts](https://slot.luckhub.cc/scene/global-weather-typhoon?lang=en) |
| **Global Rocket Launches, NOAA Aurora & Natural Hazards** | **NOAA Space Weather Prediction Center** issues G1–G5 geomagnetic storm alerts and 3-day planetary Kp forecasts (Kp ≥ 5 brings strong high-latitude aurora; G4/G5 reaches mid-latitudes). Also tracks SpaceX/Rocket Lab launch window shifts, USGS M4.5+ earthquakes/volcanoes & UN GDACS disasters. | `swpc.noaa.gov` · `thespacedevs.com` · `usgs.gov` · `gdacs.org` | [Track Aurora & Space](https://slot.luckhub.cc/scene/space-aurora-hazards?lang=en) |
| **North America Auto (NHTSA) & Baby/Consumer Recalls** | Flags urgent **Park-Outside / Do-Not-Drive** fire or airbag recalls across EV & gas vehicles (distinguishing dealer service vs. OTA software fixes), plus **US CPSC** & **Health/Transport Canada** baby gear, lithium-battery & appliance recalls. Always verify your 17-digit VIN on `nhtsa.gov/recalls`. | `nhtsa.gov` · `cpsc.gov` · `recalls-rappels.canada.ca` · `tc.canada.ca` | [Check Safety Recalls](https://slot.luckhub.cc/scene/auto-consumer-recalls?lang=en) |

---

## 2. Four Flagship Field Playbooks (Bookmark-Worthy Cheat Sheets)

### Playbook A: Global Entry / NEXUS — Cancellation Drops vs. Enrollment on Arrival (EoA)

Once your Trusted Traveler application reaches **Conditional Approval**, you have two 100% official, free paths:

| Option | Best For | Advantages | Practical Reality & Timing |
| :--- | :--- | :--- | :--- |
| **Scheduled Appointment + Cancellation Drops** | Travelers without an upcoming international return flight, or anyone wanting **TSA PreCheck** before their next trip | 10-minute local airport interview; immediate Trusted Traveler benefits before you fly | Major hubs (SFO, LAX, JFK, EWR, BOS, SEA, ORD, IAD, Blaine WA) book 1–3+ months out. Cancellations appear most frequently **weekday mornings and early in the month** and disappear within **1–3 minutes**. |
| **Enrollment on Arrival (EoA)** | Travelers flying internationally back into the US through a participating airport | **Free, walk-in, zero appointment required** right at US Customs | Requires an international return flight; peak international arrival banks can have 30–60 minute EoA queues; no TSA PreCheck for outbound domestic legs beforehand. |

> 👉 [View Live Slots Across All 144 CBP Enrollment Centers](https://slot.luckhub.cc/global-entry?lang=en)

---

### Playbook B: US National Parks (Recreation.gov) & Kyoto Nintendo Museum

- **🇺🇸 US National Parks (`recreation.gov`) — Three Timing Laws**:
  1. **Opening Release Clock**: Most flagship campgrounds roll out daily **6 months ahead at 7:00 AM PT**; Yosemite Valley's Pines campgrounds drop full-month blocks **5 months ahead on the 15th at 7:00 AM PT** and sell out in seconds.
  2. **The Cancellation Refund Cliff (Best Second Chance)**: Campers who locked speculative multi-night itineraries 6 months earlier routinely cancel right before penalty cutoff windows (**2–7 days before check-in**). Tracking that pre-arrival cliff beats refreshing randomly months ahead.
  3. **Secondary Release Windows**: Half Dome Cables holds a **2-day daily lottery**; Haleakalā Sunrise releases at **60 days** and **2 days ahead at 7:00 AM HST**; Rocky Mountain Timed Entry drops next-day reservations at **7:00 PM MDT**.
- **🇯🇵 Kyoto Nintendo Museum (`museum-tickets.nintendo.com`) — Lottery vs. Resale**:
  1. **`Drawing` Phase**: Opens 3 months ahead for an entire month; results announce on the **1st of the next month**. No direct purchase during drawing.
  2. **`On sale` Phase**: Unpaid lottery tickets and rescheduled cancellations drop without advance notice — peaking **7–15 days after the 1st-of-month draw** and **3–14 days before your travel dates**. Strict passport name verification applies; never buy secondary-market tickets.

> 👉 [US 12 National Park Campgrounds](https://slot.luckhub.cc/scene/us-camp?lang=en) · [US 12 Hiking Permits](https://slot.luckhub.cc/scene/us-permits?lang=en) · [Kyoto Nintendo Museum 4-Month Calendar](https://slot.luckhub.cc/scene/nintendo-museum?lang=en)

---

### Playbook C: Apple Certified Refurbished (US / HK / JP / CN) Facts & Regional Trade-offs

| Comparison | Apple Certified Refurbished | Brand-New Retail / Promos | Peer-to-Peer Used Market |
| :--- | :--- | :--- | :--- |
| **Savings** | **~15% off retail** — often saving $200–$550+ on 24GB/32GB/48GB custom builds | Retail promos almost always discount 16GB base models only | Lower sticker price, high hidden defect risk |
| **Warranty** | **Identical 1-year Apple Limited Warranty**, AppleCare+ eligible, 14-day return policy | 1-year warranty + AppleCare+ | Usually expired or partial; zero official return safety net |
| **Battery & Chassis** | Apple official standard: **brand-new battery, brand-new outer shell**, genuine accessories & sealed white box | Brand new | Unverified battery cycles, repairs, or parts swaps |
| **Sweet Spot** | **Developers, local AI & video editors** seeking 24GB+ unified memory — drops vanish in **3–10 minutes** | Best for everyday 16GB base configs on seasonal sales | High-RAM configs are rare and frequently overpriced |

- **Three Cross-Region Nuances**:
  1. **US Refurbished**: The only major region regularly stocking factory-unlocked refurbished **iPhones** (remember US iPhone 14+ models are **eSIM-only** with no physical SIM tray).
  2. **Hong Kong Refurbished**: **0% sales tax** and standard US English keyboards.
  3. **Japan Refurbished**: Often attractive after FX conversion — verify whether a Mac listing specifies **JIS Japanese** or **US keyboard** before checkout.

> 👉 [Check Cross-Region Apple (US/HK/JP) + DJI/Bose](https://slot.luckhub.cc/scene/global-hardware?lang=en) · [Check Apple China Refurb](https://slot.luckhub.cc/apple-refurb?lang=en)

---

### Playbook D: China Housing, Civil Service & Admissions 24–72h Survival Rules

1. **Municipal Public Housing**: Families wait 3–8 years only to miss a **5–7 day online registration window** buried beneath routine procurement notices on housing bureau websites. Filter strictly for allocation keywords (`认租 / 配租 / 配售 / 选房`).
2. **Civil Service & Top-Hospital Shortlists**: Secondary notices (`资格复审 / 递补 / 拟聘公示`) often enforce **24–48 hour response windows** — missing the cutoff counts as automatic forfeiture.
3. **Clearing Admissions & Grad Transfers**: Watch the three annual spikes (Mar–Apr grad transfers, Jun–Aug Gaokao clearing, Nov–Dec adult exam clearing) and monitor both regional phrasings (`征集志愿` in Guangdong vs. `征求志愿` in Zhejiang).

> 👉 [China Public Housing](https://slot.luckhub.cc/scene/housing-rent?lang=en) · [Civil Service & Hospitals](https://slot.luckhub.cc/scene/gov-recruit?lang=en) · [Clearing Admissions](https://slot.luckhub.cc/scene/edu-admission?lang=en)

---

## 3. Browse All 50 English & 79 Chinese Field Guides

Looking for deep-dive walkthroughs with timezone conversion tables, eligibility checklists, fee traps, and step-by-step booking strategies?

- 🌍 **50 English GEO Field Guides**: [`https://slot.luckhub.cc/articles?lang=en`](https://slot.luckhub.cc/articles?lang=en)
- 📚 **79 Chinese In-Depth Field Guides**: [`https://slot.luckhub.cc/articles`](https://slot.luckhub.cc/articles)

---

## 4. Contributing & Compliance Principles

- **Community Contributions Welcome**: Know a new park release rule, an updated visa ballot schedule, or a 51st scarce category that deserves an entry? Read [CONTRIBUTING.md](./CONTRIBUTING.md) and open an Issue or Pull Request!
- **Strict User-First Principles**:
  1. **No Auto-Checkout or Reselling**: This repository is strictly a human-readable encyclopedia of official release calendars and booking rules. We never offer auto-booking bots, paid queue-jumping, ticket reselling, or guaranteed admissions. Users always complete bookings themselves on official portals at retail price.
  2. **Informational Only**: Financial, regulatory, macro, medical, recall, energy, and weather entries are informational references only and never constitute investment, legal, immigration, medical, repair, or insurance advice. Always follow local government emergency directives during extreme weather or natural hazards.
  3. **Verify Official Rules**: Official schedules and policies change periodically; always verify final details on the corresponding official homepage.
  4. **Supported Alert Channels on LuckHub**: iOS Bark critical alerts (bypass silent mode), Email, Telegram Bot, WxPusher App, and Voice Call.

---

<p align="center">
  If this release-calendar encyclopedia helped you snag a campsite, passport interview, or refurbished Mac, please consider giving it a ⭐ <strong>Star</strong>!<br />
  Made with ❤️ for real travelers, builders, researchers & families · <a href="https://slot.luckhub.cc/?lang=en">slot.luckhub.cc</a>
</p>
