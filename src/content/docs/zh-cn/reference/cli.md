---
page_id: reference.cli
locale: zh-CN
logical_path: /reference/cli/
title: Loom CLI 用户速查
nav_title: CLI 速查
description: 按用户任务查找 Agent、Thread、Profile、Team、Goal、Message、Topic、External、备份与诊断命令。
nav_group: reference
nav_order: 38
doc_type: reference
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: reference.glossary
next_page_id: reference.current-limitations
related_page_ids:
  - install.build-and-run
---

<a id="conventions"></a>
## 约定

示例从仓库根目录使用 `./bin/loom`。如果已把 binary 放进 PATH，可以写 `loom`。

先用 `--help` 查看当前 commit 的完整参数。尖括号或大写占位符要替换成真实稳定 ID/名称；不要把 token、Secret 或私有正文直接写进 shell history。

<a id="version"></a>
## 版本、健康与 canary

```sh
./bin/loom version
./bin/loom version --running
./bin/loom doctor

./bin/loom dev canary start --from /absolute/path/to/data --port auto
./bin/loom dev canary status
./bin/loom dev canary stop
```

`version` 看本地 CLI build；`--running` 看服务 build；`doctor` 同时检查 version、health 和 commit 是否一致。Canary 使用隔离数据快照与端口，不等于生产发布。

<a id="agent"></a>
## Agent、Profile 与 Runtime

```sh
./bin/loom agent create research --cwd /path/to/project
./bin/loom agent list
./bin/loom agent get research
./bin/loom agent rename research research-lead
./bin/loom agent archive research-lead

./bin/loom profile get research
./bin/loom profile set research \
  --identity "长期研究主体" \
  --domain "产品研究" \
  --scope "公开事实核验、对比与报告；不做采购决定"
./bin/loom profile clear research
```

归档会中断 Turn 并从 registry 移除 Agent，不等于暂停。Profile 不授予工具、文件、凭据或外发权限。

Runtime 与 Provider：

```sh
./bin/loom agent provider research --provider PROVIDER_ID --model MODEL_ID
./bin/loom provider list
./bin/loom provider get PROVIDER_ID
./bin/loom provider verify PROVIDER_ID
```

Provider 切换不是无中断热切换；先让 Agent、Approval、Goal 与投递工作进入安全状态。

<a id="thread"></a>
## Thread、Turn、附件与 Artifact

```sh
./bin/loom thread send research "检查README中的安装步骤"
./bin/loom thread send research "总结报告" \
  --attachment /absolute/path/report.pdf
./bin/loom thread watch research --tail 50
./bin/loom thread history research --count 10
./bin/loom turn get TURN_ID --json
./bin/loom thread interrupt research
./bin/loom compact research
./bin/loom thread compact research

./bin/loom artifact publish --from research \
  --file /absolute/path/result.pdf
```

`thread watch` 只是观察；退出 watch 不停止 Turn。interrupt 不回滚已发生副作用。Artifact publish 发布到受管 Thread，不等于公开或外部发送。

`loom compact <agent>` 是主 CLI 入口，`loom thread compact <agent>` 是兼容 alias；Agent Thread 内还可用 `/compact`。压缩只在 Turn 间执行，并拒绝 active Turn、pending approval、active Goal 与 provider-switch state。

Approval：

```sh
./bin/loom approve research APPROVAL_ID
./bin/loom reject research APPROVAL_ID
```

<a id="context"></a>
## Context 诊断

```sh
./bin/loom context explain research
./bin/loom context explain research --json
./bin/loom context coverage research
```

这些命令只读地解释上下文注入分层与覆盖情况（coverage），不修改 Profile、Thread 或持久状态。

<a id="team"></a>
## Team 与 Agent Message

```sh
./bin/loom team
./bin/loom team research

./bin/loom team organization add research-lead researcher \
  --description "researcher负责子领域，lead对整体结果负责"
./bin/loom team collaboration add research product \
  --description "双方交换已核验产品事实与用户问题"
```

发出有界请求：

```sh
./bin/loom msg product \
  --from research \
  --subject "核验当前版本" \
  --body "请按public main核验三项事实，返回精确差异。" \
  --response required

./bin/loom msg status MESSAGE_ID
./bin/loom msg wait MESSAGE_ID --timeout 120
./bin/loom msg retry MESSAGE_ID
```

`required` 要求因果回复，不要求对方同意。不要用 Message 替代永久 Relationship，也不要在 active Turn 上持续轮询。

