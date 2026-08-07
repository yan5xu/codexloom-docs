---
page_id: reference.glossary
locale: zh-CN
logical_path: /reference/glossary/
title: CodexLoom 术语表
nav_title: 术语表
description: 用一致的用户语言理解 Agent、Thread、Profile、协作、持续运行、External 与结果对象。
nav_group: reference
nav_order: 37
doc_type: reference
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: troubleshooting.external
next_page_id: reference.cli
related_page_ids:
  - start.what-is-codexloom
---

<a id="people-and-responsibility"></a>
## 人与责任

- **Owner**：为业务方向、长期责任边界、真实授权、必要 Review 与既有规则无法解决的冲突负责的人。
- **Agent**：在 CodexLoom 中有稳定 ID、长期责任和 primary Thread 的持久工作主体。
- **Task**：一次有边界的工作，不是可创建的长期主体。
- **Domain**：一类长期责任的主题与判断范围，回答“这个 Agent 长期负责什么”。
- **Scope**：可以做什么、不能做什么、何时停下或交接的边界。
- **Profile**：Agent 的 Identity、Domain 与 Scope 的版本化定义。它提供责任上下文，不授予实际权限。

<a id="context"></a>
## Thread 与 Context

- **Codex Thread**：Codex 保存模型对话、工具事件、审批与 rollout 的上下文载体。
- **primary Thread**：某个长期 Agent 当前绑定的主要 Thread。当前一个 Agent 只有一个 primary Thread。
- **Turn**：Thread 中一次从输入到结束（terminal）状态的运行。
- **Context**：当前 Turn 可用的历史、Profile、CodexLoom 注入的持久上下文（developer context）、附件与外部消息。
- **Compaction**：Codex 在长历史中压缩上下文的机制。它保留连续性，但不保证逐字保留每个旧细节。
- **Artifact**：Loom 保存的不可变文件快照，具有稳定 ID、metadata 与 SHA-256。

<a id="knowledge"></a>
## 持久知识

- **Skill**：可发现、可启用、可复用的方法或流程，不拥有 Domain，也不会自动从 Thread 生成。
- **文档**：需要查询、引用、更新或验收的事实资产。
- **Topic brief**：跨 Turn/Agent 工作的当前共享说明，只保留有界的当前状态、下一步与限制。
- **Agent Thread history**：某个长期责任的工作轨迹，不是所有事实的唯一权威来源。

<a id="team"></a>
## Team 与协作

- **Organization**：长期上下级责任关系。一个 Agent 最多一个直接上级，关系拒绝环路。
- **Collaboration**：独立 Domain 之间长期交换输入和结果的横向关系。
- **Collaboration Group**：多个长期主体之间的持久协作集合；member-only 投影合法，不自动产生 pairwise Relationship 或权限。
- **Relationship**：Organization 或 Collaboration 的持久责任表达；不是 ACL、授权或自动消息路由。
- **Message**：一个 Agent 向另一个 Agent 发出的有界请求与因果回复。
- **Topic**：跨 Turn、跨 Agent 的轻量共享协调对象，包含 Responsible（负责人）、Participants（参与方）、purpose（目的）、completion boundary（完成边界）、brief（当前说明）、waiting（等待条件）与 evidence（证据）。
- **Responsible**：维护 Topic 当前 brief、等待条件、证据与收口的唯一 Agent；不自动拥有其他 Agent 的 Domain。
- **Needs You**：Agent 缺少必须由 Human 提供或确认的事实、选择、Review 或授权，且相关工作无法安全继续时发出的请求。

<a id="continuous"></a>
## 持续运行

- **Goal**：同一个 Agent 跨多个 Turn 推进的一项有完成边界的阶段成果。
- **Schedule**：因为约定时间到了而唤醒 Agent。
- **Trigger**：因为外部事实可能变化而唤醒 Agent；事件只是重新核验的理由。
- **Approval**：Codex Runtime 对当前动作的允许或拒绝，不等于业务授权或结果正确。
- **Interrupt**：停止当前 Turn 的后续计算，不会自动回滚已发生的副作用。

<a id="external"></a>
## External

- **Connection**：Loom 用哪个平台 App/Bot 连接外部组织。
- **Connection state**：精确为 `disconnected | connecting | connected | degraded`；`enabled`／`archived` 是独立状态，不存在 canonical `online`。
- **credentialRef**：Connection 保存的 opaque 凭据引用；当前只接受／回读 `env:` 与 `keychain:`，不返回 secret。
- **Agent Address**：平台外部身份绑定到哪个长期 Agent。
- **Conversation Candidate**：provider 观察到外部身份已加入、但 Loom 尚未治理的会话；不是授权。
- **Conversation Membership**：Agent 在具体群、channel 或 DM 中的 purpose（目的）、role（角色）、guidance（行为准则）与触发/回复/外发边界；不是 ACL。
- **Inbox**：外部消息或持久工作进入 Agent 的受管队列与记录。
- **Outbox**：Loom 交给 Connector/provider 执行的受管外发记录。
- **Provider receipt/result**：平台返回的发送或操作结果，不证明对方已读、内容正确或授权充分。

<a id="runtime"></a>
## Runtime 与模型

- **Codex Runtime / CodexHost**：运行 Codex Thread、Turn、工具与审批的共享 Host 边界。
- **Sandbox**：本地文件和命令访问边界。
- **Approval policy**：哪些 Runtime 动作需要请求批准。
- **Provider**：为 Agent 的 primary Thread 提供模型请求的已配置服务。
- **Model catalog**：当前 Host 启动时加载的可选模型、metadata 与默认值，是版本化运行事实。
- **Remote**：连接同一共享 CodexHost 的实验性 Codex 入口，不创建新的安全域。
