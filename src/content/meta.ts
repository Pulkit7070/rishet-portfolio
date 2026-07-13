/**
 * src/content/meta.ts
 * Single source of truth for all structured copy.
 * Plain objects/arrays only — no JSX, no imports, no side-effects.
 * Variants read from here; never duplicate these literals elsewhere.
 */

// ── Projects ──────────────────────────────────────────────────────────────

export interface ExtraLink {
  label: string;
  href: string;
}

export interface ProjectMeta {
  id: string;
  title: string;
  stack: string;
  variant: "default" | "live" | "deep";
  proofLabel?: string;
  proofHref?: string;
  liveHref?: string;
  repoHref?: string;
  extraLinks?: ExtraLink[];
}

export const projects: ProjectMeta[] = [
  {
    id: "codex-spend",
    title: "codex-spend",
    stack: "Node.js · TypeScript",
    variant: "default",
    proofLabel: "1,400+ downloads",
    proofHref: "https://www.npmjs.com/package/codex-spend",
    repoHref: "https://github.com/rishet11/codex-spend",
  },
  {
    id: "leadpilot",
    title: "LeadPilot",
    stack: "Next.js · Vercel",
    variant: "live",
    liveHref: "https://lead-pilot-ten.vercel.app",
    repoHref: "https://github.com/rishet11/LeadPilot",
  },
  {
    id: "vidwise",
    title: "VidWise AI",
    stack: "Python · Streamlit · FAISS · Gemini · Docker · pytest · CI",
    variant: "deep",
    extraLinks: [
      {
        label: "eval harness",
        href: "https://github.com/rishet11/VidWise-AI/tree/main/benchmarks",
      },
    ],
    repoHref: "https://github.com/rishet11/VidWise-AI",
  },
  {
    id: "omx-cmd",
    title: "omx-cmd",
    stack: "Node.js · optional MCP server",
    variant: "default",
    proofLabel: "780+ downloads",
    proofHref: "https://www.npmjs.com/package/omx-cmd",
    repoHref: "https://github.com/Rishet11/OmniCommand",
  },
];

// ── Hero links ─────────────────────────────────────────────────────────────

export interface HeroLink {
  label: string;
  href: string;
  kind: "cta" | "secondary";
}

export const heroLinks: HeroLink[] = [
  {
    label: "codex-spend on npm ↗",
    href: "https://www.npmjs.com/package/codex-spend",
    kind: "cta",
  },
  {
    label: "LeadPilot, live ↗",
    href: "https://lead-pilot-ten.vercel.app",
    kind: "cta",
  },
  {
    label: "GitHub ↗",
    href: "https://github.com/rishet11",
    kind: "secondary",
  },
];

// ── Contact items ──────────────────────────────────────────────────────────

export type ContactItemState = "link" | "placeholder";

export interface ContactItem {
  label: string;
  state: ContactItemState;
  /** Present when state === "link" */
  href?: string;
  /** Displayed alongside the link when state === "link" */
  badge?: string;
  /** TodoSlot label when state === "placeholder" */
  todoLabel?: string;
}

export const contactItems: ContactItem[] = [
  {
    label: "GitHub",
    state: "link",
    href: "https://github.com/rishet11",
    badge: "works today",
  },
  {
    label: "Email",
    state: "placeholder",
    todoLabel: "on its way",
  },
  {
    label: "Resume",
    state: "placeholder",
    todoLabel: "being typeset",
  },
  {
    label: "LinkedIn",
    state: "placeholder",
    todoLabel: "on its way",
  },
];
