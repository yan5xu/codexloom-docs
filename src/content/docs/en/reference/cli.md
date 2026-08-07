---
page_id: reference.cli
locale: en
logical_path: /reference/cli/
title: Loom CLI user quick reference
nav_title: CLI quick reference
description: Find commands by user task across Agents, Threads, Profiles, Teams, Goals, Messages, Topics, External, backup, and diagnostics.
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
## Conventions

Examples use `./bin/loom` from the repository root. If the binary is on PATH, use `loom`.

Run `--help` to inspect the complete parameters for the current commit. Replace angle-bracket or uppercase placeholders with real stable IDs or names. Do not put tokens, Secrets, or private bodies directly in shell history.

<a id="version"></a>
## Version, health, and canary

```sh
./bin/loom version
./bin/loom version --running
./bin/loom doctor

./bin/loom dev canary start --from /absolute/path/to/data --port auto
./bin/loom dev canary status
./bin/loom dev canary stop
```

`version` reads the local CLI build, `--running` reads the service build, and `doctor` checks version, health, and whether commits match. A canary uses an isolated data snapshot and port; it is not a production release.

<a id="agent"></a>
## Agent, Profile, and Runtime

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

Archive interrupts the Turn and removes the Agent from the registry; it is not pause. A Profile grants no tool, file, credential, or outbound authority.

Runtime and Provider:

```sh
./bin/loom agent provider research --provider PROVIDER_ID --model MODEL_ID
./bin/loom provider list
./bin/loom provider get PROVIDER_ID
./bin/loom provider verify PROVIDER_ID
```

A Provider switch is not an interruption-free hot switch. Put the Agent, Approvals, Goal, and delivery work into a safe state first.

<a id="thread"></a>
## Thread, Turn, attachment, and Artifact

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

`thread watch` only observes; exiting the watcher does not stop the Turn. interrupt does not roll back prior side effects. Artifact publish publishes to the managed Thread, not to the public or an external platform.

`loom compact <agent>` is the primary CLI entry and `loom thread compact <agent>` is a compatibility alias; use `/compact` inside the Agent Thread. Compaction runs only between Turns and refuses an active Turn, pending approval, active Goal, or provider-switch state.

Approval:

```sh
./bin/loom approve research APPROVAL_ID
./bin/loom reject research APPROVAL_ID
```

<a id="context"></a>
## Context diagnostics

```sh
./bin/loom context explain research
./bin/loom context explain research --json
./bin/loom context coverage research
```

These commands read and explain context-injection layers and coverage. They do not change the Profile, Thread, or durable state.

<a id="team"></a>
## Team and Agent Message

```sh
./bin/loom team
./bin/loom team research

./bin/loom team organization add research-lead researcher \
  --description "researcher负责子领域，lead对整体结果负责"
./bin/loom team collaboration add research product \
  --description "双方交换已核验产品事实与用户问题"
```

Send a bounded request:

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

`required` requires a causal reply, not agreement by the receiver. Do not use a Message instead of a permanent Relationship, and do not keep polling during an active Turn.

<a id="topic"></a>
## Topic and Needs You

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

Ask for a Human decision:

```sh
./bin/loom ask-user \
  --from research \
  --question "公开稿采用哪个比较范围？" \
  --context "窄范围可快速核验；宽范围需要更多证据。" \
  --blocks "冻结公开稿" \
  --option "窄范围（推荐）::更快且事实风险低" \
  --option "宽范围::覆盖更多但需要延长Review"
```

Use Needs You only when work lacks a fact, choice, Review, or authorization that a Human must provide or confirm and cannot safely continue without it.

<a id="continuous"></a>
## Goal, Schedule, and Trigger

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

Goals, Schedules, and Triggers only sustain or resume work. Read current authoritative state again after every resume.

<a id="external"></a>
## External, Conversation, Inbox, and Outbox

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

Reply to an Inbox:

```sh
./bin/loom integration send --from research \
  --reply-to INBOX_ITEM_ID \
  --body-file /absolute/path/reply.md
```

A proactive send must use an enabled Membership that allows proactive outbound messages. You cannot bypass governance by passing a provider conversation ID directly.

Address archive, restore, delete, and transfer do not have one kind of reversibility. Archive preserves identity and a snapshot; restore returns only to the corresponding pre-archive state; delete-address is a terminal tombstone with no restore; transfer retains the same Address ID and associated state. rollback-transfer works only when preflight finds no target-side new activity, no version drift, and the other safety conditions. Run `--dry-run` first, then use the exact expected version and confirmation value.

<a id="operations"></a>
## Remote, backup, and recovery checks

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

Remote is an experimental Codex entry. Backup success does not mean recovery verification passed. There is no built-in restore CLI; production recovery requires an isolated drill and authorization.

<a id="discipline"></a>
## Three rules for using commands

1. Read current state before performing a write;
2. use stable IDs, an exact commit, and the current version to avoid overwriting concurrent changes or operating on the wrong object;
3. after command success, return to files, Artifacts, provider state, and business completion conditions instead of treating exit 0 as final correctness.
