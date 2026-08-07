---
page_id: agents.long-lived-agent
locale: en
logical_path: /agents/long-lived-agent/
title: A long-lived Agent is more than a long Thread
nav_title: Long-lived Agent
description: Understand how a stable Agent, primary Thread, Profile, and long-term ownership relate.
nav_group: agents
nav_order: 8
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.continue-and-review
next_page_id: agents.profile
related_page_ids:
  - agents.thread-and-context
  - agents.durable-knowledge
---

<a id="thread-and-agent"></a>
## What a Thread and a long-lived Agent each solve

A Codex Thread preserves a workstream's conversations, tool calls, decisions, and trajectory. Keeping the same Thread avoids starting from zero every time.

A CodexLoom long-lived Agent adds three things:

- a stable Agent identity that can be found again;
- a current responsibility statement, the Profile;
- a work entry point that continues through the same primary Thread.

Remember it as:

```text
long-lived Agent = stable identity + current responsibility + primary Thread + recoverable entry point
```

A Thread answers “what happened here?” A long-lived Agent also answers “who keeps owning this, which work should return here, and where does ownership stop?”

<a id="primary-thread"></a>
## The primary Thread is the main work trajectory

Each CodexLoom Agent is bound to one primary Thread. When later related work is sent to that Agent, CodexLoom resumes the same main trajectory instead of creating a temporary role for every request.

The primary Thread is not a responsibility contract. History grows, is compacted, and may contain obsolete assumptions or one-time process. Therefore:

- use the Thread for the high-resolution work process;
- use the Profile for the currently valid long-term responsibility;
- use documents, Skills, Topics, or Artifacts for long-term assets that must be recovered precisely.

<a id="stable-identity"></a>
## Stable identity makes ownership discoverable

The stable Agent ID, name, and Profile let the Owner and other Agents find the same owner again. A stable identity does not make the Agent permanently correct, and it does not turn every sentence in history into a rule.

The Owner still maintains boundaries through real work:

- does related work keep returning here;
- does history reduce repeated explanation;
- do adjacent questions repeatedly exceed the Domain;
- which conclusions should move from the Thread into durable assets.

<a id="when-thread-is-enough"></a>
## When a Thread alone is enough

If the work is one-time, or you can always remember a Thread's purpose yourself and no other Agent needs to find its owner, continuing a direct Codex conversation may be sufficient.

Do not create a long-lived Agent merely to make the setup look like a team. What deserves to persist is not a role name, but a recurring, accumulative, and reviewable responsibility.

<a id="what-it-does-not-mean"></a>
## Long-lived does not mean always running

A long-lived Agent does not mean:

- it runs continuously because a Profile exists;
- every old detail in the primary Thread is permanently visible verbatim;
- it automatically gains tools, credentials, publishing, or external-commitment authority;
- one Agent should absorb every related kind of work.

The Profile defines responsibility, Turns carry actual work, and Goal, Schedule, Trigger, and other objects solve distinct continuity problems.

<a id="check"></a>
## Minimum check

Answer each in one sentence:

1. What result does this Agent own over time?
2. Which new work should return to it?
3. Which work must stop or be handed off at the boundary?
4. Which information is merely process in the Thread, and which has become a current rule or asset?

If the answers are unclear, revise ownership instead of adding more history.
