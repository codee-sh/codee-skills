---
name: codee-spec-writing
description: Write or review evidence-based software specifications using a concise main-spec and sub-spec system, with skeleton-first discovery, a critical Open Questions gate, repository research, architecture and failure analysis, and phased testable implementation plans. Use for non-trivial feature specs, architecture decisions, spec restructuring, lifecycle updates, and general spec review; load the repository's stack-specific review skill separately for technical compliance.
---

# Specification Writing and Review

Create decision-complete specifications that another engineer or agent can implement without inventing architecture along the way. Keep documents concise by separating stable module context from focused delivery slices.

The repository's instructions are the architectural law. This skill defines the process and document model; it does not replace stack-specific skills or authoritative project documentation.

## Operating Modes

- **Interactive (default):** unresolved questions that would materially change scope, contracts, data, security, or architecture are a hard gate. Write the skeleton, present the questions, and pause.
- **Autonomous:** use only when the user or an orchestrating workflow explicitly requests unattended execution. Resolve unknowns with the smallest reversible choice, document each assumption and its rationale, and mark any security, compatibility, or high-blast-radius assumption as `NEEDS HUMAN CONFIRMATION`.

Do not treat ordinary permission to write a spec as permission to enter autonomous mode.

## Document System

### Main spec

A small map of one module or initiative. It holds what stays true and needed when every current sub-spec is closed: purpose, scope, shared decisions and cross-cutting contracts, architecture at the level of its parts, references, the lists of active and ended sub-specs, their dependency order, shared risks, and status. It holds no contract detail of one sub-spec, no phases or steps, no rejected variants of a sub-spec's decision, and no history of how a decision changed.

### Sub-spec

One independently deliverable capability or coherent implementation slice. It owns detailed behavior, affected code, contracts, failure scenarios, acceptance criteria, phases, steps, and active execution state. It owns its decisions in full, each with its date, who decided, and the variants it rejected.

If two capabilities could be designed, implemented, shipped, or rolled back independently, raise splitting them into separate sub-specs as a critical scope question.

A sub-spec ends. It closes when its phases are built and verified. An item that waits on something outside it, such as a check in a host, moves to a new sub-spec or to the main spec's Implementation Order and does not keep the sub-spec open. New work is a new sub-spec, not a new phase of a finished one. A sub-spec that spans more than one release is a signal to split it.

### Where a decision lives

A decision lives in the sub-spec it affects. It goes to the main spec only when it binds two or more sub-specs or sets the module's boundary, and there it takes two to four lines: the decision, why, and a link to the sub-spec that carries the detail. Test: if the decision loses its meaning once one sub-spec is dropped, it belongs to that sub-spec.

A changed decision is rewritten in place, and its earlier form stays in git. A withdrawn decision keeps its number as one line, because other specs, the frozen ones included, cite it.

### Supporting locations

- Working notes never live in the spec tree. Temporary observations, hypotheses, and unresolved exploration go to `.ai/notes/{topic}/` through `codee-spec-notes`, even when they concern one module. A note is not a source of truth.
- module-local `ended/` contains closed sub-specs.
- global `.ai/specs/ended/` contains fully closed module folders.
- `.ai/specs/references/` contains authoritative supporting data when the repository uses it.

Use the repository's own spec location, configuration, and lifecycle rules when they differ.

## Evidence Rules

Specifications must be grounded in inspectable evidence. Do not turn memory or plausible framework behavior into a requirement.

Use sources in this order:

1. repository instructions and local overrides
2. related main specs, active sub-specs, ended specs when historically relevant, working notes in `.ai/notes/`, and spec reference data
3. current implementation, tests, schemas, migrations, configuration, and installed dependency source/types
4. repository documentation and applicable local skills
5. authoritative external documentation, standards, source repositories, or primary research when local evidence is insufficient or likely stale
6. market-leading implementations when comparing product or architecture choices adds material value

A working note is a lead, not evidence. When a spec relies on a measurement or finding from a note, record it in the spec itself (Current State and Evidence) or in a lesson, and never link to a note by anchor or line number: notes are trimmed and deleted, and a closed spec cannot be repaired afterwards.

Stop researching once the affected modules, existing primitives, public contracts, and material unknowns are known. Cite file paths or external links close to the decisions they support. Clearly label inference and assumptions.

Research should answer:

- What exists today, including reusable primitives and current constraints?
- What changes, and what deliberately remains unchanged?
- Which public or cross-module contracts are affected?
- Is a standard or market-proven mechanism preferable to a new local abstraction?
- Which complexity seen elsewhere is unnecessary for this scope?

## Workflow

