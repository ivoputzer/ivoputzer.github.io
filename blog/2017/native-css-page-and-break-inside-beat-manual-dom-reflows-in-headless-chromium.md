---
date: 2017-03-09
slug: native-css-page-and-break-inside-beat-manual-dom-reflows-in-headless-chromium
tags: til,css,electron,chromium,performance
description: "Measuring getBoundingClientRect() in JS loops causes layout thrashing in headless Chromium. Use CSS @page, column-fill: auto, and break-inside: avoid instead."
related:
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - why-standard-load-tests-lie-about-long-running-services
  - java-8-streams-arent-always-cleaner-or-faster-than-a-for-loop
---

# TIL: Native CSS `@page` and `break-inside` Beat Manual DOM Reflows in Headless Chromium

![Crisp stacked printing-press paper sheets emerging cleanly aligned through a teal margin frame, with geometric content blocks staying intact without being sliced across page folds.](native-css-page-and-break-inside-beat-manual-dom-reflows-in-headless-chromium.webp)

Paginating multi-page PDF reports in JavaScript by looping over rows, reading `getBoundingClientRect()`, and injecting spacer `<div>` nodes forces Blink into synchronous layout thrashing: every DOM insertion dirties layout, and the very next height read recalculates geometry across the document.

Deleting the JavaScript pagination loop and handing page geometry straight to Blink's C++ print engine cut render times to a fraction:

```css
@page {
  size: A4;
  margin: 18mm 14mm;
}

.two-column-report {
  column-count: 2;
  column-gap: 8mm;
  column-fill: auto;
}

thead {
  display: table-header-group;
}

tr,
.summary-card {
  page-break-inside: avoid;
  -webkit-column-break-inside: avoid;
  break-inside: avoid;
}
```

Three details matter in Chromium right now: keep `-webkit-column-break-inside: avoid` alongside `page-break-inside` and `break-inside` so cards do not split mid-column, use `thead { display: table-header-group }` so Chromium repeats table headers at the top of every new page automatically, and override multi-column's default `column-fill: balance` with `column-fill: auto` so column one fills to the bottom margin before spilling into column two!
