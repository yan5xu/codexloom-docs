---
page_id: troubleshooting.agent-runtime
locale: en
logical_path: /troubleshooting/agent-and-runtime/
title: An Agent does not respond, a Turn does not end, or work cannot continue
nav_title: Agent and Runtime
description: Inspect Agent, Turn, Approval, Goal, Codex Runtime, and durable queues, then recover safely according to the work source.
nav_group: troubleshooting
nav_order: 35
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: troubleshooting.index
next_page_id: troubleshooting.external
related_page_ids:
  - continuous-work.control-and-recovery
  - agents.thread-and-context
---

<a id="identify"></a>
## Confirm that you are viewing the same Agent and Turn

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread history AGENT_NAME --count 10
./bin/loom thread watch AGENT_NAME --tail 50
```

Check the stable Agent ID, primary threadId, currentTurnId, cwd, Sandbox, Approval, Provider/model, and active Goal. Similar text labels in the browser, an old tab, or another dataDir cannot replace stable IDs.

<a id="codex"></a>
## The page works but the model does not

```sh
codex --version
codex login status
./bin/loom doctor
```

health ok proves only that the Hub and store are open. It does not prove Codex login, a model call, or network access. Confirm that Codex CLI is on the running service's PATH, login is valid, CLI and service commits match, and the Agent has the expected Provider/model binding.

Provider verify proves only a minimum authentication and request path. It does not prove complex-task behavior, file capability, price, or long-term stability.

<a id="approval"></a>
## Check whether the Turn is waiting for Approval

```sh
./bin/loom approve AGENT_NAME APPROVAL_ID
./bin/loom reject AGENT_NAME APPROVAL_ID
```

Approval answers only the current action. The Turn may continue after approve, and the Agent may try another approach after reject. Do not switch to `danger-full-access` or approval `never` merely to “make it move.”

If the action needs real business authorization, stop and ask the Owner even when the Runtime did not display an Approval request.

<a id="goal"></a>
## Inspect an active Goal

An active Goal can start another continuation after one Turn ends. To stop sustained execution, pause the Goal first, confirm the state, then interrupt the current Turn.

A blocked, paused, usage-limited, budget-limited, or complete Goal does not keep automatic execution authority. Ordinary durable queues may still contain waiting work.

Do not immediately treat “another Turn started” as a duplicate bug. First check whether it is a Goal continuation or a new Schedule, Trigger, Message, or Inbox occurrence.

<a id="interrupt"></a>
## Interrupt a stuck Turn safely

```sh
./bin/loom thread interrupt AGENT_NAME
```

interrupt is not rollback. Wait for the terminal event after interrupting, then inspect history, files, Message/Inbox/Outbox, and the provider's current state.

Do not use `kill -9` or restart as the first troubleshooting step. File writes, commands, network calls, or external sends that already happened are not undone automatically.

<a id="busy"></a>
## An ordinary send cannot reliably cut into a running Agent

During an active Turn, ordinary `thread send` is not a reliable mid-Turn follow-up and may return a conflict or create the wrong expectation. Use the corresponding causal reply path for a required Agent Message or input accepted by the current Turn; wait until the Agent is idle before sending any other bounded continuation.

Do not create duplicate tasks by clicking send repeatedly.

<a id="recover"></a>
## Recover according to the source

- Direct task: inspect side effects, then send a new explicit continuation;
- Agent Message: inspect delivery/handling and use `loom msg retry MESSAGE_ID` when needed;
- External Inbox: inspect the Inbox, any Outbox already created, and the provider before managed retry;
- Schedule/Trigger: read current external state again before choosing retry or a manual continuation;
- restart orphan: use WebUI Continue to recover according to the original Message or Inbox source.

Retry is not inherently idempotent. The original action may already have succeeded at the provider while its receipt was lost.

<a id="context"></a>
## The Agent “forgot” or answered the wrong question

```sh
./bin/loom context explain AGENT_NAME
./bin/loom context coverage AGENT_NAME
./bin/loom thread history AGENT_NAME --count 20
```

Check whether you returned to the same stable Agent and primary Thread, whether its Profile is still correct, whether the task moved outside the Domain, and whether a key fact existed only in long history before compaction.

Reread important facts from the authoritative source. Put stable responsibility in the Profile, reusable methods in a Skill, and facts that need citation and updating in a document, Topic, or Artifact. Do not keep stuffing every old body into the current Turn.

<a id="evidence"></a>
## If recovery still fails

Preserve Agent ID, threadId, turnId, status timeline, Approval/Goal, Provider/model, a redacted short error, the minimum file diff, and recovery attempts. Do not delete the Agent, clear the data directory, or create another Agent with the same name to hide the issue.

<a id="current-runtime-corrections"></a>
## Current Runtime corrections

- A custom-Provider model ID is an opaque, case-sensitive value. Loom projects a local configuration failure only for a non-managed custom Provider whose explicit no-channel or model-not-found error exactly cites the current model ID.
- A thread/inject_items or thread/resume timeout is an indeterminate effect, not proof of failure. The same CodexHost generation fails that Thread closed; after a cold rebuild, recovery proceeds once through the original Message ID while preserving Topic, source Turn, and reply lineage.
- A silent stall does not create Needs You automatically. Codex tool approval uses a separate pending-approval path.
