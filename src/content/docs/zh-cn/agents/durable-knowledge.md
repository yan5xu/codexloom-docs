---
page_id: agents.durable-knowledge
locale: zh-CN
logical_path: /agents/durable-knowledge/
title: Profile、Skill、文档与 Thread
nav_title: 持久知识分流
description: 把长期责任、可复用方法、领域事实资产和一次性过程放到正确位置。
nav_group: agents
nav_order: 12
doc_type: how-to
status: experimental
verified_against: "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f"
last_reviewed: "2026-08-02"
previous_page_id: agents.thread-and-context
next_page_id: agents.model-provider
related_page_ids:
  - agents.profile
  - agents.thread-and-context
---

<a id="routing-table"></a>
## 最小分流表

| 信息类型 | 放在哪里 | 回答的问题 |
| --- | --- | --- |
| 长期责任 | Profile | 谁长期负责什么，在哪里停止？ |
| 可复用方法 | Skill | 这类工作以后应该怎样做？ |
| 领域事实资产 | 普通文档、QA、Topic 或 Artifact | 已确认的知识、状态、证据与交付是什么？ |
| 一次性过程 | Thread | 这次工作怎样发生、尝试和收敛？ |

Thread 会增长和压缩。必须长期稳定生效的责任、方法或事实，不应只存在于一次对话中。

<a id="profile"></a>
## Profile 保存谁负责

把稳定 Identity、长期 Domain、主要职责、不负责的相邻领域，以及停止、交还或请求确认的边界放进 Profile。

判断问题：

> 如果这条信息变化，会改变以后哪些工作找这个 Agent，或它负责到哪里吗？

如果会，它可能属于 Profile。不要放某次项目进度、详细操作步骤、大量领域事实或短期工具参数。

<a id="skill"></a>
## Skill 保存怎么做

Skill 适合保存反复使用的流程、判断规则、检查清单、工具选择、安全边界和验收方法。

判断问题：

> 下次遇到同类工作，一个干净 Turn 仍应按这套方法执行吗？

一次成功或一次纠正先保留证据，不要立即升级为永久规则。变化频繁的事实也不应写死在 Skill；Skill 可以规定到哪个权威来源重新核验。

<a id="documents"></a>
## 文档、Topic 与 Artifact 保存可查的事实资产

- 普通文档或 QA：概念、术语、说明、已确认事实、决策和来源；
- Topic：有界工作当前状态、下一步、等待条件、限制和关键证据；
- Artifact：需要冻结、预览、交接或引用的文件版本。

如果信息的价值主要是以后可以查到、引用、更新或验收，而不是直接指导执行流程，那它更像事实资产。

文档应该明确内容由谁维护，并记录上次更新时间。存在一个 Artifact 不表示每个 Turn 都会自动读取它。

<a id="thread"></a>
## Thread 保存这次怎么做出来

Thread 适合保留：

- 本次请求和高分辨率对话；
- 调查路径、临时假设与工具输出；
- 被否定的候选和中间草稿；
- 这一次为什么这样决定。

Thread 是工作证据，不是长期规则的唯一存放地。

<a id="learning-lifecycle"></a>
## 从纠正到持久资产

```text
Thread 中出现信号
→ 多次真实工作验证
→ 判断它是责任、方法还是事实
→ 更新 Profile、Skill 或文档
→ 在后续工作中重新验证
```

不要把完整 Thread 倾倒进长期资产，也不要让稳定学习永远只留在 Thread。

<a id="common-errors"></a>
## 常见错误

- 把 Profile 写成百科全书；
- 把 Skill 当成拥有 Domain 的 Agent；
- 把项目状态和易变事实写死在 Skill；
- 认为 Thread 会永久保留并自动执行每条规则；
- 将完整 Thread 原样复制进文档；
- 一次纠正就升级为永久规则；
- 同一规则在多处复制，造成版本漂移；
- 用 Skill 长期掩盖产品缺陷。

<a id="memory-line"></a>
## 一句话记忆

> Profile 保存谁负责；Skill 保存怎么做；文档保存领域里已知什么；Thread 保存这次怎么做出来。
