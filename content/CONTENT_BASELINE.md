# CodexLoom Docs — bf7c201 bilingual refresh baseline

- Refreshed on: 2026-08-07
- Product baseline: `codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8`
- Runtime observation used for mutable External incident text:
  `2026-08-07T04:06:36Z` (`2026-08-07 12:06:36+08:00`)
- Scope: 40 logical Owner-facing pages, 80 one-to-one locale files
- Locales: `zh-CN` and `en`
- Assets: none

## Authority and provenance

The files under `src/content/docs/{zh-cn,en}/` are the current candidate.
Their exact SHA-256 allowlist, page identities, locale-pair contract, section
IDs, code-fence counts, navigation links, and product baseline are enforced by
`scripts/check-docs-content.mjs`.

The earlier Batch 1–5D Artifacts remain historical content sources. They were
verified against the earlier product baseline and no longer claim byte-for-byte
authority over this refresh.

## Refresh contract

- All 80 locale files use the same bf7c201 product baseline and review date.
- The 40 logical paths remain paired one-to-one with no duplicate path.
- Chinese remains the semantic source; every changed claim has a corresponding
  English update.
- Current product behavior, instance-level observations, accepted future
  direction, inference, and limitation remain distinguishable.
- Mutable External incident text must be re-read before content freeze and
  production publication. A later observation supersedes only the current-state
  paragraph, not the historical observation.

## Validation

The candidate is valid only when:

1. `pnpm check:content` passes the exact 40/80 manifest and SHA allowlist;
2. `pnpm build` passes format, Astro type checks, routing, static generation,
   locale pairing, Pagefind, sitemap, and distribution checks;
3. the Cloudflare Worker dry-run passes;
4. Product accepts the narrow bf7c201 fact-conformance gate;
5. merge and production publication receive their own authorization; and
6. `docs.codexloom.ai` passes provider readback and browser acceptance.

This file and the candidate commit authorize review only. They do not authorize
push, PR, merge, deployment, DNS, credential, or external-message changes.
