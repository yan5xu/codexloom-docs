---
page_id: continuous-work.goals
locale: zh-CN
logical_path: /continuous-work/goals/
title: 用 Goal 推进阶段成果
nav_title: Goal
description: 为同一个 Agent 写出有成果、范围、证据与停止点的跨 Turn Goal。
nav_group: continuous-work
nav_order: 20
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.owner-role
next_page_id: continuous-work.schedules-and-triggers
related_page_ids:
  - team.messages-and-topics
  - team.needs-you
---

<a id="what-is-goal"></a>
## Goal 是阶段成果，不是自动执行器

Goal 表示同一个 Agent 当前要跨多个 Turn 持续取得的一项阶段成果，而且必须有完成边界。

active Goal 可以在一个 Turn 结束后继续启动 continuation Turn，减少 Owner 反复说“继续”。它不是永久后台进程、定时器、事件监听器，也不是多 Agent 项目管理器。

<a id="objective-structure"></a>
## Objective 的四个部分

1. **阶段成果**：最终交付什么或达到什么状态；
2. **范围**：覆盖哪些对象、版本、时间或材料，明确不包括什么；
3. **完成证据**：用哪些产物、测试、来源或 Review 判断完成；
4. **停止点**：什么情况应 complete、blocked 或暂停，而不是继续猜测和优化。

可用句式：

> 在 ______ 范围内，交付 ______。完成条件是 ______。不包括 ______。如果遇到 ______，停止继续执行并报告阻塞。

<a id="good-outcome"></a>
## 用可观察的成果

合适的成果：

- 一份三款产品的对比报告；
- 一个通过指定测试的本地功能候选；
- 一版可供 Owner Review 的文案；
- 一组完成去重与来源标注的记录。

“持续优化”“长期关注”“不断研究”没有终点，更像永久职责或模糊动作，不适合作为 Goal。

<a id="completion"></a>
## 完成条件要能回答“是或否”

例如：

- 指定产物存在；
- 必要范围均已覆盖；
- 关键结论有来源；
- 测试或格式检查通过；
- 限制与未决问题已列出；
- 约定 Reviewer 接受候选；
- 没有执行明确排除的动作。

“高质量”“全面”“专业”不能单独作为条件，除非同时说明谁按什么标准判断。

<a id="stop"></a>
## 什么时候停下

全部条件成立时标记 `complete`。不要因为“还可以更好”而无限优化；额外改进可以成为下一项候选工作。

如果继续下去必须猜测 Owner 才知道的事实、等待外部变化、获得新权限、越过 Scope，或使用拿不到的关键证据，就应进入正确的等待或阻塞路径，而不是继续空转。

<a id="example"></a>
## 坏例子与改写

坏例子：

> 持续优化 AI 产品研究，提高报告质量，覆盖更多产品，并在有机会时发布。

改写：

> 完成 2026 年 8 月产品 A、B、C 的 AI 编程能力对比报告，交付可供 Owner Review 的 Markdown 候选。覆盖三款产品本月的关键变化、能力差异、限制和待验证问题；每项重要事实附一手来源。完成条件是三款产品均覆盖、关键结论可追溯、限制已列出，并形成可审阅版本。不包括其他产品、采购决策、公开发布或产品实现。若关键事实无可靠来源、需要 Owner 选择研究立场，或需要外部发布授权，停止推断并报告阻塞。

<a id="goal-cli"></a>
## 创建并观察 Goal

```sh
./bin/loom goal ai-product-watch set "完成产品A、B、C的8月对比报告；事实可追溯、限制已列出，并形成Owner可审阅候选"
./bin/loom goal ai-product-watch
```

Goal 完成后应显式标记完成。需要等待 Human 决定时用 Needs You，等待外部事实变化时用 Trigger，按固定时间启动时用 Schedule，多 Agent 共同收口时用 Topic。
