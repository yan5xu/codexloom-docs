---
page_id: team.first-collaboration
locale: en
logical_path: /team/first-collaboration/
title: Complete the first Agent collaboration
nav_title: First collaboration
description: Validate the interface between two long-lived Agents with a bounded request, explicit delivery, Review, and result feedback.
nav_group: team
nav_order: 16
doc_type: tutorial
status: experimental
verified_against: "codexloom@0d835e419388e71e49a44e79bfb8511d26072912"
last_reviewed: "2026-08-02"
previous_page_id: team.organization-and-collaboration
next_page_id: team.messages-and-topics
related_page_ids:
  - start.first-real-work
---

<a id="what-to-test"></a>
## What the first collaboration must validate

Do not begin by letting two Agents “discuss freely.” Test one stable interface: who asks for which bounded result, what the other Agent delivers, who Reviews it, and how the result returns to the original owner.

Success is not many messages. It is a usable handoff in which neither Agent takes over the other's Domain.

<a id="choose-request"></a>
## Choose a real, low-risk request

A good first request:

- follows the source Agent's own prerequisite judgment;
- asks for a result owned by the target Agent's Domain;
- has clear input, output, scope, and stop conditions;
- does not require production, external sending, payment, or irreversible action;
- lets the requester continue its own responsibility after the reply.

<a id="request-structure"></a>
## Use a six-part request

1. **Why you are asking this Agent**: explain how the request relates to the target Agent's Domain;
2. **current context**: include only the minimum background needed;
3. **explicit result**: state what should be returned;
4. **fact baseline**: version, date, source, or confirmed assumptions;
5. **boundaries and stop conditions**: what not to do and when to return a limitation;
6. **reply path**: require a reply to the original Message to preserve causality.

<a id="message-example"></a>
## Send the first request

A content editor Agent can ask a research Agent to verify one product claim:

```sh
./bin/loom msg user-research \
  --from content-editor \
  --subject "Verify the public status of product A feature X" \
  --body "Within your Domain, verify the public status of product A feature X as of today. Return a finding, official sources, conflicts, and limitations. Do not expand to competitors or publish externally; if public evidence is insufficient, stop at unknown." \
  --response required
```

The target Agent replies to the original Message:

```sh
./bin/loom msg --reply-to MESSAGE_ID \
  --from user-research \
  --body "Finding, sources, conflicts, and limitations..."
```

`required` means the request needs a causal reply. It does not require the receiver to agree with the requester's judgment.

<a id="review-handoff"></a>
## Review the handoff, not only the answer

The requester checks:

- whether the result belongs to the target Agent's Domain;
- whether sources, observations, inferences, and limitations are separated;
- whether unnecessary or sensitive context was included;
- whether the result is sufficient for the requester to continue its own work;
- whether the target was asked to make the requester's final decision.

The research Agent owns the evidence package. The editor still owns how it appears in the article. Collaboration does not transfer final ownership.

<a id="close-loop"></a>
## Return usage feedback

After using the result, the requester should return what was adopted or not adopted and any correction, for example which finding was used and which was rejected for weak sourcing. This lets the target Agent maintain its domain judgment.

If one reply completes the handoff, no Topic is needed. Upgrade only when the work needs multi-stage state, waiting, and unified closure.
