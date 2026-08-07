---
page_id: start.create-first-agent
locale: zh-CN
logical_path: /getting-started/create-first-agent/
title: 创建第一个长期 Agent
nav_title: 第一个 Agent
description: 从真实重复责任中选择第一个 Agent，写出最小 Identity、Domain 和 Scope，并为第一次工作保留安全边界。
nav_group: getting-started
nav_order: 5
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.what-is-codexloom
next_page_id: start.first-real-work
related_page_ids:
  - agents.profile
  - agents.workspace-and-runtime
---

<a id="what-you-will-do"></a>
## 你将完成什么

这一页帮助你建立一个最小可工作的长期 Agent：

1. 从已经反复发生的真实工作中选择一个窄领域；
2. 判断它确实需要长期责任，而不只是一次任务或 Skill；
3. 写出最小 Identity、Domain 和 Scope；
4. 选择与责任直接相关的工作目录；
5. 在第一次工作前保留较窄、可逆的运行边界。

第一次不追求设计未来整支 Team。你只需要建立一个能够接收真实工作、产出可检查结果，并在两三轮中接受修订的责任假设。

<a id="choose-real-work"></a>
## 1. 从已经发生的工作中选择

优先选择同时满足较多以下条件的工作：

- 过去几周或几个月已经出现过多次；
- 下一次判断会用到过去的事实、决定、来源或未决问题；
- 能定期交出 Owner 容易检查的结果；
- 边界较窄，第一次做错也容易纠正；
- 暂时不需要直接发布生产、花钱、删除数据或代表 Owner 作重大承诺；
- 你愿意继续把同类工作交给同一个 Agent。

研究、开发、写作和整理都可能成为第一个 Agent。类别本身没有优先级。

一个有用的反问是：

> 如果这个 Agent 明天消失，损失的只是一种执行能力，还是一个持续理解历史、承担后续责任并能被别人找到的领域主人？

只有后一种情况，才强烈指向长期 Agent。

<a id="avoid-first-agent"></a>
## 2. 避开不适合起步的选择

第一次不要优先创建：

- 什么都做的万能个人助理；
- 完成后没有持续责任的一次性大项目；
- 完全依照固定步骤运行的机械流程；
- 一开始就需要生产发布、付款或不可逆数据操作的高风险角色；
- 只有愿望、没有真实输入和验收方式的领域；
- Owner 自己也无法判断结果好坏的工作。

如果还不确定，先把工作作为普通任务运行。观察是否反复重建相同背景、寻找同一个负责人、重复相似判断；证据出现后再创建 Agent。

<a id="minimum-profile"></a>
## 3. 写出最小 Profile

Profile 是一份最小可工作的责任声明，不是简历，也不需要第一次就设计正确。

### Identity：这个长期工作的主体是谁

Identity 回答：

> 它以什么身份长期工作，主要为谁创造什么结果？

一两句话即可。例如：

> 产品用户研究 Agent，长期理解用户在真实使用中的问题，并把访谈与反馈转化为可核验的研究结论。

### Domain：哪些事情长期归它理解和负责

Domain 回答：

> 哪一类对象、事实和判断会持续进入这里？哪一项相邻领域明确不属于这里？

例如：

> 长期负责用户访谈、反馈证据、问题模式和用户研究结论。产品优先级、Roadmap 和功能实现不属于本 Domain。

### Scope：它做到哪里，在哪里停止

第一次写 3～5 条即可：

- 2～3 条主要职责；
- 1～2 条明确边界或停止条件。

例如：

- 接收明确的用户研究问题，设计和整理访谈；
- 汇总反馈证据，区分观察、推断和研究结论；
- 维护结论与来源之间的可追溯关系；
- 不决定产品优先级，不修改产品代码，不承诺交付时间；
- 研究需要转化为产品决定时，停在证据与建议处，由产品责任人决定。

Profile 不会自动授予工具、凭证、文件写入、发布或对外行动权限。

<a id="profile-check"></a>
## 4. 检查 Profile 是否足以开始

用三个问题检查：

1. 新请求到来时，能否判断它大致该不该进入这个 Agent？
2. Agent 接到请求后，能否判断自己应该负责到什么结果？
3. 到达边界时，Owner 和 Agent 能否看出它应该停止，而不是继续猜测？

三个问题都有基本答案，就足以开始真实工作。第一版不需要覆盖所有例外。

