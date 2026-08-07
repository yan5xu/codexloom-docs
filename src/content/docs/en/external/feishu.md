---
page_id: external.feishu
locale: en
logical_path: /external/feishu/
title: Connect an Agent to Feishu or Lark
nav_title: Feishu / Lark
description: Create a Feishu app, bind a long-lived Agent, configure group or DM boundaries, and verify the complete message path.
nav_group: external
nav_order: 28
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.conversation-model
next_page_id: external.slack
related_page_ids:
  - troubleshooting.external
---

<a id="before"></a>
## Before you begin

Prepare:

- a long-lived Agent that has already passed real-work verification;
- access to create an enterprise custom app in Feishu or Lark;
- an App ID and App Secret;
- one low-risk test group or a member who can test DMs;
- clear purpose, role, guidance, and DM policy.

One Feishu App identity binds to one Agent. The same Agent can enter multiple groups, but every group must have an independent Conversation Membership.

<a id="create-app"></a>
## Create the app in Feishu

1. Create an enterprise custom app and enable its Bot;
2. enable long-connection event subscriptions and the permissions needed to send and receive messages;
3. subscribe to message-receive events;
4. to display member names, add permission to read member information; messages still work without it, but senders may appear only as Open IDs;
5. publish or install the app, then add the Bot to the test group.

CodexLoom receives events through a long connection, so the Bot does not need a public domain or webhook. A custom group-bot webhook with send-only capability cannot replace a bidirectional application Bot.

<a id="add-integration"></a>
## Add the External integration in CodexLoom

In the WebUI, open **External → Add integration → Feishu/Lark**:

1. Enter the App ID and App Secret;
2. wait for identity and connection checks to pass;
3. select the long-lived Agent represented by this external identity;
4. select the test group or enable only DMs first;
5. write purpose, role, and guidance for the target Conversation;
6. save it paused first, then enable it after reviewing the rules;
7. confirm that the Connection is `connected`; `enabled` and `archived` are separate states.

Current onboarding writes the App Secret to the operating-system Keychain and stores only an opaque `credentialRef` on the Connection. Do not place the Secret in a Thread, document, screenshot, or ordinary configuration file. `managed:<credential-id>` is an accepted #42 direction, not a current capability.

<a id="group-boundary"></a>
## Group-message boundaries

A group needs an enabled Conversation Membership, and the platform must report a structured mention of the current Bot. Typing its name or copying `@` text into the body is not a mention.

For the first integration, use:

- `triggerPolicy=mention`;
- `replyPolicy=final_answer`;
- `outboundPolicy=reply_only`;
- guidance that prohibits disclosing content from other groups, DMs, or Threads;
- only one test group.

After the Gateway receives a processable message, it creates an Inbox. It cleans up platform feedback only after a final reply, no-reply, or failed handling result. Do not treat a reaction itself as business-completion evidence.

<a id="dm-boundary"></a>
## DM access policy

Choose separately for each Address:

- `open`: anyone can trigger the Agent;
- `managed`: only configured contacts can trigger it; a stranger's first message waits for access approval and is not delivered to the Agent;
- `closed`: reject every DM.

Prefer `managed` for the first release. When approving a contact, confirm the stable conversation ID, actor ID, purpose, role, boundaries, trigger, and reply rules together so another identity cannot reuse an existing DM relationship.

<a id="test"></a>
## Run an end-to-end test

1. Structurally mention the Bot in the test group and ask one low-risk question;
2. confirm in CodexLoom that the message entered the expected Agent's Inbox;
3. confirm that the Turn used the correct Membership version;
4. inspect the Outbox, provider result, and actual reply position in Feishu;
5. if testing an attachment, send only a small redacted file;
6. send one group message that does not match the trigger and confirm it does not enter the Agent.

Only body or attachment data that actually passes through the Outbox and Gateway to Feishu proves completion of the outbound path. A success badge or completed Agent Turn cannot replace checking the platform.

<a id="send"></a>
## Reply and send an attachment

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body "说明" \
  --file /absolute/path/to/image.png
```

Images are sent as native image messages and other attachments as native file messages. Before sending, check the recipient, Conversation, file version, sensitive content, and actual authorization. To add a reply to an existing Feishu thread, use a governed Membership and provide the corresponding message ID and thread ID.

That is an outbound attachment capability. For inbound group image messages, the current path retains and exposes only the `image_key`; it does not provide the Agent with a governed binary download.

<a id="verify"></a>
## Check status

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom inbox AGENT_NAME --origin lark
./bin/loom outbox AGENT_NAME
```

For a disconnected Connection, inspect the Gateway, Connection/Address IDs, and credentials. If the Bot joined a group but there is no Candidate, inspect heartbeat and actual group membership. For an ignored message, inspect Membership enabled, mention, allow/block, and trigger policy. If the Agent replied but no message appeared on the platform, inspect the Outbox and provider error.

Do not expose the ordinary Hub port to the internet to fix a Feishu integration. The long-connection Gateway is the current receive path.
