---
date: 2020-08-19
slug: npm-pack-dry-run-shows-what-you-are-actually-about-to-ship-to-npm
tags: til,npm,nodejs,security,cli
description: 'Leaving "files" unset in package.json leaks tests and coverage dumps into npm tarballs. Use npm pack --dry-run to inspect the manifest and whitelist files.'
related:
  - forty-nine-lines-that-act-like-an-http-server
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - why-modern-stacks-collapse-under-their-own-weight
---

# TIL: `npm pack --dry-run` Shows What You Are Actually About to Ship to npm

![An X-ray blueprint scanner illuminating the inside of a sealed cardboard shipping box, revealing neat teal core parts alongside unwanted crimson stray junk before sealing.](npm-pack-dry-run-shows-what-you-are-actually-about-to-ship-to-npm.webp)

Running `npm pack --dry-run` prints the exact file manifest and unpacked byte size of your package tarball without writing a `.tgz` archive to disk or touching the registry:

```text
$ npm pack --dry-run
npm notice === Tarball Contents ===
npm notice 948B   index.js
npm notice 612B   package.json
npm notice 1.1kB  LICENSE
npm notice 1.4kB  README.md
npm notice 310B   .github/workflows/ci.yml
npm notice 2.6kB  test/index.test.js
npm notice 19.4kB coverage/lcov.info
npm notice === Tarball Details ===
npm notice name:          my-module
npm notice version:       1.2.0
npm notice package size:  8.1 kB
npm notice unpacked size: 26.4 kB
npm notice total files:   7
```

When `"files"` is missing from `package.json`, npm packs almost everything in the repository. Worse, reaching for `.npmignore` to exclude `test/` often backfires: the moment a `.npmignore` file exists, npm stops reading `.gitignore` altogether instead of merging the two, which is how local `coverage/` dumps and scratch files quietly leak into public releases.

Skip `.npmignore` blacklists and declare an explicit `"files"` allowlist in `package.json` instead (`package.json`, `README*`, and `LICENSE` are always included automatically):

```json
{
  "name": "my-module",
  "version": "1.2.0",
  "main": "index.js",
  "files": [
    "index.js"
  ]
}
```
