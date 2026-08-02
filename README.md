# CodexLoom Docs

This repository contains the technical foundation and frozen bilingual content
for docs.codexloom.ai.

The current review candidate contains:

- docs home;
- build and run CodexLoom from source;
- installation and startup troubleshooting;
- what problem CodexLoom solves;
- creating a first long-lived Agent;
- giving that Agent its first real job;
- returning to the same Agent for a first continuity review;
- understanding long-lived Agents and Profiles;
- choosing a working directory and runtime boundaries;
- understanding Thread context and compaction;
- routing durable knowledge;
- choosing and switching models and Providers;
- deciding when to add a second Agent;
- choosing Organization or Collaboration;
- completing a first governed collaboration;
- using Message, Topic, and Needs You;
- understanding the Owner's role in a minimal Team;
- using Goals, Schedules, and Triggers;
- controlling and recovering continuous work;
- handling files and Artifacts;
- auditing tool use and results;
- reading Overview without treating it as a performance score;
- deciding when External integration is appropriate;
- understanding Connection, Address, Candidate, and Membership;
- connecting Feishu/Lark, Slack, and Parall;
- operating CodexLoom within its current security and Remote boundaries;
- backing up and rehearsing recovery across Loom and Codex data boundaries;
- updating from source with a canary and graceful restart while keeping platform claims precise;
- locating failures by layer before changing state;
- troubleshooting Agent/Runtime and External delivery paths with safe evidence;
- using a bilingual glossary and CLI quick reference;
- reviewing current limitations and frequently asked questions.

The site validates:

- reciprocal /en/ and /zh-cn/ routes for the same logical page;
- localized navigation and built-in Pagefind search;
- a typed content contract for page identity and product baselines;
- static output suitable for Cloudflare Workers Static Assets;
- copyable whole-page Markdown with HTML canonicals;
- Cloudflare Worker routing and response-policy checks.

## Baselines

- Batch 1 product facts: yan5xu/codexloom@7aeed3a7184aeb62234162a5a997b796348b999f
- Batch 2 product facts: yan5xu/codexloom@7aeed3a7184aeb62234162a5a997b796348b999f
- Batch 3 product facts: yan5xu/codexloom@7aeed3a7184aeb62234162a5a997b796348b999f
- Batch 4 product facts: yan5xu/codexloom@7aeed3a7184aeb62234162a5a997b796348b999f
- Batch 5A product facts: yan5xu/codexloom@0d835e419388e71e49a44e79bfb8511d26072912
- Batch 5B product facts: yan5xu/codexloom@0d835e419388e71e49a44e79bfb8511d26072912
- Batch 5C product facts: yan5xu/codexloom@0d835e419388e71e49a44e79bfb8511d26072912
- Batch 5D product facts: yan5xu/codexloom@0d835e419388e71e49a44e79bfb8511d26072912
- Retained installation facts: yan5xu/codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7
- Site bootstrap: codexloom.ai@d2b240fdaf27523d6c13772b79477259391401d2

The authoritative locale files and their SHA-256 values are recorded in
[`content/CONTENT_BASELINE.md`](content/CONTENT_BASELINE.md). Content checks fail
if a page differs from that frozen baseline or if the English and Chinese page
contracts diverge.

## Commands

```sh
pnpm install
pnpm build
pnpm preview
pnpm preview:worker
```

Merge and production deployment remain separately authorized actions. The
existing docs.codexloom.ai DNS and custom-domain route are production state and
are not changed by this review branch.
