---
page_id: results.audit-work
locale: en
logical_path: /results/audit-tools-and-results/
title: Verify tools, evidence, and results
nav_title: Verify work results
description: Verify work layer by layer across the Turn, files or Artifacts, provider evidence, and business acceptance conditions.
nav_group: results
nav_order: 24
doc_type: how-to
status: experimental
verified_against: "codexloom@0d835e419388e71e49a44e79bfb8511d26072912"
last_reviewed: "2026-08-02"
previous_page_id: results.files-and-artifacts
next_page_id: observe.overview
related_page_ids:
  - continuous-work.control-and-recovery
---

<a id="audit-path"></a>
## No single status proves business correctness

There is no unified, complete “Agent audit report” today. The shortest path uses the stable `turnId` as its primary key and checks each layer in order:

```text
Turn record → current file or Artifact → external provider evidence → business acceptance conditions
```

A tool reporting success, a Turn lifecycle ending, and a business result being correct are three different facts.

<a id="webui"></a>
## WebUI verification path

1. Select the same long-lived Agent and confirm its stable Agent ID and primary Thread;
2. find the input and corresponding Turn, then inspect commands, output, exit codes, file changes, and final status;
3. open any published Artifact;
4. for External work, inspect Inbox/Outbox and provider evidence;
5. return to the real acceptance target: open the file, inspect `git diff`, run tests, or read the provider's current state again.

<a id="cli"></a>
## CLI verification path

```sh
./bin/loom thread history AGENT_NAME --count 10
./bin/loom turn get TURN_ID --json
./bin/loom thread watch AGENT_NAME --tail 50

git status --short
git diff -- RELEVANT_PATH
```

`turn get --json` is a normalized projection, not the complete raw rollout. Command output, diffs, and history summaries may be truncated; do not interpret “not displayed” as “did not happen.”

<a id="evidence-table"></a>
## What each kind of evidence proves

| Evidence | Can prove | Cannot prove |
| --- | --- | --- |
| command `exit 0` | The process reported success through its exit code | The output meets the requirement or every side effect completed |
| `turn completed` | The Runtime ended that Turn | The answer, code, or business judgment is correct |
| file change / `git diff` | The rollout or current repository contains a change | The change came only from this Turn, tests pass, or it should be merged |
| Artifact | A fixed byte snapshot, metadata, and SHA-256 | The content is correct, entered a later Turn, or was sent externally |
| Outbox `sent` / provider result | The provider returned a send result or external evidence | The recipient read it, authorization was sufficient, or the business task completed |

<a id="three-layers"></a>
## Keep three layers separate

1. **Tool execution succeeded**: for example, a command exited 0;
2. **the Turn ended**: it has a completed, failed, or interrupted lifecycle result;
3. **the business result is correct**: content, diff, tests, Artifacts, APIs, or current provider state satisfy the previously defined completion conditions.

The third layer still requires judgment from the Owner or the relevant Domain Owner.

<a id="bug-evidence"></a>
## Submit only the minimum safe evidence in a bug report

Prefer: runtime version, stable Agent ID, primary threadId, turnId, Turn status and time, redacted command/exit code/short error excerpt, the minimum relevant diff, Artifact name/size/SHA-256, and expected versus actual behavior.

Do not directly upload a complete `turn get --json`, Codex rollout, the whole Loom data directory, or an unreviewed screenshot. Remove API keys, tokens, cookies, Authorization headers, environment-variable values, group members, private content, unrelated paths, and content from other Threads.

<a id="finish"></a>
## The last question before declaring completion

> Have I proved that a tool ran, that the Turn ended, or that the business completion conditions are actually satisfied?

Declare the work complete only when there is sufficient evidence for the third question.
