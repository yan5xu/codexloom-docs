---
page_id: external.slack
locale: zh-CN
logical_path: /external/slack/
title: 把 Agent 接入 Slack
nav_title: Slack
description: 用 Socket Mode 连接 Slack App、绑定长期 Agent、配置 channel 或 DM 边界并核验收发。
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
## 开始前

准备：

- 一个已经完成真实工作核验的长期 Agent；
- 有权创建并安装 Slack App 的 Workspace；
- Bot User OAuth Token 与 App-Level Token；
- 一个低风险测试 channel；
- 明确的 purpose、role、guidance 与私聊策略。

一个 Slack App 身份只绑定一个 Agent。相同 Agent 可以进入多个 channel，也可以同时绑定其他平台身份，但必须处于兼容的信任域。

<a id="create-app"></a>
## 创建并安装 Slack App

1. 在 Slack App 管理页导入仓库中的 `gateway/slack-app-manifest.yaml`；
2. 安装或重新安装 App 到目标 Workspace，取得 Bot User OAuth Token；
3. 创建具有 `connections:write` scope 的 App-Level Token；
4. 确认 Socket Mode 已启用；
5. 把 Bot 邀请进测试 channel；私有 channel 必须显式邀请。

仓库当前的 Slack App manifest 不包含 `files:write`。如果要发送附件，需要在 Slack 手动补齐该 Bot scope，并重新安装 App 到 Workspace。以后每次增加 scope 也都要重新安装，旧 token 不会自动获得新权限。CodexLoom 使用 Socket Mode，不要求公网域名或 webhook。

<a id="add-integration"></a>
## 在 CodexLoom 添加 External integration

在 WebUI 打开 **External → Add integration → Slack**：

1. 输入 Bot token 与 App token；
2. 等待 Bot、Workspace、Socket Mode 与 scope 检查通过；
3. 选择代表这个 Slack 身份的长期 Agent；
4. 选择 Bot 已加入的测试 channel，或先建立仅私聊连接；
5. 写清 channel 的 purpose、Agent role 与 guidance；
6. 先复核 Membership，再显式启用；
7. 确认 Connection 为 `connected`；`enabled`／`archived` 是独立状态。

当前 onboarding 把 Token 写入操作系统 Keychain，Slack Gateway 仍会通过普通环境变量把 secret 交给 Node。Connection 只保存 opaque `credentialRef`；不要把 Token 写入 Thread、文档、截图、配置文件或进程参数。受管文件 backend 尚未进入 current main。

<a id="channel-boundary"></a>
## Channel 消息边界

Channel 必须有已启用的 Conversation Membership，消息还要结构化 @ Bot 才进入队列。默认回复进入原消息 thread；DM 不强制创建 thread。

首次接入建议使用 mention、`final_answer` 与 `reply_only`，只开放一个测试 channel。私聊先使用 `managed`，让陌生人的第一条消息停在待授权列表。

Gateway 可以添加和清理 `:eyes:` 等处理反馈；这只是处理状态提示，不证明答案正确、对方已读或业务完成。

<a id="test"></a>
## 做一次完整测试

1. 在测试 channel 中结构化 @ Bot；
2. 确认消息进入正确 Agent 的 Inbox；
3. 检查 Membership version、Turn 与最终回答；
4. 核对 Outbox、provider result 与 Slack thread 中的实际回复；
5. 测试一条未 @ Bot 的 channel 消息，确认它不触发；
6. 如需附件，用一个已去敏的小文件验证上传与 thread 位置。

正文与附件是分开的 provider 操作。发送附件前先确认 App 已具有 `files:write`；正文成功而附件失败时，不能把整条 Outbox 当作全部成功。

<a id="files"></a>
## 附件与主动发送

回复外部 Inbox：

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/to/reply.md \
  --file /absolute/path/to/report.pdf
```

主动发送需要已启用且 `outboundPolicy=proactive` 的 Membership，并使用稳定业务幂等键。不要直接调用 Slack API 绕过 Inbox/Outbox 审计。

Slack CLI 用于创建、安装或部署 Slack App，Slack MCP 是 Agent 的工具；两者都不替代 CodexLoom 的持续 Socket Mode 连接与 Connection/Address/Membership 模型。

<a id="verify"></a>
## 状态检查

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom inbox AGENT_NAME --origin slack
./bin/loom outbox AGENT_NAME
```

`disconnected` 时先看 Gateway 与 Connection/Address ID；`degraded` 时查看 last error，常见原因是 token、scope、Bot 未加入 channel 或平台限流。Channel 列表为空时，不要直接判断“没有 channel”，先确认 scope、重新安装 App，再重新检查。

不要通过暴露普通 Hub 端口来修复 Slack 接入。当前入站路径是受管 Socket Mode Gateway。
