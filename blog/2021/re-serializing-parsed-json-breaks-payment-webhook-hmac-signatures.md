---
date: 2021-09-09
slug: re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures
tags: til,security,payments,webhooks,nodejs
description: "Hashing JSON.stringify(req.body) breaks webhook HMAC checks whenever whitespace or key order shifts. Verify the raw Buffer with timingSafeEqual instead."
related:
  - handing-over-coinbase-pro-and-building-a-slimmer-exchange-client
  - concatenating-readable-streams-sequentially-in-nodejs
  - forty-nine-lines-that-act-like-an-http-server
---

# TIL: Re-Serializing Parsed JSON Breaks Payment Webhook HMAC Signatures

![A wax-sealed crimson envelope passing through a geometric shredder and reassembly press, showing a subtle misalignment that snaps the teal cryptographic key lock.](re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures.webp)

If your webhook endpoint parses the incoming JSON body first and then verifies the HMAC header against `JSON.stringify(req.body)`, valid payment callbacks will fail signature checks whenever the provider's wire formatting differs from your serializer.

HMAC operates on exact bytes, not parsed objects. Even when two JSON payloads represent identical data, extra whitespace, reordered keys, escaped forward slashes (`\/`), or float formatting (`10.00` turning into `10`) changes a single byte and invalidates the entire digest.

Compute the HMAC directly on the raw, unparsed request `Buffer` before decoding JSON, and compare the digests in constant time:

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto'

function verifySignature (rawBody, headerHex, secret) {
  const expected = createHmac('sha256', secret)
    .update(rawBody)
    .digest()
  const received = Buffer.from(headerHex, 'hex')

  if (expected.length !== received.length) return false
  return timingSafeEqual(expected, received)
}
```

In Express, mount `express.raw({ type: 'application/json' })` on the webhook route before any global `express.json()` middleware so `req.body` arrives as a raw `Buffer`, and call `JSON.parse(req.body)` only after `verifySignature` returns `true`. The same rule applies in PHP/Symfony: hash `$request->getContent()` with `hash_hmac()` and compare using `hash_equals()` before decoding the payload.

Notice the length check before `timingSafeEqual`: passing two buffers of different byte lengths throws a `RangeError` instead of returning `false`, which turns a malformed header into an unhandled `500` instead of a clean `401`.
