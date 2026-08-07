---
page_id: continuous-work.control-and-recovery
locale: en
logical_path: /continuous-work/control-and-recovery/
title: Observe, interrupt, and recover safely
nav_title: Control and recovery
description: Distinguish observation, approval, interruption, retry, and recovery without mistaking a stopped Turn for rollback.
nav_group: continuous-work
nav_order: 22
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.schedules-and-triggers
next_page_id: results.files-and-artifacts
related_page_ids:
  - results.audit-work
---

<a id="first-rule"></a>
## First rule: interrupt is not rollback

`interrupt` stops only the remaining computation in the current Turn. File writes, commands, network calls, or external messages that already happened are not automatically undone.

After interrupting, inspect history, files, and the external provider's current state before choosing retry, Continue, or a new bounded continuation. Do not blindly replay the original task.

<a id="observe"></a>
## Observe without changing state

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread watch AGENT_NAME --tail 50
./bin/loom thread history AGENT_NAME
./bin/loom turn get TURN_ID --json
```

`thread watch` only observes events. Pressing Ctrl-C exits the watcher while the Turn continues. While the Agent is running, an ordinary `thread send` is not a reliable mid-Turn follow-up.

<a id="approval"></a>
## Approval answers only the current action

```sh
./bin/loom approve AGENT_NAME APPROVAL_ID
./bin/loom reject AGENT_NAME APPROVAL_ID
```

approve allows the current action to continue. reject refuses that action, but the Agent may try another approach or continue the Turn. Neither ends the Turn or proves the business result is correct.

<a id="interrupt"></a>
## Interrupt the current Turn

```sh
./bin/loom thread interrupt AGENT_NAME
```

If the Agent has an active Goal and you want sustained execution to stop, pause the Goal first, confirm it is paused, then interrupt the current Turn. Otherwise, the Goal may still start another continuation.

<a id="source-aware-recovery"></a>
## Recover according to the work source

- **Direct task**: an explicitly interrupted task does not rerun automatically; inspect side effects, then send a new, explicit continuation;
- **Agent Message**: inspect the original Message delivery and handling, then use `loom msg retry MESSAGE_ID` to preserve the causal chain;
- **External Inbox**: inspect the Inbox, any Outbox already created, and provider state before using managed retry;
- **Schedule/Trigger occurrence**: an interrupted Turn is not guaranteed to resume automatically; choose retry or a manual continuation based on message type, source, and current version;
- **Restart orphan**: WebUI Continue restores the original Message or Inbox according to its source, or starts a recovery Turn in the same Thread.

Retry is not inherently idempotent. Before recovery, check whether file, network, or external side effects have already occurred.

<a id="status"></a>
## Do not rely only on the top-level Agent status

Inspect all of the following:

- the Agent's `currentTurnId` and recent Turn status;
- pending approvals;
- an active or paused Goal;
- Message delivery and handling;
- External Inbox, Outbox, and provider receipt;
- current facts in files and the target provider.

`turn completed` means only that the Runtime ended the Turn. It does not prove business correctness or external delivery.

<a id="safe-order"></a>
## The shortest safe sequence

1. Use `agent get` and `thread watch` to confirm the Agent, Turn ID, and approval;
2. if you are only observing, exit the watcher;
3. pause an active Goal first;
4. explicitly approve or reject any pending approval;
5. after interrupting, wait for the terminal event;
6. inspect history, files, Message/Inbox/Outbox, and current provider state;
7. choose retry, Web Continue, or a new continuation according to the source.

When a mutable Thread RPC such as thread/resume or thread/inject_items times out, the timeout proves only that the local caller did not receive a terminal response; it does not prove the remote effect did not occur. The current Runtime fails that Thread closed for the same CodexHost generation. After a cold rebuild it resumes through the original Message ID, Topic, source Turn, and reply path, avoiding a duplicate root, repeated context, or an action against a successor Turn. Without a safe fence, stop at indeterminate and reconcile before retrying.
