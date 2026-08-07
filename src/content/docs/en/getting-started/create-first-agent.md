---
page_id: start.create-first-agent
locale: en
logical_path: /getting-started/create-first-agent/
title: Create your first long-lived Agent
nav_title: Your first Agent
description: Choose one real recurring responsibility, write a minimum Identity, Domain, and Scope, and preserve safe boundaries for the first job.
nav_group: getting-started
nav_order: 5
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.what-is-codexloom
next_page_id: start.first-real-work
related_page_ids:
  - agents.profile
  - agents.workspace-and-runtime
---

<a id="what-you-will-do"></a>
## What you will complete

This page helps you establish a minimum viable long-lived Agent:

1. choose one narrow domain from real work that already recurs;
2. confirm that it needs ongoing ownership, not just one Task or a Skill;
3. write a minimum Identity, Domain, and Scope;
4. choose a working directory directly related to the responsibility;
5. preserve narrow, reversible runtime boundaries before the first job.

Do not design the future Team first. Establish one bounded ownership hypothesis that can receive real work, produce reviewable results, and be revised over two or three rounds.

<a id="choose-real-work"></a>
## 1. Choose work that already exists

Prefer work that matches several of these signals:

- it has occurred repeatedly over the past weeks or months;
- the next decision benefits from past facts, decisions, sources, or open questions;
- it can regularly produce a result the Owner can review;
- the boundary is narrow and early mistakes are reversible;
- it does not initially require production publishing, payment, data deletion, or major external commitments;
- you are willing to keep sending related work to the same Agent.

Research, development, writing, and organization can all become a first Agent. The category itself has no priority.

Ask one useful counterfactual:

> If this Agent disappeared tomorrow, would you lose only an execution capability, or a discoverable domain owner that understands history and owns follow-up work?

Only the second answer strongly points to a long-lived Agent.

<a id="avoid-first-agent"></a>
## 2. Avoid poor first choices

Do not start with:

- a universal personal assistant that does everything;
- a large one-time project with no responsibility after completion;
- a mechanical process that follows a fixed procedure;
- a high-risk role that immediately needs production, payment, or irreversible data actions;
- a domain with a wish but no real input or review method;
- work whose quality the Owner cannot evaluate.

If you are unsure, run the work as a regular task first. Watch for repeated background reconstruction, the need for the same owner, and recurring judgment. Create an Agent after the evidence appears.

<a id="minimum-profile"></a>
## 3. Write a minimum Profile

A Profile is a minimum workable responsibility statement, not a résumé, and it does not need to be perfect on the first attempt.

### Identity: who owns this long-term work

Identity answers:

> In what capacity does it work over time, and what result does it primarily create for whom?

One or two sentences are enough. For example:

> A product user-research Agent that continuously understands real user problems and turns interviews and feedback into reviewable research findings.

### Domain: what it keeps understanding and owning

Domain answers:

> What class of objects, facts, and judgments continues to enter here? Which adjacent domain explicitly does not belong here?

For example:

> Owns user interviews, feedback evidence, problem patterns, and user-research findings. Product priority, Roadmap, and feature implementation are outside this Domain.

### Scope: how far it goes and where it stops

Write 3–5 items for the first version:

- 2–3 main responsibilities;
- 1–2 explicit boundaries or stop conditions.

For example:

- receive an explicit research question and design or organize interviews;
- summarize feedback while separating observations, inferences, and findings;
- maintain traceability between findings and sources;
- do not decide product priority, modify product code, or promise delivery dates;
- when research must become a product decision, stop at evidence and recommendations and let the product owner decide.

A Profile does not grant tools, credentials, file-write access, publishing, or external-action authority.

<a id="profile-check"></a>
## 4. Check whether the Profile is sufficient

Ask three questions:

1. When a new request arrives, can you roughly decide whether it belongs to this Agent?
2. Can the Agent tell what result it should own?
3. At the boundary, can the Owner and Agent see that it must stop rather than keep guessing?

Basic answers to all three are enough to begin real work. The first version does not need to cover every exception.

