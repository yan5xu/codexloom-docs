---
page_id: operations.data-and-backup
locale: en
logical_path: /operations/data-and-backup/
title: Data directories, backup, and recovery
nav_title: Data and backup
description: Identify Loom and Codex data boundaries, create and inspect compressed snapshots, and rehearse recovery without affecting the current instance.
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
## Distinguish Loom data from Codex data first

The CodexLoom data directory defaults to `~/.codex-loom` and can be overridden with `CODEX_LOOM_DATA` or a start argument. It stores the Agent registry, Profiles, Relationships, Schedules, Communication, Inbox/Outbox, Artifacts, and other Loom state.

Codex login, Thread rollouts, and Runtime history belong to the Codex data boundary, usually under `CODEX_HOME` / `~/.codex`. Copying only the Loom data directory does not produce a complete account and Thread recovery copy.

Use `loom doctor` or `/api/version` to confirm the actual dataDir. Do not guess which instance you are backing up from its default path.

<a id="create"></a>
## Create a snapshot before a high-risk change

```sh
./bin/loom backup --reason before-risky-change
./bin/loom backups
```

Canonical snapshots are stored at:

```text
~/.codex-loom/backups/codex-loom-<UTC timestamp>-<reason>.tar.gz
```

A snapshot should contain Loom business data, Codex sessions for currently visible Agents, a manifest, and relevant configuration when present. Reconstructable SSE event cache is not included.

A completed backup command does not mean the snapshot has passed recovery verification.

An ordinary backup is not “secret-free.” The current implementation does not dereference Integration `keychain:` or `env:` credential references to read their secrets, but it recursively archives ordinary files under dataDir and also copies Codex `config.toml`. A secret file placed under dataDir or a literal custom-Provider credential in `config.toml` can therefore enter the snapshot. Treat the backup itself as owner-only sensitive data. The proposed #42 `credentials/**` exclusion is not implemented and would not scrub `config.toml` or arbitrary user files.

<a id="retention"></a>
## Understand retention

The current default policy retains at least the latest 2 snapshots, at most 5 snapshots, no more than 2 GiB in total, and no longer than 30 days. The recovery floor takes precedence over capacity and age limits.

```sh
./bin/loom backups
./bin/loom backups prune
```

`prune` removes expired snapshots under the current policy but still preserves the configured recovery floor. Before changing the policy, check free space, offsite copies, and actual recovery requirements.

A local snapshot is not an offsite backup. To survive disk failure, copy backups to another protected disk or remote store and keep an independent hash.

<a id="inspect"></a>
## Inspect a snapshot before recovery

Check at least:

- file permissions, size, and the externally recorded SHA-256;
- Agent/Thread counts and source paths in `manifest.json`;
- whether both `codex-loom/` and `codex-sessions/` contain the expected data;
- warnings, missing files, and creation time;
- whether the target disk has enough free space;
- whether outbound messages or Provider operations after the snapshot cannot be replayed safely.

Snapshots do not contain a complete built-in checksum, write barrier, or automated recovery drill. Do not declare a production restore viable merely because tar.gz can list its files.

<a id="drill"></a>
## Rehearse in an isolated directory first

There is currently no built-in `restore` CLI. Extract into a temporary directory first:

```sh
mkdir -p /tmp/codexloom-restore-drill
tar -tzf /absolute/path/to/codex-loom-backup.tar.gz | head -80
tar -xzf /absolute/path/to/codex-loom-backup.tar.gz \
  -C /tmp/codexloom-restore-drill
```

Then start an isolated canary from the recovered Loom data:

```sh
./bin/loom dev canary start \
  --from /tmp/codexloom-restore-drill/codex-loom \
  --port auto
./bin/loom dev canary status
```

In the canary, inspect Agents, Thread history, Schedules, Topics, Triggers, and critical business objects. Stop the canary when the drill is complete.

<a id="production-restore"></a>
## Production recovery is a high-risk action

Only after the drill passes and an Operator explicitly authorizes recovery should you stop Loom, restore `codex-loom/` into the target data directory, restore `codex-sessions/` into the corresponding Codex sessions directory, start Loom, then run `loom doctor` and a business smoke test.

Preserve the source snapshot, a copy of the target directory, exact versions, an operation record, and a rollback point before and after recovery. Do not overwrite a live data directory, and do not blindly replay Outbox or Provider state from an old snapshot.

<a id="limits"></a>
## Current limitations

- There is no built-in restore command or automated restore drill;
- snapshots still lack a complete write barrier and built-in checksum;
- local retention does not replace offsite backup;
- Artifacts, Loom state, and Codex rollouts must be understood together;
- when a provider succeeded after an older snapshot, external side effects may not be safely replayable;
- backup success is not business recovery success.
- an ordinary backup may contain secrets from dataDir or Codex configuration and must be stored and transferred under restricted access.
