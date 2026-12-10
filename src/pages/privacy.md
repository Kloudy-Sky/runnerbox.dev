---
layout: ../layouts/Legal.astro
title: "Privacy | runnerbox"
heading: "Privacy"
description: "What runnerbox and Runnerbox Connect store, where, and who else sees it. A draft that has not been reviewed by a lawyer."
updated: "2026-12-09"
---

<!-- TODO(owner): add a contact email for privacy requests before paid plans go on sale. -->

runnerbox is built so that your work stays on your machines. This page says what we, Aeon Entertainment, Inc., store, and which other services see what.

## This site

This site has no analytics, no cookies and no third-party scripts. Our host, Cloudflare, keeps the standard request logs any web server keeps.

## The app, on your machines

The app and `runnerbox serve` keep their data on the machines you run them on: job history, logs, reviews, threads, settings, and the tokens you give them. We don't receive any of it.

Two things leave your machine because you set them up:

- **Code review and threads** send the diff, the files the reviewer reads, and a thread's evidence to Anthropic, under your own Claude account and your terms with Anthropic.
- **GitHub** receives the review comments and statuses you turn on, and runnerbox reads your repositories through the GitHub App you install.

## The hosted web app

[app.runnerbox.dev](https://app.runnerbox.dev) runs in your browser. A machine you pair with it by address is remembered in your browser's storage on that site: its address, its public key and the pairing. Connect sessions and keys are kept in memory only, and go when you close the page. We don't receive them. If you sign in to Connect there, Clerk sets its own sign-in cookies.

## Runnerbox Connect

Only Connect involves an account, and our relay stores only what it needs to route you to your machines:

- **Your account:** Clerk handles sign-in, and keeps your email address and the details you sign up with. The relay keeps your Clerk user ID and the IDs of organizations whose machines you link.
- **Linked machines:** for each one, its ID, the name you gave it, its public key, when it was linked, and its tunnel: a hostname, and Cloudflare's IDs for the tunnel and its DNS record. After you unlink, we keep the machine's ID and key for a short time, so it can be told it was removed.
- **Slack, if you connect it:** the workspace and channel, and the webhook and token Slack gives us, encrypted.
- **GitHub events, if you turn them on:** which installation or repository a machine asked to hear about, for up to 24 hours at a time. We keep nothing from the events themselves.
- **Short-lived counters,** used to stop replays and abuse, which expire on their own.

The relay never carries your app's traffic, job history or code; your app talks to your machine directly through its tunnel. That tunnel runs through Cloudflare, and its encryption ends at Cloudflare's edge, so Cloudflare can see that traffic in transit. The [threat model](https://github.com/aeonentertainment/runnerbox/blob/main/docs/threat-model.md#runnerbox-connect) has the details.

## Payments

When paid plans go on sale, Clerk Billing manages subscriptions and Stripe processes payments. Your card details go to Stripe, never to us. We see which plan an account or organization has, and the payment records Clerk and Stripe show us.

## Who we share with

Only the services that run Connect for us: Clerk for sign-in and billing, Stripe for payments, Cloudflare for the relay, its database and tunnels, and Slack if you connect it. We don't sell data, and we don't use it for advertising.

## Keeping and deleting

Unlinking a machine deletes its link and tunnel. When an account or organization is deleted, the relay removes its links and its Slack connection. To delete yours, ask us at the address below. Payment records are kept as long as the law requires.

## Your rights

You can ask to see, correct or delete what we hold about you. A contact address for these requests will be listed here before paid plans go on sale.

## Changes

We'll update this page when what we store changes, and change the date at the top.
