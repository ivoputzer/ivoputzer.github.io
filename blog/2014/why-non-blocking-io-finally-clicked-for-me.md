---
date: 2014-06-11
slug: why-non-blocking-io-finally-clicked-for-me
tags: nodejs,php,concurrency,architecture
description: "A year after arguing about non-blocking PHP on Stack Overflow at 5 a.m., shipping PHP, Rails, Java, and Node.js made threads vs. an event loop concrete."
related:
  - wait-why-put-a-nodejs-proxy-in-front-of-a-java-api
  - remote-pair-programming-over-tmate
  - concatenating-readable-streams-sequentially-in-nodejs
---

# Why Non-Blocking I/O Finally Clicked for Me

![A single agile teal circular loop smoothly dispatching and catching multiple orbiting crimson and charcoal packets simultaneously, contrasted with a stalled vertical queue of waiting blocks.](why-non-blocking-io-finally-clicked-for-me.webp)

In May last year, right before starting my internship, I stayed up until 5:43 a.m. writing a Stack Overflow answer on [how to write non-blocking applications in PHP](https://stackoverflow.com/questions/16313224/write-php-non-blocking-applications/16313340#16313340) and why Node.js approaches I/O differently. Re-reading that answer a year later is funny: I knew the buzzwords well enough to get ten upvotes, even though my mental model of what the operating system was actually doing was half guesswork.

After twelve months bouncing between PHP, Ruby on Rails, Java REST services, and Node.js in daily work, the difference between worker threads and an event loop finally feels physical rather than magical.

My early confusion came from mixing up *parallelism* with *non-blocking I/O*. Hearing that Node.js serves thousands of concurrent connections on a single thread while traditional PHP-FPM or Rails setups dedicate a worker process or thread per request sounds like marketing nonsense at first. How does one thread beat twenty?

By doing almost nothing while waiting on sockets.

In a typical synchronous PHP or Rails request, your controller parses headers, waits 40ms on a MySQL query, waits another 120ms on an external HTTP API, renders a view, and flushes the response. Out of 170ms on the wall clock, the CPU actually executed instructions for maybe two or three milliseconds. For the other 98% of that request's life, the entire worker sat parked in memory waiting for network bytes to arrive. Serving fifty simultaneous users that way means holding fifty workers open in RAM just to sit idle.

Node.js hands the waiting back to the OS kernel (through `libuv` over `epoll` or `kqueue`), registers a callback, and immediately uses that single JavaScript thread to accept the next request:

```javascript
var http = require('http');

http.createServer(function (req, res) {
  if (req.url === '/io') {
    // Non-blocking: hands socket wait to libuv, frees the thread right away
    http.get('http://internal-api.local/promotions', function (upstream) {
      upstream.pipe(res);
    });
    return;
  }

  if (req.url === '/cpu-trap') {
    // Blocking CPU: freezes EVERY connected client until this loop finishes
    var end = Date.now() + 3000;
    while (Date.now() < end) {}
    res.end('finally done\n');
  }
}).listen(3000);
```

Run `ab` or two `curl` tabs against `/io` and `/cpu-trap` side by side and the whole tradeoff snaps into focus.

As long as your server spends its day waiting on upstream sockets, Node's single thread flies with tiny memory overhead. Drop a three-second synchronous CPU loop (or a massive synchronous JSON transform) onto `/cpu-trap`, though, and there is no socket wait for the kernel to take over. Every single user hitting `/io` freezes behind that one loop because nobody else gets a turn on the event loop.

Nested callbacks in Node still get ugly fast once three or four async calls depend on each other, and synchronous Ruby or Java is way nicer to read when heavy domain rules matter more than open socket count. Once you stop treating Node.js like "fast JavaScript" and see it as a thin event loop over OS socket notifications, picking between them stops being a religious war: you just ask whether the process spends its life waiting on networks or burning CPU.