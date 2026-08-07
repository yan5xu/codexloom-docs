---
page_id: agents.workspace-and-runtime
locale: zh-CN
logical_path: /agents/workspace-and-runtime/
title: 工作目录、Sandbox 与 Approval
nav_title: 工作目录与权限
description: 为长期 Agent 选择稳定工作目录，并为只读与写入任务设置较窄的运行边界。
nav_group: agents
nav_order: 10
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.profile
next_page_id: agents.thread-and-context
related_page_ids:
  - start.create-first-agent
  - install.troubleshooting
---

<a id="three-boundaries"></a>
## 先分开三个概念

- **工作目录 `cwd`**：Agent 默认从哪里搜索、运行命令和处理相对路径；
- **Sandbox**：Codex runtime 允许哪些文件系统操作；
- **Approval policy**：遇到需要升级授权的动作时，是否暂停等待 Human 决定。

工作目录不是访问控制列表，任务中的文字边界也不是系统权限。三者共同使用，但不能互相替代。

<a id="choose-workspace"></a>
## 选择尽可能小且稳定的工作目录

- 代码工作：选择长期维护的具体仓库根目录；
- 研究、写作或资料整理：使用专门、稳定、可备份的目录；
- 跨多个仓库：只有长期职责确实横跨多个仓库时，才选择能覆盖它们、但范围尽可能小的共同 workspace。

不要把整个 Home 目录作为默认工作区。Home 往往包含敏感配置、个人文件、无关仓库和缓存，会扩大搜索与误操作面。

`cwd` 决定默认工作位置，不定义 Agent 的 Domain，也不能保证目录外内容不可读。

<a id="sandbox-modes"></a>
## 三种 Sandbox

| 模式 | 适合什么 | 必须知道的边界 |
| --- | --- | --- |
| `read-only` | 首次检查、审阅和信息收集 | 不代表无网络、零副作用或敏感文件不可读 |
| `workspace-write` | 在专用仓库或 worktree 内进行有界修改 | 不保证只改 prompt 点名文件，也不保证改动正确 |
| `danger-full-access` | 明确需要广泛宿主权限、并已理解风险的工作 | 暴露面最大；不适合未知的首次任务 |

<a id="approval-policies"></a>
## Approval policy

- `never`：不会等待 Human 批准。Sandbox 允许的动作直接执行，不允许的动作应失败；
- `on-request`：只有 runtime 发出 approval request 时才暂停，Human 可以批准或拒绝。

`on-request` 不会逐条审批 workspace 内的普通修改。它不是“所有动作都要我点确认”。

<a id="safe-start"></a>
## 第一次任务的最小组合

首次只读任务：

```text
read-only + never
```

首次修改文件：

```text
workspace-write + on-request
```

对写入任务，优先使用干净 branch 或 worktree，限制到少量文件，并明确验证命令与停止点。

当前公开主线中，创建 Agent 时如果没有显式设置，默认是 `danger-full-access + never`。这只是产品默认值，不是面向新用户的安全推荐。发送第一项工作前，应在 Agent 的 Runtime 配置中回读并收紧。

<a id="two-turn-path"></a>
## 更稳妥的两 Turn 路径

1. 用 `read-only + never` 只读分析，列出拟修改差异；
2. Owner Review 后，在 Turn 之间改为 `workspace-write + on-request`；
3. 再执行有界修改；
4. 检查 `git diff`、`git diff --check` 和相关测试。

Runtime 配置不会替你判断业务结果是否正确。安全边界与结果 Review 都必须存在。

<a id="verify-runtime"></a>
## 创建后回读

```sh
./bin/loom agent get AGENT_NAME
```

核对 Agent 的 `cwd`、sandbox、approval policy 与 primary Thread。退出码为 0 只证明读取成功，不证明配置符合你的任务风险。

<a id="workspace-migration"></a>
## 不要把移动目录当作无损迁移

当前公开用户路径没有一键、无损迁移既有 Agent 工作目录与 primary Thread 的承诺。刚创建且没有重要工作时，可以在正确目录重新创建；已有重要历史时，应先保留原 Agent 与证据，再制定显式迁移与验收方案。

不要直接移动目录后假设后续 resume、文件引用和工作历史都会自动恢复。

当前没有 per-Agent MCP server 的绑定或隔离入口。MCP 与 CodexHost 仍属于共享 Runtime 边界；不要把不同 cwd 或不同 Agent 名称解释成独立 MCP 安全域。
