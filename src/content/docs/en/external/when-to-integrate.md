---
page_id: external.when-to-integrate
locale: en
logical_path: /external/when-to-integrate/
title: When to put an Agent on an external platform
nav_title: When to integrate
description: Decide whether a long-term responsibility should enter Feishu, Slack, or Parall, and define identity, conversation, data, and outbound boundaries first.
nav_group: external
nav_order: 26
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: observe.overview
next_page_id: external.conversation-model
related_page_ids:
  - team.owner-role
  - agents.workspace-and-runtime
---

<a id="external-is-interface"></a>
## External is an Agent interface, not a new Agent

After you connect Feishu, Slack, or Parall, the same long-lived Agent still performs the work. It keeps the same stable identity, Domain, Profile, and primary Thread. The external platform adds only another message entry and reply exit.

Do not automatically create a new Agent because there is another group. Do not treat a platform account, Bot name, or individual group as the Agent itself.

<a id="when-worth-it"></a>
## When integration is worthwhile

Integration is usually valuable when all of the following are true:

- the same class of people repeatedly asks related questions in a fixed group, channel, or DM;
- those requests clearly belong to one long-lived Agent's Domain;
- the Agent can answer, collect, hand off, or follow up within stable boundaries;
- requesters need replies in their existing work platform instead of opening CodexLoom each time;
- the Owner is willing to maintain the platform app, Memberships, credentials, and exception handling.

Do not integrate yet if this is only a one-time announcement or demo, or if requests cross incompatible privacy or trust boundaries.

<a id="four-questions"></a>
## Answer four questions before connecting

1. **Who is speaking**: which long-lived Agent uses this external Bot/App identity?
2. **Where does it work**: which groups, channels, or DMs are allowed?
3. **Why is it there**: what purpose, role, and behavioral boundaries apply in each Conversation?
4. **What can it do**: when does it trigger, must it reply, may it send proactively, and may it attach files?

If these questions do not have clear answers, do not enable message delivery just because “the Bot joined the group.”

<a id="trust-boundary"></a>
## Use different Agents for different trust domains

A Conversation Membership can constrain a conversation's purpose, triggers, and reply behavior, but it is not a data sandbox, ACL, or local file-permission system. The same Agent's primary Thread retains long-term history.

Internal groups, public communities, customer groups, and regulated data should not share one high-authority Agent. When privacy, organization, or regulatory boundaries differ, use separate Agents, working directories, and Runtime boundaries.

An external message also cannot elevate Sandbox, Approval, credentials, or publishing authority. Relationships and Memberships provide context; they do not grant the real action automatically.

<a id="minimum-rollout"></a>
## Minimum rollout sequence

1. Let the Agent complete two or three rounds of real work inside CodexLoom first;
2. create and verify the Bot/App on the platform;
3. bind one Agent Address;
4. create a Membership for only one test group or channel;
5. start with mention triggers, `reply_only` outbound behavior, and minimum permissions;
6. use one low-risk message to verify Inbox → Agent Turn → Outbox → provider;
7. inspect content, boundaries, identity, and destination before expanding.

Do not start by enabling every group, opening every DM, or allowing proactive messages.

<a id="success"></a>
## Evidence that the integration works

Confirm at least that:

- the exact Connection state is `connected`, the Address is bound to the intended Agent, and `enabled`/`archived` is checked separately;
- the target Conversation has an enabled Membership at the expected version;
- a test message that matches the trigger rule enters the correct Inbox;
- the Agent handles it in the expected Thread;
- the Outbox sends from the correct external identity to the correct Conversation;
- the provider returns a send result;
- the reply content, thread position, and attachments match expectations.

A provider receipt proves only that the platform returned a send result. It does not prove that someone read the message, the answer is correct, or the business action was authorized.

<a id="next"></a>
## Next step

Understand the roles of Connection, Address, Candidate, and Membership before configuring Feishu, Slack, or Parall.

The current External messaging adapters are Feishu/Lark, Slack, and Parall; there is no Microsoft Teams messaging adapter yet. GitHub is a separate delivered Trigger provider and does not disappear because the messaging-adapter list has three entries. Use **External → Add integration** for WebUI navigation and user actions; the domain model and CLI/API still use Integration, Connection, Address, and Conversation Membership.
