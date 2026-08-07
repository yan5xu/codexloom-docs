---
page_id: external.parall
locale: en
logical_path: /external/parall/
title: Connect an Agent to Parall
nav_title: Parall
description: Import or configure a stable Parall external identity, create governed Conversation Memberships, and verify dispatch, replies, and context.
nav_group: external
nav_order: 30
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.slack
next_page_id: operations.security-and-remote
related_page_ids:
  - troubleshooting.external
---

<a id="identity"></a>
## Distinguish the Agent key from the Owner key

A Parall external Agent uses its own Agent key to send and receive messages, maintain the WebSocket, and read Conversations it has already joined. This ordinary runtime path does not require Owner authority.

The Owner key is optional administrative authority. It is needed only to create or rename an external Agent, create an Agent key, or proactively add an identity to a Conversation it has not joined. Do not add Owner credentials merely to let an existing external identity send and receive normally.

Neither key belongs in a Thread, document, ordinary configuration, service file, or process argument.

<a id="import"></a>
## Import an existing external identity

If the external Agent was created by the official Parall CLI and its one-time Agent key is in a `0600` file owned by the current user:

```sh
./bin/loom integration import parall \
  --agent AGENT_NAME \
  --org-id org_YOUR_ORG \
  --external-agent-id usr_YOUR_AGENT \
  --agent-key-file /absolute/path/to/parall-agent.key
```

Import verifies the stable identity and WebSocket, creates or reuses a Connection and Address, and installs the managed Gateway. The command does not delete the source key file. Remove the temporary key file safely only after the Connection reports connected.

Credentials should be transmitted only over local loopback or HTTPS. If import fails, inspect current state first instead of repeatedly overwriting credentials or manually creating duplicate identities.

<a id="conversation"></a>
## A joined group first becomes a Candidate

The Gateway discovers groups the external identity has joined. A new group first enters the Conversation Candidate directory and does not trigger the Agent automatically.

The Owner creates a Membership by adding purpose, role, and guidance, keeps it paused for Review, and enables it afterward. When the external identity leaves a group, its Candidate can become unavailable, but historical Memberships and audit records do not disappear automatically.

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom conversation get MEMBERSHIP_ID
```

DM contacts are approved and given boundaries individually after their first message arrives; you do not need to pre-create a Membership for every possible contact.

<a id="dispatch"></a>
## Parall keeps its own dispatch and acknowledgment semantics

Parall explicit dispatch, reading, and ack are mapped by its provider adapter. They do not use Slack or Feishu reaction rules.

When the Hub begins handling a dispatch, the Gateway reports reading. It reports ack after the corresponding Inbox work completes and returns the final reply through the Outbox. A state transition proves only that the handling path reached that stage, not that the business result is correct.

A dispatch inside a thread includes bounded thread context. The context may be truncated or unavailable after a provider read failure. When a missing-context marker appears, explicitly reread or ask the user for the missing information instead of assuming the context is complete.

<a id="read-context"></a>
## Use governed reads when more context is needed

```sh
./bin/loom prll chats list --address ADDRESS_ID
./bin/loom prll chats get CHAT_ID --address ADDRESS_ID
./bin/loom prll chats members list CHAT_ID --address ADDRESS_ID
./bin/loom prll messages list CHAT_ID --address ADDRESS_ID --thread-root-id MESSAGE_ID
./bin/loom prll messages get MESSAGE_ID --address ADDRESS_ID
./bin/loom prll messages replies MESSAGE_ID --address ADDRESS_ID
```

`--address` identifies the external identity used for this operation. The Hub validates the Address and Connection, and the Gateway executes only currently allowed read-only provider operations.

Sending messages or mutating platform state is not part of the `loom prll` read commands. Continue to use `loom integration send` or the Integration management path.

<a id="test"></a>
## Run an end-to-end test

1. Confirm that the imported Connection is connected and the Address points to the intended Agent;
2. choose one low-risk test group and create a paused Membership;
3. review purpose, role, guidance, and trigger/reply/outbound rules, then enable it;
4. send one explicit dispatch from Parall;
5. inspect Candidate/Membership, Inbox, Turn, Outbox, and provider result;
6. inspect reading/ack, final reply position, and thread context;
7. send one ordinary message that should not trigger and confirm it is not delivered.

A provider receipt, reading, or ack cannot replace content Review, real authorization, and business acceptance.

<a id="verify"></a>
## Check status

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom inbox AGENT_NAME --origin parall
./bin/loom outbox AGENT_NAME
```

If a joined group has no Candidate, inspect Gateway heartbeat and whether the external identity is still a member. If a message does not enter the Agent, inspect Membership enabled, dispatch, allow/block, and trigger policy. If a reply does not appear in Parall, inspect the Outbox, Gateway, and provider error.

Do not call the Parall API directly, give the Agent key to an Agent or write it into configuration, or expose the ordinary Hub port to bypass the Connector.

<a id="boundaries"></a>
## Current boundaries

- Display-name changes do not replace stable external identity checks;
- the Owner key does not decide whether an existing external identity is online;
- a Candidate is not authorization, and a Membership is not an ACL;
- governed reads cover only the currently allowlisted Parall chats/messages read operations;
- the binding among one external identity, one Address, and one long-lived Agent must remain traceable;
- use different Agents for different organizations or privacy domains instead of relying only on allowlists.

Current onboarding writes the Parall key to Keychain, while the Gateway still passes the secret to Node through ordinary environment variables; the Connection stores only an opaque `credentialRef`. The `managed:<credential-id>` file backend is an accepted #42 direction, not current main. Connection state uses only `disconnected | connecting | connected | degraded`; `enabled` and `archived` are separate.
