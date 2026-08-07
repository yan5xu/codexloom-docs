---
page_id: team.first-collaboration
locale: zh-CN
logical_path: /team/first-collaboration/
title: 完成第一次 Agent 协作
nav_title: 第一次协作
description: 用一个有界请求、明确交付、Review 和结果回流，验证两个长期 Agent 的协作接口。
nav_group: team
nav_order: 16
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.organization-and-collaboration
next_page_id: team.messages-and-topics
related_page_ids:
  - start.first-real-work
---

<a id="what-to-test"></a>
## 第一次协作要验证什么

不要让两个 Agent 先“自由讨论”。第一次只验证一个稳定接口：谁提出什么有界请求，对方交付什么，谁 Review，结果怎样回到原责任主体。

成功不是消息来回很多，而是双方都没有接管对方的 Domain，交接物能被实际使用。

<a id="choose-request"></a>
## 选择一个真实而低风险的请求

适合第一次协作的请求应：

- 来源 Agent 已完成自己的前置判断；
- 目标 Agent 的 Domain 明确拥有所需结果；
- 输入、输出、范围和停止点都能写清；
- 不需要生产、外发、付款或不可逆动作；
- 对方回复后，发起方能实际继续自己的工作。

<a id="request-structure"></a>
## 使用六部分请求

1. **为什么找你**：说明请求与目标 Agent 的 Domain 的关系；
2. **当前上下文**：只提供完成请求所需的最少必要背景；
3. **明确结果**：说清要返回什么；
4. **事实基线**：版本、日期、来源或已确认前提；
5. **边界与停止点**：不做什么，遇到什么需要返回限制；
6. **回复方式**：要求沿原消息回复，保持因果链。

<a id="message-example"></a>
## 发送第一次请求

内容编辑 Agent 可以请求研究 Agent 核验一句产品事实：

```sh
./bin/loom msg user-research \
  --from content-editor \
  --subject "核验产品A功能X的公开状态" \
  --body "请按你的Domain核验产品A功能X截至今天的公开状态，返回结论、官方来源、冲突和限制。不扩展到竞品，不对外发布；若公开来源不足，请明确停在未知。" \
  --response required
```

目标 Agent 沿原消息回复：

```sh
./bin/loom msg --reply-to MESSAGE_ID \
  --from user-research \
  --body "结论、来源、冲突与限制……"
```

`required` 表示这次请求需要因果回复，不表示接收方必须同意发起方的判断。

<a id="review-handoff"></a>
## Review 交接，而不只是回答

发起方检查：

- 结果是否来自目标 Agent 的 Domain；
- 来源、观察、推断与限制是否分开；
- 是否带入过多无关上下文或敏感信息；
- 结果是否足以让发起方继续自己的责任；
- 对方是否被要求替发起方完成最终决定。

研究 Agent 负责事实包；内容编辑 Agent 仍负责如何写入文章。协作不转移最终责任。

<a id="close-loop"></a>
## 完成一次回流

发起方使用结果后，应把实际采用或未采用的情况，以及纠正回给对方，例如“采用了哪项结论、哪项因来源不足而未采用”。这样目标 Agent 才能维护自己的领域判断。

如果一次回复已经完成交接，就不需要创建 Topic。只有工作需要跨阶段状态、等待和统一收口时才升级。
