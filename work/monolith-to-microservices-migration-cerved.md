---
date: 2018-03-31
slug: monolith-to-microservices-migration-cerved
title: "Monolith-to-Microservices Migration"
kind: client
org: "Cerved"
period: "2017-06 to 2018-03"
days: 101
tags: java,microservices,docker,tdd,ci-cd
description: "Extracted critical subdomains from Cerved's legacy Java monoliths into containerized fat JARs on DC/OS Mesos with central config and outside-in TDD coaching."
contributors:
  - name: "Joe Bew"
    url: "https://www.linkedin.com/in/joebew42"
  - name: "Paolo D'Incau"
    url: "https://www.linkedin.com/in/pdincau"
related:
  - scaling-down-old-container-instances-on-apache-marathon
  - what-co-training-clean-code-taught-me
  - walking-into-nested-ifs-in-gilded-rose-without-breaking-anything
---

# Monolith-to-Microservices Migration

Partnered with Cerved engineering teams to break down legacy enterprise monoliths into containerized Java microservices running on DC/OS (Apache Mesos) while introducing agile engineering practices across distributed squads.

Extracted critical subdomains from tightly coupled codebases into independent, containerized fat JARs, untangling circular dependencies, shared database state, and classloader conflicts along the way. Built a central configuration service to deliver dynamic runtime configuration to microservices, integrated with automated Jenkins CI/CD pipelines.

Worked directly alongside client engineers through pair programming, coaching teams on outside-in TDD, characterization testing around untested legacy modules, and continuous delivery workflows.
