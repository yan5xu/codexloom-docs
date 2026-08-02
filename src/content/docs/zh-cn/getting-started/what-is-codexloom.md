---
page_id: start.what-is-codexloom
locale: zh-CN
logical_path: /getting-started/what-is-codexloom/
title: CodexLoom 解决什么问题
nav_title: 认识 CodexLoom
description: 理解 CodexLoom 如何把一次性的 Codex 工作变成由长期 Agent 持续负责、协作和接受 Owner 治理的工作方式。
nav_group: getting-started
nav_order: 4
doc_type: concept
status: experimental
verified_against: "codexloom@0d835e419388e71e49a44e79bfb8511d26072912"
last_reviewed: "2026-08-02"
previous_page_id: install.troubleshooting
next_page_id: start.create-first-agent
related_page_ids:
  - agents.long-lived-agent
  - team.add-second-agent
---

<a id="one-sentence"></a>
## 一句话理解 CodexLoom

CodexLoom 帮你把一次次独立的 Codex 工作，逐渐组织成一支由多个长期 Agent 组成、可以被 Owner 持续治理的 Agent Team。

相比每次新开一个 Codex 会话，CodexLoom 让同一个稳定 Agent 持续负责一个领域：它从自己的工作轨迹继续，并与其他长期责任主体进行有边界的交接。

CodexLoom 建立在 Codex 之上，不包含、也不替代 Codex；模型执行、Thread 和认证仍依赖受支持的 Codex Runtime。

重点不在“同时运行更多 Agent”，而在于：

- 谁长期负责哪个领域；
- 下一次同类工作是否仍回到同一个责任主体；
- 历史、纠正和未决问题能否继续影响后续判断；
- 工作跨越领域时，Agent 应该怎样交接；
- 哪些决定必须回到 Owner。

新手推荐顺序：先[安装并运行 CodexLoom](/getting-started/install-and-run/)，再认识产品、创建第一个 Agent、交给它第一项真实工作，最后用两三轮证据完成初步复盘。

<a id="from-task-to-responsibility"></a>
## 从一次任务到长期责任

普通 Coding Agent 很擅长完成一次明确任务：修改代码、查一个问题、整理一份材料，验收后结束。

当你开始反复处理同一类工作，真正的成本往往变成：

- 每次都要重新说明背景；
- 已经否定的方案又被重新提出；
- 历史决定和来源散落在不同对话里；
- 没有人持续跟进任务结束后的问题；
- 多个 Agent 的输入和结果仍要由 Owner 手工转发。

CodexLoom 把“长期责任主体”放在中心。一个 Agent 不只是某次调用，而是拥有稳定身份、持续工作轨迹和明确责任边界的长期对象。

<a id="agent-skill-task"></a>
## Agent、Task、普通助手和 Skill 的区别

可以用四个问题快速区分：

| 对象 | 它回答的问题 |
| --- | --- |
| 长期 Agent | 谁持续负责这个领域？ |
| 一次性 Task | 这一次要完成什么结果？ |
| 普通助手 | 现在谁能帮助我思考或执行？ |
| Skill | 这类事情通常应该怎么做？ |

工作量大、步骤多或需要运行几天，都不能单独证明应该创建长期 Agent。只有当任务结束后，仍然需要同一个主体理解历史、接收下一次输入、积累判断并承担后续责任时，长期 Agent 才真正成立。

<a id="core-model"></a>
## CodexLoom 的中心模型

CodexLoom 通过几组对象把长期工作组织起来：

- **Agent 与 primary Thread**：Agent 保留自己的持续工作轨迹，下一次相关工作回到同一个主体；
- **Profile、Domain 与 Scope**：声明 Agent 是谁、长期负责什么、做到哪里以及何时停止；
- **Organization 与 Collaboration**：表达长期上下级责任或独立领域之间的稳定协作接口；
- **Message 与 Topic**：让有边界的请求、结果和跨 Agent 工作在责任主体之间流动；
- **Needs You**：当工作缺少 Owner 事实、选择、Review 或授权时，把 Human 带回过程；
- **Goal、Schedule 与 Trigger**：保存阶段成果，并按时间或外部事实变化恢复工作。

这些对象不会自动替你理解业务，也不会因为关系或 Profile 已创建，就自动授予凭证、发布、生产或对外承诺权限。

<a id="owner-role"></a>
## Owner 不会被排除在 Team 之外

CodexLoom 的目标不是让 Agent Team 脱离 Owner 自治。

Owner 仍然负责：

- 业务方向和成功标准；
- 长期 Agent 的责任边界；
- 需要 Human 的事实和选择；
- 对重要结果的 Review；
- 凭证、生产、发布、付款和外部承诺等真实授权；
- 既有规则无法解决的跨领域冲突。

可以逐步交给 Agent 的，是日常的信息整理、同类工作延续、有边界的路由和跟进。Owner 从“手工串联每一步”转向“治理方向、边界和关键决定”。

<a id="external-is-interface"></a>
## 飞书、Slack 和 Parall 是可选 Interface

CodexLoom 可以让一个受治理的 Agent 身份进入飞书、Slack、Parall 等外部 Conversation，并为每个会话定义目的、角色、触发和出站边界。

但 External 不是建立长期 Agent 或 Agent Team 的前提，也不是产品中心。更准确的理解是：

> External 是内部长期 Agent Team 面向现有 Conversation 的受治理 Interface。

你可以先在 CodexLoom 内建立第一个长期 Agent、完成几轮真实工作，再决定是否把成熟能力开放给外部用户或群组。

<a id="when-it-fits"></a>
## 什么时候值得使用

CodexLoom 更适合以下情况：

- 你已经反复使用 Codex 处理真实工作；
- 同类任务之间存在可以积累的历史、标准和判断；
- 你开始需要多个领域分别长期负责；
- 工作会跨 Agent 交接，需要保留责任和证据；
- 你希望减少重复解释和人工转发，但仍保留 Human 决策边界。

如果你只有一次明确任务、各次输入彼此独立，或者价值主要来自固定流程，就先用一次性 Task、直接使用 Codex 会话，或写一个 Skill。具体哪些工作不适合成为第一个 Agent，会在下一页展开。

<a id="next-step"></a>
## 下一步

如果你已经把 CodexLoom 跑起来，不要先设计完整组织。下一步只选择一项反复发生、边界窄、结果可检查的真实责任，创建第一个长期 Agent。
