# CodexLoom Docs — combined frozen content baseline

- Integrated on: 2026-08-02
- Batch 1 manifest: `art_d3e0772e6cd995ac81880d4d`
- Manifest SHA-256:
  `d3e0772e6cd995ac81880d4d3c71051654be9f4d7a3747e6aa23950e3b90ec10`
- Batch 1 product baseline:
  `codexloom@7aeed3a7184aeb62234162a5a997b796348b999f`
- Installation product baseline:
  `codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7`
- Combined scope: 7 logical pages, 14 locale files
- Locales: `zh-CN` and `en`, paired one-to-one
- Assets: none

## Batch 1 authoritative files

Only the files and Artifacts below belong to Batch 1. Earlier candidate
Artifacts are superseded and must not be mixed into the site.

| Locale | page_id | target | Artifact | SHA-256 |
| --- | --- | --- | --- | --- |
| zh-CN | `docs.index` | `src/content/docs/zh-cn/index.md` | `art_74c21c7b844a8d73836c88b0` | `74c21c7b844a8d73836c88b0f078e5b494400a485d10a98c811b7f9b864f6945` |
| en | `docs.index` | `src/content/docs/en/index.md` | `art_1c5eaf880e805f6d146ca5fe` | `1c5eaf880e805f6d146ca5fe5b3b258c0ce6514821ed0c3ddd40998a2487fb22` |
| zh-CN | `start.what-is-codexloom` | `src/content/docs/zh-cn/getting-started/what-is-codexloom.md` | `art_d6fead1156b9c90289ff654b` | `d6fead1156b9c90289ff654b41b4d1622084397626f081527faf5f5be9c8be1c` |
| en | `start.what-is-codexloom` | `src/content/docs/en/getting-started/what-is-codexloom.md` | `art_95662f10961d8e59c192d1b8` | `95662f10961d8e59c192d1b82dedec713cd90ef41d975b194d139874e22d8b8e` |
| zh-CN | `start.create-first-agent` | `src/content/docs/zh-cn/getting-started/create-first-agent.md` | `art_3c3e7f3010a91e2436f4ba46` | `3c3e7f3010a91e2436f4ba468f47cab19018b9d297634945a0c41e8720bcf4ae` |
| en | `start.create-first-agent` | `src/content/docs/en/getting-started/create-first-agent.md` | `art_9b519ec30c815972a6c0ef02` | `9b519ec30c815972a6c0ef02ac56436b6e4a6ed7ac34df8df2ac2ef4465b61e1` |
| zh-CN | `start.first-real-work` | `src/content/docs/zh-cn/getting-started/first-real-work.md` | `art_9e2132a1c6042882f5467925` | `9e2132a1c6042882f5467925274c9df974fcf5f8f7ee2502f02b887db39449a4` |
| en | `start.first-real-work` | `src/content/docs/en/getting-started/first-real-work.md` | `art_c55bc54efc3a80b4bd9cf5c6` | `c55bc54efc3a80b4bd9cf5c605b8c81e5952a38cf28a33e2056912b1e567225e` |
| zh-CN | `start.continue-and-review` | `src/content/docs/zh-cn/getting-started/continue-and-review.md` | `art_d8e4af59441207309697d40a` | `d8e4af59441207309697d40a6ad3b3d4374dfa168c42bf48de3673b2d1794201` |
| en | `start.continue-and-review` | `src/content/docs/en/getting-started/continue-and-review.md` | `art_2ad8b67f3d317515c1609460` | `2ad8b67f3d317515c1609460b99552c240038ed66493baa9b3ec5b2ae2a0f842` |

These 10 repository files must remain byte-for-byte equal to their Artifact
hashes.

## Retained installation pages

The build-and-run and troubleshooting bodies remain from the installation V1
freeze. Batch 1 adds only reciprocal `next_page_id` metadata so the combined
seven-page journey is explicit.

| Locale | page_id | current integrated SHA-256 |
| --- | --- | --- |
| zh-CN | `install.build-and-run` | `edc7833c71450acf436951c4113b6fe31bf800ead611a082f655be0761ba61b1` |
| en | `install.build-and-run` | `ab382e73dcc33f28a431943681e7f86f47d385b00a1b332f849f88ff73018107` |
| zh-CN | `install.troubleshooting` | `86189cf01c0e2ef92d6af3a3bb93487fb020265d3d2cc39b2e4322d39d42f4a9` |
| en | `install.troubleshooting` | `69ddf14fdbb7dbaa746b2c2fe0a9d3ca0ac8ee346ff03ac2d425849b1a7b26a8` |

These pages still declare the older installation fact baseline. Their product
facts must be separately reverified before a later content update changes that
value.

## Validation contract

- Exactly 7 logical pages and 14 locale files are allowed.
- Every locale pair must share page identity, logical path, navigation order,
  document type, status, product baseline, page relationships, section IDs,
  and code-fence count.
- Every integrated source file has an exact SHA-256 allow-list entry.
- Batch 1 is exactly 5 pages, 38 section IDs, and 12 code-fence lines per
  locale.
- Source bodies contain no H1 or private/temporary Artifact references.
- Static output validates reciprocal locale routes, same-page locale
  switching, internal links and anchors, Pagefind locale page counts,
  sitemap URLs, copyable Markdown, and Markdown canonical headers.

This baseline authorizes an isolated review candidate only. It does not
authorize merge, production deployment, DNS, custom-domain, credential, or
distribution changes.
