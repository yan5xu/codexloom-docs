---
page_id: start.what-is-codexloom
locale: en
logical_path: /getting-started/what-is-codexloom/
title: What problem does CodexLoom solve?
nav_title: Meet CodexLoom
description: Learn how CodexLoom turns separate Codex tasks into work owned, coordinated, and governed through long-lived Agents.
nav_group: getting-started
nav_order: 4
doc_type: concept
status: experimental
verified_against: "codexloom@0d835e419388e71e49a44e79bfb8511d26072912"
last_reviewed: "2026-08-02"
previous_page_id: install.troubleshooting
next_page_id: start.create-first-agent
related_page_ids:
  - agents.long-lived-agent
  - team.add-second-agent
---

<a id="one-sentence"></a>
## CodexLoom in one sentence

CodexLoom helps you gradually organize separate pieces of Codex work into an Agent Team made of long-lived Agents that an Owner can continuously govern.

Compared with opening a new Codex conversation for each task, CodexLoom lets the same stable Agent continue owning a domain, resume from its own work trajectory, and hand work to other long-term owners through explicit boundaries.

CodexLoom is built on Codex. It does not include or replace Codex; model execution, Threads, and authentication still depend on a supported Codex Runtime.

The point is not merely to run more Agents at once. It is to make the following explicit:

- who owns each domain over time;
- whether the next related job returns to the same owner;
- whether history, corrections, and unresolved questions can influence later judgment;
- how work is handed off when it crosses domains;
- which decisions must return to the Owner.

For a first-time path, [install and run CodexLoom](/getting-started/install-and-run/), understand the product, create one Agent, give it a real job, and then review two or three rounds of evidence.

<a id="from-task-to-responsibility"></a>
## From a task to ongoing ownership

A regular coding Agent is very good at completing one explicit task: changing code, investigating a question, or organizing material. The task ends after review.

When you repeatedly handle the same class of work, the real cost often becomes:

- restating the background every time;
- seeing rejected options proposed again;
- losing past decisions and sources across conversations;
- leaving post-task questions without an owner;
- manually forwarding inputs and results between Agents.

CodexLoom puts the long-term owner at the center. An Agent is not just one invocation. It is a long-lived object with a stable identity, a continuing work trajectory, and an explicit responsibility boundary.

<a id="agent-skill-task"></a>
## Agent, Task, assistant, and Skill

Use four questions to distinguish them:

| Object or approach | Question it answers |
| --- | --- |
| Long-lived Agent | Who keeps owning this domain? |
| One-time Task | What result must be completed this time? |
| Direct assistant session | Who can help me think or execute right now? |
| Skill | How should this class of work usually be done? |

A large task, many steps, or several days of runtime does not by itself justify a long-lived Agent. The Agent becomes meaningful only when, after one task ends, the same owner still needs to understand the history, receive the next input, accumulate judgment, and own follow-up work.

<a id="core-model"></a>
## The center of CodexLoom's model

CodexLoom organizes long-running work through several groups of objects:

- **Agent and primary Thread**: the Agent retains its continuing work trajectory, and later related work returns to the same owner;
- **Profile, Domain, and Scope**: state who the Agent is, what it owns, where it stops, and when it must hand work back;
- **Organization and Collaboration**: express durable reporting responsibility or a stable interface between independent domains;
- **Message and Topic**: move bounded requests, results, and cross-Agent work between owners;
- **Needs You**: bring a Human back when work lacks an Owner fact, choice, Review, or authorization;
- **Goal, Schedule, and Trigger**: preserve a bounded outcome and resume work based on time or an external fact changing.

These objects do not understand your business for you. Creating a relationship or Profile also does not grant credential, publishing, production, or external-commitment authority.

<a id="owner-role"></a>
## The Owner remains part of the Team

CodexLoom is not intended to make an Agent Team autonomous from its Owner.

The Owner still owns:

- business direction and success criteria;
- long-term Agent boundaries;
- facts and choices that require a Human;
- Review of important results;
- real authorization for credentials, production, publishing, payments, and external commitments;
- cross-domain conflicts that existing rules cannot resolve.

Agents can gradually take over routine information organization, continuation of related work, bounded routing, and follow-up. The Owner moves from manually connecting every step to governing direction, boundaries, and key decisions.

<a id="external-is-interface"></a>
## Feishu, Slack, and Parall are optional Interfaces

CodexLoom can bring a governed Agent identity into external Conversations such as Feishu, Slack, and Parall, with a per-Conversation purpose, role, trigger, and outbound boundary.

External Integration is not a prerequisite for a long-lived Agent or an Agent Team, and it is not the center of the product. A more accurate model is:

> External is a governed Interface between an internal long-lived Agent Team and existing Conversations.

You can establish one long-lived Agent inside CodexLoom, complete several rounds of real work, and only then decide whether to expose mature capabilities to external users or groups.

<a id="when-it-fits"></a>
## When CodexLoom is a good fit

CodexLoom is more useful when:

- you already use Codex repeatedly for real work;
- related tasks share history, standards, or accumulated judgment;
- several domains need distinct long-term owners;
- work crosses Agent boundaries and needs explicit ownership and evidence;
- you want less repeated explanation and manual forwarding without removing Human decisions.

If you have one explicit task, each input is independent, or the value comes mainly from reusing a fixed procedure, start with a one-time task, a direct Codex conversation, or a Skill. The next page explains which real work makes a good first Agent.

<a id="next-step"></a>
## Next step

If CodexLoom is already running, do not design a complete organization first. Choose one recurring, narrow, and reviewable real responsibility, then create your first long-lived Agent.
