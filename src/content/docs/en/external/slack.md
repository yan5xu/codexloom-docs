---
page_id: external.slack
locale: en
logical_path: /external/slack/
title: Connect an Agent to Slack
nav_title: Slack
description: Connect a Slack App through Socket Mode, bind a long-lived Agent, configure channel or DM boundaries, and verify messaging.
nav_group: external
nav_order: 29
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.feishu
next_page_id: external.parall
related_page_ids:
  - troubleshooting.external
---

<a id="before"></a>
## Before you begin

Prepare:

- a long-lived Agent that has already passed real-work verification;
- a Workspace where you can create and install a Slack App;
- a Bot User OAuth Token and App-Level Token;
- one low-risk test channel;
- clear purpose, role, guidance, and DM policy.

One Slack App identity binds to one Agent. The same Agent can enter multiple channels and can also bind identities on other platforms, but they must share a compatible trust domain.

<a id="create-app"></a>
## Create and install the Slack App

1. Import `gateway/slack-app-manifest.yaml` from the repository in Slack App management;
2. install or reinstall the App in the target Workspace and obtain its Bot User OAuth Token;
3. create an App-Level Token with the `connections:write` scope;
4. confirm that Socket Mode is enabled;
5. invite the Bot to the test channel; private channels require an explicit invitation.

The current repository manifest does not include `files:write`. To send attachments, add that Bot scope manually in Slack and reinstall the App in the Workspace. Reinstall after every later scope addition as well; an old token does not gain new permissions automatically. CodexLoom uses Socket Mode and does not require a public domain or webhook.

<a id="add-integration"></a>
## Add the External integration in CodexLoom

In the WebUI, open **External → Add integration → Slack**:

1. Enter the Bot token and App token;
2. wait for Bot, Workspace, Socket Mode, and scope checks to pass;
3. select the long-lived Agent represented by this Slack identity;
4. select a test channel the Bot has joined, or create a DM-only connection first;
5. state the channel purpose, Agent role, and guidance;
6. review the Membership before explicitly enabling it;
7. confirm that the Connection is `connected`; `enabled` and `archived` are separate states.

Current onboarding writes the tokens to the operating-system Keychain; the Slack Gateway still passes the secret to Node through ordinary environment variables. The Connection stores only an opaque `credentialRef`. Do not place tokens in Threads, documents, screenshots, configuration files, or process arguments. The managed-file backend is not in current main.

<a id="channel-boundary"></a>
## Channel-message boundaries

The channel needs an enabled Conversation Membership, and a message must structurally mention the Bot before it enters the queue. Replies enter the original message thread by default; DMs do not require a thread.

For the first integration, use mention, `final_answer`, and `reply_only`, and expose only one test channel. Start DMs with `managed` so a stranger's first message stays in the access-approval list.

The Gateway may add and remove processing feedback such as `:eyes:`. This is only a handling-state signal. It does not prove the answer is correct, the recipient read it, or the business task completed.

<a id="test"></a>
## Run an end-to-end test

1. Structurally mention the Bot in the test channel;
2. confirm that the message enters the correct Agent's Inbox;
3. inspect the Membership version, Turn, and final answer;
4. inspect the Outbox, provider result, and actual reply in the Slack thread;
5. send a channel message without mentioning the Bot and confirm it does not trigger;
6. if attachments are needed, use one small redacted file to verify upload and thread position.

Body and attachments are separate provider operations. Confirm that the App has `files:write` before attaching a file. If the body succeeds and the attachment fails, the entire Outbox has not fully succeeded.

<a id="files"></a>
## Attachments and proactive sends

Reply to an external Inbox:

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/to/reply.md \
  --file /absolute/path/to/report.pdf
```

A proactive send requires an enabled Membership with `outboundPolicy=proactive` and a stable business idempotency key. Do not call the Slack API directly to bypass Inbox/Outbox audit.

Slack CLI creates, installs, or deploys a Slack App, while Slack MCP is an Agent tool. Neither replaces CodexLoom's persistent Socket Mode connection or its Connection/Address/Membership model.

<a id="verify"></a>
## Check status

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom inbox AGENT_NAME --origin slack
./bin/loom outbox AGENT_NAME
```

For `disconnected`, inspect the Gateway and Connection/Address IDs. For `degraded`, inspect last error; common causes include tokens, scopes, the Bot not being in the channel, and platform rate limits. If the channel list is empty, do not conclude that there are no channels. Confirm scopes, reinstall the App, and check again.

Do not expose the ordinary Hub port to fix a Slack integration. The current inbound path is the managed Socket Mode Gateway.
