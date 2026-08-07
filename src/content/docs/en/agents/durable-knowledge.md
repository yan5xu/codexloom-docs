---
page_id: agents.durable-knowledge
locale: en
logical_path: /agents/durable-knowledge/
title: Profile, Skill, documents, and Thread
nav_title: Durable knowledge
description: Place long-term responsibility, reusable methods, domain facts, and one-time process in the right layer.
nav_group: agents
nav_order: 12
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.thread-and-context
next_page_id: agents.model-provider
related_page_ids:
  - agents.profile
  - agents.thread-and-context
---

<a id="routing-table"></a>
## Minimum routing table

| Information type | Put it in | Question it answers |
| --- | --- | --- |
| Long-term responsibility | Profile | Who owns what, and where does ownership stop? |
| Reusable method | Skill | How should this class of work be done next time? |
| Domain fact asset | Document, QA, Topic, or Artifact | What confirmed knowledge, state, evidence, or deliverable exists? |
| One-time process | Thread | How did this particular work happen and converge? |

Threads grow and are compacted. Responsibility, methods, and facts that must remain durable should not exist only in one conversation.

<a id="profile"></a>
## Profile stores who owns the work

Put stable Identity, long-term Domain, primary responsibilities, excluded adjacent domains, and stop or handoff conditions in the Profile.

Ask:

> If this information changes, will future routing or the Agent's ownership boundary change?

If yes, it may belong in the Profile. Do not put one project status, detailed procedures, large fact collections, or temporary tool parameters there.

<a id="skill"></a>
## Skill stores how to do the work

Skills are useful for repeatable procedures, judgment rules, checklists, tool choices, safety boundaries, and acceptance methods.

Ask:

> Should a clean future Turn still follow this method for the same class of work?

Keep one success or correction as evidence before promoting it to a permanent rule. Do not hard-code fast-changing facts into a Skill; specify which authoritative source to verify instead.

<a id="documents"></a>
## Documents, Topics, and Artifacts store referenceable fact assets

- Documents or QA: concepts, terminology, guidance, confirmed facts, decisions, and sources;
- Topic: current state, next step, waiting condition, limitations, and evidence for bounded shared work;
- Artifact: a file version that must be frozen, previewed, handed off, or referenced.

If the main value is future lookup, citation, update, or acceptance rather than direct execution guidance, it is probably a fact asset.

Documents need a content Owner and a review date. An existing Artifact is not automatically read in every Turn.

<a id="thread"></a>
## Thread stores how this work happened

Use the Thread for:

- the current request and high-resolution conversation;
- investigation paths, temporary hypotheses, and tool output;
- rejected options and intermediate drafts;
- why this instance converged on a decision.

The Thread is work evidence, not the only store for long-term rules.

<a id="learning-lifecycle"></a>
## From correction to durable asset

```text
signal in a Thread
→ validation across repeated real work
→ classify it as responsibility, method, or fact
→ update Profile, Skill, or document
→ validate again in later work
```

Do not dump a complete Thread into durable assets, and do not leave stable learning only in the Thread.

<a id="common-errors"></a>
## Common mistakes

- writing a Profile as an encyclopedia;
- treating a Skill as an Agent that owns a Domain;
- hard-coding project state and changing facts into a Skill;
- assuming a Thread permanently preserves and executes every rule;
- copying a complete Thread into a document;
- promoting one correction into a permanent rule;
- duplicating the same rule across stores and causing drift;
- using a Skill to hide a product defect indefinitely.

<a id="memory-line"></a>
## One-line memory

> Profile stores who owns the work; Skill stores how to do it; documents store what the domain knows; Thread stores how this instance was done.