### 1. Preflight

- Read the root and nearest scoped agent instructions.
- Read the repository's spec rules and inspect the spec tree.
- Read every file in the repository's authoritative spec-reference directory when required by repository instructions.
- Load all applicable domain and stack skills before making architecture decisions.
- Check the implementation and related tests before proposing changes.
- Preserve unrelated working-tree changes.

### 2. Classify the deliverable

- Update or create the **main spec** for module boundaries, shared architecture, or coordination between several delivery slices.
- Update or create a **sub-spec** for one focused, implementable capability.
- Use a working note in `.ai/notes/{topic}/` (`codee-spec-notes`) while direction is exploratory. Once it becomes a decision or active scope, move it into the spec and delete it from the note.
- Skip a maintained spec when the repository rules classify the change as trivial.

### 3. Write a minimal skeleton

Start with TLDR and two or three sections sufficient to expose the intended scope. Do not write the full design in one pass.

Before expanding it, identify critical unknowns. Always test scope cohesion: could any bundled capability function and ship without the others?

If critical unknowns exist, place a numbered `Open Questions` section immediately after TLDR. Keep each question short and decision-oriented. In interactive mode, pause after the skeleton until all are answered.

Do not use Open Questions for facts discoverable from the repository or authoritative documentation; research those directly.

### 4. Resolve decisions

Apply the answers, record material decisions, and remove `Open Questions` before approval. If a new critical unknown appears, reopen the gate only for that decision.

An approved spec must not contain unresolved implementation-changing questions.

### 5. Research the current state and alternatives

Inspect the concrete code paths and contracts named by the skeleton. Compare alternatives only where they affect architecture, operational risk, compatibility, or meaningful product behavior. Record why the chosen approach fits the repository better than rejected alternatives.

### 6. Complete the design

Describe only feature-specific details. Cover applicable concerns:

- components, ownership, and boundaries
- data flow and ordering
- data model, migration, compatibility, and sensitive-data handling
- API, event, job, configuration, or UI contracts
- authorization and scoping
- failure behavior, retries, idempotency, observability, and degraded operation
- performance, query shape, cache ownership, keys, TTL, and invalidation
- rollout, rollback, cleanup, and operational verification

Do not re-document standard framework boilerplate. Name the canonical repository mechanism that will be reused.

### 7. Break implementation into phases and steps

Every active, non-trivial sub-spec must end with a phased implementation plan. A main spec keeps only cross-sub-spec dependency order.

#### Phases

- A phase is a coherent delivery story with a concrete outcome.
- Prefer vertical slices over layer-only batches when practical.
- A phase may depend on an earlier phase, but completing it must leave the repository working, reviewable, and safe to merge.
- State the phase goal, prerequisites, and exit gate.
- Separate migrations, compatibility bridges, or rollout stages when they carry distinct operational risk.

#### Steps

- Number steps as `P1.1`, `P1.2`, `P2.1`, and so on.
- Each step must name the outcome and concrete code areas or artifacts involved.
- Each step must state how its behavior is verified.
- Include tests at the layer required by repository testing guidance; do not defer all testing to a final generic step.
- Include repository-prescribed lint, typecheck, format, migration, or runtime verification at the relevant checkpoint.
- A step that cannot be tested or objectively inspected is not implementation-ready.
- Do not create steps that require the implementer to choose a new architecture, contract, or product behavior.

Use the Short Tracker as a live pointer to the current phase and step, not as a duplicate of the plan.

### 8. Review

Run the structural checklist in [references/spec-checklist.md](references/spec-checklist.md), using [references/architectural-review-template.md](references/architectural-review-template.md) when producing a review deliverable, then run the stack-specific review required by repository instructions.

Review findings use these severities:

- **Critical:** security/data isolation issue, hard repository-rule violation, or architecture that cannot safely ship
- **High:** missing phasing, rollback, compatibility plan, major failure behavior, or incorrect component ownership
- **Medium:** incomplete acceptance evidence, inconsistent contract, unclear step, terminology drift, or avoidable spec bloat
- **Low:** readability, diagrams, or non-blocking editorial improvements

When authorized and available, use a fresh-context reviewer for scope cohesion and hidden assumptions. Otherwise perform the review directly and do not claim independent review.

Approval requires no Critical, High, or unresolved Medium findings. Low findings may remain only when explicitly non-blocking.

### 9. Finalize and maintain

