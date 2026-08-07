---
page_id: team.organization-and-collaboration
locale: zh-CN
logical_path: /team/organization-and-collaboration/
title: Organization 还是 Collaboration
nav_title: 两种长期关系
description: 为两个长期 Agent 选择上下级责任结构或独立领域之间的稳定协作接口。
nav_group: team
nav_order: 15
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.add-second-agent
next_page_id: team.first-collaboration
related_page_ids:
  - team.owner-role
---

<a id="minimum-rule"></a>
## 最小判断

> 如果一个 Agent 的长期 Domain 是另一个 Agent 所负责领域中的子责任，而且上层 Agent 仍对整体结果负责，用 Organization。如果两个 Agent 各自拥有独立 Domain，只是长期交换输入和结果，用 Collaboration。

Relationship 表达长期责任，不是 ACL、消息路由或权限授权。

<a id="organization"></a>
## 什么时候用 Organization

适合 `A → B` 上下级责任的信号：

- B 是 A 整体 Domain 中需要长期积累的子领域；
- B 主要服务 A 的整体结果；
- B 的边界、优先级或结果需要由 A 在更大领域中整合；
- 即使 B 暂时无法工作，A 仍要向 Owner 说明这部分责任怎样覆盖；
- 外部通常先找 A，再由 A 判断是否进入 B 的子领域。

“上级”表示责任包含与结果整合，不表示头衔高低，也不自动授予权限。

<a id="collaboration"></a>
## 什么时候用 Collaboration

适合长期横向协作的信号：

- A 与 B 各自拥有独立成立的长期 Domain；
- 双方对不同结果、判断和后果负责；
- 任何一方都不接管另一方的 Domain；
- 双方反复交换边界清楚的输入和结果；
- 除彼此协作外，还能独立接受请求并积累领域能力。

<a id="owner-questions"></a>
## Owner 的三个问题

1. 如果 B 停止，谁仍需解释这部分责任怎样继续？仍是 A，偏向 Organization；B 自己是独立责任主体，偏向 Collaboration。
2. B 的成功主要作为 A 整体结果的一部分存在吗？是，偏向 Organization；B 有独立结果，偏向 Collaboration。
3. A 能否通过稳定接口与 B 合作，而不掌握 B 的全部内部过程？可以且双方独立，偏向 Collaboration；A 必须持续统筹，偏向 Organization。

<a id="relationship-cli"></a>
## 建立并回读关系

Organization：

```sh
./bin/loom team organization add product-lead user-research \
  --description "user-research负责产品领域中的长期用户研究子责任；product-lead整合整体产品结果"
```

Collaboration：

```sh
./bin/loom team collaboration add user-research content-editor \
  --description "研究方交付有来源的研究包；编辑方独立负责面向读者的内容判断与成稿"
```

回读：

```sh
./bin/loom team
./bin/loom team user-research
```

当前 Organization 拒绝环路，并限制一个 Agent 最多一个直接上级；Collaboration 不表示上下级。

<a id="common-errors"></a>
## 常见错误

- 因为 A 更资深或名字像负责人就建立上下级；
- 因为 B 使用 A 的产出就建立上下级；
- 因消息很多就声明 Collaboration；
- 用 Organization 表达权限；
- 用 Collaboration 回避真正的整体责任；
- 为同一对 Agent 同时声明两种关系，只求“都写上”。

两种关系都写不清时，先通过真实 Task 观察，不急着声明长期关系。

当前 member-only Collaboration Group 是合法投影；成员没有显式 pairwise edge 时不应导致 Team 视图崩溃。Group 仍只表达持久协作接口，不自动产生 Organization、强制路由或权限。
