---
page_id: continuous-work.schedules-and-triggers
locale: en
logical_path: /continuous-work/schedules-and-triggers/
title: Schedule or Trigger
nav_title: Schedules and Triggers
description: Choose the right resume mechanism for elapsed time or an external fact change, then recheck authoritative state after wake-up.
nav_group: continuous-work
nav_order: 21
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.goals
next_page_id: continuous-work.control-and-recovery
related_page_ids:
  - team.needs-you
---

<a id="difference"></a>
## The minimum difference

> A Schedule wakes an Agent because an agreed time has arrived. A Trigger wakes an Agent because an external fact may have changed.

Both are only reasons to resume work. Neither proves that a condition is satisfied. The first step after wake-up is always to read the current authoritative state again.

<a id="schedule"></a>
## Use a Schedule when time itself matters

For example:

- generate a daily briefing;
- run a weekly review;
- organize bills each month;
- inspect the community each hour;
- remind or check before a deadline.

Running once at the scheduled time remains useful even when there is no new content.

After wake-up, check whether the scheduled work is still valid, the current window and previous cursor, current data, the objective, and authorization.

<a id="trigger"></a>
## Use a Trigger when continuing only matters after an external fact changes

For example:

- a Pull Request is merged or its candidate HEAD changes;
- a GitHub workflow run completes, succeeds, fails, or is cancelled.

The current public contract supports only GitHub pull-request and workflow-run Triggers. Deployment, approval, Artifact, version, and Provider-object changes cannot currently be configured directly as Triggers and must not be presented as supported cases.

A Trigger should bind to a specific provider object and target change, not a vague instruction such as “notify me when there is progress.”

```sh
./bin/loom trigger source list
./bin/loom trigger add github pull-request OWNER/REPO#123 \
  --from AGENT_NAME \
  --on merged \
  --resume "重新读取PR当前状态和merge commit，再继续原验收"
```

<a id="recheck"></a>
## Recheck after a Trigger wakes the Agent

- the provider's current authoritative state;
- whether this is still the same object, repository, branch, version, or environment;
- whether the event is delayed, duplicated, or stale;
- whether the original objective and completion conditions are still valid;
- whether current facts truly satisfy the waiting condition.

An event is a reason to recheck, not completion evidence.

<a id="no-polling"></a>
## Do not poll external events with a high-frequency Schedule

High-frequency polling produces many Turns, requests, and Tokens without new facts. It also creates rate-limit, duplicate-notification, concurrency, and stale-state risks. It weakens the causal link between why work resumed and the actual external change.

If a provider does not yet support a Trigger, use a low-frequency, time-bounded Schedule as a temporary fallback and state its stopping condition. Do not present it as equivalent or let it run indefinitely.

<a id="misuse"></a>
## Common misuses

- polling a specific external object with a Schedule;
- using a Trigger for a daily routine;
- treating a Trigger event as completion evidence;
- assuming authorization remains valid because a scheduled time arrived;
- using a Trigger instead of Needs You while waiting for an Owner decision;
- sleeping or looping inside an active Turn;
- keeping a waiting mechanism after its condition is no longer valid.

<a id="check"></a>
## Decide with two questions

- Should the work run at this time even if no external event occurred? If yes, use a Schedule.
- Does continuing only matter after a specific external fact changes? If yes, use a Trigger.

Trigger is now present in current main and the running build. The current adapter supports only GitHub PR and workflow-run polling; GitHub is a delivered Trigger provider here and must not be confused with the External messaging-adapter list. A Trigger is a one-shot durable waiting condition: an event asks the Agent to re-read the authoritative source and does not prove the result is satisfied. A Trigger neither changes a Goal automatically nor steers an unrelated active Turn.
