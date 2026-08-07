---
page_id: continuous-work.schedules-and-triggers
locale: zh-CN
logical_path: /continuous-work/schedules-and-triggers/
title: Schedule 还是 Trigger
nav_title: Schedule 与 Trigger
description: 按时间到达或外部事实变化选择恢复机制，并在唤醒后重新核验权威状态。
nav_group: continuous-work
nav_order: 21
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.goals
next_page_id: continuous-work.control-and-recovery
related_page_ids:
  - team.needs-you
---

<a id="difference"></a>
## 最小区别

> Schedule 因为约定时间到了而唤醒 Agent。Trigger 因为某个外部事实可能发生了变化而唤醒 Agent。

两者都只是恢复工作的理由，不证明条件已经满足。唤醒后的第一步始终是重新读取当前权威状态。

<a id="schedule"></a>
## 时间本身有业务意义时用 Schedule

例如：

- 每天生成晨报；
- 每周复盘；
- 每月整理账单；
- 每小时巡检社区；
- 截止时间前提醒或检查。

即使没有新内容，到了时间运行一次仍有意义。

唤醒后检查：定时工作是否仍有效、当前窗口与上次游标、当前数据、目标和授权。

<a id="trigger"></a>
## 只有当外部事实变化后，继续工作才有意义时，用 Trigger

例如：

- Pull Request 合并或候选 HEAD 变化；
- GitHub workflow run 完成、成功、失败或取消。

当前公开合同只支持 GitHub pull-request 与 workflow-run。部署、审批、Artifact、版本或 Provider 对象变化尚不能直接配置为 Trigger，不应写成已支持场景。

Trigger 应绑定具体 provider 对象与目标变化，而不是模糊的“有进展时通知我”。

```sh
./bin/loom trigger source list
./bin/loom trigger add github pull-request OWNER/REPO#123 \
  --from AGENT_NAME \
  --on merged \
  --resume "重新读取PR当前状态和merge commit，再继续原验收"
```

<a id="recheck"></a>
## Trigger 唤醒后仍要核验

- provider 当前权威状态；
- 是否仍是同一对象、仓库、分支、版本或环境；
- 事件是否延迟、重复或过期；
- 原目标和完成条件是否仍有效；
- 当前事实是否真的满足等待条件。

事件是重新检查的理由，不是完成证据。

<a id="no-polling"></a>
## 不要用高频 Schedule 轮询外部事件

高频轮询会产生大量没有新事实的 Turn、请求和 Token，也会带来限流、重复通知、并发和陈旧状态等风险。它还会让“为什么恢复”与真实外部变化失去清楚的因果关系。

如果 provider 暂无 Trigger，可以用低频、有期限的 Schedule 临时回退，并写出停止条件；不要把它描述成等价机制或无限期运行。

<a id="misuse"></a>
## 常见误用

- 用 Schedule 轮询明确外部对象；
- 用 Trigger 执行每日例行工作；
- 把 Trigger 事件当作完成证据；
- 把时间到达当作授权仍有效；
- 等待 Owner 决定时使用 Trigger，而不是 Needs You；
- 在 active Turn 中 sleep 或循环查询；
- 条件失效后仍保留等待机制。

<a id="check"></a>
## 两问判断

- 即使没有外部事件，到了这个时间仍应运行吗？是：Schedule。
- 只有明确外部事实变化后，继续才有意义吗？是：Trigger。

Trigger 已进入当前 main 与 running。当前 adapter 只支持 GitHub PR／workflow-run polling；GitHub 在这里是已交付的 Trigger provider，不应与 External messaging adapter 清单混为一谈。Trigger 是一次性持久等待条件：事件只要求重新回源核验，不代表结果已满足；它不自动改变 Goal，也不向无关 active Turn steer。
