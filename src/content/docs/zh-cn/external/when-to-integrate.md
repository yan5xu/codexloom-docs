---
page_id: external.when-to-integrate
locale: zh-CN
logical_path: /external/when-to-integrate/
title: 什么时候让 Agent 进入外部平台
nav_title: 什么时候接入
description: 判断一项长期责任是否值得接入飞书、Slack 或 Parall，并先划清身份、会话、数据与外发边界。
nav_group: external
nav_order: 26
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: observe.overview
next_page_id: external.conversation-model
related_page_ids:
  - team.owner-role
  - agents.workspace-and-runtime
---

<a id="external-is-interface"></a>
## External 是 Agent 的外部接口，不是新的 Agent

接入飞书、Slack 或 Parall 后，工作的仍是原来的长期 Agent：它保留同一个稳定身份、Domain、Profile 与 primary Thread。外部平台只是新的消息入口和回复出口。

不要为“多了一个群”自动创建新 Agent，也不要把平台账号、Bot 名称或某个群当成 Agent 本体。

<a id="when-worth-it"></a>
## 什么情况值得接入

同时满足这些条件时，接入通常有价值：

- 同一类人会在固定群、channel 或私聊中反复提出相关请求；
- 这些请求明确属于某个长期 Agent 的 Domain；
- Agent 能在稳定边界内回答、收集、转交或跟进；
- 请求方需要在原工作平台获得回复，而不是每次打开 CodexLoom；
- Owner 愿意维护平台应用、Membership、凭据与异常处理。

如果只是一次性通知、临时演示，或请求会跨越多个互不兼容的隐私/信任边界，先不要接入。

<a id="four-questions"></a>
## 接入前先回答四个问题

1. **谁在说话**：哪个长期 Agent 使用这个外部 Bot/App 身份？
2. **在哪里工作**：允许进入哪些群、channel 或私聊？
3. **为什么存在**：Agent 在每个 Conversation 中的目的、角色和行为边界是什么？
4. **可以做什么**：何时触发、是否必须回复、能否主动发送、能否附带文件？

这些问题没有清楚答案时，不要只凭“Bot 已加入群”就启用消息投递。

<a id="trust-boundary"></a>
## 不同信任域使用不同 Agent

Conversation Membership 能限制一个会话的用途、触发和回复行为，但它不是数据沙箱、ACL 或本地文件权限系统。同一 Agent 的 primary Thread 会保留长期历史。

内部群、公开社区、客户群和受监管数据不应共用一个高权限 Agent。隐私、组织或监管边界不同，就使用不同 Agent、工作目录与 Runtime 边界。

外部消息也不能提升 Sandbox、Approval、凭据或发布授权。关系与 Membership 只提供上下文，不自动授权实际动作。

<a id="minimum-rollout"></a>
## 最小接入顺序

1. 先让 Agent 在 CodexLoom 内完成两三轮真实工作；
2. 在平台创建并验证 Bot/App；
3. 绑定一个 Agent Address；
4. 只为一个测试群或测试 channel 建立 Membership；
5. 默认使用 mention 触发、`reply_only` 外发和最小权限；
6. 用一条低风险消息核验 Inbox → Agent Turn → Outbox → provider；
7. 检查内容、边界、身份和收件位置，再逐步扩大。

不要一开始就启用所有群、开放所有私聊或允许主动发送。

<a id="success"></a>
## 接入成功的证据

至少确认：

- Connection 精确状态为 `connected`，Address 绑定到预期 Agent；`enabled`／`archived` 另行核验；
- 目标 Conversation 有已启用且版本正确的 Membership；
- 一条符合触发规则的测试消息进入正确 Inbox；
- Agent 在预期 Thread 中处理；
- Outbox 由正确外部身份发到正确 Conversation；
- provider 返回发送结果；
- 回复内容、thread 位置和附件符合预期。

provider receipt 只证明平台返回了发送结果，不证明对方已读、答案正确或业务动作已获授权。

<a id="next"></a>
## 下一步

先理解 Connection、Address、Candidate 与 Membership 的分工，再按平台完成飞书、Slack 或 Parall 接入。

当前 External messaging adapters 是 Feishu／Lark、Slack 与 Parall；Microsoft Teams messaging adapter 尚未实现。GitHub 是另一条已经交付的 Trigger provider，不因 messaging adapter 清单只有三项而消失。WebUI 导航和用户动作使用 **External → Add integration**；领域对象和 CLI／API 仍使用 Integration、Connection、Address 与 Conversation Membership。