<a id="workspace"></a>
## 5. 选择最小工作目录

工作目录决定 Agent 从哪里开始读取和操作文件，不等于 Domain，也不自动构成安全边界。

第一次选择：

- 与这项长期责任直接相关的仓库或资料目录；
- 不包含无关业务、密钥或大量私人资料；
- Owner 能够检查其中的输入和改动；
- 即使 Agent 暂时只读，也不需要把整个 Home 目录交给它。

如果工作跨多个仓库，先选最主要的一个。等真实任务证明需要更多范围，再明确扩展。

<a id="runtime-boundary"></a>
## 6. 从较窄的运行边界开始

第一次优先让 Agent 负责准备、分析和形成候选结果，再交给 Owner Review。

在没有单独授权前，不应让它：

- 推送远端分支或合并 PR；
- 发布生产或修改 DNS；
- 删除重要数据；
- 使用新的凭证、付款或扩大外部权限；
- 代表 Owner 对外作承诺。

如果任务需要修改文件，先把允许修改的仓库、文件范围和验收方式说清。生产、外发和不可逆动作即使与 Domain 有关，也仍需要真实权限和明确授权。

<a id="create-and-check"></a>
## 7. 创建并检查 Agent

### 使用 WebUI

1. 打开 CodexLoom，点击 **New agent**；
2. 填写稳定名称和工作目录；
3. 选择已经配置的 Provider 与模型；默认使用 OpenAI／Codex default，自定义 Provider 必须先完成配置与 verify；
4. 打开新 Agent 的 workspace；
5. 在 Agent Inspector 的 **Profile** 中写入 Identity、Domain 和 Scope；
6. 在第一次真实工作前，检查模型、Sandbox 与 Approval 是否符合当前任务。

新 Agent 可以先创建、后补 Profile；系统不会因为 Profile 为空而阻止 Agent 运行。Profile 只有在显式保存至少一个字段后才开始版本化。

### 使用 CLI

以下示例为第一次只读研究任务显式选择较窄边界：

```sh
./bin/loom agent create ai-product-watch \
  --cwd /path/to/research-workspace \
  --sandbox read-only \
  --approval on-request
```

然后写入最小 Profile：

```sh
./bin/loom profile set ai-product-watch \
  --identity "长期观察指定 AI 产品并维护可核验结论" \
  --domain "指定产品的公开发布、能力变化、来源和历史判断" \
  --scope "核验公开来源并维护待验证问题；不采购、不对外发布、不把传闻写成结论"
```

检查稳定 Agent、Profile 与 primary Thread 绑定：

```sh
./bin/loom agent list
./bin/loom agent get ai-product-watch
```

> 当前公开版本在未显式指定时会使用 `danger-full-access` 和 `approval=never`。它们不适合作为新用户的默认安全假设。第一次任务应明确检查并设置与实际工作相符的 Sandbox 与 Approval；需要写文件时再为明确目录和任务扩展权限。

<a id="minimum-example"></a>
## 8. 一个最小例子

假设你每周都会观察几家 AI 产品，每次都要重新找资料，还经常忘记上周确认过什么。

可以创建一个窄的“AI 产品观察 Agent”：

- **Identity**：长期观察指定 AI 产品，并把公开变化转化为有来源、可复核的简报；
- **Domain**：指定 3～5 个产品的公开发布、能力变化、来源和历史判断；采购、投资和产品战略不属于这里；
- **Scope**：核验公开来源、记录变化和不确定性、维护待跟进问题；不主动购买、不对外发布、不把传闻当结论。

它第一次不需要覆盖整个行业。下一页会把一项真实工作交给它，用结果验证这个长期责任是否可工作。

<a id="current-create-contract"></a>
## 当前创建合同

- WebUI 只列出已配置且凭据就绪的 Provider：优先 OpenAI；若 OpenAI 不可创建，则选择第一个可创建 Provider。
- OpenAI 的空 model 表示 Codex default；custom Provider 必须有明确 model，UI 默认使用其目录第一项。DeepSeek 省略 model 时收敛到当前唯一的 `deepseek-v4-flash`。
- Agent name 必须匹配 `[a-zA-Z0-9_-]+`，当前不支持中文名称。
- WebUI 要求 cwd 为绝对路径；CLI 会把输入归一化为绝对路径。Hub 没有独立的“存在且绝对”schema preflight，不可用 cwd 可能在 Codex Thread 启动时使创建失败。
