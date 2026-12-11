---
date: 2026-12-10
draft: true
slug: finance-codin-gg
title: "finance.codin.gg"
kind: oss
org: "Open Source (codin.gg)"
period: "2023-09 to present"
tags: nodejs,github-actions,github-pages,crypto,automation
description: "Zero-server daily cryptocurrency market API compiled on scheduled GitHub Actions into static JSON, CSV, and XML endpoints served directly from GitHub Pages."
urls:
  - https://github.com/codin-gg/finance.codin.gg
  - https://codin-gg.github.io/finance.codin.gg/
related:
  - why-we-ban-endless-maintenance-contracts-and-run-a-static-crypto-api-on-github-pages
  - deploy-to-gh-pages-without-extra-packages-using-git-worktree
  - why-i-left-a-scaling-company-to-build-codin-gg
---

# finance.codin.gg

A lightweight public data service built under `codin.gg` to gather daily cryptocurrency market prices and expose them cleanly to scripts, dashboards, legacy XML consumers, and spreadsheets without running a 24/7 database or API server.

Because reference prices update once a day, a scheduled GitHub Actions workflow runs a zero-database Node.js build script that fetches and normalizes daily market data, pre-computes a deterministic POSIX directory tree of `.json`, `.csv`, and `.xml` files, and publishes the static artifact straight to GitHub Pages.

Application clients consume CDN-cached JSON with standard `ETag` headers, while spreadsheet users pull live `.csv` endpoints directly into Google Sheets via `=IMPORTDATA(...)` with zero API keys, zero rate-limit failures, and zero server upkeep.
