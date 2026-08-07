---
page_id: reference.faq
locale: zh-CN
logical_path: /reference/faq/
title: 常见问题
nav_title: FAQ
description: 回答新用户最常问的定位、安装、平台、长期 Agent、Context、Skill、Team、模型、External、安全与验收问题。
nav_group: reference
nav_order: 40
doc_type: faq
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: reference.current-limitations
related_page_ids:
  - docs.index
  - reference.current-limitations
---

<a id="what-is"></a>
## CodexLoom 到底解决什么问题？

它把一次次独立的 Codex 工作，组织成由长期 Agent 持续负责、可以由 Owner 治理的责任系统。每个 Agent 有稳定身份、Domain、Scope 与 primary Thread，并能通过 Message、Topic、Needs You、Goal、Schedule、Trigger 和 External 与其他主体协作。

如果你的任务都是一次性的、彼此无关，也不需要长期责任、复盘或协作，直接使用 Codex 会话可能更简单。

<a id="codex-first"></a>
## 使用 CodexLoom 前必须先安装 Codex 吗？

必须。CodexLoom 建立在 Codex CLI / app-server 之上，不包含或替代 Codex。

默认 OpenAI 支持路径是安装 Codex CLI、使用 ChatGPT 身份登录，并确认：

```sh
codex --version
codex login status
```

CodexLoom 文档不会要求你把 OpenAI API key 交给 CodexLoom。

选择 `requires_openai_auth=false` 的 custom Provider 时，实际 Turn 使用该 Provider 自己的凭据，不需要另一份 OpenAI 登录；Codex CLI／app-server 仍是硬依赖。创建对话框只列已配置且凭据就绪的 Provider。

<a id="installer"></a>
## 有可以直接下载的客户端或安装包吗？

当前没有稳定 Release、预编译二进制、macOS/Windows installer、Homebrew 包或官方 system service 安装器。公开路径是 clone 源码、检出精确 commit、执行 `make build`，再前台启动 `./bin/codex-loom`。

不要把 `0.1.0-dev`、旧开发 tag 或前端 package version 当作稳定发行版。

<a id="windows"></a>
## 支持 Windows、WSL、Linux 或其他 macOS 架构吗？

当前没有正式 OS/CPU 支持矩阵或 CI platform matrix。macOS arm64 已在本机验证；其他 macOS 架构、Linux、WSL 与 Native Windows 尚未形成公开支持合同。

源码可交叉编译或依赖支持某平台，不等于完整产品已支持。遇到未验证平台时，请保留 OS、arch、工具版本、构建阶段和最小错误证据。

<a id="codex-session"></a>
## 长期 Agent 和直接打开一个 Codex 会话有什么区别？

直接 Codex 会话从当前任务出发。长期 Agent 从稳定责任出发：同一个 Agent 持续负责一个 Domain，沿同一 primary Thread 继续，保留 Profile 与工作轨迹，并能与其他长期责任主体协作。

长期并不意味着所有工作都应塞进同一个 Agent。一次性任务、彼此独立的工作或固定流程，仍可直接用 Codex 会话、Task 或 Skill。

<a id="one-thread"></a>
## 一个 Agent 只有一个固定 Thread 吗？

当前一个 Agent 绑定一个 primary Thread。这让长期责任、上下文和恢复入口保持连续，但不是说所有主题都必须放进同一个 Agent。

如果另一类反复工作需要独立积累判断、上下文和责任，而且继续放入原 Agent 会模糊 Domain，就创建第二个 Agent。当前多 Thread Agent 与一键无损 Thread 迁移尚未建模。

<a id="context-interference"></a>
## 不同主题放在同一个 Thread，会不会互相干扰？

会有这种风险。Compaction 会保留连续性，但不能保证逐字保留所有旧事实与纠偏；大量不相关正文也可能干扰当前任务。

处理方法不是无限追加历史，而是：保持 Domain 边界；重要事实重新读取权威来源；稳定责任写进 Profile；可复用方法进入 Skill；需要查询、引用和更新的事实进入文档、Topic 或 Artifact。主题长期不同，就拆成不同 Agent。

<a id="automatic-skill"></a>
## CodexLoom 会自动把纠偏沉淀成 Skill 吗？

当前不会。Thread 中的经验不会自动改写为稳定 Skill。

