---
page_id: external.feishu
locale: zh-CN
logical_path: /external/feishu/
title: 把 Agent 接入飞书或 Lark
nav_title: 飞书 / Lark
description: 创建飞书应用、绑定长期 Agent、配置群或私聊边界，并核验完整收发链路。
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
## 开始前

准备：

- 一个已经完成真实工作核验的长期 Agent；
- 有权创建企业自建应用的飞书或 Lark 管理入口；
- App ID 与 App Secret；
- 一个低风险测试群，或一位可用于测试私聊的成员；
- 明确的 purpose、role、guidance 与私聊策略。

一个飞书 App 身份只绑定一个 Agent。同一个 Agent 可以进入多个群，但每个群必须有独立 Conversation Membership。

<a id="create-app"></a>
## 在飞书创建应用

1. 创建企业自建应用并启用机器人；
2. 开启长连接事件订阅与消息收发所需权限；
3. 订阅消息接收事件；
4. 如需显示成员姓名，增加成员信息读取权限；没有该权限时仍可收发，但发送者可能只显示 Open ID；
5. 发布或安装应用，并把 Bot 加入测试群。

CodexLoom 使用长连接接收事件，不要求为 Bot 暴露公网域名或 webhook。只有发送能力的自定义群机器人 webhook，不能替代双向应用机器人。

<a id="add-integration"></a>
## 在 CodexLoom 添加 External integration

在 WebUI 打开 **External → Add integration → Feishu/Lark**：

1. 输入 App ID 和 App Secret；
2. 等待身份与连接检查通过；
3. 选择代表这个外部身份的长期 Agent；
4. 选择测试群，或先只启用私聊；
5. 为目标 Conversation 写 purpose、role 与 guidance；
6. 先保存为暂停状态，复核规则后再启用；
7. 确认 Connection 状态为 `connected`；`enabled`／`archived` 是独立状态。

当前 onboarding 把 App Secret 写入操作系统 Keychain，并让 Connection 只保存 opaque `credentialRef`。不要把 Secret 写入 Thread、文档、截图或普通配置文件；`managed:<credential-id>` 仍是 #42 的已接受方向，不是当前能力。

<a id="group-boundary"></a>
## 群消息边界

群消息需要已启用的 Conversation Membership，并按平台结构化 mention 判断是否真正 @ 当前 Bot。正文里手写名字或复制 `@` 文本不算 mention。

首次接入建议：

- `triggerPolicy=mention`；
- `replyPolicy=final_answer`；
- `outboundPolicy=reply_only`；
- guidance 明确不披露其他群、DM 或 Thread 的内容；
- 只允许一个测试群。

Gateway 收到可处理消息后会形成 Inbox；处理结束后再按最终 reply、no-reply 或 failed 状态清理平台反馈。不要把 reaction 本身当成业务完成证据。

<a id="dm-boundary"></a>
## 私聊访问策略

每个 Address 单独选择：

- `open`：任何人都能触发 Agent；
- `managed`：只有已配置联系人能触发，陌生人的第一条消息进入待授权，不直接投递给 Agent；
- `closed`：拒绝全部私聊。

首版优先使用 `managed`。批准联系人时同时确认稳定 conversation ID、actor ID、用途、角色、边界、触发和回复规则，避免另一个身份冒用已有私聊关系。

<a id="test"></a>
## 做一次完整测试

1. 在测试群中结构化 @ Bot，并提出一个低风险问题；
2. 在 CodexLoom 检查消息是否进入预期 Agent 的 Inbox；
3. 确认 Turn 使用正确 Membership version；
4. 检查 Outbox、provider result 与飞书中的实际回复位置；
5. 如需附件，只发送已去敏的小文件；
6. 再测试一条不符合触发规则的群消息，确认它不会进入 Agent。

只有正文或附件真实经过 Outbox 与 gateway 发到飞书，才能证明外发链路完成。页面显示成功或 Agent Turn 结束都不能替代平台回查。

<a id="send"></a>
## 回复消息与发送附件

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body "说明" \
  --file /absolute/path/to/image.png
```

图片会作为原生 image message，其他附件作为原生 file message。发送前检查收件人、Conversation、文件版本、敏感内容与实际授权。需要在同一个飞书 thread 中追加回复时，必须使用受治理 Membership，并提供对应 message ID 与 thread ID。

这是出站附件能力。群入站 image message 当前只保留并暴露 `image_key`，没有受管二进制下载给 Agent。

<a id="verify"></a>
## 状态检查

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom inbox AGENT_NAME --origin lark
./bin/loom outbox AGENT_NAME
```

Connection 断开时，先检查 Gateway、Connection/Address ID 与凭据。已拉群但没有候选时，检查 heartbeat 与 Bot 是否真实入群。消息被忽略时，检查 Membership enabled、mention、allow/block 与 trigger policy。Agent 已回复但平台没有消息时，检查 Outbox 与 provider error。

不要通过把普通 Hub 端口暴露到公网来修复飞书接入。长连接 Gateway 才是当前接收路径。
