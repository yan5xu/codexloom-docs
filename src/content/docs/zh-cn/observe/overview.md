---
page_id: observe.overview
locale: zh-CN
logical_path: /observe/overview/
title: 用 Overview 观察 Agent Team
nav_title: Overview
description: 正确读取 Status、Token Usage 与 Capacity signals，并避免把运行指标当作绩效判断。
nav_group: observe
nav_order: 25
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: results.audit-work
next_page_id: external.when-to-integrate
related_page_ids:
  - team.owner-role
  - results.audit-work
---

<a id="three-sections"></a>
## Overview 回答三类观察问题

- **Status**：当前哪些 Agent 在运行或空闲，是否有 pending work、需要处理的 Human 请求、Topic 或 Integration 状态需要注意；
- **Token Usage**：选定日历窗口内模型调用量如何分布；
- **Capacity signals**：Thread 执行占用、工作等待与当前 backlog 呈现什么运行信号。

Overview 是诊断入口，不是自动组织设计，也不是绩效排名；它不能单独判定业务是否正确。

<a id="status"></a>
## Status 是当前快照

active/idle、pending work、Needs You、Restart 或 Backup 状态帮助 Owner 找到当前需要关注的位置。

Agent 显示 idle 不表示没有 active Goal、没有排队工作或业务已完成；显示 running 也不表示工作方向正确。继续打开对应 Agent、Message、Topic 或 Needs You 查看原因和证据。

<a id="usage"></a>
## Token Usage 是调用量，不是成本

Usage 来自 Codex rollout 中的 token 快照，按日历窗口、Agent 和 token composition 聚合。

- 总量只计算 input + output；cached input 已包含在 input，reasoning output 已包含在 output；
- 包含今天的窗口截止当前时刻，是 live 窗口；
- 当前 Context 是实时 Thread 快照，不属于历史窗口；
- Token Usage 不等于货币成本、订阅额度、产出质量或 Agent 价值。

不要因为某个 Agent Token 更多就判断它更重要、效率更低或需要拆分。

<a id="capacity"></a>
## Capacity signals 是组织诊断信号

Capacity 把两类事实放在一起：Thread 实际执行了多久，以及工作进入 durable queue 后等了多久。

- **Executing**：从 rollout 推出的 Turn 执行区间；包含模型、工具、网络与审批等待；
- **Idle proxy**：日历窗口减去 executing 的剩余比例；它包含离线、睡眠和服务停机，不能解释为“在线但没事做”；
- **New-work wait**：工作进入 durable queue 到首次开始处理的时间，不含处理时长；
- **Current backlog**：查询时仍 queued、delivering、deferred 或 handling 的实时工作快照。

历史窗口没有当时 backlog 的完整快照；Current backlog 始终是现在的事实。

<a id="coverage"></a>
## 先看 Coverage 与 Data quality

没有可读 rollout 的 Agent 不进入 observed 分母。旧消息、缺少终止事件或服务离线都可能影响数据质量。

在比较执行比例或等待分位数前，先检查：覆盖了多少 Agent、窗口与时区、是否为 live、哪些区间是推断、当前 backlog 是否来自更早的工作。

<a id="owner-interpretation"></a>
## Owner 怎样使用这些信号

1. 用 Status 找到当前需要注意的对象；
2. 用 Usage 观察模型调用分布，而不是推测成本；
3. 用 Capacity 发现持续 backlog、长等待或执行占用；
4. 回到 Agent、Thread、Message、Topic 与实际业务结果核验原因；
5. 结合 Domain 边界、真实事故和 Owner 成本，决定是否修方法、调度、Profile 或组织结构。

一次高峰不能证明 Agent 过载，低 Token 也不能证明 Agent 没价值。指标只能帮助提出更好的问题。

同样，Agent idle、队列为空、Message delivered、Topic resolved 或没有 Needs You 都不是独立健康证据。特别是 Codex tool approval 走单独 pending-approval 路径；Overview 需要与 Thread、required Message、waiting、permission stop、provider receipt 和事实新鲜度一起解释。
