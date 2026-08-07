---
page_id: operations.data-and-backup
locale: zh-CN
logical_path: /operations/data-and-backup/
title: 数据目录、备份与恢复
nav_title: 数据与备份
description: 识别 Loom 与 Codex 数据边界，创建并检查压缩快照，在不影响当前实例的前提下演练恢复。
nav_group: operations
nav_order: 32
doc_type: operations
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: operations.security-and-remote
next_page_id: operations.update-and-platform
related_page_ids:
  - continuous-work.control-and-recovery
---

<a id="data-boundary"></a>
## 先分清 Loom 数据与 Codex 数据

CodexLoom 默认数据目录是 `~/.codex-loom`，可通过 `CODEX_LOOM_DATA` 或启动参数覆盖。它保存 Agent registry、Profile、关系、Schedule、Communication、Inbox/Outbox、Artifact 与其他 Loom 状态。

Codex 登录、Thread rollout 与 Runtime 历史属于 Codex 数据边界，通常位于 `CODEX_HOME` / `~/.codex`。只复制 Loom data directory 不能得到完整的账号和 Thread 恢复副本。

运行 `loom doctor` 或 `/api/version` 时确认实际 dataDir，不要凭默认路径猜测正在备份哪个实例。

<a id="create"></a>
## 在高风险更改前创建快照

```sh
./bin/loom backup --reason before-risky-change
./bin/loom backups
```

规范快照位于：

```text
~/.codex-loom/backups/codex-loom-<UTC timestamp>-<reason>.tar.gz
```

快照应包含 Loom 业务数据、当前可见 Agent 对应的 Codex sessions、manifest，以及存在时的相关配置；可重建的 SSE event cache 不进入快照。

备份命令完成不代表快照已经通过恢复验证。

普通 backup 不是 “secret-free”。当前实现不会沿 Integration 的 `keychain:`／`env:` credentialRef 去读取对应 secret，但会递归归档 dataDir 下的普通文件，并额外复制 Codex `config.toml`。用户放进 dataDir 的 secret 文件，或 custom Provider 写进 `config.toml` 的 literal credential，都可能进入快照；备份本身必须按 owner-only 敏感数据保护。#42 提出的 `credentials/**` 排除尚未实现，也不会自动清洗 `config.toml` 或任意用户文件。

<a id="retention"></a>
## 理解保留策略

当前默认策略是：至少保留最新 2 份，最多保留 5 份，总计不超过 2 GiB，最长保留 30 天。恢复底线优先于容量和年龄限制。

```sh
./bin/loom backups
./bin/loom backups prune
```

`prune` 会按当前策略删除过期快照，但仍保留配置的恢复底线。调整策略前先确认磁盘空间、异地副本和实际恢复需求。

本地快照不等于异地备份。需要抵抗磁盘损坏时，把备份复制到另一个受保护的磁盘或远端，并保留独立 hash。

<a id="inspect"></a>
## 恢复前先检查快照

至少检查：

- 文件权限、大小与外部记录的 SHA-256；
- `manifest.json` 中的 Agent/Thread 数量与源路径；
- `codex-loom/` 与 `codex-sessions/` 是否都有预期内容；
- warning、缺失文件与生成时间；
- 目标磁盘是否有足够空间；
- 快照之后是否已经发生不可安全重放的外部发送或 Provider 操作。

快照不内置完整校验和、写屏障或自动恢复演练。不要只因 tar.gz 能列出文件就判断可以生产恢复。

<a id="drill"></a>
## 先在隔离目录演练

当前没有内置 `restore` CLI。先在临时目录解包：

```sh
mkdir -p /tmp/codexloom-restore-drill
tar -tzf /absolute/path/to/codex-loom-backup.tar.gz | head -80
tar -xzf /absolute/path/to/codex-loom-backup.tar.gz \
  -C /tmp/codexloom-restore-drill
```

再用隔离 canary 启动恢复出来的 Loom 数据：

```sh
./bin/loom dev canary start \
  --from /tmp/codexloom-restore-drill/codex-loom \
  --port auto
./bin/loom dev canary status
```

在 canary 中检查 Agent、Thread history、Schedule、Topic、Trigger 和关键业务对象；完成后停止 canary。

<a id="production-restore"></a>
## 生产恢复是高风险动作

只有演练通过并获得 Operator 明确授权，才停止 Loom，把 `codex-loom/` 恢复到目标数据目录，把 `codex-sessions/` 恢复到对应 Codex sessions 目录，再启动并执行 `loom doctor` 与业务 smoke。

恢复前后保留：源快照、目标目录副本、精确版本、操作记录和回滚点。不要在运行中的数据目录上直接覆盖，也不要把旧快照中的 Outbox 或 Provider 状态盲目重放。

<a id="limits"></a>
## 当前限制

- 没有内置 restore 命令或自动 restore drill；
- 快照仍缺少完整写屏障与内置 checksum；
- 本地保留策略不能替代异地备份；
- Artifact、Loom state 与 Codex rollout 需要一起理解；
- provider 已成功但快照较旧时，无法保证外部副作用可安全重放；
- 备份成功不是业务恢复成功。
- 普通备份可能包含 dataDir 或 Codex config 中的 secret，必须受限保存和传输。