<a id="topic"></a>
## Topic 与 Needs You

```sh
./bin/loom topic create \
  --title "三款产品对比" \
  --responsible research \
  --purpose "形成Owner可Review的对比候选" \
  --completion "三款均覆盖、关键事实可追溯、限制已列出" \
  --participant 'product::负责产品事实与对比材料核验'

./bin/loom topic list --agent research
./bin/loom topic get TOPIC_ID
```

需要 Human 决定：

```sh
./bin/loom ask-user \
  --from research \
  --question "公开稿采用哪个比较范围？" \
  --context "窄范围可快速核验；宽范围需要更多证据。" \
  --blocks "冻结公开稿" \
  --option "窄范围（推荐）::更快且事实风险低" \
  --option "宽范围::覆盖更多但需要延长Review"
```

只有缺少必须由 Human 提供或确认的事实、选择、Review 或授权，而且工作无法安全继续时，才使用 Needs You。

<a id="continuous"></a>
## Goal、Schedule 与 Trigger

```sh
./bin/loom goal research set "完成三款产品对比报告并形成可Review候选"
./bin/loom goal research

./bin/loom schedule list
./bin/loom schedule get SCHEDULE_ID
./bin/loom schedule run SCHEDULE_ID
./bin/loom schedule disable SCHEDULE_ID
./bin/loom schedule enable SCHEDULE_ID

./bin/loom trigger source list
./bin/loom trigger list research
./bin/loom trigger get TRIGGER_ID
./bin/loom trigger pause TRIGGER_ID
./bin/loom trigger resume TRIGGER_ID
```

Goal、Schedule 与 Trigger 只是持续或恢复工作的机制。每次恢复都要重读当前权威状态。

<a id="external"></a>
## External、Conversation、Inbox 与 Outbox

```sh
./bin/loom integration list
./bin/loom integration status CONNECTION_ID
./bin/loom integration archive ADDRESS_ID --dry-run --expected-version N --confirm ADDRESS_ID
./bin/loom integration restore ADDRESS_ID --dry-run --expected-version N --confirm ADDRESS_ID
./bin/loom integration delete-address ADDRESS_ID --dry-run --expected-version N --confirm ADDRESS_ID
./bin/loom integration transfer ADDRESS_ID --to-agent TARGET_AGENT --dry-run --expected-version N --confirm ADDRESS_ID
./bin/loom integration rollback-transfer OPERATION_ID --dry-run --expected-version N --confirm OPERATION_ID
./bin/loom integration operations ADDRESS_ID
./bin/loom integration operation OPERATION_ID

./bin/loom conversation discover research --all
./bin/loom conversation list research
./bin/loom conversation get MEMBERSHIP_ID
./bin/loom conversation enable MEMBERSHIP_ID
./bin/loom conversation disable MEMBERSHIP_ID

./bin/loom inbox research --origin lark
./bin/loom inbox research --origin slack
./bin/loom inbox research --origin parall
./bin/loom outbox research
```

回复 Inbox：

```sh
./bin/loom integration send --from research \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/reply.md
```

主动发送必须使用已启用且允许 proactive 的 Membership，不能直接传 provider conversation ID 绕过治理。

Address archive、restore、delete 与 transfer 不是同一种可逆性：archive 保留 identity 与快照、restore 只恢复对应 archive 前状态、delete-address 是无 restore 的 terminal tombstone，transfer 保持同一 Address ID 与关联状态；rollback-transfer 只在没有目标侧新活动和版本漂移等 preflight 通过时成立。先运行 `--dry-run`，再用精确 expected version 与 confirm。

<a id="operations"></a>
## Remote、备份与恢复前检查

```sh
./bin/loom remote status
./bin/loom remote pair
./bin/loom remote devices
./bin/loom remote revoke CLIENT_ID
./bin/loom remote disable

./bin/loom backup --reason before-risky-change
./bin/loom backups
./bin/loom backups prune
```

Remote 是实验性 Codex 入口；备份成功不等于恢复验证通过。当前没有内置 restore CLI，生产恢复必须先隔离演练并取得授权。

<a id="discipline"></a>
## 使用命令时的三条纪律

1. 先读当前状态，再执行写操作；
2. 用稳定 ID、精确 commit 与当前 version，避免覆盖并发修改或操作错对象；
3. 命令成功后回到文件、Artifact、provider 与业务完成条件验收，不把 exit 0 当作最终正确。
