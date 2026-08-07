---
page_id: operations.security-and-remote
locale: zh-CN
logical_path: /operations/security-and-remote/
title: 安全部署与 Remote 边界
nav_title: 安全与 Remote
description: 以本机单用户边界运行 CodexLoom，避免暴露未认证控制面，并谨慎使用实验性的 Codex Remote。
nav_group: operations
nav_order: 31
doc_type: security
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.parall
next_page_id: operations.data-and-backup
related_page_ids:
  - agents.workspace-and-runtime
  - external.when-to-integrate
---

<a id="current-boundary"></a>
## 当前安全边界：把普通 Hub 当成本机控制面

当前普通 Hub 会监听所有网络接口，HTTP API 没有统一认证，并允许宽松的跨域访问。任何能访问端口 4870 的调用方都可能读取组织状态或触发高权限操作。

因此：

- 只通过本机 `localhost` / `127.0.0.1` 使用；
- 不要把 4870 暴露到公网、局域网、端口转发或隧道（tunnel）；
- 不要因为设置了防火墙规则、allowlist 或 Membership，就把它当成应用级认证；
- 不要以 root 或 `sudo` 运行来绕过权限问题。

这不是“建议更安全”的可选项，而是当前产品未完成统一认证前的使用边界。

<a id="runtime-boundary"></a>
## Agent 权限来自 Runtime，不来自关系

Profile、Organization、Collaboration、Membership 和 Topic 都不能授予文件、网络、凭据、发布或外发权限。

新 Agent 如果未显式设置，当前默认 Runtime 边界就是 `danger-full-access` 与 approval `never`。这不是安全推荐。第一次真实工作应显式回读并按任务收紧，例如只读任务使用 `read-only`，需要有限写入时使用可写工作区与 `on-request` Approval。

不同账号、文件信任域或数据边界需要独立 CodexLoom 实例、独立数据目录，并在需要时使用独立 `CODEX_HOME`。同一个共享 CodexHost 会共享登录、安装与本地权限边界。

<a id="secrets"></a>
## 凭据只进入受保护的运行边界

- Codex 登录留在 Codex Runtime；
- 当前 Connection 只接受／回读 `env:` 与 `keychain:` opaque credentialRef；onboarding 使用 Keychain，Slack／Parall Gateway 仍会通过普通环境变量把 secret 交给 Node；
- 不把凭据放进 Profile、Membership guidance、Thread、Artifact、截图或 Bug 报告；
- `CODEX_LOOM_ADMIN_TOKEN` 和 Connector token 只保护对应的管理或 Gateway 操作，不等于普通 Hub 已具备完整用户认证；
- 发现泄漏时先撤销或轮换凭据，再处理文档和日志副本。

Membership、trust domain 与 allow/block 是治理信息，不是加密、远程 ACL 或秘密存储。

`managed:<credential-id>`、新 onboarding 默认 managed、pipe／FD 交付与逐 Connection migrate／rollback 是 #42 已接受但尚未进入 current main 的方向。普通 backup 也可能包含 dataDir 或 Codex `config.toml` 中的 secret；必须按 owner-only 敏感数据保护。当前同样没有 per-Agent MCP server 隔离或多 Hub federation。

<a id="remote"></a>
## Remote 是实验性 Codex 能力

Remote 连接的是同一个共享 CodexHost，不会创建新的安全域，也不会改变 Agent 的 Profile、Scope、Sandbox 或 Approval。

```sh
./bin/loom remote status
./bin/loom remote enable
./bin/loom remote pair
./bin/loom remote devices
./bin/loom remote revoke CLIENT_ID
./bin/loom remote disable
```

配对完成后，定期检查设备并撤销不再使用的客户端。不要把配对码、二维码 payload 或设备凭据发布到公开渠道。

Remote 使用 Codex experimental API，协议与策略可能变化。不要直接修改 Codex SQLite、daemon PID、私有 websocket 协议或隐藏环境变量来维持连接。

<a id="external"></a>
## External 也不替代网络安全

飞书、Slack、Parall 通过受管 Gateway 与平台连接。Gateway 的长连接或 Socket Mode 不要求把普通 Hub 暴露到公网。

外部群消息会进入 Agent 的长期 Thread。高权限 Agent 不应绑定不可信群；不同组织、客户或隐私域使用不同 Agent。外部平台的 provider receipt 也不能证明内容正确、对方已读或动作已获授权。

<a id="minimum-check"></a>
## 最小安全检查

1. `curl` 只访问 `127.0.0.1`，确认没有主动暴露 4870；
2. 回读每个 Agent 的 cwd、Sandbox 与 Approval；
3. 检查 Remote 是否需要启用、当前有哪些设备；
4. 检查 Integration Address、Membership 与私聊策略；
5. 搜索文档、Artifact 与日志中是否误存凭据；
6. 为高风险更改创建备份，并明确回滚点；
7. 不把 health、Turn completed 或 provider receipt 当作安全验收完成。

<a id="stop"></a>
## 什么时候停止上线或接入

如果任务要求把普通 Hub 直接暴露给其他机器、无法分离不兼容的数据域、必须在文档里保存凭据，或无法说明谁授权外发与生产动作，就停止接入并先解决边界问题。