<a id="workspace"></a>
## 5. Choose the smallest working directory

The working directory determines where the Agent starts reading and operating on files. It is not the Domain and is not automatically a security boundary.

For the first version, choose:

- the repository or material directory directly related to the responsibility;
- a directory without unrelated business data, secrets, or large amounts of personal material;
- a place where the Owner can inspect inputs and changes;
- a scope that does not require exposing the entire Home directory, even for read-only work.

If the work crosses several repositories, start with the primary one. Expand explicitly only after real work proves the need.

<a id="runtime-boundary"></a>
## 6. Start with a narrower runtime boundary

Let the first Agent prepare, analyze, and produce candidate results for Owner Review.

Without separate authorization, it should not:

- push remote branches or merge pull requests;
- deploy to production or modify DNS;
- delete important data;
- use new credentials, make payments, or expand external access;
- make external commitments on behalf of the Owner.

If a task needs file changes, state the allowed repository, file scope, and validation method. Production, external sending, and irreversible actions still require actual authority and explicit authorization even when they fall within the Domain.

<a id="create-and-check"></a>
## 7. Create and inspect the Agent

### WebUI

1. Open CodexLoom and select **New agent**.
2. Enter a stable name and working directory.
3. Select a configured Provider and model. The default is OpenAI / Codex default; configure and verify a custom Provider first.
4. Open the new Agent workspace.
5. In Agent Inspector, enter Identity, Domain, and Scope under **Profile**.
6. Before the first real job, confirm that the model, Sandbox, and Approval settings fit the task.

You can create an Agent before filling its Profile. An empty Profile does not block runtime work. Profile versioning begins only after at least one field is explicitly saved.

### CLI

This example explicitly chooses narrower boundaries for a first read-only research job:

```sh
./bin/loom agent create ai-product-watch \
  --cwd /path/to/research-workspace \
  --sandbox read-only \
  --approval on-request
```

Then write the minimum Profile:

```sh
./bin/loom profile set ai-product-watch \
  --identity "Continuously monitor selected AI products and maintain reviewable findings" \
  --domain "Public releases, capability changes, sources, and historical judgments for selected products" \
  --scope "Verify public sources and maintain open questions; do not purchase, publish externally, or present rumors as findings"
```

Inspect the stable Agent, Profile, and primary Thread binding:

```sh
./bin/loom agent list
./bin/loom agent get ai-product-watch
```

> In the current public version, omitted settings default to `danger-full-access` and `approval=never`. Do not treat these as safe new-user defaults. Explicitly inspect and set Sandbox and Approval for the first task, then expand access only for a defined directory and job when writes are required.

<a id="minimum-example"></a>
## 8. A minimum example

Suppose you monitor several AI products every week, repeatedly rebuild the same source set, and often forget what was confirmed the previous week.

Create a narrow “AI product watch Agent”:

- **Identity**: continuously monitor selected AI products and turn public changes into sourced, reviewable briefs;
- **Domain**: public releases, capability changes, sources, and historical judgments for 3–5 selected products; purchasing, investing, and product strategy are outside the Domain;
- **Scope**: verify public sources, record changes and uncertainty, and maintain follow-up questions; do not purchase, publish externally, or present rumors as findings.

It does not need to cover the whole industry. The next page gives it one real job and uses the result to test whether the long-term responsibility works.

<a id="current-create-contract"></a>
## Current create contract

- The WebUI lists only Providers that are configured and credential-ready. It prefers OpenAI; if OpenAI cannot create an Agent, it selects the first creatable Provider.
- An empty OpenAI model means the Codex default. A custom Provider needs an explicit model, and the UI defaults to the first catalog item. Omitting the DeepSeek model resolves to the current sole `deepseek-v4-flash` entry.
- Agent names must match `[a-zA-Z0-9_-]+`; Chinese names are not currently supported.
- The WebUI requires an absolute cwd; the CLI normalizes its input to an absolute path. The Hub does not expose a separate “existing and absolute” schema preflight, so an unusable cwd can make creation fail when the Codex Thread starts.
