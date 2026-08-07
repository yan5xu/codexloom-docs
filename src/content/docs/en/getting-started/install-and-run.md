---
page_id: install.build-and-run
locale: en
logical_path: /getting-started/install-and-run/
title: Build and run CodexLoom from source
nav_title: Install and run
description: Install and sign in to the Codex CLI, build CodexLoom from public source, and verify the local instance.
nav_group: getting-started
nav_order: 2
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
prerequisites:
  - macOS arm64
  - Git
  - Make
  - "Go >= 1.25 (V1 recommends 1.25.x)"
  - "Node.js ^20.19.0 or >=22.12.0"
  - npm
  - "Codex CLI (clean run used 0.144.1; the repository does not pin a minimum version)"
  - "Default OpenAI path: ChatGPT sign-in; custom Provider path: that Provider's credential"
previous_page_id: docs.index
next_page_id: install.troubleshooting
related_page_ids:
  - install.troubleshooting
---

<a id="what-you-will-do"></a>
## What you will do

This tutorial follows one verifiable installation path:

1. Install and sign in to the Codex CLI.
2. Check the build tools.
3. Get the verified CodexLoom source revision.
4. Build CodexLoom and start it in the foreground.
5. Check the WebUI, health, running version, and data directory.
6. Stop or restart the process normally.

When you finish, you will have a locally accessible CodexLoom instance whose version and data directory you have checked. This tutorial does not create an Agent or verify that an Agent can complete work correctly.

<a id="current-support"></a>
## Current support boundary

macOS arm64 has been tested on a local machine; the tutorial's current baseline bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8 does not yet have an end-to-end verification recorded from a fresh clone.

- Other macOS architectures, Linux, WSL, and Native Windows: all remain unverified and have no public support contract.
- Installation: source build only. There is no stable release, prebuilt binary, Homebrew package, or official installer.
- Hardware: there is no minimum or recommended hardware specification yet.

If your environment is not macOS arm64, you may use the source as a reference and try it yourself, but successful compilation does not mean CodexLoom formally supports that platform.

<a id="install-codex-first"></a>
## 1. Install and sign in to the Codex CLI

CodexLoom works through the local Codex Runtime, so the Codex CLI is a hard dependency.

First, confirm that Node.js and npm are available:

```sh
node --version
npm --version
```

Node.js must meet the current build dependency floor: `^20.19.0 || >=22.12.0`. In other words, use at least 20.19.0 on Node 20 or at least 22.12.0 on Node 22. Newer compatible versions are also acceptable.

Install the Codex CLI using OpenAI's official npm path:

```sh
npm i -g @openai/codex
codex --version
```

For the default OpenAI path, sign in with your ChatGPT identity the first time:

```sh
codex login
```

The command guides you through the browser sign-in flow. When it finishes, verify the authentication state:

```sh
codex login status
```

Before continuing on the default path, confirm that the output says you are signed in. This tutorial will not ask for or collect your OpenAI API key. If you later choose a custom Provider with requires_openai_auth=false, the actual Turn uses that Provider's own credential and does not require a second OpenAI sign-in; the Codex CLI and app-server must still be available.

<a id="toolchain-prerequisites"></a>
## 2. Check the build tools

Run:

```sh
git --version
make --version
go version
node --version
npm --version
codex --version
codex login status
```

Check each result:

- Git, Make, and npm must be available to the current shell. The repository does not declare minimum versions for them.
- Go must be at least 1.25. The clean run used 1.25.8; V1 recommends staying on 1.25.x, and newer versions were not covered by this verification.
- Node.js must satisfy `^20.19.0 || >=22.12.0`.
- `codex --version` must return normally. The public repository currently does not pin a minimum Codex CLI version.
- on the default OpenAI path, `codex login status` must show a ChatGPT sign-in; on a custom-Provider path, verify that Provider's credential instead.

"Installed" does not necessarily mean the current shell can run a tool. For example, Go may exist on disk without being included in `PATH`. Every command above must actually succeed before you continue.

<a id="get-the-source"></a>
## 3. Get the verified source revision

Clone the public repository and check out the revision verified for this tutorial:

```sh
git clone https://github.com/yan5xu/codexloom.git
cd codexloom
git checkout --detach bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
git rev-parse HEAD
```

The final command should output:

```text
bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
```

This tutorial uses a detached checkout so that the build matches its verified baseline. If you later choose to follow the latest `main`, record the actual result of `git rev-parse HEAD` and do not assume you are still running the version documented here.

<a id="build"></a>
## 4. Build CodexLoom

From the repository root, run:

```sh
make build
```

