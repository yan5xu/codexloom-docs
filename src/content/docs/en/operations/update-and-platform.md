---
page_id: operations.update-and-platform
locale: en
logical_path: /operations/update-and-platform/
title: Update CodexLoom and understand platform support
nav_title: Updates and platforms
description: Build a traceable version from public source, update through backup, canary, graceful restart, and version checks, and describe platform support accurately.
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
## There is no stable Release or official installer today

The current public product version remains `0.1.0-dev`. There is no stable GitHub Release, prebuilt binary, macOS or Windows installer, Homebrew package, or official system-service installer. The canonical path is still to build from public source.

A private frontend package version, an older development tag, or one local runtime version cannot independently represent the current public product release.

Record the target commit before updating. Documentation, bug reports, and running instances should use a traceable commit instead of only saying “the latest version.”

<a id="platform-boundary"></a>
## Do not infer formal platform support from “it compiles”

The public repository does not have a complete OS/CPU support matrix or an end-to-end CI platform matrix. macOS arm64 has been verified on a local machine.

Other macOS architectures, Linux, WSL, and Native Windows must not be described as formally supported without a corresponding public contract and end-to-end test. Even if Go and Node can be installed, dependencies contain platform-related code, or the source cross-compiles, that does not prove the complete product works.

For an unverified platform, say “not committed” or “not verified” accurately, and collect the OS, architecture, tool versions, build stage, and minimum error evidence.

<a id="before-update"></a>
## Before updating

1. Record the current running commit, version, dataDir, and Gateway state;
2. confirm the target source commit and worktree;
3. read the target version's documentation, migration notes, and known limitations;
4. create a `before-release` backup and inspect the list;
5. preserve the previous complete `bin/` and WebUI artifacts;
6. confirm there is no active Turn, Approval, Goal, or external delivery that cannot be interrupted;
7. run a canary on a separate port and data snapshot first.

```sh
./bin/loom version --running
./bin/loom doctor
./bin/loom backup --reason before-release
./bin/loom backups
```

<a id="build-canary"></a>
## Build and run a canary

```sh
git rev-parse HEAD
make build

./bin/loom dev canary start --from "$CODEX_LOOM_DATA" --port auto
./bin/loom dev canary status
./bin/loom dev canary stop
```

`make build` builds the WebUI first, then compiles the binary and verifies that the current frontend is embedded. Do not replace it with a bare `go build`; a new binary could continue carrying an old WebUI.

The canary uses an isolated data snapshot and port. At minimum, verify startup, health/version, Agent count, Thread history, critical objects, and one low-risk real task.

<a id="restart"></a>
## Switch versions with a graceful restart

Prefer Restart Loom in the WebUI or the managed restart API. It creates a `pre-restart` backup, waits for active Turns and Connector claims, stops claiming new work, and then lets a separate reloader switch the process.

Do not use `kill -9`, a broad `pkill`, direct replacement of the running binary, or closing the browser as a way to stop the service.

If an active Goal keeps producing continuations, pause it at a Turn boundary first; otherwise restart may never reach idle. External Gateways must recover heartbeat after restart as well.

<a id="verify"></a>
## Accept the update

```sh
./bin/loom doctor
./bin/loom version --running
./bin/loom agent list
./bin/loom integration status CONNECTION_ID
```

Confirm:

- CLI and running service commit/version match;
- `restart required` no longer appears;
- dataDir, Agent count, and Thread history are correct;
- the WebUI uses current embedded assets;
- for every enabled managed Gateway, read back the exact Connection state, lastError, provider receipt, and Inbox/Outbox; accept only an actual return to `connected`, not merely a started process or successful restart;
- Schedules, Triggers, Messages, Inbox/Outbox show no abnormal duplication or loss;
- one low-risk business smoke test passes.

health ok, version match, and process startup cannot individually prove that all business behavior is correct.

Gateway state is a fact about a deployment instance, not an inherent property of a commit. Re-read it with an observed_at timestamp before and after the update. If it remains `disconnected` or `degraded`, retain the incident and rollback entry instead of promising that restart must restore connected service.

<a id="rollback"></a>
## Roll back

If the new version behaves incorrectly, stop new work and preserve evidence before using managed restart/reloader to return to the previous complete executable and WebUI artifacts.

If the new version changed persistent state and recovery is required, extract the pre-release snapshot into a temporary directory and run a canary first. Perform production data recovery only after inspecting the manifest, passing the drill, and obtaining authorization.

Do not replace only one compatibility binary or replay an old Message, Inbox, or Outbox without confirming external side effects.
