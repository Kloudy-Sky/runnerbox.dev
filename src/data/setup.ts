// The real setup steps, from the product's README. `html` fields hold inline <code> only.
export type Place = "App" | "Terminal" | "GitHub" | "In the VM" | "Editor";

export interface Step {
  place: Place;
  html: string;
  detail?: string;
}

export const reviewSteps: Step[] = [
  { place: "App", html: "Install the desktop app", detail: "macOS, Apple silicon or Intel. Linux, an x64 AppImage." },
  { place: "Terminal", html: "Install Node 22.19 or newer", detail: "If the machine doesn't have it already." },
  {
    place: "Terminal",
    html: "Paste the download command the app shows",
    detail: "It fetches <code>runnerbox.js</code> and checks its sha256.",
  },
  { place: "Terminal", html: "<code>node runnerbox.js serve</code>", detail: "Prints a pairing code." },
  { place: "App", html: "Pair with the code", detail: "Or pair over SSH, with your own SSH config and keys." },
  {
    place: "Terminal",
    html: "Install Claude Code, run <code>claude</code> once",
    detail: "That's the account reviews run on. Or add an API key in the app.",
  },
  {
    place: "GitHub",
    html: "Approve a code, install the App",
    detail: "Runnerbox for GitHub, on the repositories to review.",
  },
  {
    place: "App",
    html: "Turn reviews on, then posting",
    detail: "Per repository. A branch rule can require the status.",
  },
];

export const runnerSteps: Step[] = [
  {
    place: "Terminal",
    html: "<code>runnerbox setup check</code>",
    detail: "Names what the host needs (KVM, libvirt, sleep off, updates) and whether it takes sudo. Changes nothing.",
  },
  {
    place: "Terminal",
    html: "<code>runnerbox setup fix &lt;fix&gt;</code> for each",
    detail: "Short fixed scripts, safe to run twice. <code>--print</code> shows one first.",
  },
  {
    place: "Terminal",
    html: "Render the VM and run its <code>create.sh</code>",
    detail: "From a copy of the example config. Read the script first.",
  },
  {
    place: "In the VM",
    html: "<code>docker build</code> the base image",
    detail: "Or the dev image, which carries Node, Python, Rust and more.",
  },
  { place: "Editor", html: "A config from the example", detail: "Organizations, labels, slots and memory floors." },
  { place: "Terminal", html: "<code>runnerbox up</code>, then its service unit" },
  { place: "App", html: "Runners page: commit the one-line patch, flip the switch" },
];

export const terminalSteps = reviewSteps.filter(({ place }) => place === "Terminal").length;
