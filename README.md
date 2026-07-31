# CodexLoom Docs

This isolated branch contains the technical foundation and frozen installation
content for docs.codexloom.ai.

The current V1 scope is intentionally small:

- docs home;
- build and run CodexLoom from source;
- installation and startup troubleshooting.

The site validates:

- reciprocal /en/ and /zh-cn/ routes for the same logical page;
- localized navigation and built-in Pagefind search;
- a typed content contract for page identity and product baselines;
- static output suitable for Cloudflare Workers Static Assets;
- a preview Worker with no production custom-domain routes.

## Baselines

- Product facts: yan5xu/codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7
- Site bootstrap: codexloom.ai@d2b240fdaf27523d6c13772b79477259391401d2

The six authoritative locale files and their SHA-256 values are recorded in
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

Production deployment, docs.codexloom.ai DNS, and custom-domain routing remain separately authorized actions.
