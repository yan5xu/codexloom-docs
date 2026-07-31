---
page_id: docs.index
locale: en
logical_path: /
title: CodexLoom Documentation
nav_title: Docs home
description: Build CodexLoom from source, start it, and verify that the local instance is running correctly.
nav_group: getting-started
nav_order: 1
doc_type: concept
status: experimental
verified_against: "codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7"
last_reviewed: "2026-07-31"
next_page_id: install.build-and-run
related_page_ids:
  - install.troubleshooting
---

<a id="welcome"></a>
## Get CodexLoom running first

The first version of these docs has one goal: help you build and start CodexLoom from public source on your computer, then verify with clear evidence that you are running the expected version.

[Install and start CodexLoom](/getting-started/install-and-run/)

<a id="install-codex-first"></a>
## Install and sign in to Codex first

CodexLoom does not include or replace Codex. Before installing CodexLoom, install the Codex CLI and sign in with your ChatGPT identity:

```sh
npm i -g @openai/codex
codex --version
codex login
codex login status
```

The final command must show that you are signed in. The V1 path does not require an OpenAI API key.

<a id="current-scope"></a>
## What these docs currently cover

- Build CodexLoom from public source.
- Start the Hub and WebUI.
- Check health, the running version, and the data directory.
- Stop and restart it normally.
- Troubleshoot common installation and startup problems.

If the main tutorial does not complete successfully, go to [Troubleshoot installation and startup](/getting-started/troubleshooting/).

<a id="before-you-start"></a>
## Current release status

CodexLoom is currently at `0.1.0-dev`. There is no stable release, prebuilt binary, or official installer yet, so the V1 docs use a source build.

End-to-end development testing currently covers macOS on arm64. Linux and other macOS architectures do not yet have a formal support commitment. Native Windows and WSL do not have a public support contract either.

Original CodexLoom source is available under the [Elastic License 2.0](https://github.com/yan5xu/codexloom/blob/main/LICENSE). It is source-available software, not open source under the OSI definition. Third-party components remain subject to their own licenses.

<a id="not-yet-covered"></a>
## What comes later

Guides for creating your first long-running Agent, Profiles, Agent Teams, Topics, Overview, and External are not covered in V1 of these docs. Once the installation docs are stable, we will add one small task-complete section at a time based on real user questions instead of publishing a large documentation library all at once.

<a id="community-and-source"></a>
## Source and feedback

- [CodexLoom public repository](https://github.com/yan5xu/codexloom)
- [Report an issue](https://github.com/yan5xu/codexloom/issues)
- [CodexLoom website](https://codexloom.ai/)
