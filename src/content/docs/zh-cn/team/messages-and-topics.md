---
page_id: team.messages-and-topics
locale: zh-CN
logical_path: /team/messages-and-topics/
title: Message 还是 Topic
nav_title: Message 与 Topic
description: 按持续时间、整体责任、状态、等待和收口方式选择 Agent Message 或 Topic。
nav_group: team
nav_order: 17
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.first-collaboration
next_page_id: team.needs-you
related_page_ids:
  - continuous-work.schedules-and-triggers
---

<a id="minimum-rule"></a>
## 最小判断

> 如果工作可以通过“一个 Agent 提出明确请求，另一个 Agent 回复结果”完成，用 Message。如果需要持续知道谁负责、现在到哪一步、在等什么、最后由谁整合并宣布完成，用 Topic。

Message 是一次明确交换；Topic 是一个有完成边界的共享工作流。

<a id="use-message"></a>
## 使用 Message

适合：

- 请求对象和所需结果明确；
- 对方回复后跨 Agent 交换基本结束；
- 剩余工作仍由发起方负责；
- 不需要多人共同维护状态；
- 没有跨时间等待条件；
- 收到回复就是这次请求的收口。

Message 可以有因果相连的追问。消息超过一条不自动需要 Topic。

<a id="use-topic"></a>
## 使用 Topic

Topic 适合有明确终点、但需跨多个 Turn 或参与方协调的工作：

1. **持续时间**：跨多个阶段并需要恢复；
2. **整体责任**：一名 Responsible Agent 持续负责整体；
3. **当前状态**：需要保存候选、核验、修正和下一步；
4. **等待条件**：等待 Owner、Agent 或外部事实后继续同一工作；
5. **统一收口**：多个结果必须由 Responsible 整合并核验完成边界。

<a id="decision-table"></a>
## 判断表

| 问题 | Message | Topic |
| --- | --- | --- |
| 工作结果 | 一次明确回复 | 多阶段或多结果整合 |
| 整体责任 | 发起方处理回复 | Responsible 持续负责 |
| 当前状态 | 不需另行维护 | 需跨 Turn 保存和恢复 |
| 等待 | 回复就是等待终点 | 等待后仍继续同一工作 |
| 完成 | 回复后关闭 | 核验完成边界并统一收口 |

<a id="topic-example"></a>
## 最小 Topic 示例

```sh
./bin/loom topic create \
  --title "首期产品周报" \
  --responsible content-editor \
  --purpose "整合研究、成稿和Owner Review，完成可发布候选" \
  --completion "事实通过核验、Owner确认、最终稿冻结" \
  --participant "user-research::负责产品事实与来源"
```

Topic 建立后，仍使用带 `--topic TOPIC_ID` 的 Message 向参与者发出有界请求。Responsible 维护 brief（当前说明）、等待条件、证据和收口。

<a id="overuse"></a>
## 常见过度使用

- 每次 Agent 说话都建 Topic；
- 因来回超过一次就升级；
- 用 Topic 表达永久 Domain 或长期 Team；
- 为单个 Agent 的私下长任务创建共享 Topic；
- 没有 Responsible 或完成条件；
- 把 Topic 当聊天群或资料仓库；
- 工作完成后仍长期保持开放。

<a id="memory-line"></a>
## 一句话记忆

> 只需要“问谁、要什么、回什么”，用 Message。需要“谁负责整件事、当前到哪、等什么、何时算完成”，用 Topic。

Topic 已进入当前 main 与 running。它是薄共享协调记录：一个 Responsible、限定 Participants、purpose／completion boundary、versioned brief、waiting、evidence 与 activity；不拥有 Agent execution lifecycle，也不替代 Thread、Goal 或项目系统。Topic resolved 不级联关闭 Message、Goal、Trigger 或 Needs You。
