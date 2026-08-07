---
page_id: observe.overview
locale: en
logical_path: /observe/overview/
title: Observe an Agent Team with Overview
nav_title: Overview
description: Read Status, Token Usage, and Capacity signals correctly without treating runtime metrics as performance judgments.
nav_group: observe
nav_order: 25
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: results.audit-work
next_page_id: external.when-to-integrate
related_page_ids:
  - team.owner-role
  - results.audit-work
---

<a id="three-sections"></a>
## Overview answers three kinds of observation questions

- **Status**: which Agents are running or idle, and whether pending work, Human requests that need attention, Topics, or Integration state require attention;
- **Token Usage**: how model calls are distributed within the selected calendar window;
- **Capacity signals**: what Thread execution, work waiting, and the current backlog indicate about operation.

Overview is a diagnostic entry point. It does not design the organization automatically, rank performance, or determine business correctness by itself.

<a id="status"></a>
## Status is a current snapshot

active/idle, pending work, Needs You, Restart, and Backup state help the Owner find where attention is currently needed.

An idle Agent may still have an active Goal or queued work, and its business task may not be complete. A running Agent may still be headed in the wrong direction. Open the relevant Agent, Message, Topic, or Needs You to inspect cause and evidence.

<a id="usage"></a>
## Token Usage measures calls, not cost

Usage comes from token snapshots in Codex rollouts and is aggregated by calendar window, Agent, and token composition.

- the total counts input + output only; cached input is already included in input, and reasoning output is already included in output;
- a window that includes today ends at the current time and is live;
- Current Context is a real-time Thread snapshot and does not belong to a historical window;
- Token Usage is not monetary cost, subscription allowance, output quality, or Agent value.

Do not conclude that an Agent is more important, less efficient, or should be split merely because it used more Tokens.

<a id="capacity"></a>
## Capacity signals support organizational diagnosis

Capacity combines two kinds of facts: how long a Thread actually executed and how long work waited after entering the durable queue.

- **Executing**: Turn execution intervals derived from rollouts; includes model work, tools, network calls, and approval waiting;
- **Idle proxy**: the calendar window minus executing time; includes offline time, sleep, and service downtime, so it cannot mean “online with nothing to do”;
- **New-work wait**: time from entering the durable queue to the first start of handling, excluding handling duration;
- **Current backlog**: a live snapshot of work that remains queued, delivering, deferred, or handling at query time.

Historical windows do not contain complete snapshots of the backlog at that time. Current backlog always describes the present.

<a id="coverage"></a>
## Inspect Coverage and Data quality first

Agents without readable rollouts do not enter the observed denominator. Older messages, missing terminal events, and service downtime can all affect data quality.

Before comparing execution shares or wait percentiles, check how many Agents are covered, the window and time zone, whether it is live, which intervals are inferred, and whether the current backlog contains older work.

<a id="owner-interpretation"></a>
## How the Owner should use these signals

1. Use Status to find objects that currently need attention;
2. use Usage to observe the distribution of model calls, not to infer cost;
3. use Capacity to identify sustained backlog, long waits, or execution occupancy;
4. return to the Agent, Thread, Message, Topic, and actual business result to verify the cause;
5. combine Domain boundaries, real incidents, and Owner cost to decide whether to adjust methods, scheduling, Profiles, or organization structure.

One spike does not prove an Agent is overloaded, and low Token usage does not prove an Agent has no value. Metrics only help you ask better questions.

Likewise, Agent idle, an empty queue, Message delivered, Topic resolved, or no Needs You is not independent evidence of health. Codex tool approval in particular uses a separate pending-approval path. Interpret Overview together with Threads, required Messages, waiting conditions, permission stops, provider receipts, and evidence freshness.
