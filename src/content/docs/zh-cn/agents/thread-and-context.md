---
page_id: agents.thread-and-context
locale: zh-CN
logical_path: /agents/thread-and-context/
title: Thread、Context 与压缩
nav_title: Thread 与 Context
description: 理解历史持久化、当前模型上下文与 compaction 之间的区别。
nav_group: agents
nav_order: 11
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.workspace-and-runtime
next_page_id: agents.durable-knowledge
related_page_ids:
  - agents.long-lived-agent
  - agents.durable-knowledge
---

<a id="three-layers"></a>
## 必须分开的三层

1. **历史仍然存在**：Thread rollout 中保存过往对话、工具调用和轨迹；
2. **当前 Turn 能直接使用**：模型只看到当前有限上下文、近期轨迹、压缩摘要和本轮重新读取的材料；
3. **长期规则已经维护**：只有写入 Profile、Skill、文档、Topic 等持久对象并继续维护的内容，才是相应层级的当前声明。

能在历史里翻到，不等于这一 Turn 已经直接看到或能精确复述。

<a id="what-compaction-does"></a>
## Compaction 改变什么

Compaction 会压缩模型当前可见的旧历史。它不会因为发生压缩就删除 CodexLoom Agent，也不会自动更换 stable Agent ID 或 primary Thread。

压缩摘要不是长期规则仓库。它可能保留主要轨迹，但不能承诺逐字保留每个版本号、ID、例外、工具输出和早期纠正。

因此，Thread 变长后默认继续同一个 Agent，不要仅因 compaction 就创建新 Agent 或新 Thread。

<a id="loom-context"></a>
## CodexLoom 会恢复什么

CodexLoom 在新的真实 Turn 中重新提供当前 Agent 的稳定身份与持久责任上下文，例如 Profile 和直接关系快照。它不把全部 Thread 历史复制成第二份长期记忆，也不把历史中的每句话升级为当前规则。

记住一个边界：一次 active Turn 中途发生的上下文变化，不等于同一 Turn 立即重新加载全部持久上下文。需要精确事实时，主动重新读取权威材料。

<a id="detect-missing-context"></a>
## 什么时候应该重新核验

出现以下信号时，不要依赖模糊记忆：

- 只能大致复述，给不出精确版本、ID 或来源；
- 与当前文档、Topic brief 或 provider 状态冲突；
- 早期规则很关键，但近期工作已经跨越大量不同内容；
- 历史中存在多次互相矛盾的纠正；
- 即将进行发布、权限、生产或不可逆操作。

让 Agent 重新读取权威文件、当前状态或冻结 Artifact，并在输出中区分历史、当前事实和推断。

<a id="inspect-context"></a>
## 可用的只读检查

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread history AGENT_NAME --count 20
./bin/loom context explain AGENT_NAME --json
./bin/loom context coverage AGENT_NAME --json
./bin/loom profile get AGENT_NAME
```

这些入口可以帮助你核对 Agent、primary Thread、最近历史与持久上下文覆盖，但不能证明“所有关键历史都还记得”。Token 使用量也不是记忆正确性的证明。

<a id="default-response"></a>
## 默认处理

- 继续同一个 Agent 与 primary Thread；
- 在新 Turn 中显式引用需要重新读取的长期资产；
- 需要精确事实时，重新读取当前权威来源，不依赖模糊复述。

只有职责真正拆分、需要刻意隔离，或原 Thread 已无法恢复时，才规划新的 Agent／Thread，并做显式交接和验收。

责任、方法、事实资产与一次性过程应该分别放在哪里，见下一页[Profile、Skill、文档与 Thread](/agents/durable-knowledge/)。

<a id="manual-compaction"></a>
## 手动压缩与迁移边界

主要入口是对目标 Agent 发送 `/compact`，或运行 `loom compact <agent>`；CLI reference 还记录兼容 alias `loom thread compact <agent>`。压缩只在 Turn 之间执行，并拒绝 active Turn、pending approval、active Goal 和 provider-switch state。当前没有安装前本机 Codex CLI Thread 的批量 import／adopt 命令；即时 remote resume 不等于批量迁移。
