// The comparison tables and their sources, as read on bill.ts's `pricesRead`.
// Cells hold inline HTML (<code>, <sup>); `weaker` marks where runnerbox is behind today.
export interface Row {
  label: string;
  them: [string, string];
  us: string;
  weaker?: string;
}

export interface Table {
  title: string;
  columns: [string, string];
  rows: Row[];
}

const ref = (n: number) => `<sup><a href="#source-${n}" aria-label="Source ${n}">${n}</a></sup>`;

export const tables: Table[] = [
  {
    title: "Runners",
    columns: ["GitHub-hosted", "Blacksmith"],
    rows: [
      {
        label: "Runs on",
        them: ["GitHub's machines", "Blacksmith's machines"],
        us: "A Linux machine with KVM you own, or your Apple silicon Mac",
      },
      {
        label: "Linux price",
        them: [`$0.006 a minute, 2-core${ref(1)}`, `$0.004 a minute, Ubuntu x64; $0.0025 ARM${ref(2)}`],
        us: "No fee. Your hardware and power",
      },
      {
        label: "macOS price",
        them: [`$0.062 a minute${ref(1)}`, `$0.08 a minute, M4${ref(2)}`],
        us: "No fee, on a Mac you own. Its own OS, no VM",
      },
      {
        label: "Free allowance",
        them: [`$12 a month on Free, $18 on Team${ref(3)}`, `3,000 minutes a month${ref(2)}`],
        us: "Unlimited, up to your machine",
      },
      {
        label: "Switching",
        them: ["Nothing to do", `Replace the <code>runs-on</code> tag; "under 5 minutes"${ref(4)}`],
        us: "One line per workflow, after a host setup that's terminal work",
        weaker: "See Setup",
      },
      {
        label: "Speed",
        them: ["Baseline", `Claims 2× faster hardware, 4× faster cache downloads${ref(2)}`],
        us: "No published benchmark yet",
        weaker: "Depends entirely on your machine",
      },
      {
        label: "Who runs the hardware",
        them: ["GitHub", "Blacksmith"],
        us: "You: updates, restarts, a full disk",
        weaker: "Your time",
      },
      {
        label: "Job history",
        them: ["GitHub's run logs", "Dashboards on its platform"],
        us: "Slow steps, flaky tests, savings and an inbox, across machines and GitHub-hosted",
      },
      {
        label: "Maturity",
        them: ["General availability", "Paid product"],
        us: "Early. Its own README says not to point real CI at it yet",
        weaker: "Nightly releases only",
      },
    ],
  },
  {
    title: "Code review",
    columns: ["CodeRabbit", "Greptile"],
    rows: [
      {
        label: "Price",
        them: [
          `$24 a developer a month annually, $30 monthly (Essentials); $0.25 a file past limits${ref(5)}`,
          `$1 a credit; a base review is 1 credit; no seat fee${ref(6)}`,
        ],
        us: "No fee. Your Claude plan or API key",
      },
      {
        label: "Free",
        them: [`Public repositories${ref(5)}`, `50 credits a month for 1 developer${ref(6)}`],
        us: "Everything, on your own Claude usage",
      },
      {
        label: "Where code is processed",
        them: [
          `Their service; shared with OpenAI and/or Anthropic, encrypted cache and code embeddings stored${ref(7)}`,
          `Their cloud (SOC 2 Type II), or self-hosted on Enterprise${ref(6)}`,
        ],
        us: "Your machine, then Claude under your own Anthropic account. No third service in between",
      },
      {
        label: "Self-hosting",
        them: [`Enterprise only${ref(5)}`, `Enterprise only${ref(6)}`],
        us: "Always. It's the only way it runs",
      },
      {
        label: "Repository rules",
        them: [
          `Detects <code>.cursorrules</code>, <code>CLAUDE.md</code>, <code>AGENTS.md</code>; <code>.coderabbit.yaml</code>${ref(8)}`,
          `<code>.greptile/</code>; indexes <code>CLAUDE.md</code>, <code>AGENTS.md</code>, Cursor rules${ref(9)}`,
        ],
        us: "<code>AGENTS.md</code>, <code>CLAUDE.md</code>, a brief in <code>.runnerbox/review/</code>, and memory",
      },
      {
        label: "On the pull request",
        them: [`Review comments; IDE and CLI reviews too${ref(8)}`, `Review comments; CLI, MCP and agent plugins${ref(9)}`],
        us: "Summary comment, line findings, a status per base branch",
      },
      {
        label: "Git hosts",
        them: [`GitHub, GitLab, Azure DevOps, Bitbucket${ref(8)}`, `GitHub, GitLab, Bitbucket, Gitea${ref(9)}`],
        us: "GitHub only",
        weaker: "",
      },
      {
        label: "Other integrations",
        them: [`Jira, Linear, IDEs${ref(5)}`, `Jira, Linear, Notion${ref(6)}`],
        us: "Slack alerts through Connect, MCP. No issue trackers",
        weaker: "",
      },
      {
        label: "Track record",
        them: [`"Trusted by 20K customers"${ref(10)}`, `"22,000+ teams"${ref(11)}`],
        us: "Young. Its prompt was tuned by replaying merged pull requests",
        weaker: "No published accuracy figure",
      },
      {
        label: "Compliance",
        them: ["Not stated on the pages read", `SOC 2 Type II, HIPAA, GDPR${ref(11)}`],
        us: "None. It's software you run, with a public threat model",
        weaker: "",
      },
    ],
  },
];

const link = (href: string) => `<a href="${href}" rel="noopener noreferrer">${href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>`;

// Numbered as the <sup> references above.
export const sources: string[] = [
  `GitHub, runner pricing: ${link("https://docs.github.com/en/billing/reference/actions-runner-pricing")}`,
  `Blacksmith pricing: ${link("https://www.blacksmith.sh/pricing")}`,
  `GitHub Actions billing, included usage, and self-hosted runners listed as free: ${link("https://docs.github.com/en/billing/concepts/product-billing/github-actions")}. A $0.002 a minute self-hosted charge announced in December 2025 was postponed: ${link("https://github.blog/changelog/2025-12-16-coming-soon-simpler-pricing-and-a-better-experience-for-github-actions/")}`,
  `Blacksmith quickstart: ${link("https://docs.blacksmith.sh/introduction")}`,
  `CodeRabbit pricing: ${link("https://www.coderabbit.ai/pricing")}`,
  `Greptile pricing: ${link("https://www.greptile.com/pricing")}`,
  `CodeRabbit FAQ: ${link("https://docs.coderabbit.ai/faq")}`,
  `CodeRabbit docs: ${link("https://docs.coderabbit.ai/")} and ${link("https://docs.coderabbit.ai/knowledge-base/code-guidelines")}`,
  `Greptile docs: ${link("https://www.greptile.com/docs")} and ${link("https://www.greptile.com/enterprise")}`,
  `CodeRabbit home: ${link("https://www.coderabbit.ai/")}`,
  `Greptile home and FAQ: ${link("https://www.greptile.com/")}`,
];

export const claudePricing = `Claude Max, $100 a month at 5× Pro usage: ${link("https://claude.com/pricing")}`;
