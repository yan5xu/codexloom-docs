---
page_id: continuous-work.goals
locale: en
logical_path: /continuous-work/goals/
title: Use a Goal to deliver a staged outcome
nav_title: Goals
description: Define a cross-Turn Goal for one Agent with an outcome, scope, evidence, and stopping conditions.
nav_group: continuous-work
nav_order: 20
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.owner-role
next_page_id: continuous-work.schedules-and-triggers
related_page_ids:
  - team.messages-and-topics
  - team.needs-you
---

<a id="what-is-goal"></a>
## A Goal is a staged outcome, not an automatic executor

A Goal represents one staged outcome that the same Agent should keep pursuing across multiple Turns. It must have a completion boundary.

An active Goal can start continuation Turns after a Turn ends, so the Owner does not need to keep saying “continue.” It is not a permanent background process, a timer, an event listener, or a multi-Agent project manager.

<a id="objective-structure"></a>
## The four parts of an Objective

1. **Staged outcome**: what will be delivered or what state will be reached;
2. **Scope**: which objects, versions, dates, or materials are included, and what is excluded;
3. **Completion evidence**: which artifacts, tests, sources, or Reviews establish completion;
4. **Stopping conditions**: when to complete, block, or pause instead of continuing to guess or optimize.

Use this pattern:

> Within ______, deliver ______. Completion requires ______. This does not include ______. If ______ occurs, stop execution and report the blocker.

<a id="good-outcome"></a>
## Use an observable outcome

Suitable outcomes include:

- a comparison report covering three products;
- a local feature candidate that passes specified tests;
- copy ready for Owner Review;
- a set of deduplicated, source-labeled records.

“Keep improving,” “monitor indefinitely,” and “continue researching” have no endpoint. They are closer to permanent responsibilities or vague activity than to a Goal.

<a id="completion"></a>
## Completion conditions should answer yes or no

For example:

- the specified deliverable exists;
- all required scope is covered;
- key conclusions have sources;
- tests or formatting checks pass;
- limitations and unresolved questions are listed;
- the agreed Reviewer accepts the candidate;
- explicitly excluded actions were not performed.

“High quality,” “comprehensive,” and “professional” cannot stand alone unless you also state who will judge them and by which standard.

<a id="stop"></a>
## When to stop

Mark the Goal `complete` when every condition is satisfied. Do not optimize indefinitely because the result “could still be better”; additional improvements can become a separate candidate task.

If continuing would require guessing facts only the Owner knows, waiting for an external change, obtaining new authority, crossing Scope, or using critical evidence that is unavailable, enter the appropriate waiting or blocked path instead of spinning.

<a id="example"></a>
## A bad example and a rewrite

Bad example:

> Continuously improve AI product research, improve report quality, cover more products, and publish when possible.

Rewrite:

> Complete an August 2026 comparison of the AI coding capabilities of products A, B, and C, delivered as a Markdown candidate for Owner Review. Cover each product's key changes this month, capability differences, limitations, and unresolved questions; attach a primary source to every important fact. Completion requires all three products to be covered, key conclusions to be traceable, limitations to be listed, and a reviewable version to exist. This does not include other products, purchasing decisions, public release, or product implementation. If a key fact lacks a reliable source, the Owner must choose the research position, or external publishing requires authorization, stop inferring and report the blocker.

<a id="goal-cli"></a>
## Create and inspect a Goal

```sh
./bin/loom goal ai-product-watch set "完成产品A、B、C的8月对比报告；事实可追溯、限制已列出，并形成Owner可审阅候选"
./bin/loom goal ai-product-watch
```

Explicitly mark a Goal complete when it is done. Use Needs You when a Human decision is required, a Trigger when an external fact must change, a Schedule when work starts at a fixed time, and a Topic when multiple Agents must converge on one result.
