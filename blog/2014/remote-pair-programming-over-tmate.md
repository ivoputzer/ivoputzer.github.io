---
date: 2014-04-21
slug: remote-pair-programming-over-tmate
tags: pairing,xp,vim,rails,tools
description: "When video screen sharing fails on a remote Rails project, your mouse disappears inside tmate, and your pair partner becomes your human mouse in Vim."
related:
  - surviving-starway-to-orione-vagrant-and-four-languages
  - trying-to-estimate-reading-one-chapter-with-pomodoro
  - detaching-from-a-shared-tmate-session-without-killing-your-pairs-terminal
books:
  - "9780201616224" # The Pragmatic Programmer - Andrew Hunt, David Thomas
---

# Remote Pair Programming Over `tmate` (Or: Help, I Can't Use My Mouse)

![A split minimalist desk seen from above with two pairs of hands typing in sync on mechanical keyboards, while a lone computer mouse sits crossed out in crimson off to the side.](remote-pair-programming-over-tmate.webp)

Sitting next to someone at the same desk in Trento and sliding one keyboard back and forth felt normal pretty quickly. Last month, though, I joined a Ruby on Rails project building a custom CMS for spinning up digital-content storefronts, and I had to pair remotely across cities with [Giuseppe Capizzi](https://github.com/gcapizzi).

We tried video-call screen sharing for maybe ten minutes before giving up. As soon as bandwidth dips, the font turns into unreadable soup, cursor clicks lag behind your voice, and only one person can actually touch the code.

Giuseppe told me to forget screen sharing and install [`tmate`](https://web.archive.org/web/20140421000000/http://tmate.io/), a `tmux` fork that gives you an instant SSH address so two people attach to the exact same terminal session:

```bash
$ tmate
# ssh ro-xxxx@tmate.io  (read-only)
# ssh xxxx@tmate.io     (read-write pair session)

# Inside the shared session: top pane Vim, bottom pane RSpec
$ bundle exec rspec spec/models/storefront_spec.rb
```

The second I attached to his terminal and saw Vim fill the screen, one panicky thought hit me: *fuck, I can't use my mouse.*

Back in autumn, *The Pragmatic Programmer* had told me to pick one text editor and learn it inside out. Watching Giuseppe move around Vim showed me how far away from that I actually was. With his plugin setup (which I immediately forked into [`vimpeppers`](https://github.com/ivoputzer/vimpeppers) so my local box matched his), terminal Vim behaved like a full IDE: fuzzy file jumping, split buffers, visual block replacements, recorded macros, instant jumps to line numbers. Meanwhile I was moving around buffers like a toddler and switching files at infant speed, trying not to mash the arrow keys while a much faster developer watched every keystroke live.

What saved me was how generous Giuseppe was as a pair partner. Instead of taking over the keyboard because I was slower, he let me write most of the actual Ruby and RSpec code so I stayed in the driver's seat. Whenever we hit something mechanical, like reshaping ten lines with a block replace, recording a quick macro, or hopping across four Rails directories to check a route and a migration, he would step in for five seconds, pull off the Vim magic, and leave the cursor right where I needed to keep typing.

For the first couple of weeks, Giuseppe was basically my human mouse.

Because `tmate` only ships plain text over SSH instead of video pixels, there is zero noticeable lag, and not seeing each other's faces forces you to talk out loud *before* pressing Enter ("let's check `routes.rb` first, then run that model spec"). Two weeks in, I haven't unplugged my mouse yet, mostly because my browser still needs one, and because unlearning ten years of pointing and clicking hurts.