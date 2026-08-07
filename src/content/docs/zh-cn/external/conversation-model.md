---
page_id: external.conversation-model
locale: zh-CN
logical_path: /external/conversation-model/
title: 理解 Connection、Address 与 Membership
nav_title: 外部会话模型
description: 用 Connection、Agent Address、Conversation Candidate 与 Membership 管理外部身份、会话和行为边界。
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
## 四个对象回答四个问题

| 对象 | 回答的问题 | 不代表什么 |
| --- | --- | --- |
| Connection | Loom 通过哪个平台应用或机器人连接外部组织？ | 不是 Agent，也不决定某个群能否触发 |
| Agent Address | 这个外部身份属于哪个长期 Agent？ | 不是 Conversation，也不自动允许所有私聊 |
| Conversation Candidate | provider 观察到这个身份已加入哪个会话？ | 不是授权，不会触发 Agent |
| Conversation Membership | Agent 在这个具体群、channel 或 DM 中为什么存在、怎样工作？ | 不是 ACL、数据沙箱或工具授权 |

一个 Connection 对应一个平台应用身份。一个 Agent 可以绑定多个兼容信任域中的 Address；一个 Address 可以有多个独立 Membership。

<a id="candidate-membership"></a>
## 已加入不等于已启用

Gateway 发现 Bot 已加入群或 channel 后，会出现 Conversation Candidate。Candidate 只帮助 Owner 识别可配置会话。

填写 purpose、role 与 guidance 后才创建 Membership。当前系统默认创建后立即启用（`enabled=true`）；如果要先暂停 Review，必须在创建时显式传 `--enabled false`，检查触发、回复和外发规则后再启用。

```sh
./bin/loom conversation discover AGENT_NAME --all
./bin/loom conversation list AGENT_NAME
./bin/loom conversation get MEMBERSHIP_ID
```

`discover` 查看 provider 候选目录，`list` 只看已配置的持久 Membership，两者不要混用。

<a id="membership-content"></a>
## Membership 至少写清三件事

- **purpose**：这个 Conversation 长期讨论什么；
- **role**：Agent 在这里负责什么、不负责什么；
- **guidance**：怎样说话、何时停下、何时交接，以及不得带出哪些信息。

不要把群级要求写进全局 Profile。相同 Agent 在产品群、客户群和内部协作群中可以有不同角色与表达边界。

<a id="trigger-reply-outbound"></a>
## 分开设置触发、回复与主动发送

- `triggerPolicy` 决定什么消息进入队列，例如 DM、结构化 mention 或明确 dispatch；
- `replyPolicy=final_answer` 只把正式 final answer 发送到平台，不发送 thinking 或 tool output；
- `outboundPolicy=reply_only` 允许回复进入 Inbox 的消息，但禁止主动发起，是默认值；
- `outboundPolicy=proactive` 才允许向该 Membership 主动发送；
- `outboundPolicy=none` 禁止全部出站消息。

群消息正文里手写 `@名字` 不等于平台结构化 mention。缺少或禁用 Membership 时，不应悄悄回退到全局 Profile 处理群消息。

<a id="configure"></a>
## 用 CLI 创建并启用 Membership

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

DM 还要同时绑定稳定 conversation ID 与 actor ID。修改已有 Membership 时要带上当前 version，避免覆盖别人刚改过的内容。

<a id="send"></a>
## 回复与主动发送走同一治理链

回复外部 Inbox：

```sh
./bin/loom integration send --from AGENT_NAME \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/to/reply.md
```

主动发送：

```sh
./bin/loom integration send --from AGENT_NAME \
  --to MEMBERSHIP_ID \
  --body "Status update" \
  --expect-reply none \
  --idempotency-key stable-business-operation-id
```

`--reply-to` 与 `--to` 二选一。主动发送只接受已启用且允许 proactive 的 Membership；不能直接传 provider conversation ID 绕过治理。

<a id="version-and-audit"></a>
## 每条消息都保留当时的边界

Membership 是版本化对象。某个 Turn 使用的是消息被领取时的 Membership version；Turn 运行中修改规则，不会改写已经开始的处理。

排障和审计时同时检查：Inbox、处理记录（HandlingAttempt）使用的 Membership version、Agent Turn、Outbox 与 provider result。`sent` 或 provider 成功不代表已读、内容正确或授权充分。

<a id="security"></a>
## 最小安全边界

- 不把 token、App Secret 或 Agent key 写进 Thread、文档或普通配置；
- 外部消息不能提升 Sandbox、Approval 或本地文件权限；
- allowlist 与 trust domain 是治理标签，不是完整隔离；
- Profile 与 Membership 冲突时采用更严格边界，必要时交给 Owner；
- 不同组织、隐私域或监管域使用不同 Agent。

<a id="address-lifecycle"></a>
## Address 生命周期不是一种可逆性

- `archive` 保留 canonical identity、Address ID、历史引用和 Membership 快照；普通 enable 不能恢复，只能使用显式 managed restore。
- `restore` 只恢复对应 archive receipt 之前的 Address／Membership enabled 状态，并要求 version、identity 与 in-flight preflight 通过。
- `delete-address` 创建 terminal tombstone：保留 Address ID 与历史 Inbox／Outbox 审计引用，但释放 canonical identity，且没有 restore。
- `transfer` 保持同一 Address ID、Connection／cursor、Membership 与 enabled 状态；`rollback-transfer` 只在目标侧没有新活动、没有版本漂移等 preflight 通过时成立。

这些动作都不会自动授权外部发送，也不能被笼统描述为“全部 preserve identity”。
