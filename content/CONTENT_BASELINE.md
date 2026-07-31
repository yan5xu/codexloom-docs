# CodexLoom installation docs V1 — frozen content baseline

- Frozen on: 2026-07-31
- Product baseline: `codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7`
- Scope: docs home, build and run from source, and installation/startup troubleshooting
- Locales: `zh-CN` and `en`, paired one-to-one
- Assets: none

## Authoritative files

| Locale | page_id | logical_path | Artifact | SHA-256 |
| --- | --- | --- | --- | --- |
| zh-CN | `docs.index` | `/` | `art_d71738adf4cb0a011777d1f6` | `d71738adf4cb0a011777d1f6326adf64b71ab5e3781358bf96bc2877902f0bca` |
| en | `docs.index` | `/` | `art_f29e2df8f8f48b8306ca54cb` | `f29e2df8f8f48b8306ca54cb28a716457760f65ae29f66f5083766f934415b02` |
| zh-CN | `install.build-and-run` | `/getting-started/install-and-run/` | `art_9fc43607e61e7ab861f853ca` | `9fc43607e61e7ab861f853ca8befa36329f7694d0ad10627da2f9535e055534a` |
| en | `install.build-and-run` | `/getting-started/install-and-run/` | `art_73a2f177b5e3fdb5fe1bfe44` | `73a2f177b5e3fdb5fe1bfe4474b04a57f1f1a5c07b40df2202826f12932a324a` |
| zh-CN | `install.troubleshooting` | `/getting-started/troubleshooting/` | `art_805eb88835c405f1d3de0ec4` | `805eb88835c405f1d3de0ec4fb264dfbc95bc6e999093f167e997bb82dd2ab6b` |
| en | `install.troubleshooting` | `/getting-started/troubleshooting/` | `art_3aed95d45cb430a5afb2f58f` | `3aed95d45cb430a5afb2f58f99e35602915247cd6181778ef291874f1cc0ac97` |

Earlier candidate or superseded Artifact IDs are not part of this baseline.

## Validation completed

- All six frontmatter blocks parse as YAML.
- Each locale pair has the same `page_id`, `logical_path`, `nav_group`, `nav_order`, `doc_type`, `status`, and `verified_against`.
- Stable section IDs match one-to-one: 6 on the docs home, 11 on build and run, and 12 on troubleshooting.
- All 35 `sh`/`text` code blocks match across locales.
- Body content contains no H1, placeholder markers, or trailing whitespace.
- Chinese product facts and first-user task flow passed Product and Community review after the exact requested corrections.
- English product facts and semantic/task parity passed Product and Community review after the exact requested corrections.

## Integration boundary

The content is framework-neutral Markdown/GFM. Web implementation may map locale prefixes and render components, but must preserve page identity, logical paths, section IDs, commands, factual boundaries, and same-page locale pairing. This baseline does not authorize deployment or production changes.

If the public CodexLoom commit or the official Codex installation path changes before publication, reverify the affected facts before release.
