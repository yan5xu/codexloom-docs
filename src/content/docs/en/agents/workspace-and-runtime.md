---
page_id: agents.workspace-and-runtime
locale: en
logical_path: /agents/workspace-and-runtime/
title: Working directory, Sandbox, and Approval
nav_title: Workspace and permissions
description: Choose a stable working directory and narrower runtime boundaries for read-only and write tasks.
nav_group: agents
nav_order: 10
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.profile
next_page_id: agents.thread-and-context
related_page_ids:
  - start.create-first-agent
  - install.troubleshooting
---

<a id="three-boundaries"></a>
## Separate three concepts

- **Working directory (`cwd`)**: where the Agent starts searching, running commands, and resolving relative paths;
- **Sandbox**: which file-system operations the Codex Runtime allows;
- **Approval policy**: whether an action requiring elevated authority pauses for a Human decision.

The working directory is not an access-control list, and task wording is not a system permission. Use all three without treating them as interchangeable.

<a id="choose-workspace"></a>
## Choose the smallest stable working directory

- Code work: choose the root of the specific repository under long-term maintenance;
- research, writing, or organization: use a dedicated, stable, backed-up directory;
- multiple repositories: choose a small common workspace only when the long-term responsibility genuinely spans them.

Do not make the entire Home directory the default workspace. It often contains sensitive settings, personal files, unrelated repositories, and caches.

`cwd` sets the default work location. It does not define the Domain and does not guarantee that files outside it are unreadable.

<a id="sandbox-modes"></a>
## Sandbox modes

| Mode | Suitable use | Boundary to remember |
| --- | --- | --- |
| `read-only` | First inspection, review, and information gathering | Does not mean no network, zero side effects, or no sensitive reads |
| `workspace-write` | Bounded changes in a dedicated repository or worktree | Does not guarantee only named files change or that changes are correct |
| `danger-full-access` | Work that explicitly needs broad host access after risk review | Largest exposure; unsuitable for an unknown first task |

<a id="approval-policies"></a>
## Approval policies

- `never`: does not wait for Human approval. Allowed actions proceed and disallowed ones should fail;
- `on-request`: pauses only when the Runtime issues an approval request, which a Human can approve or reject.

`on-request` does not approve every ordinary workspace change one by one.

<a id="safe-start"></a>
## Minimum first-task combinations

First read-only task:

```text
read-only + never
```

First file-editing task:

```text
workspace-write + on-request
```

For write tasks, use a clean branch or worktree, limit the file scope, and state validation commands and stop conditions.

When settings are omitted, the current public main defaults to `danger-full-access + never`. That is a product default, not a safe new-user recommendation. Inspect and narrow Runtime settings before sending the first job.

<a id="two-turn-path"></a>
## A safer two-Turn path

1. Use `read-only + never` for analysis and a proposed diff;
2. after Owner Review, change to `workspace-write + on-request` between Turns;
3. perform the bounded change;
4. inspect `git diff`, `git diff --check`, and relevant tests.

Runtime configuration does not determine whether the business result is correct. You need both safety boundaries and result Review.

<a id="verify-runtime"></a>
## Inspect after creation

```sh
./bin/loom agent get AGENT_NAME
```

Check the Agent's `cwd`, Sandbox, approval policy, and primary Thread. A zero exit code proves only that the read succeeded.

<a id="workspace-migration"></a>
## Do not treat moving a directory as a lossless migration

The current public user path does not promise one-click, lossless migration of an existing Agent's working directory and primary Thread. For a new Agent without important work, recreate it in the right directory. For an Agent with important history, preserve the original Agent and evidence, then plan an explicit migration and acceptance check.

Do not move the directory and assume resume behavior, file references, and work history will recover automatically.

There is currently no per-Agent MCP-server binding or isolation entry point. MCP and CodexHost remain shared Runtime boundaries; different working directories or Agent names do not create separate MCP security domains.
