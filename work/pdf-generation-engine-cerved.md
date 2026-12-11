---
date: 2017-06-30
slug: pdf-generation-engine-cerved
title: "PDF Generation Engine"
kind: client
org: "Cerved"
period: "2016-09 to 2017-06"
days: 231
tags: nodejs,javascript,docker,microservices,performance
description: "Replaced Cerved's Java XML/XSLT pipeline with an autoscaling headless Chromium and Electron HTML-to-PDF cluster on DC/OS, verified under burst Artillery load."
contributors:
  - name: "Joe Bew"
    url: "https://www.linkedin.com/in/joebew42"
related:
  - native-css-page-and-break-inside-beat-manual-dom-reflows-in-headless-chromium
  - why-standard-load-tests-lie-about-long-running-services
  - scaling-down-old-container-instances-on-apache-marathon
  - why-i-built-a-60-line-queue-instead-of-giving-node-more-ram
---

# PDF Generation Engine

Architected and built a document-rendering microservice cluster replacing Cerved's legacy Java XML/XSLT generation pipeline with a headless HTML-to-PDF engine running in containerized Electron and Chromium environments.

Solved complex multi-column document layout and pagination bottlenecks by injecting native CSS `@page` and break rules where naive JavaScript DOM reflows degraded throughput and spiked memory usage.

Implemented demand-based horizontal autoscaling on DC/OS (Apache Mesos) and ran tailored Artillery stress tests to verify rendering consistency under sustained burst traffic without stalling requests or choking worker processes. Shipped to production in April 2017 as part of Cerved's document-generation backbone.
