---
page_id: agents.model-provider
locale: en
logical_path: /agents/model-and-provider/
title: Choose and switch models and Providers
nav_title: Model and Provider
description: Select a currently supported Provider and model for an Agent, then verify and switch it safely.
nav_group: agents
nav_order: 13
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: agents.durable-knowledge
next_page_id: team.add-second-agent
related_page_ids:
  - start.create-first-agent
  - observe.overview
---

<a id="provider-model-agent"></a>
## Provider, model, and Agent

The current public main lets you choose a Provider, model, and reasoning effort for an Agent. The Provider is bound to the Agent's primary Thread; it is not selected independently for every Turn.

Different Agents in one CodexLoom instance can use different configured Providers. This does not mean every third-party Provider is compatible or that switching is interruption-free.

<a id="before-switch"></a>
## Answer three questions before switching

1. Is the target Provider configured and verified with a minimum request?
2. Does the target model appear in the current managed model catalog?
3. Is the Agent idle, without approvals, an active Goal, or in-flight delivery work?

Provider verification proves only that a minimum request, authentication, and request path worked. It does not prove complex-task quality, file capability, price, or long-term stability.

<a id="provider-cli"></a>
## Inspect and verify a Provider

```sh
./bin/loom provider list
./bin/loom provider get PROVIDER_ID
./bin/loom provider verify PROVIDER_ID
```

Provider writes and verification are protected by the local administrative boundary. Credentials remain managed through the relevant Runtime configuration or environment. CodexLoom should not return plaintext API keys in ordinary projections.

Do not copy real Tokens, complete credential files, or private endpoints into documentation, Threads, or bug reports.

<a id="switch-agent"></a>
## Select a Provider and model for an Agent

```sh
./bin/loom agent provider AGENT_NAME \
  --provider PROVIDER_ID \
  --model MODEL_ID
```

The WebUI also provides Provider, model, and reasoning-effort selection in Agent creation and configuration. After selection, inspect the Agent binding and Provider state, then run a small, reviewable real task.

<a id="switch-boundary"></a>
## Switching is not transparent hot switching

The current switch path cold-resumes the target primary Thread and may briefly restart the shared Codex Runtime. Safe switching requires relevant runtime state to be idle, without an active Turn, pending approval, active Goal, or in-flight durable message.

On failure, the product attempts to preserve or restore the previous binding. This does not mean a business task automatically retries or that result verification can be skipped.

<a id="catalog"></a>
## The model catalog is versioned runtime state

The model catalog determines selectable models, metadata, and defaults in the UI and CLI. It can change with Codex and Provider support and is loaded at Host startup.

Do not present one catalog snapshot as a permanent contract. After upgrading Codex, replacing the catalog, or changing Providers, verify the model list, defaults, compatibility, and restart requirement again.

<a id="deepseek-boundary"></a>
## Current DeepSeek boundary

The current public main covers the explicitly listed DeepSeek model and Responses path in the managed catalog. Do not infer that:

- every DeepSeek model or arbitrary third-party Provider is compatible;
- images, files, background execution, or every Responses parameter is supported;
- Provider switching leaves every Agent uninterrupted;
- Token Usage is a cross-Provider price or billing record.

Use the current Provider state, model catalog, and product documentation as the source.

<a id="verify-result"></a>
## Minimum post-switch acceptance

1. Inspect the Agent's Provider and model binding;
2. confirm that the shared Runtime is available again;
3. send a small, read-only, reviewable task;
4. inspect the actual Provider/model and result evidence for the Turn;
5. gradually restore the normal workload.

Do not declare success from only a zero exit code, Provider verification, or a selected UI value.

<a id="routing-and-history"></a>
## Routing errors and history compatibility

Loom's no-channel or model-not-found configuration projection applies only to a non-managed custom Provider, and the Provider error must exactly cite the current case-sensitive model ID. Managed and builtin Providers retain the original error. Switching from a custom Provider back to OpenAI restarts the shared CodexHost and cold-resumes the same primary Thread. For OpenAI compatibility, the Runtime may clear plaintext content from incompatible reasoning items after writing a rollback backup. The precise promise is “the same Thread and the rest of its compatible history,” not “complete reasoning history remains byte-for-byte unchanged.”
