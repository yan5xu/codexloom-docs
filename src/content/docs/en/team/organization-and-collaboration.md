---
page_id: team.organization-and-collaboration
locale: en
logical_path: /team/organization-and-collaboration/
title: Organization or Collaboration
nav_title: Two relationship types
description: Choose a reporting responsibility structure or a stable collaboration interface between independent long-term Agents.
nav_group: team
nav_order: 15
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: team.add-second-agent
next_page_id: team.first-collaboration
related_page_ids:
  - team.owner-role
---

<a id="minimum-rule"></a>
## Minimum rule

> Use Organization when one Agent's long-term Domain is a sub-responsibility inside another Agent's domain and the parent still owns the integrated result. Use Collaboration when both Agents own independent Domains and repeatedly exchange inputs and results.

A Relationship describes durable responsibility. It is not an ACL, message router, or permission grant.

<a id="organization"></a>
## When to use Organization

Signals for an `A → B` reporting responsibility:

- B is a long-term subdomain within A's overall Domain;
- B primarily contributes to A's overall result;
- A integrates B's boundary, priority, or result into the larger domain;
- if B cannot work, A still explains to the Owner how the responsibility is covered;
- external requests typically reach A first, and A decides whether they enter B's subdomain.

“Parent” means responsibility inclusion and result integration. It does not mean status or automatic authority.

<a id="collaboration"></a>
## When to use Collaboration

Signals for durable peer collaboration:

- A and B each own an independently viable Domain;
- they own different results, judgment, and consequences;
- neither takes over the other's Domain;
- they repeatedly exchange bounded inputs and results;
- each can receive requests and accumulate domain capability independently of the other.

<a id="owner-questions"></a>
## Three Owner questions

1. If B stops, who still has to explain how this responsibility continues? If A does, that points to Organization; if B is the independent owner, it points to Collaboration.
2. Does B's success mainly exist as part of A's overall result? If yes, that points to Organization; if B has an independent outcome, to Collaboration.
3. Can A collaborate through a stable interface without knowing all of B's internal process? If yes and both are independent, that points to Collaboration; if A must continuously integrate B's boundary and priority, to Organization.

<a id="relationship-cli"></a>
## Create and inspect Relationships

Organization:

```sh
./bin/loom team organization add product-lead user-research \
  --description "user-research owns the long-term user-research sub-responsibility; product-lead integrates the overall product result"
```

Collaboration:

```sh
./bin/loom team collaboration add user-research content-editor \
  --description "research provides sourced evidence packages; editorial independently owns audience judgment and final copy"
```

Inspect:

```sh
./bin/loom team
./bin/loom team user-research
```

The current Organization model rejects cycles and allows at most one direct parent per Agent. Collaboration does not express reporting hierarchy.

<a id="common-errors"></a>
## Common mistakes

- creating a parent relationship because A is more senior or sounds like a lead;
- creating a parent relationship because B consumes A's output;
- declaring Collaboration because the Agents exchange many messages;
- using Organization to express authority;
- using Collaboration to avoid real integrated ownership;
- declaring both relationship types for the same pair just to cover everything.

If neither relationship can be stated clearly, observe real Tasks before declaring a durable Relationship.

A member-only Collaboration Group is a valid current projection; a member without an explicit pairwise edge must not crash the Team view. The Group still expresses only a durable collaboration interface and does not automatically create Organization, forced routing, or permission.
