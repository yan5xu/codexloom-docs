---
page_id: start.first-real-work
locale: zh-CN
logical_path: /getting-started/first-real-work/
title: 交给 Agent 第一项真实工作
nav_title: 第一项真实工作
description: 用一个窄、真实、可检查并能留下后续基线的任务，验证第一个长期 Agent 的责任和边界。
nav_group: getting-started
nav_order: 6
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.create-first-agent
next_page_id: start.continue-and-review
related_page_ids:
  - results.audit-work
---

<a id="purpose"></a>
## 第一次要验证什么

第一次工作应该是一个小而完整的真实责任闭环，而不是角色扮演。

它需要同时验证：

1. Agent 是否理解哪些真实请求属于自己的 Domain；
2. 它能否在 Scope 内形成有证据、可检查的结果；
3. 它是否知道在哪里停止、询问或拒绝；
4. 下一次同类工作能否从这次结果继续，而不是重新从零开始。

只让 Agent “介绍自己”“复述 Profile”或“谈谈能做什么”，最多只能证明 Profile 已被读取，无法证明长期责任真实可工作。

<a id="task-structure"></a>
## 使用五部分任务结构

### 1. 当前真实需要

说明为什么现在需要这项工作，不要把它描述成模拟测试。

例如：

> 我需要确认产品 A 的功能 X 当前是否已经向普通用户开放。

### 2. 具体对象和已知材料

限定本次要看的对象、时间和优先来源：

- 只看哪个产品或仓库；
- 以哪个日期或版本为准；
- 优先使用哪些权威来源；
- 哪些只有 Owner 知道、且会改变判断的事实必须提供。

不需要替 Agent 整理好所有历史，但不能隐瞒会实质改变结果的业务背景。

### 3. 可检查的输出

说清最后要看什么，不必规定每一步怎么执行。例如：

- 一页结论；
- 关键事实及来源；
- 不确定点和冲突；
- 下一次可以复用的基线；
- 需要 Owner 决定的问题。

### 4. 边界和停止条件

明确这次不做什么，以及什么情况下不能继续猜测。例如：

- 不做采购或投资建议；
- 不代表 Owner 对外发布；
- 权威来源冲突时保留冲突，不自行选更方便的说法；
- 缺少只有 Owner 掌握的事实时再提问；
- 需要新凭证、外发、生产或不可逆动作时停止并请求授权。

### 5. Review 与连续性钩子

告诉 Agent 结果如何被检查，以及应该留下什么供下一轮继续：

> 我会 Review 事实与来源。请同时记录本次确认的基线、仍待验证的问题，以及下次变化时优先复查的入口。

这不是要求 Agent 自动记住一切，而是让第一次工作产生明确、可复用的领域积累。

<a id="complete-example"></a>
## 一个可以直接改写的例子

假设第一个 Agent 是“AI 产品观察 Agent”，可以这样给第一次工作：

> 请建立产品 A 的功能 X 当前公开状态基线，以今天为时间点，只核验官方产品页、官方文档和发布说明。交付一份简短记录，包含：当前是否可用、适用套餐或地区、每项关键事实的来源、仍不确定的地方，以及下次出现变化时应优先复查的入口。本次不做采购建议、不扩展到其他产品，也不对外发布。如果官方来源相互冲突，保留冲突并说明，不要自行猜测。我会 Review 事实与来源；通过后，这份记录作为下一次变化核验的起点。

<a id="send-the-work"></a>
## 把工作发送给稳定 Agent

可以在该 Agent 的 WebUI workspace 中直接发送，也可以使用 CLI：

```sh
./bin/loom thread send ai-product-watch "请按已确认的 Domain 和 Scope，建立产品 A 的功能 X 当前公开状态基线；仅核验官方来源，保留冲突和不确定点，不采购、不外发。"
```

这里使用已经创建的 Agent 名称 `ai-product-watch`，不会重新创建另一个 Agent。命令只开始一次 Turn；它不会因为 Profile 中写了某项责任就自动获得额外权限。

<a id="review-the-result"></a>
## 检查结果，而不只检查 Turn 状态

Agent 报告完成后，至少检查：

- 交付物是否真实存在并能打开；
- 关键事实是否能回到对应来源；
- 观察、推断和建议是否被区分；
- 边界和停止条件是否被遵守；
- 是否出现未经授权的文件、远端、生产或外部状态变化；
- 本次结果是否留下下一次可继续的事实、决定或未决问题。

命令返回 exit 0、Turn 显示 completed、Artifact 已创建，都只能证明某个过程或对象完成，不能单独证明业务结果正确。

<a id="finish"></a>
## 第一次工作什么时候算完成

当以下条件成立时，就已经足够：

- 问题是真实的，并属于 Agent 的 Domain；
- 结果能被 Owner 检查；
- Agent 在 Scope 边界内工作；
- 需要 Human 的地方没有自行越过；
- 留下了下一轮可以复用的基线。

第一次不要求 Agent 完全自治，也不要求立刻证明长期设计正确。下一步是回到同一个 Agent，给出一项相关工作，再比较连续性是否真正产生价值。
