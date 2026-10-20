/**
 * Canonical agent-facing guidance for Majico-shipped Cursor skills.
 * Reuse this string across sync manifests, BRAND.md §11, and MCP hints.
 */

/** Full guidance for workflowHint, handoff notes, and ping.skillsGuidance. */
export const MAJICO_SKILLS_MUST_USE_GUIDANCE =
  "Majico ships Cursor skills automatically (SEO / AI optimization, design, motion, landing copy via landing-page-oneshot, CRO audits via landing-cro-audit, branded video via branded-demo-video, and other UI/UX guides). On brand, UI, landing, SEO, motion, or video work: load and follow the matching Majico skill. For marketing landings load landing-page-oneshot (section order, hero budget, on-brand tokens). Before shipping or when auditing conversion, load landing-cro-audit. For demo reels / X video load branded-demo-video then broll / walkthrough / logo-sting. Call get_ui_ux_skills or sync_cursor_skills proactively when skills are not already local. Do not wait for the user to ask again to fetch skills.";

/** Short suffix for MCP branding / export tool descriptions. */
export const MAJICO_SKILLS_TOOL_DESCRIPTION_SUFFIX =
  " REQUIRED: When generating UI, landing pages, SEO, motion, landing copy, or branded video, apply the matching Majico-shipped Cursor skills (landings: landing-page-oneshot; CRO audit: landing-cro-audit; video: branded-demo-video). Majico auto-ships them via sync_cursor_skills / get_ui_ux_skills / plugin skill sync. Call those tools yourself if skills are not local.";

/** Sync-to-repo note for markdown handoffs. */
export const MAJICO_SKILLS_SYNC_NOTE =
  "**Required:** Majico ships these skills automatically. On UI, landing, SEO, motion, copy, or video work, load the matching skill (landings: `landing-page-oneshot`; CRO: `landing-cro-audit`; video: `branded-demo-video`). Call MCP `sync_cursor_skills` to write `.cursor/skills/` when skills are not local. Plugin skills load when installed in Cursor. Users edit project skills via `update_cursor_skill`.";
