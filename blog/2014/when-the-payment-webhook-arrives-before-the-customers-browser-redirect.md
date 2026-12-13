---
date: 2014-02-18
slug: when-the-payment-webhook-arrives-before-the-customers-browser-redirect
tags: til,php,payments,webhooks,mysql
description: "Bank webhooks routinely beat the buyer's browser redirect or fire twice on retry. Guard order transitions atomically in MySQL so callbacks stay idempotent."
related:
  - goodbye-works-on-my-machine-vagrant-and-magento
  - wrapping-up-six-months-from-apprentice-to-production
  - re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures
---

# When the Payment Webhook Arrives Before the Customer's Browser Redirect

![Two sleek racing arrows on parallel geometric tracks approaching a locked vault gate: the fast crimson webhook dart arriving cleanly ahead of the teal browser arrow, with an atomic latch clicking shut once.](when-the-payment-webhook-arrives-before-the-customers-browser-redirect.webp)

Testing a hosted payment gateway on localhost tricks you into thinking checkout follows a polite sequence: the customer pays on the bank's page, their browser redirects back to your `return_url`, and a moment later the bank sends its background server-to-server webhook.

On real networks, those two requests race each other constantly:

```text
Customer Browser              Bank Gateway                 Your Server
       |--- Confirm card ---------->|                           |
       |                            |--- POST /payment/webhook ->| (1) Wins the race
       |<-- 302 /checkout/return ---|                           |
       |   (slow 3G / tab closed)   |--- POST /payment/webhook ->| (2) Retry on timeout
       |--- GET /checkout/return ------------------------------>| (3) Arrives last
```

Loading the order in PHP first (`if ($order->status === 'pending')`) loses that race because a plain `SELECT` takes no lock: two PHP workers hitting the database at the same instant both read `'pending'` into memory, both pass the `if` check, and both book the payment twice.

Put `AND status = 'pending'` straight into the `UPDATE` instead. InnoDB locks that order row while executing the update, so the first request flips `'pending'` to `'paid'` (`rowCount() === 1`) and every duplicate or latecomer matches zero rows and gets ignored:

```php
$pdo->beginTransaction();

$stmt = $pdo->prepare(
    "UPDATE orders
        SET status = 'paid',
            gateway_tx_id = :tx_id,
            paid_at = NOW()
      WHERE id = :order_id
        AND status = 'pending'"
);
$stmt->execute(array(
    ':tx_id'    => $verifiedGatewayTxId,
    ':order_id' => $orderId,
));

if ($stmt->rowCount() === 1) {
    recordAccountingEntry($pdo, $orderId, $verifiedGatewayTxId);
}

$pdo->commit();
```

When a duplicate webhook retry hits a second later, `WHERE status = 'pending'` matches zero rows, `rowCount()` returns `0`, and your endpoint still returns `200 OK` so the bank stops retrying. Keep `return_url` strictly read-only: look up the current order status to render "Payment received" or "Still confirming your payment", and never trust browser query parameters to mark an order paid.
