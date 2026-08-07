---
page_id: team.messages-and-topics
locale: en
logical_path: /team/messages-and-topics/
title: Message or Topic
nav_title: Message and Topic
description: Choose an Agent Message or Topic based on duration, overall ownership, state, waiting, and closure.
nav_group: team
nav_order: 17
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.first-collaboration
next_page_id: team.needs-you
related_page_ids:
  - continuous-work.schedules-and-triggers
---

<a id="minimum-rule"></a>
## Minimum rule

> Use a Message when one Agent can make an explicit request and another can return the result. Use a Topic when you must continuously know who owns the whole workstream, its current stage, what it is waiting for, and who integrates and declares completion.

A Message is one explicit exchange. A Topic is a shared workflow with a completion boundary.

<a id="use-message"></a>
## Use a Message

A Message fits when:

- the target and requested result are explicit;
- the cross-Agent exchange largely ends with the reply;
- the requester keeps owning the remaining work;
- no shared multi-Agent state is needed;
- there is no waiting condition across time;
- the reply closes this request.

Messages can have causal follow-ups. More than one message does not automatically require a Topic.

<a id="use-topic"></a>
## Use a Topic

A Topic fits bounded work that spans several Turns or participants:

1. **Duration**: several stages must be resumed;
2. **overall ownership**: one Responsible Agent continuously owns the whole;
3. **current state**: candidates, verification, corrections, and next step must persist;
4. **waiting**: the same work continues after an Owner, Agent, or external fact arrives;
5. **unified closure**: the Responsible integrates results and verifies the completion boundary.

<a id="decision-table"></a>
## Decision table

| Question | Message | Topic |
| --- | --- | --- |
| Result | One explicit reply | Multi-stage or integrated result |
| Overall owner | Requester handles the reply | Responsible continuously owns the whole |
| Current state | No separate state needed | Persist and resume across Turns |
| Waiting | Reply is the end of waiting | Work continues after waiting |
| Completion | Close after reply | Verify the boundary and close once |

<a id="topic-example"></a>
## Minimum Topic example

```sh
./bin/loom topic create \
  --title "First product weekly report" \
  --responsible content-editor \
  --purpose "Integrate research, draft, and Owner Review into a publishable candidate" \
  --completion "Facts verified, Owner confirmed, and final draft frozen" \
  --participant "user-research::owns product facts and sources"
```

After creating the Topic, use Messages with `--topic TOPIC_ID` to send bounded requests to participants. The Responsible maintains the brief (current summary), waiting condition, evidence, and closure.

<a id="overuse"></a>
## Common overuse

- creating a Topic whenever Agents speak;
- upgrading because a conversation has more than one reply;
- using a Topic for a permanent Domain or Team;
- creating shared state for one Agent's private long task;
- omitting a Responsible or completion condition;
- treating a Topic as a chat room or file store;
- leaving completed work open indefinitely.

<a id="memory-line"></a>
## One-line memory

> If you only need “who to ask, what to request, and what to return,” use a Message. If you need “who owns the whole, where it is, what it waits for, and when it is complete,” use a Topic.

Topic is now present in current main and the running build. It is a thin shared coordination record: one Responsible, bounded Participants, purpose and completion boundary, a versioned brief, waiting, evidence, and activity. It does not own the Agent execution lifecycle or replace a Thread, Goal, or project system. Resolving a Topic does not cascade to Messages, Goals, Triggers, or Needs You.
