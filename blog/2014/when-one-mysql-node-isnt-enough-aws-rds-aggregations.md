---
date: 2014-08-25
slug: when-one-mysql-node-isnt-enough-aws-rds-aggregations
tags: mysql,aws,php,databases,performance
description: "Checkpointing a destructive multi-step PHP and MySQL royalty pipeline across AWS RDS snapshots when even the largest database instances struggled."
related:
  - goodbye-works-on-my-machine-vagrant-and-magento
  - wrapping-up-six-months-from-apprentice-to-production
  - why-mysql-utf8-silently-truncates-four-byte-characters
---

# When One MySQL Instance Isn't Enough: Surviving a Destructive Royalty Pipeline on AWS RDS

![A single strained cylindrical database tower fanning out into a clean branching row of cloned teal snapshot cylinders, each protected by a crimson checkpoint flag.](when-one-mysql-node-isnt-enough-aws-rds-aggregations.webp)

Most of my SQL experience before this summer lived inside tidy local databases where a four-table `JOIN` comes back in twelve milliseconds. Then [Christian Fei](https://github.com/christian-fei) and I got pulled into an urgent crunch for a background-music licensing startup that needed millions of in-store play logs processed into accurate royalty payouts before a hard business deadline.

Both of us were juniors, the legacy macro they used to calculate payouts had stopped holding up, and nobody knew how to touch the old setup without breaking something. Pretty quickly it turned into a week of all-nighters with just the two of us in the room, our CEO telling us how much AWS quota we were cleared to burn, and the client's CEO on call helping us reverse-engineer how the royalty math was actually supposed to work.

If the job had just been a big read-only `SELECT ... GROUP BY`, we could have split a table by date and distributed neat queries across read replicas. Reality was way messier than that.

The calculation was a **multi-step destructive process**: a whole chain of PHP scripts extracted out of the codebase mixed with manual SQL queries that had to run **in series**, mutating and deleting rows in the database as they went. Step two assumed step one had already rewritten the underlying tables in place; step three mutated intermediate totals again. Because of the sheer dataset size and the side-effect-heavy queries, even the largest MySQL instances we could spin up on AWS RDS struggled to chew through a single stage, let alone running anything like that anywhere near production.

Combine multi-hour queries with destructive side effects and **delayed feedback** becomes brutal. When you don't fully know an unfamiliar schema yet and script four has a bug after four hours of scripts one through three mutating the tables underneath you, you cannot just edit script four and hit re-run: the database state is already dirty. Without checkpoints, every mistake sends you back to hour zero.

That is where treating AWS RDS snapshots like savepoints saved our sanity:

```bash
# Step 1: run isolated PHP normalization against a beefy RDS clone (mutates rows in place)
DB_HOST=royalty-run-a.eu-west-1.rds.amazonaws.com php extracted/01_prepare_play_windows.php

# Step 2: run destructive manual cleanup & intermediate rollup SQL in series
mysql -h royalty-run-a.eu-west-1.rds.amazonaws.com -u admin -p"$DB_PASS" licensing \
  < sql/02_prune_unlicensed_and_rollup.sql

# Freeze a clean checkpoint snapshot BEFORE risking Step 3
aws rds create-db-snapshot \
  --db-instance-identifier royalty-run-a \
  --db-snapshot-identifier royalty-checkpoint-after-step-02

# Spin up a scratch RDS instance from that checkpoint to test Step 3 safely
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier royalty-scratch-step-03 \
  --db-snapshot-identifier royalty-checkpoint-after-step-02 \
  --db-instance-class db.r3.4xlarge
```

Taking intermediate RDS snapshots after every verified stage meant we never lost a full night's progress when a later script blew up. While our main RDS instance ground through a multi-hour stage, we could also spin up separate RDS clones from the previous checkpoint to dry-run the next isolated PHP script, poke at edge cases, and reconcile intermediate payout totals directly with the client's CEO before committing to the next destructive step.

Part of that week overlapped with a local agile conference we had helped organize, and we ended up missing the talks because we were hunched over terminals waiting for RDS stages and checkpoint snapshots to finish. As messy and exhausting as those late nights were, pulling off that payout run together was easily the most fun I have had on a project all year.