---
date: 2014-04-30
slug: magento-plugin-mercury-payment-services
title: "Magento Plugin"
kind: client
org: "Mercury Payment Services"
period: "2013-09 to 2014-04"
tags: php,magento,aws,vagrant,payments
description: "Built a PHP Magento payment plugin for SkyOnline linking Sky's accounting with SETEFI's gateway, validated on Vagrant and AWS replicas under live match load."
contributors:
  - name: "Paolo D'Incau"
    url: "https://www.linkedin.com/in/pdincau"
  - name: "Joe Bew"
    url: "https://www.linkedin.com/in/joebew42"
related:
  - goodbye-works-on-my-machine-vagrant-and-magento
  - why-server-https-lies-behind-an-aws-load-balancer
  - when-the-payment-webhook-arrives-before-the-customers-browser-redirect
---

# Magento Plugin

Developed a PHP Magento plugin for the SkyOnline streaming platform, integrating Sky's accounting system with SETEFI's payment gateway (later Mercury Payment Services).

Used Vagrant for reproducible local development environments and AWS to run a production-like replica of the CMS for testing end-to-end checkout and webhook flows. The integration held up reliably under sharp traffic spikes during live soccer matches.
