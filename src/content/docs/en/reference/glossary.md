---
page_id: reference.glossary
locale: en
logical_path: /reference/glossary/
title: CodexLoom glossary
nav_title: Glossary
description: Use consistent user language for Agents, Threads, Profiles, collaboration, continuous work, External, and result objects.
nav_group: reference
nav_order: 37
doc_type: reference
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: troubleshooting.external
next_page_id: reference.cli
related_page_ids:
  - start.what-is-codexloom
---

<a id="people-and-responsibility"></a>
## People and responsibility

- **Owner**: the person accountable for business direction, long-term responsibility boundaries, real authorization, necessary Review, and conflicts that existing rules cannot resolve.
- **Agent**: a durable work subject in CodexLoom with a stable ID, long-term responsibility, and primary Thread.
- **Task**: one bounded piece of work, not a creatable long-term subject.
- **Domain**: the subject and judgment range of a long-term responsibility; answers “what does this Agent own over time?”
- **Scope**: the boundary of what the Agent can do, cannot do, and when it should stop or hand off.
- **Profile**: the versioned definition of an Agent's Identity, Domain, and Scope. It supplies responsibility context and does not grant real authority.

<a id="context"></a>
## Thread and context

- **Codex Thread**: the Codex context carrier for model conversation, tool events, approvals, and rollout.
- **primary Thread**: the main Thread currently bound to a long-lived Agent. One Agent currently has one primary Thread.
- **Turn**: one run in a Thread from input to a terminal state.
- **Context**: history, Profile, durable developer context injected by CodexLoom, attachments, and external messages available to the current Turn.
- **Compaction**: the Codex mechanism that compresses long history. It preserves continuity but does not guarantee verbatim retention of every old detail.
- **Artifact**: an immutable file snapshot stored by Loom, with a stable ID, metadata, and SHA-256.

<a id="knowledge"></a>
## Durable knowledge

- **Skill**: a discoverable, enableable, reusable method or workflow. It does not own a Domain and is not generated automatically from a Thread.
- **Document**: a factual asset that needs lookup, citation, updating, or acceptance.
- **Topic brief**: the current shared description of cross-Turn or cross-Agent work, limited to bounded current state, next step, and limitations.
- **Agent Thread history**: the work trajectory of a long-term responsibility, not the sole authoritative source for every fact.

<a id="team"></a>
## Team and collaboration

- **Organization**: a long-term parent/child responsibility Relationship. One Agent can have at most one direct parent, and cycles are rejected.
- **Collaboration**: a horizontal Relationship through which independent Domains exchange inputs and results over time.
- **Collaboration Group**: a durable collaboration set among several long-lived subjects. A member-only projection is valid and does not automatically create pairwise Relationships or permissions.
- **Relationship**: a durable responsibility expression through Organization or Collaboration; not an ACL, authorization, or automatic message router.
- **Message**: a bounded request from one Agent to another and its causal reply.
- **Topic**: a lightweight shared coordination object across Turns and Agents. It includes the Responsible, Participants, purpose, completion boundary, brief, waiting conditions, and evidence.
- **Responsible**: the single Agent maintaining the Topic's current brief, waiting conditions, evidence, and closure. It does not automatically own other Agents' Domains.
- **Needs You**: a request an Agent makes when work lacks a fact, choice, Review, or authorization that a Human must provide or confirm and cannot safely continue without it.

<a id="continuous"></a>
## Continuous work

- **Goal**: a staged outcome with a completion boundary that one Agent pursues across multiple Turns.
- **Schedule**: wakes an Agent because an agreed time arrived.
- **Trigger**: wakes an Agent because an external fact may have changed; the event is only a reason to recheck.
- **Approval**: Codex Runtime permission or rejection for the current action, not business authorization or proof of result correctness.
- **Interrupt**: stops the remaining computation in the current Turn and does not undo side effects that already occurred.

<a id="external"></a>
## External

- **Connection**: the platform App/Bot Loom uses to connect to an external organization.
- **Connection state**: exactly `disconnected | connecting | connected | degraded`; `enabled` and `archived` are separate, and there is no canonical `online` state.
- **credentialRef**: an opaque credential reference stored by a Connection. Current code accepts and returns only `env:` and `keychain:`; it does not return the secret.
- **Agent Address**: binds a platform external identity to a long-lived Agent.
- **Conversation Candidate**: a conversation the provider observed the external identity joining but Loom has not governed; it is not authorization.
- **Conversation Membership**: the purpose, role, guidance, and trigger/reply/outbound boundaries of an Agent in one group, channel, or DM; not an ACL.
- **Inbox**: the managed queue and record through which external messages or durable work enter an Agent.
- **Outbox**: the governed outbound record Loom gives a Connector/provider to execute.
- **Provider receipt/result**: a send or operation result returned by the platform. It does not prove the recipient read it, the content is correct, or authorization was sufficient.

<a id="runtime"></a>
## Runtime and models

- **Codex Runtime / CodexHost**: the shared Host boundary that runs Codex Threads, Turns, tools, and approvals.
- **Sandbox**: the boundary for local file and command access.
- **Approval policy**: defines which Runtime actions ask for approval.
- **Provider**: a configured service that supplies model requests for an Agent's primary Thread.
- **Model catalog**: the selectable models, metadata, and defaults loaded when the current Host starts; it is versioned runtime state.
- **Remote**: an experimental Codex entry into the same shared CodexHost; it does not create a separate security domain.
