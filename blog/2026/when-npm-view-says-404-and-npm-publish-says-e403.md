---
date: 2026-12-29
slug: when-npm-view-says-404-and-npm-publish-says-e403
tags: nodejs,npm,cli,sqlite,javascript
description: "After npm's similarity filter blocked mq5 at publish time despite a 404 on npm view, I claimed e403 first and built an offline node:sqlite name checker."
related:
urls:
  - https://github.com/ivoputzer/e403
  - https://www.npmjs.com/package/e403
---

# When `npm view` says 404 and `npm publish` says E403

![A neat charcoal geometric block approaching an apparently empty slot in a crowded pegboard, halted at the threshold by overlapping translucent crimson proximity rings radiating from neighboring pegs while a sleek teal caliper claims a clear open berth nearby.](when-npm-view-says-404-and-npm-publish-says-e403.webp)

Anyone who maintains JavaScript packages and has a soft spot for short, unscoped names eventually steps on this rake. I stepped on mine last week while building [an MQTT v5 wire codec](https://github.com/codin-gg/mq5).

I wanted a tight, three-character name: `mq5`. Before writing a single line of code, I ran the same terminal check I have trusted for a decade:

```sh
npm view mq5
# npm error code E404
# npm error 404 'mq5' is not in this registry.
```

Green light. So I built the library properly around `mq5`: wire framing, streaming parser, unit tests at 95% coverage, `neostandard` linting, README, and `npm publish --dry-run` to inspect the tarball. Everything exited `0`.

Then I ran `npm publish` for real, and the registry slammed the door on my fingers:

```text
npm error code E403
npm error 403 403 Forbidden - PUT https://registry.npmjs.org/mq5 - Package name too similar to existing packages mqtt,mz,ms,mv,mri,msw,md5,mem,qs,q
```

`mq5` is blocked because it sits one edit away from `md5`, `ms`, and `qs`, and shares a prefix with `mqtt`. Never mind that an MQTT v5 codec has nothing to do with MD5 hashing or parsing millisecond strings. In 2026, the three-letter unscoped space on npm is so packed that almost any leftover combination collides with *something* uploaded in 2012.

What annoyed me was how late the failure showed up. `npm view` only checks exact string matches, and `npm publish --dry-run` only packs your local tarball without talking to the registry. The actual moniker rules (stripped punctuation like `m-test` vs. `m.test`, stripped `js` or `cli` affixes, `0`/`o` and `5`/`s` lookalikes, and edit distance) stay completely silent until the final `PUT`.

## Asking npm Support anyway

Back in 2014, I published [`wss`](https://www.npmjs.com/package/wss) when `ws` already existed, and two years later I published [`m.test`](https://www.npmjs.com/package/m.test). Nobody blinked. Both landed long before npm tightened its automated typosquatting filters on new unscoped packages.

Wondering whether a standard protocol acronym could still get cleared by a human, I opened a ticket with npm Support. Their reply came back fast and left zero ambiguity: when the automated similarity filter blocks an unscoped name, Support cannot manually override it or grant a one-off exception, even for unrelated domains. Unless you hold enforceable registered trademark rights, you either put it under a `@scope/` or pick another name.

Typing a hyphenated scope like `@codin-gg/mq5` on every import felt ugly for a tiny wire primitive, and bolting extra digits onto the end (`mq50`, `mqv5`) always looks like settling for your fourth-choice email address in 2006. Worse, `mq5` was already baked into my imports, repository name, and docs.

## Claiming `e403` before writing `e403`

After staring at that `403` output for ten minutes, I decided to invert the order. Before naming my next project, creating a GitHub repo, or writing a line of code, I wanted a local check that predicts `E403` collisions offline in milliseconds and proves the name can actually be published first.

Naturally, I wanted to name the tool `e403`.

This time I tested my own medicine before opening an editor. I checked its one-edit neighbors (`403`, `e404`, `e401`, `e400`), saw an empty ring, dropped a bare `0.0.0-draft.0` manifest into `/tmp`, and ran `npm publish --tag draft`. Watching `+ e403@0.0.0-draft.0` pass npm's filter felt unreasonably good. Later that day, `v0.1.0` shipped with zero runtime dependencies and OIDC publishing.

Under the hood, it runs directly on Node 24's built-in `node:sqlite`, Web Streams, and `fetch`. `e403 sync` streams the 3M+ unscoped package list once into `~/.cache/e403/registry.sqlite` in constant memory, so `e403 check` can test Node `builtinModules`, punctuation stripping, `js`/`node`/`cli` stems, lookalike characters, and Damerau-Levenshtein distance locally while caching live HTTP `404` probes in SQLite. When I am ready to lock a name in, `e403 claim <name>` publishes `0.0.0-draft.0` under `--tag draft` *before* running `git init` or `gh repo create`. If npm still rejects the `PUT` with an `E403`, the CLI parses the colliding package list out of `stderr`, saves `blocked_e403` in SQLite, wipes the temp folder, and stops before creating an orphan repository.

Running my MQTT shortlist (plus a hyphenated clone of my old `m.test` package) through `e403 check` sums up the afternoon in ten milliseconds:

```text
NAME    STATUS        RISK     DIST  COLLISIONS / HINT
mq5     blocked_e403  high     1     ms,qs,md5
qos2    blocked_e403  high     1     qos
m-test  blocked_e403  blocked  0     m.test
dgram   invalid       invalid  -     Package name "dgram" conflicts with a Node.js core module or reserved name
mqwire  free          clear    2     -
zp64    free          clear    2     -
tz60    free          clear    2     -
```

If you still have a weakness for unscoped package names and run Node 24+:

```sh
npx e403 sync
npx e403 check your-next-idea
```

The source is at [github.com/ivoputzer/e403](https://github.com/ivoputzer/e403) and on npm at [`e403`](https://www.npmjs.com/package/e403). Now excuse me while I go rename an MQTT library to `mqwire` or something.
