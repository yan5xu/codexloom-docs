---
page_id: results.audit-work
locale: zh-CN
logical_path: /results/audit-tools-and-results/
title: 核验工具、证据与结果
nav_title: 核验工作结果
description: 从 Turn、文件或 Artifact、provider evidence 和业务验收条件逐层核验工作结果。
nav_group: results
nav_order: 24
doc_type: how-to
status: experimental
verified_against: "codexloom@0d835e419388e71e49a44e79bfb8511d26072912"
last_reviewed: "2026-08-02"
previous_page_id: results.files-and-artifacts
next_page_id: observe.overview
related_page_ids:
  - continuous-work.control-and-recovery
---

<a id="audit-path"></a>
## 没有一个状态能单独证明业务正确

当前没有统一、完整的“Agent 审计报告”。最短路径以稳定 `turnId` 为主键，依次核对：

```text
Turn 记录 → 当前文件或 Artifact → 外部 provider evidence → 业务验收条件
```

工具返回成功、Turn 生命周期结束和业务结果正确，是三件不同的事。

<a id="webui"></a>
## WebUI 核验路径

1. 选择同一个长期 Agent，确认 stable Agent ID 与 primary Thread；
2. 找到本次输入和对应 Turn，查看 command、output、exit code、file change 与最终状态；
3. 打开已 publish 的 Artifact；
4. 涉及 External 时查看 Inbox/Outbox 与 provider evidence；
5. 回到实际验收对象：打开文件、检查 `git diff`、运行测试或回查 provider 当前状态。

<a id="cli"></a>
## CLI 核验路径

```sh
./bin/loom thread history AGENT_NAME --count 10
./bin/loom turn get TURN_ID --json
./bin/loom thread watch AGENT_NAME --tail 50

git status --short
git diff -- RELEVANT_PATH
```

`turn get --json` 是规范化投影，不是完整 raw rollout。命令输出、diff 和历史摘要可能截断；不要把“没有显示”直接解释为“没有发生”。

<a id="evidence-table"></a>
## 每类证据能证明什么

| 证据 | 能证明 | 不能证明 |
| --- | --- | --- |
| command `exit 0` | 进程按退出码报告成功 | 输出符合需求、全部副作用完成 |
| `turn completed` | Runtime 已结束该 Turn | 回答、代码或业务判断正确 |
| file change / `git diff` | rollout 或当前仓库存在变化 | 变化只来自该 Turn、测试通过、应当合入 |
| Artifact | 固定字节快照、metadata 与 SHA-256 | 内容正确、已进入后续 Turn、已外发 |
| Outbox `sent` / provider result | provider 返回发送结果或外部 evidence | 对方已读、授权充分或业务完成 |

<a id="three-layers"></a>
## 三层必须分开

1. **工具执行成功**：例如 command exit 0；
2. **Turn 已结束**：存在 completed/failed/interrupted 生命周期结果；
3. **业务结果正确**：按事先的完成条件检查内容、diff、测试、Artifact、API 或 provider 当前状态。

第三层仍需要 Owner 或对应 Domain Owner 判断。

<a id="bug-evidence"></a>
## Bug 报告只提交最小安全证据

优先提供：运行版本、stable Agent ID、primary threadId、turnId、Turn 状态与时间、已脱敏的命令/退出码/短错误片段、相关最小 diff、Artifact 的 name/size/SHA-256、期望与实际结果。

不要直接上传完整 `turn get --json`、Codex rollout、整个 Loom data directory 或未经检查的截图。移除 API key、token、cookie、Authorization header、环境变量值、群成员与私有正文、无关路径和其他 Thread 内容。

<a id="finish"></a>
## 完成前最后一问

> 我现在证明的是工具运行过、Turn 结束了，还是业务完成条件真的成立？

只有第三个问题有足够证据，才能宣布工作结果完成。
