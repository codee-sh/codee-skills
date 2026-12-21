# Specification Review Checklist

Apply this checklist before finalizing any document written with `codee-spec-writing`. Record failures as severity-ranked findings, fix them, and then run the repository's stack-specific review.

## Evidence and Discovery

- [ ] Root and scoped repository instructions were read.
- [ ] The existing implementation and related tests were inspected.
- [ ] Related main specs, active sub-specs, relevant ended specs, working notes in `.ai/notes/`, and authoritative spec-reference data were checked.
- [ ] Applicable domain and stack skills were loaded.
- [ ] External facts that may be stale or are not locally provable use authoritative sources.
- [ ] Each implementation-changing statement is evidenced, explicitly decided, or clearly labeled as an assumption/inference.
- [ ] Research stopped at decision sufficiency rather than becoming a generic survey.

## Scope and Structure

- [ ] Correct document type was chosen: main spec or sub-spec. Working notes go to `.ai/notes/` through `codee-spec-notes`, never into the spec tree.
- [ ] The document is in the correct module folder and follows repository naming/lifecycle rules.
- [ ] The sub-spec contains one independently deliverable capability.
- [ ] The sub-spec ends in one release; new work was not added to it as a further phase.
- [ ] Shared decisions of the main spec are linked, not restated.
- [ ] Bundled capabilities that can ship independently were split or explicitly resolved through the Open Questions gate.
- [ ] Repeated detail was replaced with links to its source of truth.
- [ ] The spec describes the unique architectural diff, not standard framework boilerplate.
- [ ] Exploratory thoughts stay in a working note until they become decisions or active scope, and the spec records any fact it relies on instead of linking to a note by anchor or line number.

## Decision Completeness

- [ ] No unresolved Open Questions remain before approval.
- [ ] Target behavior is explicit and observable.
- [ ] The chosen solution identifies ownership, boundaries, data flow, and canonical repository primitives.
- [ ] Material alternatives are recorded with repository-specific reasons for rejection.
- [ ] Public contracts include validation, authorization/scoping, compatibility, and ordering semantics where applicable.
- [ ] Persistence changes cover migrations, backfills, compatibility, and sensitive-data treatment where applicable.
- [ ] External calls, asynchronous work, and state mutations cover failure, retry, idempotency, and observability where applicable.
- [ ] Performance-sensitive paths cover expected scale, query shape, pagination, and cache invalidation where applicable.
- [ ] Every file a step creates or moves passed the check at the end of `codee-ts-code-conventions` `references/code-layout.md`, with the stack skill's own questions.

## Risks and Reversibility

- [ ] Risks describe concrete failure scenarios rather than generic labels.
- [ ] Each risk includes severity, affected area, mitigation, and residual risk.
- [ ] Rollout ordering and operational checkpoints are explicit.
- [ ] Rollback or safe disablement is described for code, data, and contracts where applicable.
- [ ] User-visible degraded and failure behavior is defined.

## Main Spec

- [ ] Scope and shared architecture are stable and high-level.
- [ ] Active and ended sub-spec references are accurate.
- [ ] Implementation Order describes dependencies between sub-specs without duplicating their plans.
- [ ] Cross-cutting risks and contracts are represented.
- [ ] No large operational tracker or detailed step plan is embedded.
- [ ] Every decision binds two or more sub-specs or sets the module's boundary, in two to four lines with a link.
- [ ] No rejected variant of a sub-spec's decision and no history of a decision's changes.
- [ ] Active and Ended entries take one line each; Implementation Order lists only work still ahead.

## Sub-spec Phasing and Plan

- [ ] Every active non-trivial sub-spec has Phasing and Implementation Plan sections.
- [ ] Each phase has a goal, prerequisites, and an objective exit gate.
- [ ] Each phase leaves the repository working, reviewable, and safe to merge.
- [ ] Steps are numbered by phase and name concrete outcomes and code areas.
- [ ] Every step has an objective verification method.
- [ ] Tests are planned at the layer required by repository guidance and are not deferred wholesale to the end.
- [ ] Relevant lint, typecheck, format, migration, and runtime checks appear at the appropriate checkpoints.
- [ ] No step requires an implementer to invent architecture, contracts, or product behavior.
- [ ] Acceptance Criteria map to one or more implementation steps and verification methods.

## Status and Lifecycle

- [ ] The header's `**Status:**` holds one word from its list and nothing after it.
- [ ] Short Tracker points to the current phase/step and material remaining gates without duplicating the full plan.
- [ ] `done` means implemented and verified in code.
- [ ] At most one tracker item is `in_progress`.
- [ ] Every tracker entry starts with its state and the phase or step, and has no date or attribution.
- [ ] Every verified step has its `Verified` line, and no other step has one.
- [ ] Every `blocked` item names the concrete blocker.
- [ ] Changelog entries take one line each and record a change of decision, scope, or boundary, not the writing, review, or close of a sub-spec.
- [ ] A closed sub-spec's decisions were shortened in the main spec, in the same change.
- [ ] Nothing in a spec being closed depends on a working note.
- [ ] Closed sub-specs and modules are moved according to repository rules, with cross-references updated.
- [ ] A spec whose work this pull request finishes is closed in it, not left for a later commit or pull request.

## Review Verdict

- [ ] Findings are ranked Critical, High, Medium, or Low and include evidence.
- [ ] No Critical, High, or unresolved Medium finding remains.
- [ ] The required stack-specific compliance review passed or the document is explicitly reported as not ready.
