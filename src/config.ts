// Single source of truth for the site's absolute base URL.
// Update this one value when a custom domain is purchased.
// All canonical tags, OG URLs, and JSON-LD derive from here.
export const SITE_URL =
  process.env.SITE_URL?.replace(/\/$/, "") || "https://rishet.vercel.app";

export const SITE_TITLE = "Rishet Mehra - builds developer tools people install";
export const SITE_DESCRIPTION =
  "Developer tools engineer. codex-spend, a CLI for tracking Codex token spend, has been downloaded 1,400+ times by developers who found it on their own.";
