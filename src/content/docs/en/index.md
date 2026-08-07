---
page_id: docs.index
locale: en
logical_path: /
title: CodexLoom Documentation
nav_title: Docs home
description: Install and run CodexLoom, create your first long-lived Agent, validate continuous ownership with real work, and then grow into a governable Agent Team.
nav_group: getting-started
nav_order: 1
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
next_page_id: install.build-and-run
related_page_ids:
  - install.troubleshooting
  - start.what-is-codexloom
  - start.create-first-agent
---

<a id="welcome"></a>
## From a running instance to your first useful long-lived Agent

CodexLoom helps you gradually organize separate pieces of Codex work into an Agent Team made of long-lived Agents that an Owner can continuously govern.

If you are not running CodexLoom yet, build it from the public source and verify the local instance first. If it is already running, choose one real recurring responsibility, create your first long-lived Agent, and use two or three rounds of work to decide whether continuity creates real value.

<a id="choose-your-path"></a>
## Choose your starting point

### You have not installed CodexLoom

1. [Build and run CodexLoom from source](/getting-started/install-and-run/)
2. If you cannot complete the path, open [Installation and startup troubleshooting](/getting-started/troubleshooting/)

### CodexLoom is already running

1. [Understand what problem CodexLoom solves](/getting-started/what-is-codexloom/)
2. [Create your first long-lived Agent](/getting-started/create-first-agent/)
3. [Give the Agent its first real job](/getting-started/first-real-work/)
4. [Return to the same Agent and run your first review](/getting-started/continue-and-review/)

Do not design the complete Team first. Start by proving one narrow, reviewable long-term responsibility through real work.

<a id="codex-prerequisite"></a>
## Codex is a hard prerequisite

CodexLoom does not include or replace Codex. Before installing CodexLoom, install the Codex CLI and complete a supported authentication flow.

For the default OpenAI path, the current installation guide asks you to verify:

```sh
codex --version
codex login status
```

Use the current [build and run guide](/getting-started/install-and-run/) as the source for the verified Codex installation method, authentication path, and version boundary.

If you choose a custom Provider that does not require OpenAI authentication, the actual Turn needs that Provider's own credential but does not require a second OpenAI sign-in. The Codex CLI and app-server remain runtime dependencies.

<a id="how-to-read"></a>
## How this documentation labels information

To avoid presenting advice as product capability, the documentation distinguishes:

- **Current product facts**: tied to an exact public version and supported by code, APIs, tests, or runtime evidence;
- **Owner-facing methods**: confirmed methods for defining long-term ownership, establishing relationships, and reviewing an Agent Team;
- **Recommendations**: safer starting points in common cases, not rules for every business;
- **Business choices**: decisions that still require an Owner who understands the actual business;
- **Current limitations**: capabilities that are unsupported, lack a public contract, or cannot be inferred from available evidence.

Each page records its fact baseline and review date. A completed page, a zero exit code, a completed Turn, or a provider receipt does not automatically prove that a business result is correct.

<a id="current-product-boundary"></a>
## Current product and safety boundaries

CodexLoom is still in development. Installation, platform support, runtime defaults, and known limitations may change with the public version. Check each page's `verified_against` value and current limitations.

Creating a Profile, Organization, Collaboration, or Conversation Membership does not automatically grant file, credential, production, publishing, or external-commitment authority. When work needs a Human fact, choice, Review, or authorization, the Agent should stop explicitly and bring the Owner back into the process.

<a id="license"></a>
## License

Original CodexLoom source code is available under the [Elastic License 2.0](https://github.com/yan5xu/codexloom/blob/main/LICENSE). It is source-available software, not open source as defined by the OSI. Third-party components remain subject to their own licenses.

This summary does not replace the legal text in the repository's `LICENSE` and `NOTICE` files.

<a id="source-and-feedback"></a>
## Source and feedback

- [Public CodexLoom repository](https://github.com/yan5xu/codexloom)
- [Report a product issue](https://github.com/yan5xu/codexloom/issues)
- [CodexLoom website](https://codexloom.ai/)
