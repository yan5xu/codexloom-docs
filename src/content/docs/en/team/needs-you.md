---
page_id: team.needs-you
locale: en
logical_path: /team/needs-you/
title: Bring the Owner back at the right time
nav_title: Needs You
description: Distinguish Owner facts, business choices, result Review, and real authorization without using Needs You as a progress update.
nav_group: team
nav_order: 18
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.messages-and-topics
next_page_id: team.owner-role
related_page_ids:
  - continuous-work.schedules-and-triggers
---

<a id="minimum-rule"></a>
## Minimum rule

Use Needs You only when all three are true: the work lacks a fact, choice, Review, or authorization that only the Owner can provide or confirm; the Agent cannot fill the gap safely and honestly; and the related work cannot continue without it.

Needs You is an explicit Human decision gate, not a progress notification or a general “please confirm.”

<a id="owner-fact"></a>
## 1. A fact only the Owner knows

Use it for the Owner's actual intent, private experience, or undocumented business context. If code, documents, data, public sources, or another Domain Agent can verify the fact, investigate first.

Ask whether this is an Owner-only fact or merely a fact the Agent has not found yet.

<a id="business-choice"></a>
## 2. A business choice among reasonable options

When several options are valid but the tradeoff involves preference, priority, cost, risk, or brand direction and existing rules do not decide uniquely, organize the options, evidence, differences, and recommendation before asking the Owner.

Do not ask only “which one?” Explain what each option changes.

<a id="owner-review"></a>
## 3. A result the Owner must Review and accept

Use it for a new type of deliverable, an important fact or external statement, a result whose real recipient is the Owner, or a stage explicitly requiring Review.

Review needs a specific object and question, not “please review everything.”

<a id="authorization"></a>
## 4. Real authorization

Use it for out-of-Scope action, external sending, public publishing, production changes, data deletion, spending, commitments, or another irreversible high-risk action.

Obtain authorization before the action and bound it to an operation, object, and impact. Do not act first and request approval later, and do not ask for unlimited authority.

<a id="alternatives"></a>
## How it differs from other paths

- **Continue autonomously**: facts are sufficient, the work is in Scope, standards exist, and the action is low-risk or reversible;
- **ordinary progress Message**: the Owner needs to know but not answer;
- **Topic waiting**: records why the whole workstream paused, what it awaits, and how it resumes; Needs You carries the specific Human question;
- **ask another Agent**: the missing item is a professional fact, implementation judgment, or bounded result owned by another Domain.

The Owner should not become a knowledge relay between Agents.

<a id="minimum-request"></a>
## What an answerable Needs You contains

1. One question for the Owner;
2. verified facts and current limitations;
3. two or three mutually exclusive options and their impact;
4. a recommendation and reason;
5. the exact step blocked by the answer;
6. independent work that can continue while waiting.

<a id="misuse"></a>
## Common misuse

- turning a progress report into Needs You;
- asking for confirmation only for reassurance;
- asking the Owner before investigating;
- combining several levels of decision in one request;
- asking vaguely without naming the blocked step;
- stopping every independent responsibility because one Needs You is open.

<a id="check"></a>
## Check before creating one

1. Can only the Owner answer or authorize this?
2. Would continuing without an answer require guessing an Owner fact, preference, acceptance, or authority?
3. Can you state exactly which step the answer blocks?

Only three “yes” answers make a clear Needs You.

An Agent creates Needs You explicitly with loom ask-user; a silent stall does not create one automatically. Codex tool approval uses a separate pending-approval path and also does not create Needs You automatically. Therefore, “there is no Needs You” proves neither that no approval is pending nor that the system is healthy.
