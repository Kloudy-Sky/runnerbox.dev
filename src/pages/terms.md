---
layout: ../layouts/Legal.astro
title: "Terms | runnerbox"
heading: "Terms"
description: "The terms for using runnerbox and Runnerbox Connect, in plain language. A draft that has not been reviewed by a lawyer."
updated: "2026-12-09"
---

<!-- TODO(owner): name the governing law and venue, and add a contact email for notices, before paid plans go on sale. -->

These terms are between you and Aeon Entertainment, Inc. ("we"), which makes runnerbox. They cover this site, the hosted web app at [app.runnerbox.dev](https://app.runnerbox.dev) and Runnerbox Connect. By using any of them, you agree to these terms.

## The software

runnerbox is open source under the [MIT license](https://github.com/aeonentertainment/runnerbox/blob/main/LICENSE). That license, not this page, covers the code: what you download, run, change or share. You run it on your own machines, and you're responsible for those machines, what jobs you let run on them, and the accounts you connect to it, such as GitHub and Claude.

It's early software. Releases are nightlies and release candidates, with no stable release yet. Read the [status](/#status) and the [threat model](https://github.com/aeonentertainment/runnerbox/blob/main/docs/threat-model.md) before you rely on it.

## Your account

You don't need an account to use runnerbox. An account is only for Runnerbox Connect, which lets you reach your machines through our relay. Sign-in is handled by Clerk. Keep your sign-in safe: anyone who has it can reach the machines you linked.

## Runnerbox Connect

Connect is free for up to 3 linked machines per account, and 3 per organization. We may offer paid plans that link more. If a paid plan lapses, machines you already linked stay linked; you just can't link more past the free limit.

Don't use Connect to:

- break the law, or reach machines or repositories that aren't yours to reach;
- attack, overload or probe the relay or other people's machines;
- create accounts to get around the link limits.

We may suspend or remove an account that does, and we may remove links to keep the service running for everyone. We'll tell you when we reasonably can.

## Paid plans

Paid plans aren't on sale yet. When they are, payments go through Clerk Billing and Stripe. Prices, what each plan includes and the billing period are shown before you pay. Plans renew until you cancel, and cancelling stops the next renewal. Refunds are covered on the [refunds page](/refunds/).

## Third parties

runnerbox works with services that have their own terms: GitHub, Anthropic (Claude), Cloudflare, which runs the relay and its tunnels, Clerk, which handles sign-in and billing, Stripe, which processes payments, and Slack, if you connect it. Your use of them is between you and them.

## No warranty

runnerbox and Connect are provided as they are, without warranties of any kind. To the extent the law allows, we aren't liable for indirect or consequential losses, lost data or lost profits, and our total liability to you is limited to what you paid us in the 12 months before the claim.

## Changes

We'll change these terms as the service changes. We'll update the date at the top, and for a change that matters to paying customers, we'll tell them before it takes effect.

## Contact

Questions go to the [runnerbox repository](https://github.com/aeonentertainment/runnerbox/issues) for anything public. A contact address for private matters will be listed here before paid plans go on sale.
