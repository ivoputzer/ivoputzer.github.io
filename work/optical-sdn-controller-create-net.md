---
date: 2016-10-31
slug: optical-sdn-controller-create-net
title: "Optical SDN Controller (Cisco Transport Planner)"
kind: client
org: "Create-Net"
period: "2016-04 to 2016-10"
days: 100
tags: java,docker,tdd,pair-programming,ci-cd
description: "Built a Java 8 KCSPF optical graph-routing engine for Create-Net's Cisco SDN controller, decoupling legacy DB models and adding TDD and Docker CI builds."
contributors:
  - name: "Matteo Pierro"
    url: "https://www.linkedin.com/in/matteopierro"
  - name: "Boris Sclauzero"
    url: "https://www.linkedin.com/in/borissclauzero"
  - name: "Nicola Pedot"
    url: "https://www.linkedin.com/in/nicolapedot"
  - name: "Andrea Zanardi"
    url: "https://www.linkedin.com/in/andrea-zanardi-53a93713"
  - name: "Carlo Polisini"
    url: "https://www.linkedin.com/in/carlopolisini"
related:
  - java-8-streams-arent-always-cleaner-or-faster-than-a-for-loop
  - jerseytest-reboots-your-server-before-every-single-test
  - researchers-dont-write-production-software
---

# Optical SDN Controller (Cisco Transport Planner)

Engineered core path-computation and network-routing modules for a Software-Defined Networking (SDN) controller configuring optical telecommunications hardware on behalf of Cisco.

Implemented the KCSPF (K-Constrained Shortest Path First) graph-routing engine in Java 8, evaluating optical signal validation metrics, multi-constraint edge penalties, and bidirectional fiber-span resource allocation across complex network topologies.

Refactored legacy monolithic database couplings into explicit domain models (Sites, Spans, Fibers, and Client Ports), decoupled broker DTOs via schema-driven code generation, and introduced TDD with automated unit test suites and containerized Maven and Docker builds.
