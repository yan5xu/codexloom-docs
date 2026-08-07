---
page_id: reference.faq
locale: en
logical_path: /reference/faq/
title: Frequently asked questions
nav_title: FAQ
description: Answers common new-user questions about positioning, installation, platforms, long-lived Agents, context, Skills, Teams, models, External, safety, and acceptance.
nav_group: reference
nav_order: 40
doc_type: faq
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: reference.current-limitations
related_page_ids:
  - docs.index
  - reference.current-limitations
---

<a id="what-is"></a>
## What problem does CodexLoom solve?

It organizes separate Codex jobs into a responsibility system where long-lived Agents keep owning work and an Owner can govern them. Each Agent has a stable identity, Domain, Scope, and primary Thread, and can collaborate through Messages, Topics, Needs You, Goals, Schedules, Triggers, and External.

If every task is one-time, unrelated, and needs no long-term responsibility, review, or collaboration, a direct Codex conversation may be simpler.

<a id="codex-first"></a>
## Must I install Codex before using CodexLoom?

Yes. CodexLoom is built on Codex CLI / app-server and neither includes nor replaces Codex.

The default OpenAI supported path is to install Codex CLI, sign in with a ChatGPT identity, and confirm:

```sh
codex --version
codex login status
```

CodexLoom documentation does not ask you to give an OpenAI API key to CodexLoom.

With a custom Provider whose `requires_openai_auth=false`, the actual Turn uses that Provider's own credential and does not need another OpenAI sign-in; the Codex CLI and app-server remain hard dependencies. The create dialog lists only Providers that are configured and credential-ready.

<a id="installer"></a>
## Is there a downloadable client or installer?

There is currently no stable Release, prebuilt binary, macOS or Windows installer, Homebrew package, or official system-service installer. The public path is to clone the source, check out an exact commit, run `make build`, and start `./bin/codex-loom` in the foreground.

Do not treat `0.1.0-dev`, an old development tag, or a frontend package version as a stable release.

<a id="windows"></a>
## Does it support Windows, WSL, Linux, or another macOS architecture?

There is no formal OS/CPU support matrix or CI platform matrix today. macOS arm64 has been verified on a local machine. Other macOS architectures, Linux, WSL, and Native Windows do not yet have a public support contract.

Source cross-compilation or dependency support for a platform does not mean the complete product is supported. For an unverified platform, preserve OS, architecture, tool versions, build stage, and minimum error evidence.

<a id="codex-session"></a>
## How is a long-lived Agent different from opening a Codex conversation directly?

A direct Codex conversation starts from the current task. A long-lived Agent starts from a stable responsibility: the same Agent keeps owning a Domain, continues in one primary Thread, retains its Profile and work trajectory, and can collaborate with other long-term responsibility owners.

Long-lived does not mean every job belongs in one Agent. One-time or independent work and fixed workflows can still use a direct Codex conversation, a Task, or a Skill.

<a id="one-thread"></a>
## Does one Agent have only one fixed Thread?

One Agent currently binds one primary Thread. This keeps long-term responsibility, context, and the recovery entry continuous, but it does not mean every subject belongs in the same Agent.

Create a second Agent when another recurring class of work needs to accumulate independent judgment, context, and responsibility, and keeping it in the original Agent would blur the Domain. Multi-Thread Agents and one-click lossless Thread migration are not modeled today.

<a id="context-interference"></a>
## Will different topics in one Thread interfere with one another?

They can. Compaction preserves continuity but cannot guarantee verbatim retention of every old fact and correction. Large bodies of unrelated text can also distract the current task.

The answer is not to append unlimited history. Keep a clear Domain, reread important facts from authoritative sources, put stable responsibility in the Profile, reusable methods in Skills, and facts that need lookup, citation, and updating in documents, Topics, or Artifacts. If topics differ over time, split them into different Agents.

<a id="automatic-skill"></a>
## Does CodexLoom automatically turn corrections into a Skill?

No. Experience in a Thread is not automatically rewritten into a stable Skill today.

