---
date: 2026-12-12T14:00:00.000Z
title: "How one engineer shipped 3,000 PRs in a month"
description: "Every time you correct an agent, ask whether that correction can become a check."
category: daily
rss: true
---

One engineer at SpaceXSI shipped over 3,000 PRs to production in a month. Her edge wasn't a smarter agent. It was more deterministic checks.

Lauren Tan from SpaceXSI's Grok Bot team shipped over 3,000 pull requests to production in one month. Her team shipped about 11,000, with a revert rate around 0.5%.

The part of her talk that stuck with me wasn't the volume. It was how she earned it.

When an agent made a mistake, she didn't add another line to an agents.md file. She asked whether the fix could become a deterministic check. Her team went from 7 lint rules to 167 in a few months.

That matches what I see. AI made writing code cheap, but reading it didn't get any cheaper. Review is now the bottleneck.

The tempting fix is another agent to review the first one. That's one probabilistic system checking another.

The better fix is checks that give the same answer every time:

- Lint rules that block a known mistake the moment it's written
- Tests in CI that fail before anything merges
- CRAP scores that flag code that's both complex and poorly covered
- Mutation tests that show whether your tests would catch a real bug

These checks used to be expensive to write and maintain. Now agents write them too. The cheapest code to generate is also the code that tells you whether to trust everything else.

Every time you correct an agent, ask whether that correction can become a check.

What's the last agent mistake you turned into one?

Source: [https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine)

Yours,
Ed
