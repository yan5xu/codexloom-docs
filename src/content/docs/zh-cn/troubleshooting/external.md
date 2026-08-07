---
page_id: troubleshooting.external
locale: zh-CN
logical_path: /troubleshooting/external/
title: External 消息没有进入或回复没有送达
nav_title: External 排障
description: 沿 Connection、Address、Candidate、Membership、Inbox、Turn、Outbox 与 provider 逐层定位外部消息问题。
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
## 先找到链路停在哪一步

```text
平台事件 → Gateway → Connection/Address → Candidate/Membership
→ Inbox → Agent Turn → Outbox → provider result → 平台消息
```

从左到右检查，找到第一个没有成立的事实。不要因为平台没有看到回复，就直接重启 Agent 或重复发送。

<a id="status"></a>
## Connection disconnected 或 degraded

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
```

- `disconnected`：检查 managed Gateway 进程、heartbeat、Connection/Address ID 与凭据；
- `degraded`：查看 last error，常见原因是 token、scope、Bot 未加入会话、平台限流或 WebSocket/长连接异常；
- 更新或重启后：确认 Gateway 与 Hub 使用同一次 build，并重新恢复 connected。

不要把 token 贴进 Thread 或 Bug 报告。不要通过暴露 4870 绕过 Gateway。

<a id="candidate"></a>
## Bot 已入群，但找不到 Conversation

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
```

`discover` 看 provider 最近上报的 Candidate，`list` 看已配置 Membership。先检查 Bot/外部身份是否真实加入、Gateway heartbeat、平台权限，以及 Candidate 是否已变为 unavailable。

Candidate 不是授权。看到候选后仍要创建、Review 并启用 Membership。

<a id="inbound"></a>
## 平台有消息，但 Inbox 没有

检查：

- Address 是否绑定预期 Agent；
- Membership 是否存在、enabled 且 version 正确；
- 群消息是否使用平台结构化 mention 或明确 dispatch；
- DM 是否符合 open/managed/closed；
- actor 与 conversation allow/block 是否同时满足；
- 飞书 Bot、Slack App 或 Parall 外部身份是否仍有会话访问权限。

手写 `@名字` 不等于结构化 mention。Parall 普通消息也不等于明确 dispatch。

<a id="handling"></a>
## Inbox 有了，但 Agent 没有完成回复

检查 Inbox response expectation、handling attempt、Membership version、Agent currentTurnId、Approval、Goal、Provider/model 与最终 Turn 状态。

required 消息必须明确 reply、no-reply、defer 或 failed，不能静默 ack。Agent 如果需要 Human 决定，应创建正确的 Needs You，而不是让外部请求无限等待。

中断 handling 后不会自动重排原消息；需要重试时使用受管 retry 并保留原因果链。

<a id="outbound"></a>
## Agent 回复了，但平台没有消息

```sh
./bin/loom inbox AGENT_NAME --origin lark
./bin/loom inbox AGENT_NAME --origin slack
./bin/loom inbox AGENT_NAME --origin parall
./bin/loom outbox AGENT_NAME
```

检查是否创建了 Outbox、使用 `reply-to` 还是 proactive Membership、outbound policy 是否允许、目标 Conversation/thread 是否正确，以及 provider result/error。

正文成功、附件失败不能算全部成功。Slack 附件需要 `files:write` 并重新安装 App；飞书 thread 追加需要 message ID 与 thread ID；Parall 发送不走只读 `loom prll` 命令。

<a id="duplicates"></a>
## 重复消息或重复外发

检查是否同时运行旧 Gateway 与 managed Gateway、是否重复点击发送、主动消息是否使用稳定 idempotency key，以及 provider 是否在“实际成功但回执未知”后被 retry。

Loom 会对受管 claim 使用 lease 与 attempt fencing，但 provider 没有原生幂等时，未知上游成功仍可能产生重复。不要在确认 provider 当前状态前盲目 retry。

<a id="platform"></a>
## 平台特有检查

- **飞书/Lark**：应用已发布/安装、机器人与消息事件权限、长连接、Bot 已入群、结构化 mention；
- **Slack**：Socket Mode、Bot/App token、scope、重新安装、Bot 已加入 channel、私有 channel 邀请、thread；
- **Parall**：稳定外部 Agent ID、Agent key、Gateway、Candidate、dispatch、reading/ack 与 thread context；Owner key 只用于管理，不是日常在线前提。

平台 reaction、reading、ack 或 provider receipt 只证明对应阶段，不证明答案正确或对方已读。

<a id="evidence"></a>
## 提交最小安全证据

提供 Connection ID、Address ID、Membership ID/version、Inbox/Outbox ID、Agent/Turn ID、平台 Conversation/thread 的稳定 ID、时间、去敏 last error 与期望/实际结果。

移除 token、App Secret、Agent key、消息私密正文、成员身份和无关 Conversation。凭据可能泄漏时先轮换，再继续排障。

<a id="live-observation"></a>
## 当前部署实例观察

截至 `2026-08-07T04:06:36Z`（Asia/Shanghai `2026-08-07 12:06:36+08:00`），本部署实例运行 bf7c201：enabled Lark／Slack／Parall Connections 为 `disconnected`，lastError 为 `connector command stream closed`；GitHub Connections 为 `connected`，#41 与 #42 仍 OPEN。launchd 的反复拉起不等于 provider delivery 可用。这是该实例在 observed_at 时的 live observation，不是 bf7c201 的版本固有行为；内容冻结和生产发布前都必须再回读，若 #42 已合入、运行或 Gateway 已恢复，就更新或移除本段。

当前 backend 仍是 `env:`／`keychain:`。不要把 restart／kickstart 当作必然恢复，也不要建议绕过受管路径或默认要求重新输入 secret；`managed:<credential-id>` 仍是尚未生效的 #42 方向。
