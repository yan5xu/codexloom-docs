---
page_id: docs.index
locale: zh-CN
logical_path: /
title: CodexLoom 用户文档
nav_title: 文档首页
description: 从源码构建并启动 CodexLoom，验证本地实例是否正常运行。
nav_group: getting-started
nav_order: 1
doc_type: concept
status: experimental
verified_against: "codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7"
last_reviewed: "2026-07-31"
next_page_id: install.build-and-run
related_page_ids:
  - install.troubleshooting
---

<a id="welcome"></a>
## 先把 CodexLoom 跑起来

第一版文档只帮助你完成一个目标：在本机从公开源码构建并启动 CodexLoom，然后用明确证据确认运行的是预期版本。

[开始安装和启动 CodexLoom](/getting-started/install-and-run/)

<a id="install-codex-first"></a>
## 开始前，先安装并登录 Codex

CodexLoom 不包含、也不替代 Codex。开始安装 CodexLoom 前，你需要先安装 Codex CLI，并通过 ChatGPT 身份完成登录：

```sh
npm i -g @openai/codex
codex --version
codex login
codex login status
```

最后一条命令需要显示已经登录。第一版路径不要求你提供 OpenAI API key。

<a id="current-scope"></a>
## 当前文档包含什么

- 从公开源码构建 CodexLoom；
- 启动 Hub 和 WebUI；
- 核对健康状态、运行版本和数据目录；
- 正常停止和重新启动；
- 排查安装和启动阶段的常见问题。

如果主教程没有顺利完成，请进入[安装与启动排障](/getting-started/troubleshooting/)。

<a id="before-you-start"></a>
## 当前发布状态

CodexLoom 当前版本为 `0.1.0-dev`，还没有稳定 release、预编译二进制或官方安装器。首版文档使用从源码构建的路径。

目前完成端到端开发实测的是 macOS arm64。Linux 和其他 macOS 架构尚未形成正式支持承诺；Native Windows 和 WSL 也没有公开支持合同。

CodexLoom 的原创源代码以 [Elastic License 2.0](https://github.com/yan5xu/codexloom/blob/main/LICENSE) 提供，是 source-available 软件，不是 OSI 定义的开源软件。第三方组件继续适用各自的许可证。

<a id="not-yet-covered"></a>
## 后续内容

创建第一个长期 Agent、Profile、Agent Team、Topic、Overview 和 External 等使用指南不在这一版中。安装文档稳定后，我们会按真实用户问题逐步补充，而不是一次发布一套庞大的文档库。

<a id="community-and-source"></a>
## 源码与反馈

- [CodexLoom 公开仓库](https://github.com/yan5xu/codexloom)
- [提交问题](https://github.com/yan5xu/codexloom/issues)
- [CodexLoom 官网](https://codexloom.ai/)