先在真实工作中观察一项方法是否反复有效，再由 Owner/Agent 明确提炼、Review、版本化并安装 Skill。不要把一次成功或未经核验的偏好直接固化成全局方法。

<a id="second-agent"></a>
## 什么时候创建第二个 Agent 或 Team？

不要因为第一个 Agent 忙就立刻拆分。只有另一类长期工作需要独立积累判断、上下文和责任，而且原 Domain 已经变得模糊时，才创建第二个 Agent。

两个 Agent 存在后，再判断是 Organization（子责任与整体负责）还是 Collaboration（独立 Domain 长期交换输入结果）。关系不会自动授权或让 Team 自治。

<a id="delete-team"></a>
## 怎样删除一个 Team？

CodexLoom 的 Team 是 Agent 与 Relationship 的投影，不是一个独立容器。先确认你要删除的是 Organization 还是 Collaboration 关系，再按稳定 relationship ID 删除：

```sh
./bin/loom team organization delete RELATIONSHIP_ID
./bin/loom team collaboration delete RELATIONSHIP_ID
```

删除关系不会自动归档 Agent、删除 Thread、撤销 External Membership 或清除数据。要停止长期 Agent，单独 Review 后使用 Agent archive 流程。

<a id="model"></a>
## 怎样修改 Agent 使用的模型或 Provider？

先配置并 verify Provider，再切换 Agent 的 Provider/model：

```sh
./bin/loom provider list
./bin/loom provider verify PROVIDER_ID
./bin/loom agent provider AGENT_NAME \
  --provider PROVIDER_ID \
  --model MODEL_ID
```

Provider 绑定属于 Agent 的 primary Thread，不是每个 Turn 独立选择。切换不是透明热切换；要等 Agent、Approval、Goal 与投递安全停下，并用小型可 Review 任务验收。

custom Provider model ID 保持 opaque 且大小写敏感；只有非受管 custom Provider 的明确 no-channel／model-not-found、并精确引用当前 model ID，才被投影为本地配置错误。custom → OpenAI 会 cold-resume 同一 Thread，但兼容处理可能清空不兼容 reasoning item 的 plaintext content，因此不要承诺完整 reasoning history 一字不变。

<a id="group-bot"></a>
## 可以用 CodexLoom 做群问答机器人吗？

可以作为一个 External 使用场景，但先要有一个边界清楚的长期 Agent，再配置平台 Connection、Agent Address 和每个群/channel 的 Conversation Membership。

首次只开放一个测试群，使用结构化 mention、`reply_only` 和最小权限。不要让内部高权限 Agent 同时进入公开群；群机器人也不能绕过 Sandbox、Approval、凭据与外发授权。

当前 External messaging adapters 是飞书/Lark、Slack 与 Parall；Microsoft Teams messaging adapter 未实现。GitHub 是另一个已交付的 Trigger provider，不属于这个 messaging adapter 清单。

<a id="cost"></a>
## 怎样控制 Token 或模型成本？

先收窄 Domain、减少重复背景、让 Agent 重读权威来源，并把稳定方法/事实分流到 Profile、Skill 与文档。选择更便宜模型前，用真实小任务验证工具、文件、准确性和延迟。

Overview 的 Token Usage 是调用量，不是货币成本或订阅额度。不同 Provider 的价格、缓存和计费口径不能从统一 Token 数直接推断。

<a id="success"></a>
## 怎样判断安装、Agent 工作或外发真的成功？

分三层：

1. 工具执行成功，例如 command exit 0；
2. Turn 或 provider 操作到达 terminal 状态；
3. 文件、Artifact、diff、测试、平台当前状态和事先写明的业务完成条件真正成立。

只有第三层有足够证据，才能宣布业务成功。WebUI 能打开、health ok、`turn completed`、Artifact 存在或 provider receipt 都不能单独证明最终正确。

<a id="safe"></a>
## 最重要的安全限制是什么？

当前普通 Hub 监听所有网络接口，HTTP API 没有统一认证。不要把 4870 暴露到公网、LAN、端口转发或 tunnel。

新 Agent 未显式设置时默认 `danger-full-access` 与 approval `never`，这不是安全推荐。第一次真实任务先回读并收紧 Runtime；任何生产、外发、删除、花费或敏感数据动作都要有真实授权。
