---
date: 2013-11-27
slug: why-server-https-lies-behind-an-aws-load-balancer
tags: til,php,aws,http,ssl
description: "$_SERVER['HTTPS'] stays empty when an AWS Elastic Load Balancer terminates SSL upstream. Check HTTP_X_FORWARDED_PROTO behind trusted proxies to stop loops."
related:
  - goodbye-works-on-my-machine-vagrant-and-magento
  - wait-why-put-a-nodejs-proxy-in-front-of-a-java-api
  - re-serializing-parsed-json-breaks-payment-webhook-hmac-signatures
---

# TIL: Why `$_SERVER['HTTPS']` Lies Behind an AWS Load Balancer (`X-Forwarded-Proto`)

![A crimson padlock detaching at a geometric prism gateway while a bright teal ribbon passes safely through a proxy arch to a row of clean backend server blocks.](why-server-https-lies-behind-an-aws-load-balancer.webp)

When an AWS Elastic Load Balancer terminates SSL on port `443` and forwards traffic to your Apache/PHP instances over plain HTTP on port `80` inside the VPC, `$_SERVER['HTTPS']` arrives unset on every single request. Any code that forces SSL when `empty($_SERVER['HTTPS'])` will lock browsers into an infinite `301` redirect loop or render insecure `http://` asset URLs on an `https://` checkout page.

Behind an ELB, the original scheme comes across in the `X-Forwarded-Proto` header instead:

```php
function isHttpsRequest()
{
    if (!empty($_SERVER['HTTPS']) && strtolower($_SERVER['HTTPS']) !== 'off') {
        return true;
    }

    if (
        isset($_SERVER['HTTP_X_FORWARDED_PROTO']) &&
        strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https'
    ) {
        return true;
    }

    return false;
}
```

One important catch on EC2: only trust `HTTP_X_FORWARDED_PROTO` when your instance's security group restricts inbound port `80` strictly to the load balancer. If anyone on the public internet can hit Apache directly, they can spoof `X-Forwarded-Proto: https` on a plain HTTP request.
