---
page_id: operations.security-and-remote
locale: en
logical_path: /operations/security-and-remote/
title: Secure deployment and Remote boundaries
nav_title: Security and Remote
description: Run CodexLoom within a local single-user boundary, avoid exposing its unauthenticated control plane, and use experimental Codex Remote carefully.
nav_group: operations
nav_order: 31
doc_type: security
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: external.parall
next_page_id: operations.data-and-backup
related_page_ids:
  - agents.workspace-and-runtime
  - external.when-to-integrate
---

<a id="current-boundary"></a>
## Current security boundary: treat the ordinary Hub as a local control plane

The ordinary Hub currently listens on every network interface, its HTTP API has no unified authentication, and it allows permissive cross-origin access. Any caller that can reach port 4870 may be able to read organizational state or trigger high-authority operations.

Therefore:

- use it only through local `localhost` / `127.0.0.1`;
- do not expose 4870 to the internet, LAN, port forwarding, or a tunnel;
- do not treat firewall rules, allowlists, or Memberships as application-level authentication;
- do not run as root or use `sudo` to bypass a permission problem.

This is not an optional preference for extra security. It is the current operating boundary until the product has unified authentication.

<a id="runtime-boundary"></a>
## Agent authority comes from Runtime, not Relationships

Profiles, Organizations, Collaborations, Memberships, and Topics cannot grant file, network, credential, publishing, or outbound authority.

If a new Agent has no explicit setting, its current Runtime defaults are `danger-full-access` and approval `never`. This is not a safe recommendation. Read the settings back before the first real task and tighten them for the work: for example, use `read-only` for a read-only task, and a writable workspace with `on-request` Approval when limited writes are needed.

Different accounts, file-trust domains, or data boundaries need separate CodexLoom instances, separate data directories, and a separate `CODEX_HOME` when necessary. One shared CodexHost shares login, installation, and local permission boundaries.

<a id="secrets"></a>
## Credentials stay inside protected runtime boundaries

- Keep Codex login in the Codex Runtime;
- current Connections accept and return only opaque `env:` and `keychain:` credential references; onboarding uses Keychain, while Slack and Parall Gateways still pass secrets to Node through ordinary environment variables;
- do not put credentials in Profiles, Membership guidance, Threads, Artifacts, screenshots, or bug reports;
- `CODEX_LOOM_ADMIN_TOKEN` and Connector tokens protect only their corresponding administrative or Gateway operations; they do not give the ordinary Hub complete user authentication;
- after a leak, revoke or rotate the credential before cleaning up document and log copies.

Membership, trust domain, and allow/block settings are governance information, not encryption, a remote ACL, or secret storage.

`managed:<credential-id>`, managed-by-default onboarding, pipe/FD delivery, and per-Connection migrate/rollback are accepted #42 directions that are not in current main. An ordinary backup may also include secrets stored under dataDir or in Codex `config.toml`; protect it as owner-only sensitive data. There is also no per-Agent MCP-server isolation or multi-Hub federation today.

<a id="remote"></a>
## Remote is an experimental Codex capability

Remote connects to the same shared CodexHost. It does not create another security domain or change an Agent's Profile, Scope, Sandbox, or Approval.

```sh
./bin/loom remote status
./bin/loom remote enable
./bin/loom remote pair
./bin/loom remote devices
./bin/loom remote revoke CLIENT_ID
./bin/loom remote disable
```

After pairing, review devices regularly and revoke clients no longer in use. Do not publish pairing codes, QR payloads, or device credentials.

Remote uses an experimental Codex API whose protocol and policies may change. Do not modify Codex SQLite, daemon PIDs, private websocket protocols, or hidden environment variables to keep it connected.

<a id="external"></a>
## External does not replace network security

Feishu, Slack, and Parall connect through managed Gateways. Their long connections or Socket Mode do not require exposing the ordinary Hub to the internet.

Messages from external groups enter an Agent's long-term Thread. Do not bind a high-authority Agent to an untrusted group; use different Agents for different organizations, customers, or privacy domains. An external provider receipt also does not prove that content is correct, someone read it, or an action was authorized.

<a id="minimum-check"></a>
## Minimum security check

1. Use `curl` only with `127.0.0.1` and confirm that you have not deliberately exposed 4870;
2. read back cwd, Sandbox, and Approval for every Agent;
3. decide whether Remote is needed and inspect current devices;
4. inspect Integration Addresses, Memberships, and DM policies;
5. search documents, Artifacts, and logs for accidentally stored credentials;
6. create a backup and explicit rollback point before high-risk changes;
7. do not treat health, Turn completed, or a provider receipt as completed security acceptance.

<a id="stop"></a>
## When to stop deployment or integration

Stop and resolve the boundary first if the task requires exposing the ordinary Hub directly to other machines, incompatible data domains cannot be separated, credentials must be stored in documentation, or nobody can state who authorizes outbound or production actions.
