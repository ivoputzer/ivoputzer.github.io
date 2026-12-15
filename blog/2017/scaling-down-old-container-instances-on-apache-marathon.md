---
date: 2017-08-29
slug: scaling-down-old-container-instances-on-apache-marathon
tags: til,mesos,marathon,docker,devops
description: "Apache Marathon defaults to YoungestFirst on scale-down, killing fresh containers first. Set killSelection to OldestFirst to rotate long-running workers."
related:
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
  - why-standard-load-tests-lie-about-long-running-services
  - jerseytest-reboots-your-server-before-every-single-test
---

# TIL: Scaling Down Old Container Instances on Apache Marathon Without Killing Young Workers

![A row of shipping containers aging from weathered charcoal on the left to crisp teal on the right, with a crimson crane cleanly lifting out the oldest container first.](scaling-down-old-container-instances-on-apache-marathon.webp)

When horizontal autoscaling lowers `instances` on DC/OS Apache Marathon after a traffic burst, Marathon's default termination policy (`YoungestFirst`) kills the most recently started containers first and leaves your oldest workers running indefinitely. On heavy rendering or JVM containers where native heap fragmentation creeps up over days of uptime, that default is the exact opposite of what you want.

Digging through Marathon's app definition schema while answering my own [Stack Overflow question (`#45879951`)](https://stackoverflow.com/questions/45878639/how-to-scale-down-instances-based-on-their-uptime-with-apache-marathon/45879951#45879951) turned up `killSelection`:

```json
{
  "id": "/pdf-worker",
  "cpus": 1,
  "mem": 1024,
  "instances": 4,
  "killSelection": "OldestFirst"
}
```
