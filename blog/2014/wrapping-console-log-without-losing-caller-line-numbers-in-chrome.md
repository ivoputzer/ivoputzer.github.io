---
date: 2014-03-30
slug: wrapping-console-log-without-losing-caller-line-numbers-in-chrome
tags: til,javascript,chrome-devtools,debugging
description: "Wrapping console.log in a helper points every Chrome DevTools log line to logger.js. Bind console.log.bind(window.console) to keep real caller line numbers."
related:
  - tell-dont-ask-and-my-data-bag-objects
  - why-non-blocking-io-finally-clicked-for-me
  - default-function-parameters-zero-boilerplate-dependency-injection-in-js
---

# TIL: Wrapping `console.log` Without Losing the Caller's Line Number in Chrome DevTools

![A crisp magnifying glass focusing a straight beam of crimson light directly onto a specific notch on a geometric ruler without being deflected by a transparent prism wrapper.](wrapping-console-log-without-losing-caller-line-numbers-in-chrome.webp)

Last night around 11:30 p.m. I ended up posting on [Stack Overflow (`#22738288`)](https://stackoverflow.com/questions/22738288/how-to-override-or-set-console-log-s-file-reference-in-chrome) because my tiny JavaScript `debug()` wrapper was ruining Chrome DevTools. Whenever you wrap `console.log.apply(console, arguments)` inside a helper function, Chrome prints `logger.js:3` on the right side of every single log message instead of the file and line that actually called `debug()`.

Assigning `var debug = console.log` directly does not work either because Chrome throws `Uncaught TypeError: Illegal invocation` when `this` is no longer `console`.

Binding `console.log` straight to `window.console` avoids the extra JavaScript stack frame altogether while keeping `this` intact, and even lets you prepend a tag without losing the real caller's file and line link:

```javascript
var debug = window.APP_DEBUG && window.console
  ? console.log.bind(window.console, '[app]')
  : function () {};

debug('checkout loaded', cartId); // Chrome DevTools still links to checkout.js:42
```
