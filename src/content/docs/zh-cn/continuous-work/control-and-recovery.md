---
page_id: continuous-work.control-and-recovery
locale: zh-CN
logical_path: /continuous-work/control-and-recovery/
title: 观察、中断和安全恢复
nav_title: 控制与恢复
description: 区分观察、审批、中断、重试和恢复，不把停止当前计算误认为回滚。
nav_group: continuous-work
nav_order: 22
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.schedules-and-triggers
next_page_id: results.files-and-artifacts
related_page_ids:
  - results.audit-work
---

<a id="first-rule"></a>
## 先记住：interrupt 不是 rollback

`interrupt` 只停止当前 Turn 的后续计算。已经完成的文件写入、命令、网络调用或外部发送不会自动撤销。

中断后先核验历史、文件与外部 provider 状态，再决定 retry、Continue 或发送新的有界 continuation。不要盲目重放原任务。

<a id="observe"></a>
## 只是观察，不要改变状态

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread watch AGENT_NAME --tail 50
./bin/loom thread history AGENT_NAME
./bin/loom turn get TURN_ID --json
```

`thread watch` 只观察事件；按 Ctrl-C 只会退出观察器，Turn 继续运行。Agent 正在运行时，普通 `thread send` 不会成为稳定的 mid-Turn follow-up。

<a id="approval"></a>
## Approval 只回答当前动作

```sh
./bin/loom approve AGENT_NAME APPROVAL_ID
./bin/loom reject AGENT_NAME APPROVAL_ID
```

approve 允许当前动作继续；reject 拒绝该动作，但 Agent 可能换方案或继续 Turn。两者都不等于结束 Turn，也不等于业务结果正确。

<a id="interrupt"></a>
## 中断当前 Turn

```sh
./bin/loom thread interrupt AGENT_NAME
```

如果 Agent 有 active Goal，要停止持续运行时先 pause Goal，确认已暂停，再 interrupt 当前 Turn。否则 Goal 仍可能启动下一轮 continuation。

<a id="source-aware-recovery"></a>
## 按工作来源恢复

- **Direct task**：显式中断后不会自动重跑；核验副作用，再发送新的明确 continuation；
- **Agent Message**：检查原 Message 的 delivery 与 handling，使用 `loom msg retry MESSAGE_ID` 复用原因果链；
- **External Inbox**：检查 Inbox、可能已创建的 Outbox 与 provider 状态，再使用受管 retry；
- **Schedule/Trigger occurrence**：已开始的 Turn 被中断后不保证自动续跑；根据消息类型、来源和当前版本选择 retry 或人工 continuation；
- **重启 orphan**：WebUI Continue 会按来源恢复原 Message/Inbox，或在同一 Thread 启动 recovery Turn。

retry 不天然幂等。恢复前先确认是否已经发生文件、网络或外部副作用。

<a id="status"></a>
## 不要只看顶层 Agent 状态

同时看：

- Agent 的 `currentTurnId` 与最近 Turn 状态；
- pending approvals；
- active/paused Goal；
- Message delivery 与 handling；
- External Inbox、Outbox 与 provider receipt；
- 文件和目标 provider 的当前事实。

`turn completed` 只表示 Runtime 结束了 Turn，不证明业务正确或外部送达。

<a id="safe-order"></a>
## 最短安全顺序

1. 用 `agent get`、`thread watch` 确认 Agent、Turn ID 与 approval；
2. 只是观察就退出 watch；
3. active Goal 先 pause；
4. pending approval 明确 approve 或 reject；
5. interrupt 后等待 terminal event；
6. 检查 history、文件、Message/Inbox/Outbox 与 provider 当前状态；
7. 按来源选择 retry、Web Continue 或新的 continuation。

thread/resume 或 thread/inject_items 等可变 Thread RPC 超时时，timeout 只证明本地没有收到终态，不证明远端 effect 未发生。当前 Runtime 会把该 Thread 在同一 CodexHost generation 内 fail closed；冷重建后沿原 Message ID、Topic、source Turn 与 reply path 恢复，避免创建重复 root、重复上下文或命中后继 Turn。没有安全 fence 时，应停在 indeterminate 并先 reconciliation，不要盲目 retry。
