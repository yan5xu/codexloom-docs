---
page_id: reference.current-limitations
locale: zh-CN
logical_path: /reference/current-limitations/
title: 当前限制与未承诺能力
nav_title: 当前限制
description: 按当前公开代码基线说明版本、平台、安全、Agent、协作、持续运行、External、备份与指标的真实边界。
nav_group: reference
nav_order: 39
doc_type: reference
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: reference.cli
next_page_id: reference.faq
related_page_ids:
  - operations.security-and-remote
  - operations.update-and-platform
---

<a id="version"></a>
## 版本与安装

- 当前产品版本为 `0.1.0-dev`，没有稳定 GitHub Release；
- 没有预编译二进制、macOS/Windows installer、Homebrew 包或官方 system service 安装器；
- 当前规范路径是安装并登录 Codex CLI，再从公开源码执行 `make build`；
- 文档和运行实例必须绑定精确 commit，不能把旧开发 tag 或前端 package version 当作产品发布版本。

<a id="platform"></a>
## 平台支持

- 当前没有正式、完整的 OS/CPU 支持矩阵或 CI platform matrix；
- macOS arm64 已在本机验证，不等于正式跨平台支持；
- 其他 macOS 架构、Linux、WSL 与 Native Windows 尚未形成公开支持合同；
- 没有最低/推荐硬件基准。

源码可编译、依赖包含平台代码或第三方工具支持某平台，都不能替代端到端产品验证。

<a id="security"></a>
## 安全与部署

- 普通 Hub 当前监听所有网络接口，HTTP API 没有统一认证，并允许宽松 CORS；
- 不得把端口 4870 暴露到公网、LAN、端口转发或 tunnel；
- raw local-image path serving（本地图片路径的原样服务）与部分磁盘权限加固仍是未完成的安全项；
- 新 Agent 未显式设置时默认 `danger-full-access` 与 approval `never`，这不是安全推荐；
- Membership、Relationship、allowlist、trust domain 都不是 ACL 或完整数据隔离；
- Remote 使用 Codex experimental API，不承诺协议长期稳定。

<a id="agent-context"></a>
## Agent、Thread 与 Context

- 当前一个 Agent 只有一个 primary Thread；多 Thread Agent 与无损 Thread 迁移尚未建模（即还不支持）；
- cwd 没有一键无损迁移，跨信任域应新建独立 Agent/实例；
- Compaction 保留连续性，但不能保证逐字保留所有旧事实与纠偏；
- 当前没有自动把 Thread 经验改写成 Skill 的机制；
- `turn completed`、命令 exit 0、Artifact 或 provider receipt 都不能单独证明业务正确；
- 同一个共享 CodexHost 共享 Codex 登录、安装与本地权限边界。
- Agent name 仍需匹配 `[a-zA-Z0-9_-]+`，中文名称不支持（#23 OPEN）；
- 当前没有 per-Agent MCP server 绑定／隔离，也没有安装前本机 Codex CLI Thread 的批量 import／adopt。

<a id="team"></a>
## Team 与协作

- Organization/Collaboration 只表达长期责任，不授予权限，也不自动路由请求；
- Team 不会建立关系后自动自治，Owner 仍负责方向、边界、真实授权与真正冲突；
- Message required 只要求因果回复，不要求接收方同意；
- Topic 是薄共享协调对象，不拥有 Agent 的完整专业过程或执行生命周期；
- member-only Collaboration Group 是当前有效投影；对应 null-edge 崩溃已在本页基线修复。
- 静默阻塞不会自动创建 Needs You，只有显式 `loom ask-user` 可靠（#47 OPEN）；Codex tool approval 使用另一条 pending-approval 队列。

<a id="continuous"></a>
## Goal、Schedule 与 Trigger

- Goal 是有完成边界的阶段成果，不是永久后台进程；
- Schedule 只是时间到达后的恢复理由，不证明授权和目标仍有效；
- Trigger v1 只支持 GitHub pull-request 与 workflow-run 的已列事件；
- webhook、deployment、approval、Artifact/version/Provider 对象变化与自动 Goal supersede（Goal 自动接管/替换）尚未支持；
- Trigger、Schedule 和 retry 都不能替代唤醒后的权威状态重核；
- provider 缺少原生幂等时，未知上游成功可能导致重复外发。

<a id="external"></a>
## External

- 当前 External messaging adapters 为飞书/Lark、Slack 与 Parall；Microsoft Teams messaging adapter 未实现；GitHub 作为 Trigger provider 是另一条已交付能力；
- Candidate 只是发现，Membership 默认创建即 enabled，若要先 Review 必须显式设为 false；
- 群消息需要结构化 mention 或明确 dispatch，手写 `@名字` 不算；
- Connection/Address/Membership 不会提升 Sandbox、Approval 或本地文件权限；
- Gateway/provider 无法替代平台端最终投递保证；receipt、reading、ack 不证明已读或业务正确；
- Slack 仓库 manifest 当前不含 `files:write`，需要附件时要手动补 scope 并重装 App。
- 飞书群入站 image message 当前只暴露 `image_key`，没有受管二进制下载给 Agent；出站附件是另一项能力。
- Connection 当前只支持 `env:`／`keychain:` credentialRef；`managed:<credential-id>` 与 #42 migrate／rollback 尚未进入 current main。
- 当前没有多 Hub federation 或跨 Hub Agent 直连协作。

<a id="backup"></a>
## 数据、备份与恢复

- 备份已压缩并有数量/容量/年龄保留策略，但本地快照不是异地备份；
- 当前没有内置 restore CLI、完整写屏障、内置 checksum 或自动 restore drill；
- 恢复必须同时理解 Loom data、Codex sessions、Artifact 和外部 ledger；
- provider 已成功但快照较旧时，外部副作用可能无法安全重放；
- 生产恢复属于高风险动作，需要隔离演练与 Operator 明确授权。
- 普通 backup 会递归包含 dataDir 普通文件并复制 Codex `config.toml`，因此可能含 secret；#42 计划排除 `credentials/**` 也不会自动清洗任意文件或 config。

<a id="metrics"></a>
## Overview 与指标

- Token Usage 是调用量，不是货币成本、订阅额度、质量或 Agent 价值；
- Idle proxy 包含离线、睡眠和服务停机，不能解释为“在线但没事做”；
- Historical window 没有当时 backlog 的完整快照，Current backlog 永远是当前事实；
- 没有可读 rollout 的 Agent 不进入 observed 分母；
- Overview 是诊断入口，不能单独做组织设计、绩效排名或业务正确性判断。

<a id="how-to-use"></a>
## 怎样使用这页

先看页面 `verified_against` 与 `last_reviewed`。如果当前公开 main、Codex CLI、Provider、平台权限或运行环境已经变化，应重新核验受影响条目，不要把这一页当作永久合同。
