// Recounts the threat model's controls by status for the Security section.
// Run with `pnpm tally` when the product's threat model changes; the build itself stays offline.
import { writeFile } from "node:fs/promises";

const REPO = "aeonentertainment/runnerbox";
const STATUSES = ["Tested in CI", "Tested locally", "Tested", "Coded", "Design"];

// A failed request throws, so an error page never replaces the last good tally.
const text = async (url, init) => {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
};

const commit = await text(`https://api.github.com/repos/${REPO}/commits/main`, {
  headers: { accept: "application/vnd.github.sha" },
});
const markdown = await text(`https://raw.githubusercontent.com/${REPO}/${commit}/docs/threat-model.md`);

// A row's status is its last cell. Some statuses list parts by status ("Posting ... tested locally"), so the
// first status named anywhere in the cell counts.
const firstStatus = (cell) =>
  STATUSES.map((status) => ({ status, at: cell.search(new RegExp(`\\b${status}\\b`, "i")) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at || b.status.length - a.status.length)[0]?.status;

const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
for (const line of markdown.split("\n")) {
  if (!line.startsWith("| ") || line.startsWith("| ---") || line.startsWith("| Asset |")) continue;
  const status = firstStatus(line.split("|").slice(1, -1).at(-1) ?? "");
  if (!status) throw new Error(`No status in row: ${line.slice(0, 80)}`);
  counts[status] += 1;
}

const tally = { commit: commit.slice(0, 7), counted: new Date().toISOString().slice(0, 10), counts };
await writeFile(new URL("../src/data/threat-tally.json", import.meta.url), `${JSON.stringify(tally, null, 2)}\n`);
console.log(tally);
