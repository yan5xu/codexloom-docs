---
page_id: agents.thread-and-context
locale: en
logical_path: /agents/thread-and-context/
title: Thread, context, and compaction
nav_title: Thread and context
description: Understand the difference between persistent history, current model context, and compaction.
nav_group: agents
nav_order: 11
doc_type: concept
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.workspace-and-runtime
next_page_id: agents.durable-knowledge
related_page_ids:
  - agents.long-lived-agent
  - agents.durable-knowledge
---

<a id="three-layers"></a>
## Three layers that must stay separate

1. **History still exists**: the Thread rollout preserves earlier conversations, tool calls, and trajectory;
2. **The current Turn can use it directly**: the model sees a limited current context, recent trajectory, compaction summary, and material reloaded in this Turn;
3. **long-term rules are maintained**: only content written to and maintained in Profile, Skill, document, Topic, or another durable object is a current statement at that layer.

Being able to find something in history does not mean the current Turn sees it directly or can reproduce it precisely.

<a id="what-compaction-does"></a>
## What compaction changes

Compaction compresses older history visible to the model. It does not by itself delete the CodexLoom Agent or change its stable Agent ID or primary Thread.

A compaction summary is not a long-term rule store. It may preserve the main trajectory but cannot promise every version, ID, exception, tool output, or early correction verbatim.

Continue with the same Agent when the Thread grows. Do not create a new Agent or Thread only because compaction occurred.

<a id="loom-context"></a>
## What CodexLoom restores

In a new real Turn, CodexLoom supplies the current Agent's stable identity and durable responsibility context, such as its Profile and direct relationship snapshot. It does not duplicate all Thread history into a second long-term memory or promote every historical sentence into a current rule.

An active Turn changing context mid-flight does not mean the same Turn immediately reloads all durable context. Re-read authoritative material when exact facts matter.

<a id="detect-missing-context"></a>
## When to verify again

Do not rely on vague memory when:

- the Agent can paraphrase but cannot provide an exact version, ID, or source;
- its statement conflicts with a current document, Topic brief, or provider state;
- an early rule matters after substantial unrelated work;
- history contains several contradictory corrections;
- the next action involves publishing, permissions, production, or irreversibility.

Ask the Agent to read the authoritative file, current state, or frozen Artifact again and distinguish history, current fact, and inference.

<a id="inspect-context"></a>
## Read-only inspection

```sh
./bin/loom agent get AGENT_NAME
./bin/loom thread history AGENT_NAME --count 20
./bin/loom context explain AGENT_NAME --json
./bin/loom context coverage AGENT_NAME --json
./bin/loom profile get AGENT_NAME
```

These entries help inspect the Agent, primary Thread, recent history, and durable-context coverage. They cannot prove that every important historical detail is remembered. Token usage is not proof of memory correctness either.

<a id="default-response"></a>
## Default response

- Continue with the same Agent and primary Thread;
- explicitly reference durable assets that must be re-read in the new Turn;
- re-read the current authoritative source when exact facts matter instead of relying on a vague summary.

Create a new Agent or Thread only when responsibility truly splits, intentional isolation is needed, or the original Thread cannot recover, and perform an explicit handoff and acceptance check.

For where to place responsibility, methods, facts, and one-time process, continue to [Profile, Skill, documents, and Thread](/agents/durable-knowledge/).

<a id="manual-compaction"></a>
## Manual compaction and migration boundary

The primary entries are `/compact` for the target Agent and `loom compact <agent>`; the CLI reference also records the compatibility alias `loom thread compact <agent>`. Compaction runs only between Turns and refuses an active Turn, pending approval, active Goal, or provider-switch state. There is currently no bulk import or adopt command for local Codex CLI Threads created before installation; immediate remote resume is not a bulk migration path.
