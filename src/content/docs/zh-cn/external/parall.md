---
page_id: external.parall
locale: zh-CN
logical_path: /external/parall/
title: 把 Agent 接入 Parall
nav_title: Parall
description: 导入或配置稳定的 Parall 外部身份，建立受治理的 Conversation Membership，并核验 dispatch、回复与上下文。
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
## 先区分 Agent key 与 Owner key

Parall 外部 Agent 使用自己的 Agent key 收发消息、保持 WebSocket，并读取自己已经加入的 Conversation。这条日常运行路径不需要 Owner 权限。

Owner key 是可选的管理能力，只在需要创建或改名外部 Agent、创建 Agent key，或主动把尚未入群的身份加入 Conversation 时使用。不要因为已有外部身份需要正常收发，就给 Gateway 增加 Owner 凭据。

两个 key 都不应写进 Thread、文档、普通配置、服务文件或进程参数。

<a id="import"></a>
## 导入已有外部身份

如果外部 Agent 已由正式 Parall CLI 创建，并且一次性 Agent key 存在于当前用户拥有的 `0600` 文件中：

```sh
./bin/loom integration import parall \
  --agent AGENT_NAME \
  --org-id org_YOUR_ORG \
  --external-agent-id usr_YOUR_AGENT \
  --agent-key-file /absolute/path/to/parall-agent.key
```

导入会核验稳定身份和 WebSocket，创建或复用 Connection/Address，并安装受管 Gateway。命令不会删除源 key 文件；确认 Connection 已 connected 后，再安全移除临时 key 文件。

凭据只应通过本机 loopback 或 HTTPS 传输。导入失败时先检查当前状态，不要反复覆盖凭据或手工创建重复身份。

<a id="conversation"></a>
## 已加入的群先成为 Candidate

Gateway 会发现外部身份已经加入的群。新群先进入 Conversation Candidate 目录，不会自动触发 Agent。

Owner 为候选群填写 purpose、role 与 guidance 后创建 Membership，先保持 paused，Review 后再启用。外部身份离开群时，Candidate 可以变为 unavailable，但历史 Membership 与审计记录不会自动消失。

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom conversation get MEMBERSHIP_ID
```

DM 在首次收到联系人消息后按人审批和配置边界，不需要提前为所有联系人建立 Membership。

<a id="dispatch"></a>
## Parall 保留自己的 dispatch 与确认语义

Parall 的显式 dispatch、reading 与 ack 由 provider adapter 映射，不套用 Slack 或飞书的 reaction 规则。

当 Hub 开始处理 dispatch 时，Gateway 报告 reading；对应 Inbox 工作完成后再 ack，并通过 Outbox 返回最终回复。状态变化只证明处理链路走到相应阶段，不证明业务结果正确。

位于 thread 中的 dispatch 会带入有界的 thread context。上下文可能被裁剪，也可能因 provider 读取失败而不可用；看到缺失标记时，应明确重新读取或向用户补问，不要假定上下文完整。

<a id="read-context"></a>
## 需要更多上下文时使用受管读取

```sh
./bin/loom prll chats list --address ADDRESS_ID
./bin/loom prll chats get CHAT_ID --address ADDRESS_ID
./bin/loom prll chats members list CHAT_ID --address ADDRESS_ID
./bin/loom prll messages list CHAT_ID --address ADDRESS_ID --thread-root-id MESSAGE_ID
./bin/loom prll messages get MESSAGE_ID --address ADDRESS_ID
./bin/loom prll messages replies MESSAGE_ID --address ADDRESS_ID
```

`--address` 明确本次使用的外部身份。Hub 会检查 Address 与 Connection，Gateway 只执行当前允许的只读 provider 操作。

发送消息或修改平台状态不属于 `loom prll` 读取命令，仍应走 `loom integration send` 或 Integration 管理流程。

<a id="test"></a>
## 做一次完整测试

1. 确认导入后的 Connection connected，Address 指向预期 Agent；
2. 选择一个低风险测试群并建立暂停的 Membership；
3. Review purpose、role、guidance 与触发/回复/外发规则后启用；
4. 从 Parall 发一条明确 dispatch；
5. 检查 Candidate/Membership、Inbox、Turn、Outbox 与 provider result；
6. 核对 reading/ack、最终回复位置和 thread context；
7. 测试一个不应触发的普通消息，确认不会误投递。

provider receipt、reading 或 ack 都不能代替内容 Review、真实授权与业务验收。

<a id="verify"></a>
## 状态检查

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom conversation discover AGENT_NAME --all
./bin/loom inbox AGENT_NAME --origin parall
./bin/loom outbox AGENT_NAME
```

已入群但没有候选时，先检查 Gateway heartbeat 与外部身份是否仍在群中。消息没有进入 Agent 时，检查 Membership enabled、dispatch、allow/block 与 trigger policy。回复没有出现在 Parall 时，检查 Outbox、Gateway 和 provider error。

不要直接调用 Parall API，不要把 Agent key 交给 Agent 或写进配置，也不要通过暴露普通 Hub 端口绕过 Connector。

<a id="boundaries"></a>
## 当前边界

- 显示名变化不应替代稳定外部身份判断；
- Owner key 不决定一个已有外部身份是否在线；
- Candidate 不是授权，Membership 不是 ACL；
- 受管读取只覆盖当前白名单中的 Parall chats/messages 读操作；
- 一个外部身份、一个 Address 与一个长期 Agent 的绑定需要保持可追溯；
- 不同组织或隐私域使用不同 Agent，不要只依赖 allowlist 隔离。

当前 onboarding 把 Parall key 写入 Keychain，Gateway 仍通过普通环境变量把 secret 交给 Node；Connection 只保存 opaque `credentialRef`。`managed:<credential-id>` 文件 backend 是 #42 的已接受方向，不是 current main。状态只使用 `disconnected | connecting | connected | degraded`；`enabled`／`archived` 另行表示。
