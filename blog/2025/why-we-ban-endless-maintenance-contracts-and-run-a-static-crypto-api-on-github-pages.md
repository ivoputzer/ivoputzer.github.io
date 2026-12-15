---
date: 2025-10-02
slug: why-we-ban-endless-maintenance-contracts-and-run-a-static-crypto-api-on-github-pages
tags: codingg,automation,github-actions,github-pages,architecture,consulting
description: "Daily data rarely needs a 24/7 database. Compiling crypto prices on GitHub Actions into static JSON, CSV, and XML files on GitHub Pages removes server upkeep."
related:
  - why-i-left-a-scaling-company-to-build-codin-gg
  - deploy-to-gh-pages-without-extra-packages-using-git-worktree
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
urls:
  - https://github.com/codin-gg/finance.codin.gg
  - https://codin-gg.github.io/finance.codin.gg
---

# Why We Ban Endless Maintenance Contracts (And Run a Static Crypto API on GitHub Pages)

![A sleek solar-powered mechanical printing press stamping crisp static teal data cards once a day onto a calm shelf, while a bulky smoking server rack sits unplugged in the background.](why-we-ban-endless-maintenance-contracts-and-run-a-static-crypto-api-on-github-pages.webp)

Spend enough years around software agencies and you notice a quiet conflict of interest baked into how backends get designed. When a consultancy makes thirty percent of its margin on monthly maintenance retainers, operational simplicity actively shrinks next year's revenue.

If an agency builds you a Postgres instance, a containerized API server, a Redis cache, and a cron worker just to serve reference data that updates once every twenty-four hours, someone now has to get paid every month to patch container images, rotate expired TLS certificates, clear disk alerts, and restart wedged worker processes. Nobody on the pitch call is acting in bad faith; the billing model simply rewards moving parts.

When we started [`codin.gg`](https://codin.gg) with a strict rule against locking clients into endless maintenance retainers, we forced ourselves to eat that exact discipline on our own public projects too. If a service breaks on a Sunday night or requires weekly babysitting, nobody pays us an hourly fee to nurse it back to health. Every extra moving part comes straight out of our own evenings.

That constraint changes how you design systems. Before reaching for a database and a 24/7 Node or Python process, you ask one blunt question: **what is the actual write frequency of this data?**

## A Daily Dataset Doesn't Need a 24/7 Database

Take [`finance.codin.gg`](https://github.com/codin-gg/finance.codin.gg), a lightweight public data service we built to gather daily cryptocurrency market prices and expose them cleanly to scripts, dashboards, and spreadsheets.

Ask most backend tutorials how to ship a crypto price API and you get the standard three-tier reflex: spin up a cloud VM, schedule a background worker to poll upstream market feeds into a time-series database, put an HTTP router in front of SQL queries, and slap Redis + rate limiting on top so a sudden burst of requests does not melt your connection pool or burn your upstream API quota.

All of that permanent runtime machinery exists to serve numbers that change **once a day**.

Instead of deploying a server to answer the exact same read query ten thousand times with identical bytes, `finance.codin.gg` pre-computes every response at write time inside a scheduled GitHub Actions workflow and treats **a smart static directory tree on GitHub Pages as the REST API**.

## Turning a Directory Tree Into a Multi-Format REST API

RESTful resource URLs map naturally onto POSIX folders and file extensions whenever your query space is bounded and predictable. During the daily build step, a zero-database Node script fetches the latest daily market data, normalizes symbols and timestamps, and writes out a deterministic hierarchy of static files across `.json`, `.csv`, and `.xml`:

```js
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

async function emitAssetEndpoints (outDir, symbol, rows) {
  const base = join(outDir, 'v1', 'prices', symbol.toLowerCase())
  await mkdir(base, { recursive: true })

  const latest = rows.at(-1)
  await Promise.all([
    writeFile(join(base, 'latest.json'), JSON.stringify(latest)),
    writeFile(join(base, 'history.json'), JSON.stringify(rows)),
    writeFile(
      join(base, 'history.csv'),
      ['date,price,volume', ...rows.map(r => `${r.date},${r.price},${r.volume}`)].join('\n')
    ),
    writeFile(
      join(base, 'latest.xml'),
      `<quote symbol="${symbol}" date="${latest.date}" price="${latest.price}" />`
    )
  ])
}
```

Once the tree is generated inside `_site`, a twenty-line GitHub Actions workflow publishes the whole artifact straight to GitHub Pages on a daily `cron` schedule without committing megabytes of build output back into `main`:

```yaml
on:
  schedule:
    - cron: '15 0 * * *'
  workflow_dispatch:

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: node scripts/build-datasets.mjs
      - uses: actions/upload-pages-artifact@v3
        with:
          path: _site
      - uses: actions/deploy-pages@v4
```

Look at what you get on the other side of that build:

- **Application developers** hit fast, CDN-cached `.json` endpoints with standard `fetch` and `ETag` caching.
- **Legacy integrations** consume `.xml` directly without custom adapters.
- **Spreadsheet users** paste a static `.csv` URL straight into Google Sheets with `=IMPORTDATA("...")` and get daily-refreshed crypto prices with zero API keys, zero Apps Script glue, and zero risk of `429 Too Many Requests` errors breaking their sheet mid-meeting.

## When Static Wins (and Where It Stops)

Obviously you cannot turn a transactional payment ledger, user-authenticated writes, or sub-second order-book ticks into a static GitHub Pages build. Whenever state mutates per user or per millisecond, you need a real runtime and real transactional storage.

Far more internal dashboards, public reference feeds, price catalogs, and reporting APIs than teams care to admit are really batch pipelines disguised as 24/7 microservices. Compiling those datasets into static files on a schedule deletes database patching, connection-pool exhaustion, secret rotation on live servers, and monthly hosting bills in one stroke.

The best maintenance contract is an architecture with nothing left running at 3 a.m. to page you.


---

**Edit (2026-12-10):** While migrating public infrastructure and DNS wiring for `*.codin.gg`, the live static endpoints and daily pipeline continue serving directly from [`codin-gg.github.io/finance.codin.gg`](https://codin-gg.github.io/finance.codin.gg) without skipping a beat.
