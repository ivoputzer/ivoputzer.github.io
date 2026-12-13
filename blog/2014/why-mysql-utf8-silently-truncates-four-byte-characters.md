---
date: 2014-11-20
slug: why-mysql-utf8-silently-truncates-four-byte-characters
tags: til,mysql,databases,unicode
description: "MySQL's utf8 charset stops at three bytes and truncates or rejects four-byte Unicode and emoji. Switch tables, columns, and client handshakes to utf8mb4."
related:
  - when-one-mysql-node-isnt-enough-aws-rds-aggregations
  - goodbye-works-on-my-machine-vagrant-and-magento
  - when-the-payment-webhook-arrives-before-the-customers-browser-redirect
---

# TIL: Why MySQL `utf8` Silently Truncates Four-Byte Characters (`utf8mb4`)

![A row of four colorful geometric blocks sliding into a narrow three-slot charcoal tray, where the fourth crimson block is cleanly sheared off at the edge, contrasted with a wider four-slot teal tray beside it.](why-mysql-utf8-silently-truncates-four-byte-characters.webp)

MySQL's `utf8` character set is not full UTF-8. For historical reasons it caps every character at three bytes, so the moment a user submits a four-byte Unicode character (like an emoji or less-common CJK symbols), MySQL either throws `Incorrect string value: '\xF0\x9F...'` under strict mode or silently truncates the string from that character onward when strict mode is off.

Real four-byte UTF-8 in MySQL 5.5+ is called `utf8mb4`, and you have to set it on both the table definition and the client connection handshake (`SET NAMES utf8` will still strip four-byte characters on the way into a `utf8mb4` column):

```sql
ALTER DATABASE app_production
  CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_unicode_ci;

ALTER TABLE comments
  CONVERT TO CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

```php
$pdo = new PDO(
    'mysql:host=127.0.0.1;dbname=app_production;charset=utf8mb4',
    $user,
    $pass
);
```

Watch out for existing `VARCHAR(255)` indexes when converting InnoDB tables on MySQL 5.5 and 5.6: InnoDB's default single-column index prefix ceiling is `767` bytes, and `255 * 4` bytes hits `1020`, so unique or indexed `VARCHAR` columns need to drop to `VARCHAR(191)` unless `innodb_large_prefix` is enabled.
