---
page_id: operations.update-and-platform
locale: zh-CN
logical_path: /operations/update-and-platform/
title: 更新 CodexLoom 与平台支持边界
nav_title: 更新与平台
description: 从公开源码构建可追溯版本，通过备份、canary、优雅重启与版本核验完成更新，并准确说明平台支持。
nav_group: operations
nav_order: 33
doc_type: operations
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: operations.data-and-backup
next_page_id: troubleshooting.index
related_page_ids:
  - install.build-and-run
  - install.troubleshooting
---

<a id="release-boundary"></a>
## 当前没有稳定 Release 或官方安装器

当前公开产品版本仍是 `0.1.0-dev`，没有 GitHub stable Release、预编译二进制、macOS/Windows installer、Homebrew 包或官方 system service 安装器。规范路径仍是从公开源码构建。

私有前端包版本、旧开发 tag 或本机运行版本都不能单独代表当前公开产品发布。

更新前记录目标 commit；文档、Bug 报告和运行实例都应使用可追溯的 commit，而不是只写“最新版本”。

<a id="platform-boundary"></a>
## 不要从“能编译”推断正式平台支持

当前公开仓库没有完整 OS/CPU 支持矩阵，也没有端到端 CI platform matrix。macOS arm64 已在本机验证。

其他 macOS 架构、Linux、WSL 和 Native Windows 在没有对应公开合同与端到端实测前，都不能写成正式支持。即使 Go/Node 能安装、依赖里出现平台相关代码，或源码能交叉编译，都不足以证明完整产品可用。

遇到未验证平台时，准确说明“尚未承诺/尚未验证”，并收集 OS、arch、工具版本、构建阶段和最小错误证据。

<a id="before-update"></a>
## 更新前

1. 记录当前运行 commit、版本、dataDir 与 Gateway 状态；
2. 确认目标源码 commit 和工作树；
3. 查看目标版本的文档、迁移与已知限制；
4. 创建 `before-release` 备份并检查列表；
5. 保留上一个可用的完整 `bin/` 与 WebUI 产物；
6. 确认没有无法中断的 active Turn、Approval、Goal 或外部投递；
7. 先在独立端口和数据快照上做 canary。

```sh
./bin/loom version --running
./bin/loom doctor
./bin/loom backup --reason before-release
./bin/loom backups
```

<a id="build-canary"></a>
## 构建并做 canary

```sh
git rev-parse HEAD
make build

./bin/loom dev canary start --from "$CODEX_LOOM_DATA" --port auto
./bin/loom dev canary status
./bin/loom dev canary stop
```

`make build` 会先构建 WebUI，再编译二进制并核验当前前端已嵌入。不要用裸 `go build` 替代，否则新二进制可能继续携带旧 WebUI。

Canary 使用隔离数据快照和端口。至少检查启动、health/version、Agent 数量、Thread history、关键对象与一项低风险真实工作。

<a id="restart"></a>
## 用优雅重启切换版本

优先使用 WebUI 的 Restart Loom 或受管 restart API。它会创建 `pre-restart` 备份，等待 active Turn 与 Connector claim，停止领取新工作，再由独立 reloader 切换进程。

不要使用 `kill -9`、模糊 `pkill`、直接覆盖正在运行的二进制，或把关闭浏览器当作停止服务。

如果 active Goal 持续产生 continuation，需要先在 Turn 边界暂停；否则重启可能一直等不到 idle。外部 Gateway 在重启后也要恢复 heartbeat。

<a id="verify"></a>
## 更新后验收

```sh
./bin/loom doctor
./bin/loom version --running
./bin/loom agent list
./bin/loom integration status CONNECTION_ID
```

确认：

- CLI 与 running service 的 commit/version 一致；
- `restart required` 不再出现；
- dataDir、Agent 数量和 Thread history 正确；
- WebUI 使用当前嵌入资产；
- 对每个 enabled managed Gateway 回读精确 Connection 状态、lastError、provider receipt 与 Inbox／Outbox；只有真实回到 `connected` 才接受，不把“进程已拉起”或 restart 成功当成可用；
- Schedule、Trigger、Message、Inbox/Outbox 没有异常重复或丢失；
- 一项低风险业务 smoke 通过。

health ok、版本匹配和进程启动都不能单独证明全部业务正确。

Gateway 状态是部署实例事实，不是某个 commit 的固有属性。更新前后都要带 observed_at 重新回读；若仍 `disconnected` 或 `degraded`，保留 incident 与 rollback 入口，不能承诺 restart 后必然 connected。

<a id="rollback"></a>
## 回滚

如果新版本行为异常，先停止新工作并保留证据，再通过受管 restart/reloader 切回上一个完整 executable 与 WebUI 产物。

如果新版本已修改持久状态且需要恢复，先把发布前快照解到临时目录并做 canary。只有检查 manifest、演练通过并获得授权后，才执行生产数据恢复。

不要只替换单个兼容二进制，也不要在没有确认外部副作用的情况下重放旧 Message、Inbox 或 Outbox。
