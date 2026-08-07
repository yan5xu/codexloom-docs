---
page_id: troubleshooting.agent-runtime
locale: zh-CN
logical_path: /troubleshooting/agent-and-runtime/
title: Agent 不响应、Turn 不结束或无法继续
nav_title: Agent 与 Runtime
description: 检查 Agent、Turn、Approval、Goal、Codex Runtime 与持久队列，并按来源安全恢复。
nav_group: troubleshooting
nav_order: 35
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: troubleshooting.index
next_page_id: troubleshooting.external
related_page_ids:
  - continuous-work.control-and-recovery
  - agents.thread-and-context
---

<a id="identify"></a>
## 先确认你看的就是同一个 Agent 和 Turn

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread history AGENT_NAME --count 10
./bin/loom thread watch AGENT_NAME --tail 50
```

核对 stable Agent ID、primary threadId、currentTurnId、cwd、Sandbox、Approval、Provider/model 与 active Goal。浏览器里同名文字、旧标签页或另一个 dataDir 不能代替稳定 ID。

<a id="codex"></a>
## 页面正常但模型不工作

```sh
codex --version
codex login status
./bin/loom doctor
```

health ok 只证明 Hub 与 store 已打开，不证明 Codex 登录、模型调用或网络可用。确认 Codex CLI 在运行服务的 PATH 中、登录有效、CLI 与 service commit 匹配，并查看本次 Agent 的 Provider/model 绑定。

Provider verify 只证明最小认证和请求路径，不证明复杂任务、文件、价格或长期稳定性。

<a id="approval"></a>
## 检查是否在等 Approval

```sh
./bin/loom approve AGENT_NAME APPROVAL_ID
./bin/loom reject AGENT_NAME APPROVAL_ID
```

Approval 只回答当前动作。approve 后 Turn 可能继续；reject 后 Agent 也可能换方案。不要因为想“让它快点动”就改成 `danger-full-access` 或 approval `never`。

如果动作需要真实业务授权，即使 Runtime 没有弹 Approval，也应先停下向 Owner 确认。

<a id="goal"></a>
## 检查 active Goal

active Goal 可以在一个 Turn 结束后继续启动 continuation。要真正停止持续运行，先 pause Goal，确认状态，再 interrupt 当前 Turn。

如果 Goal 已 blocked、paused、usage limited、budget limited 或 complete，它不会继续自动占用执行权；普通持久队列仍可能有工作等待处理。

不要把“Turn 又开始了”直接判断为重复 Bug，先检查是否是 Goal continuation、Schedule、Trigger、Message 或 Inbox 的新 occurrence。

<a id="interrupt"></a>
## Turn 卡住时安全中断

```sh
./bin/loom thread interrupt AGENT_NAME
```

interrupt 不是 rollback。中断后等待 terminal event，再检查 history、文件、Message/Inbox/Outbox 和 provider 当前状态。

不要用 `kill -9` 或重启代替第一步排障。已经发生的文件写入、命令、网络调用或外部发送不会自动撤销。

<a id="busy"></a>
## Agent 正在运行时，普通 send 不能稳定插队

active Turn 中普通 `thread send` 不会成为可靠的 mid-Turn follow-up，可能返回冲突或进入错误预期。需要回答 Agent 发出的 required Message 或当前 Turn 可接受的输入时，应使用对应因果回复路径；其他需求等 Agent 空闲后再发送有界 continuation。

不要通过连续点击发送制造多个重复任务。

<a id="recover"></a>
## 按来源恢复

- Direct task：检查副作用后发送新的明确 continuation；
- Agent Message：检查 delivery/handling，必要时 `loom msg retry MESSAGE_ID`；
- External Inbox：检查 Inbox、可能已创建的 Outbox 与 provider，再走受管 retry；
- Schedule/Trigger：重新读取当前外部状态，再决定 retry 或人工 continuation；
- restart orphan：使用 WebUI Continue，按原 Message/Inbox 来源恢复。

retry 不天然幂等。原动作可能已经在 provider 成功，只是回执丢失。

<a id="context"></a>
## Agent “忘了”或答非所问

```sh
./bin/loom context explain AGENT_NAME
./bin/loom context coverage AGENT_NAME
./bin/loom thread history AGENT_NAME --count 20
```

检查是否回到了同一 stable Agent/primary Thread，Profile 是否仍正确，当前任务是否跨出 Domain，以及关键事实是否只存在于压缩前的长历史。

重要事实重新读取权威来源；稳定责任写入 Profile；可复用方法进入 Skill；需要引用和更新的事实进入文档、Topic 或 Artifact。不要把所有旧正文都继续塞进当前 Turn。

<a id="evidence"></a>
## 仍无法恢复时

保留 Agent ID、threadId、turnId、状态时间线、Approval/Goal、Provider/model、去敏短错误、最小文件 diff 与恢复尝试。不要删除 Agent、清空数据目录或新建同名 Agent 来掩盖问题。

<a id="current-runtime-corrections"></a>
## 当前 Runtime 纠正

- custom Provider 的 model ID 是 opaque、大小写敏感值；只有非受管 custom Provider 的明确 no-channel／model-not-found、且精确引用当前 model ID，才投影为本地配置失败。
- thread/inject_items 或 thread/resume timeout 是 indeterminate effect，不是“肯定失败”。同一 CodexHost generation 会按 Thread fail closed；冷重建后只沿原 Message ID 恢复一次，并保留 Topic、source Turn 与 reply lineage。
- 静默阻塞不会自动创建 Needs You；Codex tool approval 使用单独 pending-approval 路径。
