# Sub-spec Template

Use this template for one independently deliverable capability inside a module folder. Conditional contract sections may be omitted only when genuinely inapplicable.

```md
# {Focused Change Title}

**Date:** YYYY-MM-DD
**Status:** draft | review | active | blocked | done | dropped
**Task:** {optional: the id of the task that tracks this spec, such as ABC-12}
**Area:** backend | frontend | integration | device | tooling | cross-cutting
**Related:** [main-spec](./YYYY-MM-DD-main-spec.md), {the main spec's decisions it relies on, such as D3}

> Folder: same module folder as the main spec
> Filename: `YYYY-MM-DD-sub-{focused-topic}.md`

## TLDR

{What changes, why it matters, and the chosen direction.}

## Open Questions

> Include only while critical decisions are unresolved. Remove before approval.

- Q1. {Short decision-oriented question}

## Problem

{Specific current limitation and evidence that it exists.}

## Current State and Evidence

- `{repo path}` - {current behavior or constraint}
- [{authoritative external source}]({url}) - {fact or alternative it supports}
- **Inference:** {conclusion derived from evidence, if any}

## Target Behavior

- {observable rule}
- {observable rule}

## Proposed Solution

{Feature-specific architecture, ownership, boundaries, and data flow. Name existing repository primitives that are reused.}

{This capability's decisions, in full, each with its date and who decided. A shared decision of the main spec is linked, not restated.}

### Alternatives Considered

- **{Alternative}:** {why it lost for this repository and scope}

## Data Model and Persistence

{Entities, fields, relations, migrations, compatibility, retention, and sensitive-data handling, or state why no persistence changes are required.}

## Contracts

{API/event/job/configuration contracts, request/response or payload shapes, validation, authorization, scoping, ordering, pagination, and compatibility.}

## UI/UX

{Only feature-specific flows, states, accessibility, and user-visible failure behavior. Omit when inapplicable.}

## Performance and Cache

{Expected scale, query shape, pagination boundary, cache ownership, keys, TTL, invalidation, and stampede/staleness behavior. Omit when immaterial.}

## Edge Cases and Failure Scenarios

| Scenario | Expected behavior | Verification |
|---|---|---|
| {failure or edge case} | {system/user-visible result} | {test or operational evidence} |

## Risks, Rollout, and Rollback

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| {concrete scenario} | low / medium / high / critical | {area} | {prevention/recovery} | {what remains} |

**Rollout:** {ordering, flags, migration/backfill, monitoring, or why direct rollout is safe}

**Rollback:** {how code/data/contracts are restored or safely disabled}

## Dependencies

- {prerequisite, existing primitive, or preceding sub-spec}

## Acceptance Criteria

- [ ] {observable, testable outcome}
- [ ] {failure/compatibility/performance outcome where applicable}

## Phasing

### Phase 1 - {Coherent delivery story}

**Goal:** {working outcome}

**Prerequisites:** {dependencies or `None`}

**Exit gate:** {tests, validation, and observable state required before Phase 2}

### Phase 2 - {Coherent delivery story}

**Goal:** {working outcome}

**Prerequisites:** {Phase 1 or other dependency}

**Exit gate:** {tests, validation, and observable state required for completion}

## Implementation Plan

### Phase 1

1. **P1.1 - {Testable step title}**
   - **Outcome:** {concrete behavior/artifact}
   - **Areas:** `{paths, modules, or contracts}`
   - **Changes:** {specific work without unresolved design choices}
   - **Verification:** {test layer, command, assertion, or inspection}
   - **Verified:** {only once the step is verified: what passed, who checked it, and the date, such as "unit tests pass; the walkthrough in the host passes (user, 2026-12-03)"}

2. **P1.2 - {Testable step title}**
   - **Outcome:** {concrete behavior/artifact}
   - **Areas:** `{paths, modules, or contracts}`
   - **Changes:** {specific work}
   - **Verification:** {test and required repository check}

### Phase 2

1. **P2.1 - {Testable step title}**
   - **Outcome:** {concrete behavior/artifact}
   - **Areas:** `{paths, modules, or contracts}`
   - **Changes:** {specific work}
   - **Verification:** {test and required repository check}

## Short Tracker

- `pending` - Phase 1 / P1.1: {current next action}
- `pending` - Phase 1 exit gate

## Short Changelog

> One line per entry, such as the close with its date and note.

- YYYY-MM-DD - {a decision, a scope change, or the close}
```

Remove Open Questions before approval. Use as many phases and steps as the capability needs; do not preserve placeholder phases or inapplicable sections.

When the last phase is `done`, close the sub-spec and move it to `ended/`, in the pull request that finishes it. An item still waiting goes to a new sub-spec or to the main spec's Implementation Order. A sub-spec past about 800 lines, or one spanning more than one release, is a signal to split it.
