# runnerbox.dev

The site for [runnerbox](https://github.com/aeonentertainment/runnerbox): throwaway CI runners and code review on hardware you own. Astro, no client framework, fonts self-hosted, no third-party scripts.

```bash
pnpm install
pnpm dev
```

`pnpm tally` recounts the product's threat model into `src/data/threat-tally.json` for the Security section; run it when that file changes, so the build stays offline. The bill's figures all come from `src/data/bill.ts`.

`pnpm build` runs in CI. Cloudflare Pages builds and deploys `main` to [www.runnerbox.dev](https://www.runnerbox.dev), and Porkbun forwards the bare domain there.

## License

[MIT](LICENSE)
