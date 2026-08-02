---
page_id: agents.profile
locale: zh-CN
logical_path: /agents/profile/
title: 定义和修订 Agent Profile
nav_title: Profile
description: 用 Identity、Domain 与 Scope 表达一个长期 Agent 的当前责任和停止点。
nav_group: agents
nav_order: 9
doc_type: how-to
status: experimental
verified_against: "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f"
last_reviewed: "2026-08-02"
previous_page_id: agents.long-lived-agent
next_page_id: agents.workspace-and-runtime
related_page_ids:
  - start.create-first-agent
  - agents.durable-knowledge
---

<a id="profile-purpose"></a>
## Profile 是当前责任声明

Profile 不是简历、人格设定或完整知识库。它让 Owner、Agent 自己和协作方看见：这个稳定责任主体是谁、长期负责什么、做到哪里停止。

Profile 由 Identity、Domain 与 Scope 组成。第一次不必设计完美，但要足以支持真实工作和边界判断。

如果你还没有创建第一个 Agent，先阅读[创建第一个长期 Agent](/getting-started/create-first-agent/)；本页重点说明 Agent 已经运行后，怎样持续定义和修订它的责任。

<a id="identity"></a>
## Identity：谁长期负责，为什么存在

Identity 回答：

> 它以什么身份长期工作，主要为谁创造什么结果？

一两句话通常够用。写稳定角色和长期结果，不要先写性格、履历或宏大愿景。

可用句式：

> 负责 ___ 的长期 Agent，持续把 ___ 转化为 ___。

<a id="domain"></a>
## Domain：什么长期归它理解和负责

Domain 回答：

> 哪类对象、事实和判断会持续进入这里？哪个容易混淆的相邻领域不属于这里？

Domain 不是会结束的任务清单。至少写出一个长期核心对象和一个明确相邻边界。

<a id="scope"></a>
## Scope：具体做到哪里，在哪里停止

Scope 回答：

> 它会做什么、不会做什么；遇到什么情况必须停止、询问或交给其他责任主体？

第一次写 3～5 条即可：2～3 条主要职责，加 1～2 条边界或停止条件。

把职责写进 Scope 不会自动授予工具、凭证、发布、外部发送或对外承诺权限。

<a id="minimum-example"></a>
## 最小示例

**Identity**

> 产品用户研究 Agent，长期理解用户在真实使用中的问题，并把访谈与反馈转化为可核验的研究结论。

**Domain**

> 长期负责用户访谈、反馈证据、问题模式和研究结论。产品优先级、Roadmap 和功能实现不属于本 Domain。

**Scope**

- 接收明确的用户研究问题，设计和整理访谈；
- 区分原始观察、推断与研究结论；
- 维护结论与来源之间的可追溯关系；
- 不决定产品优先级，不修改产品代码，不承诺交付时间；
- 需要转化为产品决定时，停在证据与建议处。

<a id="update-profile"></a>
## 用真实证据修订

不要因为一次意外请求就重写 Profile。先观察两三轮：

- 哪些请求反复进入但其实不属于它；
- 哪些判断每次都需要 Owner 重新确认；
- 哪些遗漏责任导致无人跟进；
- 哪些边界过宽，让它承担了多个不同领域。

Profile 应表达现在有效的责任，而不是保存全部历史。项目进度、临时偏好、详细操作步骤和大量事实应放到更合适的持久对象中。

<a id="profile-cli"></a>
## 设置并回读 Profile

```sh
./bin/loom profile set user-research \
  --identity "负责产品用户研究的长期 Agent" \
  --domain "用户访谈、反馈证据与研究结论；不拥有产品优先级和实现" \
  --scope "整理访谈、区分观察与推断、维护来源；不改代码、不承诺时间"

./bin/loom profile get user-research
```

命令成功只证明 Profile 已保存并可回读，不证明这份责任设计已经适合真实业务。仍需用后续工作验证。

<a id="profile-check"></a>
## 修订前检查

1. 新请求到来时，能否判断是否应该进入这个 Agent？
2. Agent 接到请求后，能否判断负责到什么结果？
3. 到达边界时，能否看出它应该停止？
4. 这次修改是在纠正长期责任，还是把一次性过程塞进 Profile？

前三问有基本答案，第四问也能区分，就足以继续工作。
