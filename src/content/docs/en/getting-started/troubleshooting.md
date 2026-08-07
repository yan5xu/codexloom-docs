---
page_id: install.troubleshooting
locale: en
logical_path: /getting-started/troubleshooting/
title: Troubleshoot installation and startup
nav_title: Troubleshooting
description: Diagnose CodexLoom installation and startup problems across the Codex, toolchain, source, process, WebUI, and version layers.
nav_group: getting-started
nav_order: 3
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: install.build-and-run
next_page_id: start.what-is-codexloom
related_page_ids:
  - install.build-and-run
---

<a id="start-with-symptom"></a>
## Start with the layer that failed

Do not delete `~/.codex-loom`, repeatedly reinstall everything, or run as root as soon as you see an error. First identify the earliest failed check:

| Symptom | Check first |
| --- | --- |
| `codex` is missing or cannot sign in | Codex CLI installation, `PATH`, and authentication |
| `make build` fails | Go, Node.js, npm, network access, and the source commit |
| The binaries exist but the service will not start | Port use, data-directory permissions, and startup logs |
| The WebUI will not open | The process, HTTP endpoint, and port |
| The page opens but the version is wrong | An old process, old binary, or wrong checkout |
| Health passes but Codex work fails | Codex sign-in and the Runtime; this is beyond an HTTP health check |

Start with the earliest failing layer. After fixing it, return to the main tutorial and verify the path again.

<a id="codex-cli-not-found"></a>
## The Codex CLI is missing or its version looks wrong

Run:

```sh
codex --version
command -v codex
```

If the command does not exist, reinstall it using the supported V1 path:

```sh
npm i -g @openai/codex
codex --version
```

If npm reports a successful installation but the current shell still cannot find `codex`, check whether npm's global binary directory is included in `PATH`. Do not use `sudo npm` as the default fix. Correct the user-level installation location or `PATH` first.

The public CodexLoom `main` branch does not currently declare a minimum Codex CLI version. If `codex --version` returns normally but the Runtime later fails, record the actual version when reporting the problem. Do not assume that every older version is supported.

<a id="codex-authentication-failures"></a>
## Codex is not signed in

Run:

```sh
codex login status
```

If you are not signed in, run:

```sh
codex login
```

Complete the ChatGPT sign-in flow in your browser, then run `codex login status` again. The V1 docs do not require an OpenAI API key. Do not publish tokens, authentication caches, or full sign-in logs in a public issue or chat.

If the browser sign-in flow cannot finish, follow the error from the Codex CLI first. Return to CodexLoom only after `codex login status` succeeds. The CodexLoom health endpoint cannot replace this check.

<a id="toolchain-prerequisite-failures"></a>
## The build tools do not meet the requirements

Run each command:

```sh
git --version
make --version
go version
node --version
npm --version
```

The current boundaries are:

- The repository requires Go 1.25 or newer. The clean run used 1.25.8; V1 recommends staying on 1.25.x, and newer versions were not covered by this verification.
- Node.js must satisfy `^20.19.0 || >=22.12.0`.
- Git, Make, and npm must be available to the current shell. The repository does not declare minimum versions for them.

If a tool is installed but its command still does not exist, check `PATH` first. For example, Go may be installed at `/usr/local/go/bin/go` while the current shell does not include `/usr/local/go/bin`. The prerequisite passes only when `go version` succeeds in the terminal you are using.

<a id="clone-and-build-failures"></a>
## Clone or build fails

First confirm the current directory and commit:

```sh
pwd
git status --short
git rev-parse HEAD
```

This page was verified against:

```text
bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
```

Then run the build again:

```sh
make build
```

Common failure points include:

- GitHub, the npm registry, or Go module sources are unreachable.
- Node.js is below the engine floor required by the current Vite version.
- Go is not in `PATH` or is older than 1.25.
- The working tree contains changes, so the actual build no longer matches the verified commit.
- The network disconnects while `npm install` or Go downloads dependencies.

An audit warning from `npm install` is not the same as a failed build. If `make build` eventually succeeds, do not run `npm audit fix` merely to finish this tutorial. Also, do not bypass the WebUI build with a bare `go build ./cmd/codex-loom`; doing so can produce a binary that embeds stale WebUI assets.

<a id="hub-will-not-start"></a>
## The Hub will not start

Start it directly in the foreground and read the first error:

```sh
./bin/codex-loom
```

### The port is already in use

On macOS, check whether another process is listening on port 4870:

```sh
lsof -nP -iTCP:4870 -sTCP:LISTEN
```

Do not immediately run `pkill` against a process whose identity you have not confirmed. If you need to keep the existing service, temporarily use another port and a separate Loom data directory:

```sh
./bin/codex-loom -port 14870 -data /path/to/loom-data
```

