---
page_id: agents.long-lived-agent
locale: zh-CN
logical_path: /agents/long-lived-agent/
title: 长期 Agent 不只是很长的 Thread
nav_title: 长期 Agent
description: 理解稳定 Agent、primary Thread、Profile 与长期责任之间的关系。
nav_group: agents
nav_order: 8
doc_type: concept
status: experimental
verified_against: "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f"
last_reviewed: "2026-08-02"
previous_page_id: start.continue-and-review
next_page_id: agents.profile
related_page_ids:
  - agents.thread-and-context
  - agents.durable-knowledge
---

<a id="thread-and-agent"></a>
## Thread 与长期 Agent 分别解决什么

Codex Thread 保存一段工作的对话、工具调用、决定和轨迹。长期保留同一个 Thread，可以避免每次从零开始。

CodexLoom 的长期 Agent 在这个基础上再增加三件事：

- 一个可以重新找到的稳定 Agent 身份；
- 一份当前有效的责任声明，也就是 Profile；
- 一个持续回到同一 primary Thread 的工作入口。

可以把它记成：

```text
长期 Agent = 稳定身份 + 当前责任 + primary Thread + 可恢复入口
```

Thread 回答“这里发生过什么”；长期 Agent 还要回答“谁持续负责、哪些工作应该回来、它在哪里停止”。

<a id="primary-thread"></a>
## primary Thread 是主要工作轨迹

每个 CodexLoom Agent 绑定一个 primary Thread。后续相关工作继续交给这个 Agent 时，CodexLoom 会恢复同一条主要轨迹，而不是为每个请求创建一个临时角色。

primary Thread 不是独立的长期责任合同。历史会增长、压缩，也会包含已经过期的假设和一次性过程。因此：

- 用 Thread 保留高分辨率工作过程；
- 用 Profile 表达现在仍然有效的长期责任；
- 用文档、Skill、Topic 或 Artifact 保存需要精确恢复的长期资产。

<a id="stable-identity"></a>
## 稳定身份让责任可以被重新找到

Agent 的稳定 ID、名称和 Profile 让 Owner 与其他 Agent 能重新找到同一个责任主体。稳定身份不表示它永远正确，也不表示历史中的每句话都会自动变成规则。

Agent 仍需要 Owner 用真实工作维护边界：

- 相同类型的工作是否持续回到这里；
- 历史是否真的降低了重复解释；
- 相邻问题是否经常超出 Domain；
- 哪些结论应从 Thread 沉淀到持久资产。

<a id="when-thread-is-enough"></a>
## 什么时候只保留 Thread 就够了

如果工作只是一次性的，或你始终能自己记住某条 Thread 的用途，也不需要其他 Agent 找到责任主体，那么直接继续 Codex 会话可能已经够用。

不要为了“看起来像团队”而创建长期 Agent。值得长期存在的不是一个角色名称，而是一项会反复发生、上下文可积累、结果可检查的责任。

<a id="what-it-does-not-mean"></a>
## 长期不等于永远运行

长期 Agent 不表示：

- 它会因为 Profile 已填写就自动持续执行；
- primary Thread 中所有旧内容都会永久、逐字进入当前上下文；
- 它自动获得工具、凭证、发布或对外承诺权限；
- 一个 Agent 应吞下所有彼此相关的工作。

Profile 定义责任，Turn 承载实际工作，Goal、Schedule、Trigger 等对象各自解决不同的持续运行问题。

<a id="check"></a>
## 最小检查

你应该能用一句话分别回答：

1. 这个 Agent 长期负责什么结果？
2. 哪类新工作应该回到它？
3. 哪类工作到达边界后必须停止或交出？
4. 哪些信息只是 Thread 里的过程，哪些已经成为当前规则或资产？

答不清时，先修订责任，而不是继续堆积历史。
