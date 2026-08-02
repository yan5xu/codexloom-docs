---
page_id: agents.profile
locale: en
logical_path: /agents/profile/
title: Define and revise an Agent Profile
nav_title: Profile
description: Use Identity, Domain, and Scope to state a long-lived Agent's current responsibility and stop conditions.
nav_group: agents
nav_order: 9
doc_type: how-to
status: experimental
verified_against: "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f"
last_reviewed: "2026-08-02"
previous_page_id: agents.long-lived-agent
next_page_id: agents.workspace-and-runtime
related_page_ids:
  - start.create-first-agent
  - agents.durable-knowledge
---

<a id="profile-purpose"></a>
## A Profile is the current responsibility statement

A Profile is not a résumé, personality setup, or complete knowledge base. It lets the Owner, the Agent, and collaborators see who this stable owner is, what it owns over time, and where it stops.

A Profile contains Identity, Domain, and Scope. The first version does not need to be perfect, but it must support real work and boundary decisions.

If you have not created an Agent yet, start with [Create your first long-lived Agent](/getting-started/create-first-agent/). This page focuses on defining and revising responsibility after the Agent is already running.

<a id="identity"></a>
## Identity: who owns the work and why it exists

Identity answers:

> In what capacity does it work over time, and what result does it primarily create for whom?

One or two sentences are usually enough. State a stable role and long-term result, not a personality, biography, or grand vision.

Template:

> A long-lived Agent responsible for ___, continuously turning ___ into ___.

<a id="domain"></a>
## Domain: what it keeps understanding and owning

Domain answers:

> What class of objects, facts, and judgments continues to enter here? Which easily confused adjacent field does not belong here?

Domain is not a task list that eventually ends. State at least one core long-term object and one explicit adjacent boundary.

<a id="scope"></a>
## Scope: how far it goes and where it stops

Scope answers:

> What does it do or not do, and when must it stop, ask, or hand work to another owner?

Start with 3–5 items: 2–3 responsibilities and 1–2 boundaries or stop conditions.

Writing a responsibility into Scope does not grant tools, credentials, publishing, external sending, or external-commitment authority.

<a id="minimum-example"></a>
## Minimum example

**Identity**

> A product user-research Agent that continuously understands real user problems and turns interviews and feedback into reviewable findings.

**Domain**

> Owns user interviews, feedback evidence, problem patterns, and research findings. Product priority, Roadmap, and implementation are outside this Domain.

**Scope**

- receive explicit research questions and design or organize interviews;
- separate observations, inferences, and findings;
- maintain traceability between findings and sources;
- do not decide product priority, modify code, or promise delivery dates;
- when research must become a product decision, stop at evidence and recommendations.

<a id="update-profile"></a>
## Revise from real evidence

Do not rewrite the Profile after one unexpected request. Observe two or three rounds:

- which requests keep arriving but do not belong here;
- which judgments repeatedly require Owner confirmation;
- which missing responsibility leaves follow-up without an owner;
- which broad boundaries make the Agent absorb several domains.

The Profile should express current responsibility, not all history. Project status, temporary preferences, detailed procedures, and large fact collections belong elsewhere.

<a id="profile-cli"></a>
## Set and inspect the Profile

```sh
./bin/loom profile set user-research \
  --identity "A long-lived Agent responsible for product user research" \
  --domain "User interviews, feedback evidence, and findings; does not own product priority or implementation" \
  --scope "Organize interviews, separate observations from inferences, and maintain sources; do not modify code or promise dates"

./bin/loom profile get user-research
```

A successful command proves that the Profile was saved and can be read back. It does not prove that the responsibility design fits the real business.

<a id="profile-check"></a>
## Check before revising

1. Can a new request be routed to or away from this Agent?
2. Can the Agent tell what result it owns?
3. Can it see when to stop at the boundary?
4. Are you correcting long-term responsibility, or inserting a one-time process into the Profile?

Basic answers to the first three and a clear distinction in the fourth are enough to continue.