This command builds the WebUI and Go binaries, then checks that the final binary embeds the current WebUI assets. When it finishes, you should have:

```text
bin/codex-loom
bin/loom
```

The new docs consistently use `make build`. The `make release` command still shown in the repository README is currently only a compatibility alias; it does not create a stable release. Do not replace the command with a bare `go build ./cmd/codex-loom`, because that can embed stale WebUI assets in a new binary.

If `npm install` reports audit warnings but `make build` succeeds, you do not need to run `npm audit fix` to complete this tutorial. That command changes locked dependencies and moves the build away from the verified source baseline.

<a id="start"></a>
## 5. Start CodexLoom

From the repository root, start it in the foreground:

```sh
./bin/codex-loom
```

Keep this terminal window open. The defaults are:

- WebUI: `http://localhost:4870`
- CLI endpoint: `http://127.0.0.1:4870`
- Data directory: `~/.codex-loom`

To use another port or data directory, run:

```sh
./bin/codex-loom -port 14870 -data /path/to/loom-data
```

You can also use the `CODEX_LOOM_PORT` and `CODEX_LOOM_DATA` environment variables.

> Security: normal mode actually listens on all network interfaces. Do not expose port 4870 directly to the public internet, a LAN, or a tunnel. The current HTTP API does not have unified authentication. Seeing `localhost` in the logs does not guarantee that the service only listens locally.

<a id="verify"></a>
## 6. Verify the running instance

Open a second terminal in the same repository and complete the following checks.

### 6.1 Open the WebUI

Visit this address in a browser:

```text
http://localhost:4870
```

A page loading only proves that HTTP and the WebUI assets are available. It does not prove that Codex is signed in or that an Agent can complete work correctly.

### 6.2 Check health and the running version

```sh
curl -fsS http://127.0.0.1:4870/api/health
curl -fsS http://127.0.0.1:4870/api/version
```

Check that:

- `/api/health` returns HTTP 200 and includes `"ok": true`.
- `/api/version` reports version `0.1.0-dev`.
- The commit matches the checked-out and built `bf7c2017cc86...` revision.
- `dataDir` is the directory you intend to use.
- `pid`, `startedAt`, `os`, and `arch` match the current process and environment.

Agent and Session counts in the health response describe local state. They do not have a fixed expected value for a successful installation.

### 6.3 Check that the CLI and service match

```sh
./bin/loom version
./bin/loom version --running
./bin/loom doctor
```

`./bin/loom doctor` should confirm that the local CLI and running service match on version and commit and that it can read both version and health.

If you use a non-default port such as 14870:

```sh
CODEX_LOOM_URL=http://127.0.0.1:14870 ./bin/loom doctor
```

### 6.4 Confirm the default OpenAI-path sign-in again

```sh
codex login status
```

This check and the health endpoint answer different questions: health proves that the CodexLoom process and store are open, while `codex login status` proves that the default OpenAI path has usable authentication. For a custom Provider, verify that Provider's credential and a real Turn instead. Passing either path still does not guarantee that a particular Agent Turn or business result is correct.

<a id="stop-and-restart"></a>
## 7. Stop and restart

Return to the terminal running `./bin/codex-loom` and press Ctrl-C. The process handles SIGINT, stops the HTTP service, closes long-lived connections, and shuts down the Hub.

Closing the browser does not stop the service. Do not use any of these as the normal stop path:

- `kill -9`
- `pkill codex-loom`
- `loom kill`

After confirming that the old process has exited, run:

```sh
./bin/codex-loom
```

Then check again:

```sh
./bin/loom version --running
./bin/loom doctor
```

The new `pid` and `startedAt` should change. The version, commit, and data directory should remain consistent with what you expect.

<a id="where-data-lives"></a>
## 8. Where data lives

The default Loom data directory is:

```text
~/.codex-loom
```

Do not delete this directory casually as a way to "reinstall." It contains local CodexLoom state.

`-data` and `CODEX_LOOM_DATA` only change the Loom data directory. Codex credentials and Thread history belong to a separate Codex Runtime and `CODEX_HOME` boundary. A temporary Loom data directory is not a complete sandbox for the Codex account or its history.

<a id="next-step"></a>
## Installation complete

You can consider the V1 installation goal complete when all of these are true:

- `codex login status` says you are signed in.
- The WebUI is accessible.
- Health returns `ok:true`.
- The running version commit matches the revision verified by this tutorial.
- The data directory is the one you expect.
- `./bin/loom doctor` confirms that the CLI and running service match.

If any check fails, go to [Troubleshoot installation and startup](/getting-started/troubleshooting/) and start with the layer where the failure occurred.
