// The worked month for a team of five. Every figure on the page is computed from these inputs,
// so the hero and The bill can't disagree. Prices were read on `pricesRead`; sources are in compare.ts.
export const pricesRead = "6 December 2026";

export const team = { developers: 5, pullRequests: 200, linuxMinutes: 15_000 } as const;

const price = {
  githubLinuxMinute: 0.006,
  githubTeamIncluded: 18,
  codeRabbitSeatAnnual: 24,
  blacksmithMinute: 0.004,
  blacksmithFreeMinutes: 3_000,
  greptileCredit: 1,
  claudeMax: 100,
} as const;

// Example hardware, marked as such wherever it shows.
const machine = { cost: 1_200, months: 36, watts: 60, kwh: 0.17, hoursAMonth: 730 } as const;

const toCents = (dollars: number) => Math.round(dollars * 100) / 100;
export const usd = (dollars: number, digits = 2) =>
  dollars.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits });
const count = (n: number) => n.toLocaleString("en-US");

export interface BillLine {
  label: string;
  note: string;
  math: string;
  amount: number;
  example?: boolean;
  unmeasured?: string;
}

const line = (fields: Omit<BillLine, "amount" | "math"> & { amount: number; math: (amount: string) => string }) => {
  const amount = toCents(fields.amount);
  return { ...fields, amount, math: fields.math(usd(amount)) } satisfies BillLine;
};

const linuxMinutes = count(team.linuxMinutes);

export const options = [
  {
    name: "GitHub-hosted + CodeRabbit",
    lines: [
      line({
        label: "Linux 2-core minutes",
        note: `${usd(price.githubLinuxMinute, 3)} a minute`,
        amount: team.linuxMinutes * price.githubLinuxMinute,
        math: (total) => `${linuxMinutes} × ${usd(price.githubLinuxMinute, 3)} = ${total}`,
      }),
      line({
        label: "Included with GitHub Team",
        note: `${usd(price.githubTeamIncluded, 0)} of Actions usage a month`,
        amount: -price.githubTeamIncluded,
        math: () => `− ${usd(price.githubTeamIncluded)}`,
      }),
      line({
        label: "CodeRabbit Essentials",
        note: `${usd(price.codeRabbitSeatAnnual, 0)} a developer a month, billed annually`,
        amount: team.developers * price.codeRabbitSeatAnnual,
        math: (total) => `${team.developers} × ${usd(price.codeRabbitSeatAnnual, 0)} = ${total}`,
      }),
    ],
  },
  {
    name: "Blacksmith + Greptile",
    lines: [
      line({
        label: "Ubuntu x64 minutes",
        note: `${usd(price.blacksmithMinute, 3)} a minute, ${count(price.blacksmithFreeMinutes)} free a month`,
        amount: (team.linuxMinutes - price.blacksmithFreeMinutes) * price.blacksmithMinute,
        math: (total) =>
          `(${linuxMinutes} − ${count(price.blacksmithFreeMinutes)}) × ${usd(price.blacksmithMinute, 3)} = ${total}`,
      }),
      line({
        label: "Greptile Pro",
        note: `${usd(price.greptileCredit, 0)} a credit, 1 credit a base review, no seat fee`,
        amount: team.pullRequests * price.greptileCredit,
        math: (total) => `${team.pullRequests} × 1 × ${usd(price.greptileCredit, 0)} = ${total}`,
      }),
    ],
  },
  {
    name: "runnerbox",
    us: true,
    lines: [
      line({ label: "runnerbox", note: "MIT, no fee", amount: 0, math: () => "$0" }),
      line({ label: "GitHub, self-hosted minutes", note: "Listed as free by GitHub today", amount: 0, math: () => "$0" }),
      line({
        label: "The machine",
        example: true,
        note: `A ${usd(machine.cost, 0)} Linux box with KVM, paid off over ${machine.months / 12} years`,
        amount: machine.cost / machine.months,
        math: (total) => `${usd(machine.cost, 0)} ÷ ${machine.months} = ${total}`,
      }),
      line({
        label: "Its power",
        example: true,
        note: `${machine.watts} W on average, ${usd(machine.kwh)} a kWh`,
        amount: (machine.watts / 1000) * machine.hoursAMonth * machine.kwh,
        math: (total) => `${machine.watts / 1000} kW × ${machine.hoursAMonth} h × ${usd(machine.kwh)} = ${total}`,
      }),
      line({
        label: "Claude Max",
        note: `${usd(price.claudeMax, 0)} a month, 5× Pro usage.`,
        unmeasured: `Whether ${team.pullRequests} reviews fit is not yet measured.`,
        amount: price.claudeMax,
        math: (total) => `1 × ${usd(price.claudeMax, 0)} = ${total}`,
      }),
    ],
  },
].map((option) => ({ us: false, ...option, total: toCents(option.lines.reduce((sum, { amount }) => sum + amount, 0)) }));

const ours = options.find(({ us }) => us)!;
export const ownedMachineTotal = toCents(ours.total - ours.lines.find(({ label }) => label === "The machine")!.amount);
export const largestTotal = Math.max(...options.map(({ total }) => total));
