---
page_id: team.add-second-agent
locale: zh-CN
logical_path: /team/add-a-second-agent/
title: 什么时候创建第二个 Agent
nav_title: 第二个 Agent
description: 用独立长期责任与稳定交接判断是否创建第二个 Agent，而不是扩大第一个 Agent。
nav_group: team
nav_order: 14
doc_type: how-to
status: experimental
verified_against: "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f"
last_reviewed: "2026-08-02"
previous_page_id: agents.model-provider
next_page_id: team.organization-and-collaboration
related_page_ids:
  - start.create-first-agent
  - agents.profile
---

<a id="decision"></a>
## 判断重点不是第一个 Agent 是否太忙

不要因为第一个 Agent 忙就创建第二个。只有当另一类反复发生的工作需要独立积累自己的判断、上下文和责任，并且继续塞进第一个 Agent 会模糊原 Domain 边界时，才值得创建。

工作量增加可以增加 Task、改进方法或使用 Skill；容量问题不等于 Domain 问题。

<a id="create-signals"></a>
## 直接触发信号

1. **相邻工作反复进入但明确不属于第一个 Agent**：写入现有 Profile 会明显扩大 Domain，不处理又长期无人负责；
2. **需要独立积累**：它有不同的事实、质量标准、未决问题、风险和停止条件；
3. **形成稳定交接**：能说清第一个 Agent 何时交付什么，第二个从哪里开始独立负责；
4. **分别承担不同结果**：出现问题时能判断哪个领域的事实、质量或后续责任出了问题；
5. **需要稳定新入口**：请求方需要明确以后这类工作该找谁。

<a id="wait-signals"></a>
## 暂缓创建的信号

- 只出现过一两次；
- 只是短期项目或发布高峰；
- 与第一个 Agent 共享同一目标、判断历史和最终责任；
- 只是工作量大或需要并行；
- 模板、检查清单或程序即可复用，更像 Skill；
- 目标明确、做完即结束，更像一次性 Task；
- 无法写清稳定交接点；
- 第一个 Agent 的 Profile 与工作方式尚未稳定。

不要创建两个职责相同、只有名字不同的长期 Agent。

<a id="minimum-example"></a>
## 最小例子

“AI 产品观察 Agent”长期维护产品来源、变化、历史判断和研究简报。偶尔把简报改成文章时，先作为 Task 或写作 Skill。

只有当写作本身成为持续责任，并长期积累读者、风格、发布记录、编辑判断和措辞风险，而且研究包已经成为稳定交接物时，才有理由创建“内容编辑 Agent”。

<a id="creation-check"></a>
## 创建前写完这句话

> 我需要第二个 Agent，不是因为工作更多，而是因为 ______ 已经成为一项反复存在、能够独立积累判断并承担后果的责任；它与第一个 Agent 的交接是 ______。

两个空格无法用真实案例写清楚时，继续用 Task 或 Skill 收集证据。

<a id="after-creation"></a>
## 创建后先分别验证

第二个 Agent 也应经过与第一个相同的最小路径：Profile、工作目录、Runtime、第一项真实工作和两三轮复盘。

在两个 Agent 各自的 Domain 都能独立成立之前，不要急着声明复杂组织关系或自动协作。
