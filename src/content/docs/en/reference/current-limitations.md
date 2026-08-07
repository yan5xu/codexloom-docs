---
page_id: reference.current-limitations
locale: en
logical_path: /reference/current-limitations/
title: Current limitations and uncommitted capabilities
nav_title: Current limitations
description: State the real version, platform, security, Agent, collaboration, continuous-work, External, backup, and metric boundaries of the current public code baseline.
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
## Version and installation

- The current product version is `0.1.0-dev`; there is no stable GitHub Release;
- there is no prebuilt binary, macOS or Windows installer, Homebrew package, or official system-service installer;
- the canonical path is to install and log in to Codex CLI, then run `make build` from public source;
- documentation and running instances must bind to an exact commit; an old development tag or frontend package version is not a product release.

<a id="platform"></a>
## Platform support

- There is no complete, formal OS/CPU support matrix or CI platform matrix;
- macOS arm64 has been verified on a local machine, which is not formal cross-platform support;
- other macOS architectures, Linux, WSL, and Native Windows have no public support contract yet;
- there is no minimum or recommended hardware benchmark.

Source compilation, platform code in dependencies, or third-party support for a platform does not replace end-to-end product verification.

<a id="security"></a>
## Security and deployment

- The ordinary Hub currently listens on every network interface, its HTTP API has no unified authentication, and it permits permissive CORS;
- port 4870 must not be exposed to the internet, LAN, port forwarding, or a tunnel;
- raw local-image path serving and some on-disk permission hardening remain unfinished security work;
- a new Agent without explicit settings defaults to `danger-full-access` and approval `never`, which is not a safe recommendation;
- Memberships, Relationships, allowlists, and trust domains are not ACLs or complete data isolation;
- Remote uses an experimental Codex API with no promise of long-term protocol stability.

<a id="agent-context"></a>
## Agent, Thread, and context

- One Agent currently has one primary Thread; multi-Thread Agents and lossless Thread migration are not supported yet;
- cwd has no one-click lossless migration; use a separate Agent or instance across trust domains;
- Compaction preserves continuity but cannot guarantee verbatim retention of all old facts and corrections;
- there is no automatic mechanism that rewrites Thread experience into a Skill;
- `turn completed`, command exit 0, an Artifact, or a provider receipt cannot independently prove business correctness;
- one shared CodexHost shares Codex login, installation, and local permission boundaries.
- Agent names must still match `[a-zA-Z0-9_-]+`; Chinese names are unsupported (#23 OPEN);
- there is no per-Agent MCP-server binding or isolation, and no bulk import/adopt command for local Codex CLI Threads created before installation.

<a id="team"></a>
## Team and collaboration

- Organization and Collaboration express long-term responsibility only; they grant no authority and do not route requests automatically;
- a Team does not become autonomous when Relationships exist; the Owner still owns direction, boundaries, real authorization, and true conflicts;
- Message required requires a causal reply, not agreement by the receiver;
- a Topic is a thin shared coordination object and does not own an Agent's full professional process or execution lifecycle;
- a member-only Collaboration Group is a valid current projection; the corresponding null-edge crash is fixed in this page's baseline.
- a silent stall does not create Needs You automatically; explicit `loom ask-user` is the reliable path (#47 OPEN). Codex tool approval uses another pending-approval queue.

<a id="continuous"></a>
## Goal, Schedule, and Trigger

- A Goal is a staged outcome with a completion boundary, not a permanent background process;
- a Schedule is only a reason to resume when time arrives and does not prove that authorization or the objective remains valid;
- Trigger v1 supports only the listed GitHub pull-request and workflow-run events;
- webhook, deployment, approval, Artifact/version/Provider-object changes, and automatic Goal takeover/replacement are not supported yet;
- Trigger, Schedule, and retry never replace authoritative-state checks after wake-up;
- when a provider lacks native idempotency, an unknowable upstream success can still produce duplicate external sends.

<a id="external"></a>
## External

- Current External messaging adapters are Feishu/Lark, Slack, and Parall. There is no Microsoft Teams messaging adapter. GitHub as a Trigger provider is a separate delivered capability;
- a Candidate is only discovery; Membership creation defaults to enabled, so set false explicitly to review it while paused;
- a group message needs a structured mention or explicit dispatch; typing `@name` does not count;
- Connections, Addresses, and Memberships cannot elevate Sandbox, Approval, or local file permissions;
- Gateway/provider behavior cannot replace the platform's final delivery guarantee; receipt, reading, and ack do not prove read or business correctness;
- the repository's current Slack manifest omits `files:write`; attachment support requires adding the scope manually and reinstalling the App.
- inbound Feishu group image messages currently expose only `image_key`; there is no governed binary download for the Agent, while outbound attachments are a separate capability.
- Connections currently support only `env:`/`keychain:` credential references. `managed:<credential-id>` and #42 migration/rollback are not in current main.
- there is no multi-Hub federation or direct cross-Hub Agent collaboration.

<a id="backup"></a>
## Data, backup, and recovery

- Backups are compressed and have count/capacity/age retention, but a local snapshot is not an offsite backup;
- there is no built-in restore CLI, complete write barrier, built-in checksum, or automated restore drill;
- recovery must account for Loom data, Codex sessions, Artifacts, and external ledgers together;
- if a provider succeeded after an older snapshot, external side effects may not be safely replayable;
- production recovery is a high-risk action that requires an isolated drill and explicit Operator authorization.
- an ordinary backup recursively includes normal dataDir files and copies Codex `config.toml`, so it may contain secrets. The planned #42 `credentials/**` exclusion would not scrub arbitrary files or configuration.

<a id="metrics"></a>
## Overview and metrics

- Token Usage is call volume, not monetary cost, subscription allowance, quality, or Agent value;
- Idle proxy includes offline time, sleep, and service downtime, so it cannot mean “online with nothing to do”;
- a historical window does not have a complete backlog snapshot from that time, while Current backlog always describes the present;
- Agents without readable rollouts do not enter the observed denominator;
- Overview is a diagnostic entry point and cannot independently design the organization, rank performance, or determine business correctness.

<a id="how-to-use"></a>
## How to use this page

Check the page's `verified_against` and `last_reviewed`. If public main, Codex CLI, Provider, platform permissions, or the runtime environment changed, reverify the affected item instead of treating this page as a permanent contract.