Then verify it in another terminal:

```sh
CODEX_LOOM_URL=http://127.0.0.1:14870 ./bin/loom doctor
```

### The data directory is not writable

The default data directory is `~/.codex-loom`. Check the ownership and permissions of it and its parent directory. Do not bypass the problem by starting as root or running `sudo make build`.

If you explicitly use `-data`, confirm that the path is where you intend to keep Loom state. Do not describe a temporary `dataDir` as a complete isolation environment for Codex sign-in and Thread history.

<a id="webui-will-not-open"></a>
## The WebUI will not open

Check in this order:

```sh
curl -i http://127.0.0.1:4870/
curl -i http://127.0.0.1:4870/api/health
```

- Both connections fail: the process is not running, is using another port, or has exited.
- The `/` endpoint fails but `/api/health` passes: the WebUI assets or binary may be wrong. Confirm that you are using `./bin/codex-loom` produced by `make build`.
- curl works but the browser does not: confirm that the browser uses the same port, then try a hard refresh.
- You selected a non-default port: the browser, curl, and `CODEX_LOOM_URL` must all point to that port.

Closing the browser does not stop the Hub. Conversely, the fact that the page opened earlier does not prove that the process is still running.

<a id="version-does-not-match"></a>
## The running and built versions do not match

Run:

```sh
git rev-parse HEAD
./bin/loom version
./bin/loom version --running
./bin/loom doctor
```

Compare the checkout, local CLI binary, and running service by commit and version.

A mismatch usually means:

- An older CodexLoom process still holds the port.
- You built in one repository directory and started a binary from another.
- You changed or switched the source without running `make build` again.
- The browser is connected to an instance on another port.

Return to the terminal running the old process, press Ctrl-C, and confirm that it exits. Then start `./bin/codex-loom` from the intended repository directory. Do not use `kill -9` or a broad `pkill` as the normal fix.

<a id="codex-runtime-failures"></a>
## Health passes, but the Codex Runtime still fails

An `ok:true` response from `/api/health` proves only that the CodexLoom process, HTTP routes, and Loom store are open. It does not prove that:

- The Codex CLI is signed in.
- Model calls are available.
- External network access works.
- An Agent Turn or business result is correct.

Run these checks again:

```sh
codex --version
codex login status
```

If either check fails, fix the Codex CLI first. If both pass but the Runtime still fails, record the Codex CLI version, the running CodexLoom version, the failure time, and the relevant error before reporting the problem. Do not publish full authentication logs or tokens.

<a id="safe-stop-points"></a>
## Know when to stop retrying

Preserve the current state and collect evidence instead of continuing with destructive actions if any of the following applies:

- Delete or overwrite `~/.codex-loom`.
- Run CodexLoom with root or sudo.
- Act on a process listening on 4870 whose identity you do not know.
- The current checkout has unsaved changes.
- Expose a port to the public internet, a LAN, or a tunnel to continue.
- The error involves authentication caches, tokens, private repositories, or other sensitive information.

The normal CodexLoom HTTP API currently has no unified authentication, and normal mode listens on all network interfaces. Do not expose port 4870 directly for remote access.

<a id="collect-evidence"></a>
## Collect minimal evidence before reporting a problem

Record:

- The time of failure and time zone.
- Operating system and CPU architecture.
- `git rev-parse HEAD`.
- `go version`, `node --version`, `npm --version`, and `codex --version`.
- `./bin/loom version` and `./bin/loom version --running`.
- `./bin/loom doctor`.
- The failed step, expected result, and actual result.
- A small amount of log output directly related to the error.

Before publishing, remove or replace:

- API keys, access tokens, cookies, and authentication caches.
- Private repository contents.
- Unnecessary usernames, absolute local paths, and personal information.
- Full logs or data files unrelated to the issue.

Do not report only that "the page will not open," and do not provide only a command's exit code. Explain what you observed at the failing step and the result of the next diagnostic check.

<a id="ask-for-help"></a>
## Get help

- [Open a GitHub issue](https://github.com/yan5xu/codexloom/issues)
- [Return to the installation and startup tutorial](/getting-started/install-and-run/)

If the problem involves non-public data or credentials, do not publish them directly. Share only a sanitized minimal reproduction.

<a id="provider-auth-branches"></a>
## Provider and authentication branches

The default OpenAI path needs Codex authentication. A custom Provider with `requires_openai_auth=false` uses its own credential and does not need another OpenAI sign-in. The create dialog only lists Providers that are configured and credential-ready. If a custom Provider returns no-channel or model-not-found, Loom projects it as a local configuration error only when the error exactly cites the current case-sensitive model ID and the Provider is outside the managed catalog; managed and builtin Providers retain the original Provider error.
