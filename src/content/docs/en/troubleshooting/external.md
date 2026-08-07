---
page_id: troubleshooting.external
locale: en
logical_path: /troubleshooting/external/
title: An External message does not enter or its reply is not delivered
nav_title: External troubleshooting
description: Trace external-message problems across Connection, Address, Candidate, Membership, Inbox, Turn, Outbox, and provider.
nav_group: troubleshooting
nav_order: 36
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: troubleshooting.agent-runtime
next_page_id: reference.glossary
related_page_ids:
  - external.conversation-model
  - results.audit-work
---

<a id="path"></a>
## Find where the path stops

```text
Platform event → Gateway → Connection/Address → Candidate/Membership
→ Inbox → Agent Turn → Outbox → provider result → platform message
```

Inspect from left to right and find the first fact that is not true. Do not restart the Agent or send again merely because the platform has no visible reply.

<a id="status"></a>
## Connection is disconnected or degraded

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
```

- `disconnected`: inspect the managed Gateway process, heartbeat, Connection/Address IDs, and credentials;
- `degraded`: inspect last error; common causes include tokens, scopes, the Bot not being in the conversation, platform rate limits, or WebSocket/long-connection problems;
- after update or restart: confirm that Gateway and Hub use the same build and that the Connection returns to connected.

Do not paste a token into a Thread or bug report. Do not expose 4870 to bypass the Gateway.

<a id="candidate"></a>
## The Bot joined, but the Conversation is missing

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
```

`discover` shows recently reported provider Candidates. `list` shows configured Memberships. Confirm that the Bot or external identity really joined, inspect Gateway heartbeat and platform permissions, and check whether the Candidate became unavailable.

A Candidate is not authorization. After it appears, you still need to create, review, and enable a Membership.

<a id="inbound"></a>
## The platform has a message, but Inbox does not

Check:

- whether the Address is bound to the intended Agent;
- whether the Membership exists, is enabled, and has the expected version;
- whether a group message used a platform-structured mention or explicit dispatch;
- whether a DM satisfies open/managed/closed;
- whether both actor and conversation allow/block conditions are satisfied;
- whether the Feishu Bot, Slack App, or Parall external identity still has conversation access.

Typing `@name` is not a structured mention. An ordinary Parall message is not an explicit dispatch either.

<a id="handling"></a>
## Inbox exists, but the Agent did not complete a reply

Inspect Inbox response expectation, handling attempt, Membership version, Agent currentTurnId, Approval, Goal, Provider/model, and final Turn status.

A required message must end as reply, no-reply, defer, or failed; it cannot be silently acknowledged. If the Agent needs a Human decision, it should create the appropriate Needs You instead of leaving the external request waiting indefinitely.

Interrupting handling does not requeue the original message automatically. Use managed retry when needed and preserve the original causal chain.

<a id="outbound"></a>
## The Agent replied, but no platform message appears

```sh
./bin/loom inbox AGENT_NAME --origin lark
./bin/loom inbox AGENT_NAME --origin slack
./bin/loom inbox AGENT_NAME --origin parall
./bin/loom outbox AGENT_NAME
```

Check whether an Outbox exists, whether it used `reply-to` or a proactive Membership, whether outbound policy permits the action, whether the target Conversation/thread is correct, and what provider result or error was returned.

A successful body with a failed attachment is not complete success. Slack attachments require `files:write` and App reinstallation. A Feishu thread follow-up needs both message ID and thread ID. Parall sends do not use the read-only `loom prll` commands.

<a id="duplicates"></a>
## Duplicate messages or sends

Check whether a legacy and managed Gateway are both running, whether send was clicked repeatedly, whether proactive messages used a stable idempotency key, and whether a retry followed an unknown provider outcome that may actually have succeeded.

Loom uses leases and attempt fencing for managed claims. If a provider has no native idempotency, however, an unknowable upstream success can still duplicate. Do not retry blindly before inspecting current provider state.

<a id="platform"></a>
## Platform-specific checks

- **Feishu/Lark**: the app is published/installed, Bot and message-event permissions, long connection, Bot group membership, and structured mention;
- **Slack**: Socket Mode, Bot/App tokens, scopes, reinstallation, Bot channel membership, private-channel invitation, and thread;
- **Parall**: stable external Agent ID, Agent key, Gateway, Candidate, dispatch, reading/ack, and thread context; an Owner key is only for administration and is not an ordinary online prerequisite.

A platform reaction, reading, ack, or provider receipt proves only the corresponding stage. It does not prove the answer is correct or the recipient read it.

<a id="evidence"></a>
## Submit minimum safe evidence

Provide Connection ID, Address ID, Membership ID/version, Inbox/Outbox ID, Agent/Turn ID, stable platform Conversation/thread IDs, time, a redacted last error, and expected versus actual behavior.

Remove tokens, App Secrets, Agent keys, private message content, member identities, and unrelated Conversations. Rotate potentially leaked credentials before continuing troubleshooting.

<a id="live-observation"></a>
## Current deployment observation

As of `2026-08-07T04:06:36Z` (Asia/Shanghai `2026-08-07 12:06:36+08:00`), this deployment was running bf7c201: enabled Lark, Slack, and Parall Connections were `disconnected` with `connector command stream closed`; GitHub Connections were `connected`, and #41 and #42 remained OPEN. Repeated launchd starts do not prove provider delivery is usable. This is a time-anchored observation of this deployment, not behavior inherent to bf7c201. Re-read it before content freeze and production publication, and update or remove this block if #42 has merged, is running, or the Gateways have recovered.

The current backend remains `env:`/`keychain:`. Do not treat restart or kickstart as guaranteed recovery, bypass the managed path, or ask users to re-enter secrets by default. `managed:<credential-id>` remains an unshipped #42 direction.
