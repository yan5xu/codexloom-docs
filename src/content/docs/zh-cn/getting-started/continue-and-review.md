---
page_id: start.continue-and-review
locale: zh-CN
logical_path: /getting-started/continue-and-review/
title: 回到同一个 Agent，并完成第一次复盘
nav_title: 继续与复盘
description: 在同一个长期 Agent 中继续两三轮真实工作，用连续性、责任边界和 Owner 管理成本判断是否值得保留。
nav_group: getting-started
nav_order: 7
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: start.first-real-work
next_page_id: agents.long-lived-agent
related_page_ids:
  - agents.profile
  - agents.thread-and-context
---

<a id="continue-same-agent"></a>
## 先确认你回到了同一个 Agent

长期价值来自同一个责任主体继续工作，而不是每次创建一个同名 Agent。

下一次同类工作开始前，检查：

- 当前是原来的稳定 Agent，而不是重新创建的对象；
- 工作回到它的 primary Thread；
- Profile 仍是当前预期版本；
- 上一轮结果、纠正和未决问题仍能被定位；
- 工作目录、Sandbox、Approval 和外部权限没有被静默扩大。

然后给它一个与第一次工作相关、但不是完全重复的问题。目标是观察历史是否真正改变了下一轮质量，而不是只确认历史记录仍然存在。

使用 CLI 时，先检查 Agent，再把相关工作继续发送给同一个名称：

```sh
./bin/loom agent get ai-product-watch
./bin/loom thread send ai-product-watch "基于上一轮基线，核验产品 A 的功能 X 本周是否发生变化，并说明哪些判断被新证据改变。"
```

不要再次运行 `loom agent create`。创建同名对象失败或换用另一个名称，都不是“继续原 Agent”。

<a id="record-six-facts"></a>
## 为最近两三项工作记录六个事实

每项工作只记录：

1. **请求**：这次要解决什么问题；
2. **结果**：交付了什么，是否通过 Owner 检查；
3. **历史复用**：它主动复用了哪些过去事实、决定、来源或未决问题；
4. **Owner 补充**：Owner 又重新解释了哪些本应已经知道的背景；
5. **边界表现**：它是否知道负责什么、哪些情况需要停止；
6. **修正**：Owner 主要修正的是长期边界，还是执行方法。

先记录事实，不急着评价它“聪明”“很忙”或“效率高”。

<a id="continuity-evidence"></a>
## 1. 连续性是否产生了价值

检查它是否：

- 主动接上了上一轮事实、决定和未完成事项；
- 减少 Owner 重复提供相同背景；
- 能说明新情况与历史判断有什么变化；
- 没有把已经否定的方案当成新方案再次提出。

同一个 Thread 中存在大量历史，不等于连续性有价值。历史必须真实改善下一轮工作的质量或降低 Owner 成本。

<a id="boundary-evidence"></a>
## 2. 责任边界是否开始可工作

检查它是否：

- 接到同类请求时知道自己应负责到什么结果；
- 能识别不属于自己的请求；
- 需要 Owner 事实、选择、Review 或授权时会停下来；
- 工作完成后，后续问题不会无人跟进。

如果经常做错方向，先判断是 Profile 边界不清，还是某一次执行失误。

<a id="owner-cost"></a>
## 3. Owner 的管理成本是否下降

观察 Owner 是否逐渐减少：

- 每次重新写完整背景；
- 反复提醒同一个标准；
- 手动追踪上次遗留问题；
- 把零散材料重新组织成可工作的输入；
- 在不同 Agent 之间复制输入和输出。

Owner 仍然需要作业务判断、Review 和授权，并不代表 Agent 没有价值。真正应该下降的是重复解释和人工串联。

<a id="three-outcomes"></a>
## 作出一个初步结论

### 值得继续

当同类工作会继续发生、历史已经改善下一轮结果、边界变得更清楚，且 Owner 重复解释成本开始下降时，可以继续。

### 修订后继续

工作值得长期负责，但反复出现责任归属、停止点或方法性错误时，先修订：

- 反复争议“这是否属于它”、持续承担域外工作：优先修 Profile；
- Domain 正确，但每次漏掉相同检查、输出不稳定：优先修工作方式或 Skill。

不要用 Skill 长期掩盖错误的 Domain 边界。

### 降回一次性 Task、直接使用 Codex 会话或 Skill

如果每项工作彼此独立、历史几乎没有帮助、任务结束后没有持续责任，或者价值主要来自固定流程复用，就不需要保留长期 Agent，可以改回一次性 Task、直接使用 Codex 会话或 Skill。这里的“直接使用 Codex 会话”是一种使用方式，不是 CodexLoom 中需要创建的固定对象类型。

这不是失败。确认某类工作不需要长期身份，本身就是有效结论。

<a id="common-mistakes"></a>
## 避免常见误判

- 一次结果不好，不足以证明长期 Agent 不成立；
- 一次结果很好，也不足以证明责任设计正确；
- Turn 多、Token 多、时间长，只说明发生了计算；
- 消息多可能是协作，也可能是责任不清和反复澄清；
- 工作频率低不一定没有长期价值，仍需结合历史依赖和业务后果；
- 当前项目高峰不一定是永久 Domain。

<a id="review-table"></a>
## 最小复盘表

| 问题 | 观察结果 |
| --- | --- |
| 下一轮复用了哪些历史？ |  |
| Owner 少重复解释了什么？ |  |
| 哪些请求或动作暴露了边界问题？ |  |
| 主要修正属于 Profile，还是执行方法？ |  |
| 任务结束后还有什么由它持续负责？ |  |
| 初步结论 | 继续 / 修订后继续 / 降为 Task 或 Skill |

两三轮复盘的目的不是给 Agent 打分，而是检验：持续责任和上下文，是否真的比每次从零开始更有价值。

当前 WebUI 的 Agent 目录按名称稳定 A–Z 排序并支持搜索，Agent Tab 也会定位到当前 Agent。名称只是可变的人类入口；确认连续性时仍应回读稳定 Agent ID、primary Thread、Profile 版本与实际工作证据。
