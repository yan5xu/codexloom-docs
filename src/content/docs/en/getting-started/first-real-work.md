---
page_id: start.first-real-work
locale: en
logical_path: /getting-started/first-real-work/
title: Give the Agent its first real job
nav_title: First real job
description: Validate your first long-lived Agent with a narrow, real, reviewable job that leaves a useful baseline for later work.
nav_group: getting-started
nav_order: 6
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.create-first-agent
next_page_id: start.continue-and-review
related_page_ids:
  - results.audit-work
---

<a id="purpose"></a>
## What the first job must validate

The first job should be a small but complete loop of real responsibility, not role-play.

It should validate that:

1. the Agent understands which real requests belong to its Domain;
2. it can produce an evidenced, reviewable result within Scope;
3. it knows where to stop, ask, or decline;
4. the next related job can continue from this result instead of starting over.

Asking the Agent to introduce itself, restate the Profile, or describe what it can do proves only that the Profile can be read. It does not prove that the long-term responsibility works.

<a id="task-structure"></a>
## Use a five-part task structure

### 1. A current real need

Explain why the work matters now. Do not describe it as a simulation.

For example:

> I need to confirm whether product A's feature X is currently available to regular users.

### 2. The specific object and known material

Bound the object, date, and preferred sources:

- which product or repository is in scope;
- which date or version applies;
- which authoritative sources should be preferred;
- which Owner-only facts would materially change the result and must be supplied.

You do not need to organize all history for the Agent, but do not hide business context that would materially change the answer.

### 3. A reviewable output

State what you want to inspect, without prescribing every execution step. Examples include:

- a one-page finding;
- key facts and their sources;
- uncertainty and conflicts;
- a baseline reusable next time;
- questions requiring an Owner decision.

### 4. Boundaries and stop conditions

State what this job does not include and when the Agent must not keep guessing. For example:

- do not make purchasing or investment recommendations;
- do not publish externally on behalf of the Owner;
- preserve conflicts between authoritative sources instead of selecting the convenient claim;
- ask when a necessary fact is known only to the Owner;
- stop and request authorization before using a new credential, sending externally, touching production, or taking an irreversible action.

### 5. Review and continuity hook

Explain how the result will be checked and what should remain for the next round:

> I will Review the facts and sources. Also record the confirmed baseline, unresolved questions, and the sources to check first when the situation changes.

This does not ask the Agent to remember everything automatically. It asks the first job to create explicit, reusable domain accumulation.

<a id="complete-example"></a>
## An example you can adapt

For an “AI product watch Agent,” write:

> Establish the current public-status baseline for product A's feature X as of today. Verify only the official product page, official documentation, and release notes. Deliver a short record containing current availability, applicable plans or regions, a source for each key fact, remaining uncertainty, and the sources to check first when the status changes. Do not provide purchasing advice, expand to other products, or publish externally. If official sources conflict, preserve and explain the conflict rather than guessing. I will Review the facts and sources; after approval, use this record as the starting point for the next change check.

<a id="send-the-work"></a>
## Send the work to the stable Agent

Send it from the Agent's WebUI workspace or use the CLI:

```sh
./bin/loom thread send ai-product-watch "Using the confirmed Domain and Scope, establish the current public-status baseline for product A's feature X. Verify official sources only, preserve conflicts and uncertainty, and do not purchase or publish externally."
```

This uses the existing Agent name `ai-product-watch`; it does not create another Agent. The command begins one Turn. The Profile does not grant additional authority merely because it lists a responsibility.

<a id="review-the-result"></a>
## Review the result, not only the Turn state

At minimum, check:

- the deliverable exists and can be opened;
- each key fact traces to its source;
- observations, inferences, and recommendations are separated;
- boundaries and stop conditions were respected;
- no unauthorized file, remote, production, or external state changed;
- the result leaves facts, decisions, or open questions that the next round can use.

A zero exit code, a completed Turn, or a created Artifact proves only that a process or object completed. None of them alone proves that the business result is correct.

<a id="finish"></a>
## When the first job is complete

The first job is sufficient when:

- the question is real and belongs to the Agent's Domain;
- the Owner can review the result;
- the Agent worked within Scope;
- it did not cross places that required a Human;
- it left a baseline reusable in the next round.

The first job does not need to prove full autonomy or a perfect long-term design. Next, return to the same Agent, give it one related job, and compare whether continuity creates real value.
