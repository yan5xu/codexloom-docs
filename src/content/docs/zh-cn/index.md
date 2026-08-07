---
page_id: docs.index
locale: zh-CN
logical_path: /
title: CodexLoom 用户文档
nav_title: 文档首页
description: 安装并运行 CodexLoom，创建第一个长期 Agent，用真实工作验证连续责任，再逐步组成可治理的 Agent Team。
nav_group: getting-started
nav_order: 1
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
next_page_id: install.build-and-run
related_page_ids:
  - install.troubleshooting
  - start.what-is-codexloom
  - start.create-first-agent
---

<a id="welcome"></a>
## 从跑起来，到第一个真正有用的长期 Agent

CodexLoom 帮你把一次次独立的 Codex 工作，逐渐组织成一支由多个长期 Agent 组成的 Agent Team，并且可以由 Owner 持续治理。

如果你还没有运行 CodexLoom，先从公开源码构建并核验本地实例。如果已经运行起来，就从一项会反复出现的真实责任开始，创建第一个长期 Agent，再用两三轮工作判断持续上下文是否真的产生价值。

<a id="choose-your-path"></a>
## 选择你的起点

### 还没有安装 CodexLoom

1. [从源码构建并启动 CodexLoom](/getting-started/install-and-run/)
2. 如果没有完成，进入[安装与启动排障](/getting-started/troubleshooting/)

### 已经运行 CodexLoom

1. [先理解 CodexLoom 解决什么问题](/getting-started/what-is-codexloom/)
2. [创建第一个长期 Agent](/getting-started/create-first-agent/)
3. [交给 Agent 第一项真实工作](/getting-started/first-real-work/)
4. [回到同一个 Agent，并完成第一次复盘](/getting-started/continue-and-review/)

第一次别急着设计完整的 Team。先让一个边界窄、结果可检查的长期责任，在真实工作中跑通。

<a id="codex-prerequisite"></a>
## Codex 是硬前置

CodexLoom 不包含、也不替代 Codex。安装 CodexLoom 前，需要先安装 Codex CLI，并完成受支持的认证。

如果使用默认 OpenAI 路径，当前安装教程会带你检查：

```sh
codex --version
codex login status
```

Codex CLI 的具体安装方式、认证入口和版本边界以[安装与启动教程](/getting-started/install-and-run/)当前核验内容为准。

选择不要求 OpenAI 认证的 custom Provider 时，实际 Turn 需要该 Provider 自己的凭据，但不需要再提供一份 OpenAI 登录。Codex CLI／app-server 仍是运行依赖。

<a id="how-to-read"></a>
## 文档中的几类信息

为了避免把建议写成产品能力，文档会明确区分：

- **当前产品事实**：绑定精确公开版本，由代码、API、测试或运行证据支持；
- **Owner-facing 方法**：关于如何划分长期责任、建立关系和 Review Agent Team 的已确认方法；
- **建议**：常见情况下更稳妥的起点，不代表所有业务都应这样做；
- **业务选择**：仍需要真正理解业务的 Owner 决定；
- **当前限制**：尚未支持、没有公开合同或不能由现有证据推出的能力。

每页会记录事实核验基线和日期。页面显示完成、命令 exit 0、Turn completed 或 provider receipt，都不自动等于业务结果正确。

<a id="current-product-boundary"></a>
## 当前产品与安全边界

CodexLoom 仍处于开发阶段。安装方式、平台支持、默认运行边界和已知限制可能随公开版本变化；请优先阅读页面中的 `verified_against` 和当前限制。

建立 Profile、Organization、Collaboration 或 Conversation Membership，不会自动授予文件、凭证、生产、发布或对外承诺权限。需要 Human 提供事实、作出选择、Review 或授权时，Agent 应明确停下，把 Owner 带回决策过程。

<a id="license"></a>
## 许可证

CodexLoom 原创源代码以 [Elastic License 2.0](https://github.com/yan5xu/codexloom/blob/main/LICENSE) 提供，是 source-available 软件，不是 OSI 定义的开源软件。第三方组件继续适用各自的许可证。

本页摘要不能替代仓库中的 `LICENSE` 与 `NOTICE` 法律正文。

<a id="source-and-feedback"></a>
## 源码与反馈

- [CodexLoom 公开仓库](https://github.com/yan5xu/codexloom)
- [提交产品问题](https://github.com/yan5xu/codexloom/issues)
- [CodexLoom 官网](https://codexloom.ai/)
