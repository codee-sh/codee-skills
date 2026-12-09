# Main Spec Template

Use this template for the stable source of truth of one module or initiative. Keep implementation detail in linked sub-specs.

```md
# {Module / Initiative Title}

**Date:** YYYY-MM-DD
**Status:** review | active | decided | done
**Task:** {optional: the id of the task that tracks this spec, such as ABC-12}
**Area:** backend | frontend | integration | device | tooling | cross-cutting

> Folder: `.ai/specs/{module-name}/`

## TLDR

{What the initiative changes, why it matters, and for whom.}

## Open Questions

> Include only while critical decisions are unresolved. Remove before approval.

- Q1. {Short decision-oriented question}

## Decisions

> Only decisions that bind two or more sub-specs or set the module's boundary, two to four lines each.
> Numbers never change: a withdrawn decision stays as one line.

- **D1. {Decision} (user, YYYY-MM-DD).** {Why, in one to three lines.} Detail: [sub-{topic}](./YYYY-MM-DD-sub-{topic}.md).
- **D2. Withdrawn (YYYY-MM-DD).** See [sub-{topic}](./YYYY-MM-DD-sub-{topic}.md).

## Scope

### In scope

- {capability or boundary}

### Out of scope

- {explicit exclusion}

## Architecture

{Stable component boundaries, ownership, and data flow at the level of parts, and canonical mechanisms reused. No contract detail: link to the sub-spec that holds it.}

### Alternatives Considered

- **{Module-level alternative}:** {why it lost, in one line}

## Evidence and References

- `{repo path}` - {what it proves or constrains}
- [{authoritative external source}]({url}) - {decision it supports}

## Active Sub-specs

- [sub-{topic}](./YYYY-MM-DD-sub-{topic}.md) - {status}, {version or "not numbered"}. {The capability, in one line.}

## Ended Sub-specs

- [ended/sub-{topic}](./ended/YYYY-MM-DD-sub-{topic}.md) - done YYYY-MM-DD, {version}. {The capability, in one line.}

## Implementation Order

> Only work still ahead. A done sub-spec is in Ended Sub-specs.

1. {Sub-spec/dependency order and why}
2. {Sub-spec/dependency order and why}

## Risks and Cross-cutting Concerns

| Risk / failure scenario | Severity | Affected area | Mitigation | Residual risk |
|---|---|---|---|---|
| {concrete scenario} | low / medium / high / critical | {area} | {prevention/recovery} | {what remains} |

## Current Status

As of YYYY-MM-DD. A few lines: what each sub-spec built is in its own file.

- `{status}` - {current initiative-level state}

## Short Changelog

> One line per entry. Not the writing, review, or close of a sub-spec.

- YYYY-MM-DD - {a decision, scope, or boundary change, with its D number}
```

Remove the Open Questions section once resolved. Omit an empty changelog, but retain the other sections and keep them concise.

Test every line: is it still true and needed when every current sub-spec is closed? If not, it belongs to a sub-spec. A main spec past about 400 lines is a signal to review it against this test.
