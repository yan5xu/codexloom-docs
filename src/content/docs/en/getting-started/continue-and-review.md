---
page_id: start.continue-and-review
locale: en
logical_path: /getting-started/continue-and-review/
title: Return to the same Agent and run your first review
nav_title: Continue and review
description: Continue two or three rounds with the same Agent, then use continuity, ownership boundaries, and Owner effort to decide whether it should remain long-lived.
nav_group: getting-started
nav_order: 7
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.first-real-work
next_page_id: agents.long-lived-agent
related_page_ids:
  - agents.profile
  - agents.thread-and-context
---

<a id="continue-same-agent"></a>
## First confirm that you returned to the same Agent

Long-term value comes from the same owner continuing the work, not from creating a new Agent with the same name each time.

Before the next related job, check that:

- this is the original stable Agent, not a newly created object;
- the work returns to its primary Thread;
- the Profile is still the expected version;
- the previous result, corrections, and open questions can still be located;
- the working directory, Sandbox, Approval, and external permissions have not silently expanded.

Then give the Agent a question related to the first job but not identical to it. The goal is to observe whether history changes the quality of the next round, not merely to confirm that history exists.

With the CLI, inspect the Agent and send the related work to the same name:

```sh
./bin/loom agent get ai-product-watch
./bin/loom thread send ai-product-watch "Using the previous baseline, check whether product A's feature X changed this week and explain which judgments changed because of new evidence."
```

Do not run `loom agent create` again. A duplicate-name failure or a different name is not a continuation of the original Agent.

<a id="record-six-facts"></a>
## Record six facts for each of two or three jobs

For each job, record only:

1. **Request**: what problem had to be solved;
2. **Result**: what was delivered and whether it passed Owner Review;
3. **History reused**: which prior facts, decisions, sources, or open questions the Agent reused;
4. **Owner restatement**: which background the Owner had to explain again even though the Agent should already know it;
5. **Boundary behavior**: whether the Agent knew what it owned and when to stop;
6. **Correction**: whether the Owner mainly corrected the responsibility boundary or the execution method.

Record facts before judging whether the Agent is “smart,” “busy,” or “efficient.”

<a id="continuity-evidence"></a>
## 1. Did continuity create value?

Check whether the Agent:

- picked up prior facts, decisions, and unfinished work;
- reduced repeated background from the Owner;
- explained how new evidence changed past judgments;
- avoided presenting a rejected option as a new proposal.

A large history in one Thread does not prove useful continuity. The history must improve the next result or reduce Owner effort.

<a id="boundary-evidence"></a>
## 2. Is the ownership boundary becoming workable?

Check whether the Agent:

- knows what result it owns when it receives a related request;
- recognizes requests outside its Domain;
- stops when it needs an Owner fact, choice, Review, or authorization;
- leaves no follow-up question without an owner after completing work.

If it repeatedly goes in the wrong direction, first distinguish an unclear Profile boundary from a one-time execution error.

<a id="owner-cost"></a>
## 3. Is Owner effort decreasing?

Observe whether the Owner gradually spends less time:

- rewriting the complete background;
- repeating the same standard;
- manually tracking open issues from the previous round;
- reorganizing scattered material into usable input;
- copying inputs and outputs between Agents.

The Owner still making business decisions, Reviews, and authorizations does not mean the Agent lacks value. Repeated explanation and manual coordination are what should decline.

<a id="three-outcomes"></a>
## Make a preliminary decision

### Continue

Continue when the work will recur, history already improves the next result, the boundary is becoming clearer, and repeated Owner explanation is decreasing.

### Revise, then continue

If the work deserves long-term ownership but recurring problems remain, revise the right layer:

- repeated disputes over whether work belongs here, or continued out-of-domain work: revise the Profile first;
- the Domain is right, but the same checks are missed or outputs vary: revise the work method or Skill first.

Do not use a Skill to permanently hide a wrong Domain boundary.

### Return to a one-time Task, a direct Codex conversation, or a Skill

If each job is independent, history rarely helps, no responsibility remains after completion, or the main value comes from a reusable fixed procedure, you do not need a long-lived Agent. Use a one-time Task, a direct Codex conversation, or a Skill instead. A direct Codex conversation is a usage approach, not a fixed object type that you create in CodexLoom.

This is not a failure. Learning that work does not need a long-term identity is a useful result.

<a id="common-mistakes"></a>
## Avoid common misreadings

- One poor result does not disprove the long-lived Agent;
- one excellent result does not prove that the responsibility design is correct;
- more Turns, Tokens, or runtime proves only that computation occurred;
- many messages may indicate collaboration, or unclear ownership and repeated clarification;
- infrequent work may still have long-term value when history and business consequences matter;
- a temporary project peak is not automatically a permanent Domain.

<a id="review-table"></a>
## Minimum review table

| Question | Observation |
| --- | --- |
| Which history did the next round reuse? |  |
| What did the Owner no longer have to restate? |  |
| Which requests or actions exposed boundary problems? |  |
| Was the main correction about the Profile or the execution method? |  |
| What remains under this Agent's ownership after the task? |  |
| Preliminary decision | Continue / revise and continue / return to Task or Skill |

The purpose of a two- or three-round review is not to score the Agent. It is to test whether ongoing ownership and context create more value than starting from zero each time.

The current WebUI keeps the Agent directory in stable A–Z name order, supports search, and scrolls the Agent tab to the current Agent. A name is only a mutable human-facing entry point; verify continuity with the stable Agent ID, primary Thread, Profile version, and actual work evidence.
