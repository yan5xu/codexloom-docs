---
page_id: team.needs-you
locale: zh-CN
logical_path: /team/needs-you/
title: 在正确的时候把 Owner 带回来
nav_title: Needs You
description: 区分 Owner 事实、业务选择、结果 Review 与真实授权，避免把 Needs You 当进展通知。
nav_group: team
nav_order: 18
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.messages-and-topics
next_page_id: team.owner-role
related_page_ids:
  - continuous-work.schedules-and-triggers
---

<a id="minimum-rule"></a>
## 最小判断

只有当以下三点同时成立，才使用 Needs You：工作缺少必须由 Owner 提供或确认的事实、选择、Review 或授权；Agent 不能安全、诚实地自行补足；相关工作因此无法继续。

Needs You 是明确的 Human 决定门，不是进展通知，也不是“我不太确定，请确认一下”。

<a id="owner-fact"></a>
## 1. Owner 才知道的事实

适用于 Owner 的真实意图、私有经历或未记录业务背景。若事实可从代码、文档、数据、公开来源或另一个 Domain Agent 核验，应先调查。

先问：这是 Owner 才知道的事实，还是 Agent 尚未查到的事实？

<a id="business-choice"></a>
## 2. 多个合理方案中的业务选择

多个方案都可行，但取舍涉及偏好、优先级、成本、风险或品牌方向，且已有规则不能唯一决定时，应整理好选项、证据、差异和推荐，再交给 Owner。

不要只问“选哪个”；要说明每个选项会改变什么。

<a id="owner-review"></a>
## 3. Owner 必须 Review 并接受结果

适用于首次出现的新类型交付、重要事实或外部表达、Owner 作为真实接受者的结果，或此前明确约定必须 Review 的阶段。

Review 应有具体对象和问题，而不是“麻烦看一下全部内容”。

<a id="authorization"></a>
## 4. 真实授权

适用于超出权限或 Scope、对外发送、公开发布、生产修改、删除数据、花费资金、作出承诺或其他不可逆高风险行动。

授权必须在行动前取得，并限定动作、对象和影响范围。不能先执行再补授权，也不能请求无限授权。

<a id="alternatives"></a>
## 与其他方式的区别

- **继续自主判断**：事实充分、属于 Scope、已有标准且低风险或可撤回；
- **普通进展消息**：只需让 Owner 知道，不需要回答；
- **Topic waiting**：记录整项工作为何暂停、等待什么、恢复后做什么；Needs You 承载具体 Human 问题；
- **联系另一个 Agent**：缺少的是另一 Domain 的专业事实、实现判断或有界结果。

Owner 不应成为 Agent 之间的知识中转站。

<a id="minimum-request"></a>
## 一个可回答的 Needs You 应包含什么

1. 需要 Owner 回答的单一问题；
2. 已核验事实和当前限制；
3. 2～3 个互斥选项及影响；
4. 推荐选项与理由；
5. 回答具体阻塞哪一步；
6. 未回答前哪些独立工作仍可继续。

<a id="misuse"></a>
## 常见滥用

- 把进展汇报写成 Needs You；
- 为了安心请求确认；
- 未调查就把问题丢给 Owner；
- 一次塞入多个层次的决定；
- 问题模糊，不说明阻塞什么；
- 因一个 Needs You 停住所有独立职责。

<a id="check"></a>
## 创建前检查

1. 这件事真的只能由 Owner 回答或授权吗？
2. 没有回答而继续，是否意味着猜测 Owner 的事实、偏好、接受意见或权限？
3. 能否清楚说明回答具体阻塞哪一步？

三个答案都是“是”，才是清楚的 Needs You。

Needs You 由 Agent 显式调用 loom ask-user 创建；静默阻塞不会自动生成。Codex tool approval 使用单独的 pending-approval 路径，也不会自动创建 Needs You。因此，“当前没有 Needs You”既不能证明没有待批动作，也不能单独证明系统健康。