- Update the main spec's active/ended references and dependency order.
- Keep Current Status and Short Tracker aligned with actual implementation state.
- Add a one-line dated changelog entry for a change of decision, scope, or boundary, or of the module's own lifecycle.
- When a sub-spec closes, prune the main spec in the same change: shorten every decision whose detail the sub-spec carries, give the sub-spec a one-line Ended entry, and remove it from Implementation Order.
- Before closing a spec or module, make sure nothing in it depends on a working note: what it relies on is recorded in the spec, and the note is trimmed or deleted.
- Close a spec in the pull request that finishes its work, before that pull request merges. Its status, the move to `ended/`, the main spec's pruning and the links to its new place go in that pull request, not in a commit or a pull request of their own. Where a closed spec goes follows the repository's lifecycle rules.
- When a spec with a `**Task:**` line is created, starts implementation, or is closed, follow what the repository's AGENTS.md says for its task.
- Do not edit production code while the task is specifically spec writing or review.

## Required Formats

Use [references/main-spec-template.md](references/main-spec-template.md) for main specs and [references/sub-spec-template.md](references/sub-spec-template.md) for sub-specs. Adapt conditional sections to the feature, but address every applicable concern.

### Main spec minimum

- title and metadata
- TLDR
- Decisions, when the module has shared ones
- Scope
- Architecture
- Evidence and References
- Active Sub-specs
- Ended Sub-specs
- Implementation Order
- Risks and Cross-cutting Concerns
- Current Status

### Sub-spec minimum

- title and metadata
- TLDR
- Problem
- Current State and Evidence
- Target Behavior
- Proposed Solution and alternatives
- applicable contracts and architecture details
- Edge Cases and Failure Scenarios
- Risks, Rollout, and Rollback
- Dependencies
- Acceptance Criteria
- Phasing
- Implementation Plan
- Short Tracker

## Tracker and Status Rules

### Header status

The `**Status:**` line of a spec's header holds exactly one word from its list and nothing after it: no date, no note, no punctuation. Tools read the line as one word.

- A sub-spec: `draft`, `review`, `active`, `blocked`, `done`, `dropped`.
- A main spec: `review`, `active`, `decided`, `done`.

When a spec closes, its status becomes `done` or `dropped`. The date and any note go to its Short Changelog.

### Header task

The optional `**Task:**` line holds one task id and nothing after it. The skill names no tool that tracks tasks or reads the line: a repository that uses one says so in its AGENTS.md. Leave the line out when it names none. A spec keeps the line when it moves, and a closed spec is never edited to add it.

### Short Tracker status

A Short Tracker entry takes one of `pending`, `in_progress`, `blocked`, `deferred`, `done`, and `dropped`.

- `done` means implemented and verified in the codebase, not merely specified.
- `in_progress` identifies the one currently active item when work is underway.
- `blocked` states the concrete unresolved dependency.
- `deferred` means put aside by the user's decision: it is not the next step, and nothing waits for it.
- Keep only current phase/step pointers and material remaining work in Short Tracker.
- Do not copy every implementation step into Short Tracker.
- Do not use changelog entries as execution status.
- A changelog entry is one line. Writing, reviewing, or closing a sub-spec is not a main spec changelog entry: the Active and Ended lists record it.

The tracker says where the work is and what comes next. It holds no history:

- An entry starts with its state, then the phase or step, then the next action. Tools read the start of an entry as the next step.
- An entry has no date and no attribution, such as `(user, 2026-11-29)`. Who decided and when goes to the decision. How and when a step was verified goes to the step's `Verified` line.
- Finished work is one `done` entry that names the phases and steps, not a log of what was done.

```md
- `done` - Phases 1 and 2, and 3a to 3d
- `in_progress` - Phase 3 / 3e: images from the media library
- `deferred` - 1e, 3f, 3g
```

## Hard Rules

- Repository instructions override this skill.
- A spec's prose follows `codee-writing-style`. The template's fixed layout, such as a step's title, keeps its own separators.
- One independently deliverable capability per sub-spec, and it ends in one release.
- The main spec holds only what stays true when every current sub-spec is closed.
- A decision lives in the sub-spec it affects; the main spec keeps only shared and boundary decisions, briefly, with a link.
- Skeleton first; critical Open Questions are a hard gate in interactive mode.
- Every implementation-changing statement must be evidenced, explicitly decided, or labeled as an assumption.
- Specs describe the unique architectural diff, not generic framework behavior.
- Every active non-trivial sub-spec has phases, numbered testable steps, and phase exit gates.
- Every implementation step leaves the repository working and does not require an unstated design decision.
- Public contract changes include compatibility and rollout/rollback treatment.
- State changes and external dependencies include failure behavior and reversibility.
- Reviews rank findings by severity and justify the verdict.
- Spec writing and review do not authorize production-code changes.
