---
date: 2014-09-30
slug: royalty-payout-processing-soundreef
title: "Royalty Payout Processing"
kind: client
org: "Soundreef"
period: "2014-06 to 2014-09"
tags: mysql,aws,php,performance
description: "Checkpointed Soundreef's destructive PHP and MySQL royalty pipeline across AWS RDS snapshot clones, verifying millions of payouts on a hard deadline."
contributors:
  - name: "Christian Fei"
    url: "https://www.linkedin.com/in/christian-fei"
related:
  - when-one-mysql-node-isnt-enough-aws-rds-aggregations
  - why-mysql-utf8-silently-truncates-four-byte-characters
---

# Royalty Payout Processing

Stepped in under a hard business deadline to recalculate millions of in-store music-play logs into accurate royalty payouts for Soundreef, a background-music licensing platform serving retail stores and in-store radio.

Because the legacy payout calculation ran as a multi-step, destructive series of PHP scripts and SQL mutations that strained even large single-node instances, we used AWS RDS (MySQL) snapshots as intermediate checkpoints and spun up parallel RDS clones from each verified stage to dry-run upcoming scripts, isolate edge cases, and reconcile intermediate totals directly with the client before release.
