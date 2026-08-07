---
page_id: results.files-and-artifacts
locale: en
logical_path: /results/files-and-artifacts/
title: Files, images, and Artifacts
nav_title: Files and Artifacts
description: Distinguish local files, Loom Artifacts, Turn attachments, and external delivery, and verify the actual state at every layer.
nav_group: results
nav_order: 23
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.control-and-recovery
next_page_id: results.audit-work
related_page_ids:
  - agents.thread-and-context
---

<a id="four-states"></a>
## Distinguish four states first

1. **A file is on disk**: this is only the current content at a local path;
2. **the file becomes a Loom Artifact**: Loom has stored an immutable snapshot, metadata, and SHA-256;
3. **the Artifact enters the current Turn**: Codex accepted the Artifact ID with the Turn;
4. **the file is sent through an Integration**: an Outbox performed the provider send and returned a result.

None of the first three states implies the fourth.

<a id="attach"></a>
## Give a file to an Agent

In the WebUI, use the paperclip, drag and drop, or paste. CLI example:

```sh
./bin/loom thread send research "分析这份报告" \
  --attachment /absolute/path/report.pdf
```

The CLI first uploads the file as an Artifact snapshot owned by the Agent, then starts the Turn. A dispatched result proves only that the Turn was accepted, not that the analysis finished.

Images can become native visual input. Other formats still depend on the Agent's tools and the file format; arbitrary binaries are not guaranteed to be understood automatically.

<a id="publish"></a>
## Publish a final file back to the managed Thread

```sh
./bin/loom artifact publish \
  --from research \
  --file /absolute/path/report.pdf
```

Here, publish means publishing to the CodexLoom managed Thread and creating a stable Artifact ID and URL. It does not publish to the public internet or automatically send the file to Feishu, Slack, or Parall.

<a id="path-vs-artifact"></a>
## A direct path versus an Artifact

Reading a path directly:

- reads the live bytes at that moment, which may differ after the file changes;
- depends on Sandbox, Approval, operating-system permissions, and the path;
- has no stable ID, checksum, download URL, or Agent ownership.

An Artifact:

- creates an immutable snapshot when uploaded or published;
- suits files that must be seen at an exact version in a Turn, previewed, downloaded, referenced, or handed off;
- persists in the Loom data directory, so sensitive files must be reviewed before upload.

An existing Artifact is not automatically reread in every later Turn. Mentioning an `art_...` ID in text does not automatically inject the file either.

<a id="external"></a>
## External delivery is a separate governed chain

A file enters the external delivery chain only when an allowed Conversation Membership creates an Outbox and the provider result is verified.

Artifact publish, Turn completed, or local staging cannot prove that a file was sent externally. A provider receipt proves only that the provider returned a send result, not that someone read it, the content is correct, or the business action was authorized.

<a id="safety"></a>
## Minimum safety check before upload

- Is this the exact Agent and file version?
- Is this the minimum content required for the work?
- Does it contain a secret, personal data, production data, or unconfirmed material?
- Does it actually need to enter an external delivery chain?

Prefer a redacted copy. Do not directly attach `.env`, SSH keys, cloud credentials, an entire home directory, production database exports, or an unconfirmed contract.

<a id="limits"></a>
## Current limitations

Artifact ownership and checksum provide integrity and logical-ownership checks. They are not a remote ACL or an encrypted vault. The ordinary Hub API currently has no unified authentication, so do not expose port 4870 to an untrusted network.

File-count, size, type, and provider limits can change with the current product contract. Check the page version and provider rules before sending.

For inbound Feishu/Lark group image messages, the current path stores and exposes only the image_key; it does not provide the Agent with a managed binary download. Governed outbound attachments are a separate delivered capability, and neither direction implies the other.
