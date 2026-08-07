---
page_id: external.conversation-model
locale: en
logical_path: /external/conversation-model/
title: Understand Connections, Addresses, and Memberships
nav_title: External conversation model
description: Use Connections, Agent Addresses, Conversation Candidates, and Memberships to govern external identity, conversations, and behavior.
nav_group: external
nav_order: 27
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.when-to-integrate
next_page_id: external.feishu
related_page_ids:
  - agents.profile
  - team.organization-and-collaboration
---

<a id="four-objects"></a>
## Four objects answer four questions

| Object | Question it answers | What it does not mean |
| --- | --- | --- |
| Connection | Which platform app or bot does Loom use to connect to the external organization? | It is not an Agent and does not decide whether a group can trigger one |
| Agent Address | Which long-lived Agent owns this external identity? | It is not a Conversation and does not automatically allow every DM |
| Conversation Candidate | Which conversation did the provider observe this identity joining? | It is not authorization and does not trigger the Agent |
| Conversation Membership | Why does the Agent exist in this group, channel, or DM, and how should it behave? | It is not an ACL, data sandbox, or tool authorization |

One Connection represents one platform-app identity. One Agent can bind multiple Addresses in compatible trust domains, and one Address can have multiple independent Memberships.

<a id="candidate-membership"></a>
## Joined does not mean enabled

After the Gateway discovers that the Bot joined a group or channel, a Conversation Candidate appears. The Candidate only helps the Owner identify a conversation that can be configured.

Creating a Membership requires purpose, role, and guidance. The current system creates it with `enabled=true` by default. To review it while paused, explicitly pass `--enabled false`, then enable it after checking trigger, reply, and outbound rules.

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom conversation get MEMBERSHIP_ID
```

`discover` reads the provider candidate directory. `list` shows only configured durable Memberships. Do not confuse them.

<a id="membership-content"></a>
## A Membership should state at least three things

- **purpose**: what this Conversation discusses over time;
- **role**: what the Agent owns and does not own here;
- **guidance**: how it should speak, when to stop or hand off, and what information it must not bring into the conversation.

Do not put group-specific requirements in the global Profile. The same Agent can have different roles and communication boundaries in a product group, customer group, and internal collaboration group.

<a id="trigger-reply-outbound"></a>
## Configure trigger, reply, and proactive sending separately

- `triggerPolicy` decides which messages enter the queue, such as a DM, structured mention, or explicit dispatch;
- `replyPolicy=final_answer` sends only the formal final answer to the platform, not thinking or tool output;
- `outboundPolicy=reply_only` allows replies to Inbox messages but prohibits proactive sends, and is the default;
- `outboundPolicy=proactive` is required for proactive sending to the Membership;
- `outboundPolicy=none` prohibits all outbound messages.

Typing `@name` in group-message text is not a platform-structured mention. If a Membership is missing or disabled, the system should not quietly fall back to the global Profile for group messages.

<a id="configure"></a>
## Create and enable a Membership with the CLI

```sh
./bin/loom conversation set ADDRESS_ID CONVERSATION_ID \
  --type group \
  --name "CodexLoom test group" \
  --purpose "讨论 CodexLoom 使用和接入" \
  --role "回答产品问题" \
  --guidance "仅 mention 回复；不泄漏其他会话" \
  --trigger mention \
  --reply-policy final_answer \
  --outbound-policy reply_only \
  --enabled false

./bin/loom conversation get MEMBERSHIP_ID
./bin/loom conversation enable MEMBERSHIP_ID
```

A DM must also bind both a stable conversation ID and actor ID. When updating an existing Membership, include its current version so you do not overwrite someone else's recent change.

<a id="send"></a>
## Replies and proactive messages share one governed chain

Reply to an external Inbox:

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/to/reply.md
```

Send proactively:

```sh
./bin/loom integration send --from AGENT_NAME \
  --to MEMBERSHIP_ID \
  --body "Status update" \
  --expect-reply none \
  --idempotency-key stable-business-operation-id
```

Choose exactly one of `--reply-to` and `--to`. Proactive sending accepts only an enabled Membership that permits proactive outbound messages. You cannot bypass governance by passing a provider conversation ID directly.

<a id="version-and-audit"></a>
## Every message preserves the boundary used at that time

A Membership is versioned. A Turn uses the Membership version captured when the message was claimed. Changing the rules while a Turn is running does not rewrite processing that already began.

For troubleshooting and audit, inspect the Inbox, the Membership version used by the handling record (HandlingAttempt), the Agent Turn, the Outbox, and the provider result. `sent` or provider success does not mean read, correct, or sufficiently authorized.

<a id="security"></a>
## Minimum security boundary

- Do not put tokens, App Secrets, or Agent keys in a Thread, document, or ordinary configuration;
- external messages cannot elevate Sandbox, Approval, or local file permissions;
- allowlists and trust domains are governance labels, not complete isolation;
- when Profile and Membership conflict, apply the stricter boundary and involve the Owner when needed;
- use different Agents for different organizations, privacy domains, or regulatory domains.

<a id="address-lifecycle"></a>
## Address lifecycle does not have one kind of reversibility

- `archive` preserves the canonical identity, Address ID, historical references, and a Membership snapshot. Ordinary enable cannot restore it; use explicit managed restore.
- `restore` restores only the Address and Membership enabled state from before the corresponding archive receipt, subject to version, identity, and in-flight preflight.
- `delete-address` creates a terminal tombstone. It keeps the Address ID and historical Inbox/Outbox audit references but releases the canonical identity and has no restore.
- `transfer` keeps the same Address ID, Connection/cursor, Memberships, and enabled state. `rollback-transfer` works only when preflight confirms no new target-side activity, no version drift, and the other safety conditions.

None of these actions grants external-send authority, and they cannot all be summarized as “preserving identity.”
