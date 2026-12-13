---
date: 2013-10-08
slug: wait-why-put-a-nodejs-proxy-in-front-of-a-java-api
tags: nodejs,java,architecture,rest
description: "Rolling onto my first real client project and figuring out why we put a server-rendered Node.js web app in front of a clean Java REST API."
related:
  - hexagonal-architecture-keeping-the-framework-out-of-the-middle
  - why-non-blocking-io-finally-clicked-for-me
---

# Why Put a Node.js App in Front of a Java REST API?

![A sleek fast crimson speedboat gliding smoothly in front of a heavy, solid charcoal and teal cargo freighter, both moving in perfect alignment across calm geometric waves.](wait-why-put-a-nodejs-proxy-in-front-of-a-java-api.webp)

Last month I rolled off pure study exercises onto my first real client delivery team, helping build an online merchant promotions backoffice. Looking at the system diagram on day one, one piece immediately confused me.

The core backend was a clean Java RESTful API, designed so external consumers could use it directly. Sitting right in front of it for our web backoffice, though, was an Express and Node.js application rendering server-side templates and proxying requests back to the Java services.

Coming from standalone PHP apps, my first thought was simple: why run *two* servers? If Java is already there talking to the database and enforcing business rules, why not render HTML straight out of Java, or have jQuery in the browser call the Java API directly? Adding Node in the middle looked like extra moving parts for no reason.

After a few weeks actually pairing across both repositories, the split started making way more sense.

Keeping the Java backend strictly focused on JSON resources meant zero HTML view clutter leaked into the core API that other clients consume. Meanwhile, the Node web app could iterate fast on server-rendered forms, session cookies, and UI flows in JavaScript without waiting on full Java rebuilds every time a template or route changed:

```js
var express = require('express');
var request = require('request');
var app = express();

app.get('/merchants/:id/promotions', function (req, res, next) {
  var apiUrl = process.env.API_BASE_URL + '/merchants/' + req.params.id + '/promotions';

  request.get({ url: apiUrl, json: true }, function (err, apiRes, promotions) {
    if (err) return next(err);
    if (apiRes.statusCode !== 200) return res.status(apiRes.statusCode).render('error');

    res.render('promotions/index', { promotions: promotions });
  });
});
```

Letting Node sit at the browser boundary also quietly solved a pile of headaches I hadn't thought about: no cross-origin requests from the browser, no auth tokens exposed in client-side scripts, and whenever a backoffice page needed data combined from two REST endpoints before rendering HTML, Express handled that glue without polluting the Java domain services.

Funny enough, back in May (a month before my internship even started) I got into a 5 a.m. [Stack Overflow debate](https://stackoverflow.com/questions/16313224/write-php-non-blocking-applications/16313340#16313340) about non-blocking I/O in PHP versus Node.js. At the time I was mostly repeating concepts I had read in articles. Watching an Express process forward dozens of upstream HTTP requests concurrently while waiting on the Java API without parking an OS thread per request made the event loop click in a practical way tutorials never did.

Debugging a `500` error across two logs instead of one definitely takes an extra minute when a JSON field name drifts out of sync. Even with that extra hop, keeping the UI web server decoupled from the core REST API keeps both codebases way cleaner than jamming everything into one giant project.
