---
date: 2013-12-18
slug: goodbye-works-on-my-machine-vagrant-and-magento
tags: vagrant,php,magento,payments,devops
description: "Moving from WordPress plugins to an undocumented Magento payment gateway, kept sane by Vagrant boxes, AWS staging replicas, and pre-kickoff traffic spikes."
related:
  - surviving-starway-to-orione-vagrant-and-four-languages
  - when-one-mysql-node-isnt-enough-aws-rds-aggregations
  - when-the-payment-webhook-arrives-before-the-customers-browser-redirect
---

# From WordPress Plugins to Magento, Vagrant, and Pre-Kickoff Traffic Spikes

![A sturdy teal shipping container box holding a miniature glowing server rack being hoisted smoothly across a bridge from a cluttered workshop desk onto a clean cloud platform, with crimson surge waves breaking cleanly below.](goodbye-works-on-my-machine-vagrant-and-magento.webp)

Before September, I had written a handful of custom WordPress plugins for freelance clients, so when I heard I was joining the team building a PHP Magento payment plugin connecting a video-streaming platform's accounting flow with an external bank payment gateway, part of me thought: *okay, another PHP CMS plugin, how bad can it be?*

**Not even remotely the same league!**

Opening Magento for the first time felt like getting dropped inside an aircraft carrier engine room with the lights off. The codebase is gigantic: deep `Mage_*` class hierarchies, XML layout and observer merges everywhere, EAV database tables, and half the hooks you need are barely documented online at all, so your real documentation is `grep` across `app/code/core`.

Just getting a shop that heavy running identically across everyone's laptops could have eaten our whole first week in Apache, PHP extension, and MySQL version mismatches. Instead, right from day one we set up Magento on Vagrant so anyone on the team could spin up the exact same Linux environment locally:

```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "precise64"
  config.vm.network :forwarded_port, guest: 80, host: 8080
  config.vm.synced_folder ".", "/var/www/magento", nfs: true

  config.vm.provision :shell, path: "provisioning/bootstrap.sh"
end
```

Cloning the repo, running `vagrant up`, and having a clean, working Magento instance early on saved us so much "works on my machine" pain. Better yet, we mirrored that exact reproducible setup on AWS to run a production-like replica of the CMS wired against the gateway test environment, so we could test redirects and server-to-server payment notifications without praying localhost behaved like Linux in the cloud.

The real test arrived once live soccer matches hit the schedule. Streaming traffic for football doesn't trickle in gently over an afternoon; everyone waits until fifteen minutes before kickoff and rushes to buy access to the match stream at the exact same moment.

Watching that pre-kickoff traffic wall hit and seeing our payment plugin keep processing checkouts and accounting callbacks cleanly without dropping orders was easily my favorite moment of the autumn. Going back to FTPing untested PHP files onto shared hosting after this is completely out of the question.
