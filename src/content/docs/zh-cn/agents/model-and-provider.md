---
page_id: agents.model-provider
locale: zh-CN
logical_path: /agents/model-and-provider/
title: 选择和切换模型与 Provider
nav_title: 模型与 Provider
description: 为 Agent 选择当前受支持的 Provider 与模型，并安全完成验证和切换。
nav_group: agents
nav_order: 13
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.durable-knowledge
next_page_id: team.add-second-agent
related_page_ids:
  - start.create-first-agent
  - observe.overview
---

<a id="provider-model-agent"></a>
## Provider、模型与 Agent 的关系

当前公开代码主线（public main）允许为 Agent 选择 Provider、模型和推理档位。Provider 绑定到 Agent 的 primary Thread，不是每个 Turn 临时选择一次。

同一个 CodexLoom 实例可以让不同 Agent 使用不同的已配置 Provider，但这不表示任意第三方 Provider 都已兼容，也不表示切换是无中断热切换。

<a id="before-switch"></a>
## 切换前先回答三个问题

1. 目标 Provider 是否已配置并通过最小验证？
2. 目标模型是否出现在当前受管模型目录中？
3. 这个 Agent 当前是否空闲，是否存在审批、Goal 或投递中的工作？

Provider verify 成功只证明最小请求、认证和请求链路成功，不证明复杂任务质量、文件能力、价格或长期稳定性。

<a id="provider-cli"></a>
## 查看与验证 Provider

```sh
./bin/loom provider list
./bin/loom provider get PROVIDER_ID
./bin/loom provider verify PROVIDER_ID
```

Provider 的写入与 verify 受本机管理边界保护。凭证仍由相应 runtime 配置或环境变量管理；CodexLoom 不应在普通输出中返回明文 API key。

不要把真实 Token、完整凭证文件或私有 endpoint 复制到文档、Thread 或 Bug 报告中。

<a id="switch-agent"></a>
## 为 Agent 选择 Provider 与模型

```sh
./bin/loom agent provider AGENT_NAME \
  --provider PROVIDER_ID \
  --model MODEL_ID
```

在 WebUI 中，也可以从创建 Agent 或 Agent 配置入口选择 Provider、模型和推理档位。完成后回读 Agent 配置和 Provider 状态，再交付一项小而可核验的真实任务。

<a id="switch-boundary"></a>
## 切换不是无感热切换

当前切换路径会为目标 primary Thread 建立冷恢复，并可能短暂重启共享 Codex runtime。切换前要求相关运行状态满足安全条件，例如没有 active Turn、pending approval、active Goal 或正在投递的持久消息。

切换失败时，产品会尝试保留或恢复旧绑定；这不等于业务任务会自动重试，也不等于可以跳过结果核验。

<a id="catalog"></a>
## 模型目录是版本化运行事实

模型目录决定当前 UI 和 CLI 可选模型、元数据与默认值。目录可以随 Codex 与 Provider 支持变化，并在 Host 启动时加载。

不要把某次目录中的模型列表写成永久合同。升级 Codex、替换目录或调整 Provider 后，应重新核验模型列表、默认值、兼容性与所需重启。

<a id="deepseek-boundary"></a>
## DeepSeek 的当前边界

当前公开代码主线纳入并验证的是受管目录中明确列出的 DeepSeek 模型与 Responses 路径。不要由此推断：

- 所有 DeepSeek 模型或任意第三方 Provider 都已兼容；
- 图片、文件、后台运行或所有 Responses 参数均受支持；
- Provider 切换不中断其他 Agent；
- Token Usage 等于跨 Provider 的价格或账单。

以当前 Provider 状态、模型目录和产品文档为准。

<a id="verify-result"></a>
## 切换后的最小验收

1. 回读 Agent 的 Provider 与模型绑定；
2. 确认共享 runtime 已恢复可用；
3. 发送一个小型、只读、结果可核验的任务；
4. 检查实际 Turn 使用的 Provider／模型与输出证据；
5. 再逐步恢复正常工作负载。

不要只看命令退出码、Provider verify 或 UI 选中状态就宣布迁移成功。

<a id="routing-and-history"></a>
## 路由错误与历史兼容范围

no-channel／model-not-found 的 Loom 配置错误投影只适用于非受管 custom Provider，而且 Provider 错误必须精确引用当前大小写敏感 model ID；managed／builtin Provider 保留原始错误。custom Provider 切回 OpenAI 会重启共享 CodexHost，并在同一 primary Thread 上 cold-resume。为兼容 OpenAI，Runtime 可能清空不兼容 reasoning item 的 plaintext content，并先保留 rollback backup；准确表述是“保留同一 Thread 与其余兼容历史”，不是“完整 reasoning history 一字不变”。