Observe whether a method works repeatedly in real work, then have an Owner or Agent extract, Review, version, and install the Skill explicitly. Do not make one success or an unverified preference a global method automatically.

<a id="second-agent"></a>
## When should I create a second Agent or a Team?

Do not split merely because the first Agent is busy. Create a second Agent only when another long-term class of work needs independent judgment, context, and responsibility and the original Domain is becoming unclear.

After two Agents exist, decide between Organization, where one owns a sub-responsibility and another remains accountable for the whole, and Collaboration, where independent Domains exchange inputs and results. Relationships do not automatically authorize action or make the Team autonomous.

<a id="delete-team"></a>
## How do I delete a Team?

In CodexLoom, a Team is a projection of Agents and Relationships, not an independent container. Identify whether you want to delete an Organization or Collaboration Relationship, then delete it by stable relationship ID:

```sh
./bin/loom team organization delete RELATIONSHIP_ID
./bin/loom team collaboration delete RELATIONSHIP_ID
```

Deleting a Relationship does not archive an Agent, delete a Thread, revoke an External Membership, or clear data. To stop a long-lived Agent, Review it separately and use the Agent archive flow.

<a id="model"></a>
## How do I change the model or Provider for an Agent?

Configure and verify the Provider first, then switch the Agent's Provider/model:

```sh
./bin/loom provider list
./bin/loom provider verify PROVIDER_ID
./bin/loom agent provider AGENT_NAME \
  --provider PROVIDER_ID \
  --model MODEL_ID
```

The Provider binding belongs to the Agent's primary Thread and is not selected independently for each Turn. A switch is not transparent hot switching. Wait for the Agent, Approvals, Goal, and deliveries to stop safely, then accept it with a small reviewable task.

A custom-Provider model ID remains opaque and case-sensitive. Loom projects a local configuration error only for a non-managed custom Provider whose explicit no-channel or model-not-found error exactly cites the current model ID. A custom-to-OpenAI switch cold-resumes the same Thread, but compatibility handling may clear plaintext content from incompatible reasoning items; do not promise that complete reasoning history remains byte-for-byte unchanged.

<a id="group-bot"></a>
## Can CodexLoom run a group Q&A bot?

It can be an External use case, but begin with a long-lived Agent that has a clear boundary. Then configure the platform Connection, Agent Address, and a separate Conversation Membership for each group or channel.

Enable only one test group first and use structured mentions, `reply_only`, and minimum permissions. Do not put an internal high-authority Agent in a public group. A group Bot cannot bypass Sandbox, Approval, credentials, or outbound authorization.

The current External messaging adapters are Feishu/Lark, Slack, and Parall; there is no Microsoft Teams messaging adapter. GitHub is a separate delivered Trigger provider and is not part of this messaging-adapter list.

<a id="cost"></a>
## How can I control Tokens or model cost?

First narrow the Domain, remove repeated background, have the Agent reread authoritative sources, and route stable methods and facts into the Profile, Skills, and documents. Before choosing a cheaper model, test tools, files, accuracy, and latency with a small real task.

Overview Token Usage is call volume, not monetary cost or subscription allowance. You cannot infer price, caching, or billing across Providers directly from one normalized Token count.

<a id="success"></a>
## How do I know installation, Agent work, or an external send truly succeeded?

Separate three layers:

1. tool execution succeeded, such as command exit 0;
2. the Turn or provider operation reached a terminal state;
3. the file, Artifact, diff, tests, current platform state, and previously stated business completion conditions are actually satisfied.

Declare business success only when the third layer has sufficient evidence. A working WebUI, health ok, `turn completed`, an existing Artifact, or a provider receipt cannot prove final correctness by itself.

<a id="safe"></a>
## What is the most important security limitation?

The ordinary Hub currently listens on every network interface and its HTTP API has no unified authentication. Do not expose 4870 to the internet, LAN, port forwarding, or a tunnel.

A new Agent without explicit settings defaults to `danger-full-access` and approval `never`, which is not a safe recommendation. Read and tighten Runtime settings before the first real task. Production, outbound, deletion, spending, and sensitive-data actions all require real authorization.
