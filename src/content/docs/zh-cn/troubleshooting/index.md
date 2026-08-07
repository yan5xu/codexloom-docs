---
page_id: troubleshooting.index
locale: zh-CN
logical_path: /troubleshooting/
title: 排障入口：先判断问题在哪一层
nav_title: 排障入口
description: 从浏览器、Hub、Runtime、Agent、持久队列和外部 provider 逐层定位问题，并保留最小安全证据。
nav_group: troubleshooting
nav_order: 34
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: operations.update-and-platform
next_page_id: troubleshooting.agent-runtime
related_page_ids:
  - install.troubleshooting
  - results.audit-work
---

<a id="first-minute"></a>
## 第一分钟只做只读检查

先记录时间、你刚做了什么、期望什么、实际看到什么。然后执行：

```sh
./bin/loom doctor
./bin/loom version --running
./bin/loom agent list
```

不要一上来重装、删除数据、清空 Thread、`kill -9` 或重放外部消息。许多问题会在版本、端口、dataDir、Agent 状态或 provider 当前状态中直接暴露。

<a id="layers"></a>
## 按层判断

| 现象 | 先看哪一层 | 下一步 |
| --- | --- | --- |
| 页面打不开 | 进程、端口、health、WebUI 资产 | 安装与启动排障 |
| 页面能开，但 Agent 不响应 | Agent、Turn、Approval、Goal、Codex 登录 | Agent 与 Runtime 排障 |
| Turn 不结束或无法继续 | active Turn、watch/interrupt、持久队列 | Agent 与 Runtime 排障 |
| 文件或结果不对 | Turn、diff、Artifact、完成条件 | 结果审计 |
| 群消息没进来或回复没出去 | Connection、Address、Membership、Inbox/Outbox | External 排障 |
| 更新后行为异常 | running commit、dataDir、canary、Gateway | 更新与平台 |
| 数据缺失或恢复失败 | 快照、manifest、Codex sessions | 数据与备份 |

一个现象可能跨层，但先找到第一个不成立的事实，不要同时修改所有层。

<a id="capture"></a>
## 先记录当前身份与版本

记录：

- CodexLoom CLI 与 running service 的 version/commit；
- OS、arch、启动时间、PID、端口与 dataDir；
- stable Agent ID、primary threadId、current turnId；
- 相关 Message、Inbox、Outbox、Membership 或 Artifact ID；
- 目标仓库 commit 与工作树状态；
- provider 对象的当前 ID 与状态。

不要只写“最新版”“那个 Agent”“刚才的群”或“还是不行”。

<a id="observe"></a>
## 观察不等于干预

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread watch AGENT_NAME --tail 50
./bin/loom thread history AGENT_NAME --count 10
./bin/loom turn get TURN_ID --json
```

退出 `thread watch` 不会停止 Turn。`turn completed` 也只表示 Runtime 结束，不证明文件、外发或业务结果正确。

<a id="safe-stop"></a>
## 出现这些情况就先停止破坏性重试

- 当前 checkout 有未提交修改；
- 同一个命令或消息可能已经产生文件、网络或外部副作用；
- dataDir、Agent、Thread 或 provider 身份不确定；
- 错误涉及 token、登录缓存、私有仓库或个人数据；
- 需要扩大 Sandbox、关闭 Approval、使用 root 或暴露网络端口；
- 恢复、删除、归档、发布或主动外发缺少明确授权。

保留当前状态，先收集最小脱敏证据，再决定下一步。

<a id="bug-evidence"></a>
## Bug 报告的最小证据

优先提供：

- 版本与 commit；
- 操作系统与架构；
- 可复现的最短步骤；
- 期望与实际结果；
- stable ID 与时间；
- 去敏后的短错误片段、命令与退出码；
- 最小相关 diff 或 Artifact metadata；
- 已经尝试过的非破坏性检查。

不要上传完整数据目录、整个 rollout、`.env`、token、cookie、Authorization header、群成员信息、私有正文或无关 Thread 内容。

<a id="escalate"></a>
## 什么时候交给 Product 或 Operator

如果问题能稳定复现、涉及数据损坏/恢复、未认证网络暴露、凭据泄漏、重复外发、跨版本迁移或无法确认副作用，就停止自行尝试，并把最小证据、当前停止点和需要的决定交给对应 Product/Operator。

“命令失败”不一定是产品 Bug；“命令成功”也不等于问题已解决。以当前事实与业务验收条件为准。
