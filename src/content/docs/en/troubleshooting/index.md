---
page_id: troubleshooting.index
locale: en
logical_path: /troubleshooting/
title: "Troubleshooting entry: identify the failing layer first"
nav_title: Troubleshooting entry
description: Locate problems across browser, Hub, Runtime, Agent, durable queues, and external providers while preserving minimum safe evidence.
nav_group: troubleshooting
nav_order: 34
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: operations.update-and-platform
next_page_id: troubleshooting.agent-runtime
related_page_ids:
  - install.troubleshooting
  - results.audit-work
---

<a id="first-minute"></a>
## Use the first minute for read-only checks

Record the time, what you just did, what you expected, and what actually happened. Then run:

```sh
./bin/loom doctor
./bin/loom version --running
./bin/loom agent list
```

Do not immediately reinstall, delete data, clear a Thread, use `kill -9`, or replay an external message. Many problems are already visible in version, port, dataDir, Agent status, or the provider's current state.

<a id="layers"></a>
## Diagnose by layer

| Symptom | Check this layer first | Next page |
| --- | --- | --- |
| The page does not open | Process, port, health, WebUI assets | Installation and startup troubleshooting |
| The page opens but the Agent does not respond | Agent, Turn, Approval, Goal, Codex login | Agent and Runtime troubleshooting |
| A Turn does not end or cannot continue | Active Turn, watch/interrupt, durable queues | Agent and Runtime troubleshooting |
| A file or result is wrong | Turn, diff, Artifact, completion conditions | Result audit |
| A group message does not enter or a reply does not leave | Connection, Address, Membership, Inbox/Outbox | External troubleshooting |
| Behavior changed after an update | Running commit, dataDir, canary, Gateway | Updates and platforms |
| Data is missing or recovery fails | Snapshot, manifest, Codex sessions | Data and backup |

One symptom can cross layers, but find the first fact that is not true instead of changing every layer at once.

<a id="capture"></a>
## Record the current identity and version

Record:

- CodexLoom CLI and running-service version/commit;
- OS, architecture, start time, PID, port, and dataDir;
- stable Agent ID, primary threadId, and current turnId;
- related Message, Inbox, Outbox, Membership, or Artifact ID;
- target repository commit and worktree status;
- current provider-object ID and state.

Do not report only “latest version,” “that Agent,” “the group from before,” or “still broken.”

<a id="observe"></a>
## Observation is not intervention

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread watch AGENT_NAME --tail 50
./bin/loom thread history AGENT_NAME --count 10
./bin/loom turn get TURN_ID --json
```

Exiting `thread watch` does not stop the Turn. `turn completed` means only that the Runtime ended; it does not prove that a file, outbound message, or business result is correct.

<a id="safe-stop"></a>
## Stop destructive retries when any of these applies

- the current checkout has uncommitted changes;
- the same command or message may already have produced file, network, or external side effects;
- dataDir, Agent, Thread, or provider identity is uncertain;
- the error involves tokens, login caches, private repositories, or personal data;
- continuing requires a broader Sandbox, disabled Approval, root access, or an exposed network port;
- restore, delete, archive, publish, or proactive send lacks explicit authorization.

Preserve the current state, collect the minimum redacted evidence, and then decide the next step.

<a id="bug-evidence"></a>
## Minimum evidence for a bug report

Prefer:

- version and commit;
- operating system and architecture;
- the shortest reproduction steps;
- expected and actual behavior;
- stable IDs and time;
- a redacted short error excerpt, command, and exit code;
- the minimum relevant diff or Artifact metadata;
- non-destructive checks already attempted.

Do not upload the full data directory, complete rollout, `.env`, token, cookie, Authorization header, group-member information, private content, or unrelated Thread content.

<a id="escalate"></a>
## When to involve Product or an Operator

Stop experimenting and give the relevant Product owner or Operator the minimum evidence, current stopping point, and required decision when the issue reproduces reliably, involves data corruption or recovery, unauthenticated network exposure, credential leakage, duplicate external sends, cross-version migration, or unknown side effects.

A failed command is not necessarily a product bug, and a successful command does not prove that the issue is resolved. Use current facts and business acceptance conditions.
