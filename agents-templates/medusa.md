# Medusa Agent Template

Copy this section into the repository's agent instruction file. Remove rows for skills that are not installed or relevant. Fill the `Files` column with this repository's own paths, as [Agent instruction templates](../README.md#agent-instruction-templates) explains.

Official Medusa skills come first, followed by Codee conventions and workflows.

## Skill Router

Match every applicable row before acting, by the task and by every file you change or review. Use all listed skills. Report any unavailable skill, and any file no row matches.

Report a proposed skill change at the end of the task whenever a skill stood in the way of the work: the user overrode one of its rules, the work filled a gap it leaves, or the code or an installed package proved one of its statements wrong. Name the skill, the file, the change and why. A change that holds for every project goes to the skill, in codee-skills. A change for this repository only goes to this file or a lesson. Never edit the installed skill.

| Task | Files | Skills |
| --- | --- | --- |
| Medusa backend |  | `codee-medusa-backend` |
| Medusa Admin UI, including forms |  | `codee-medusa-admin-dashboard` |
| Medusa storefront integration |  | `codee-medusa-storefront-sdk` |
| Ecommerce storefront UI or flow |  | `codee-medusa-storefront-ux` |
| Script in `src/scripts/` or `src/migration-scripts/`, or a one-off data backfill |  | `codee-medusa-scripts` |
| Bug report, before proposing or writing a fix |  | `codee-root-cause` |
| TypeScript implementation or review, naming a function or a file, placing a helper |  | `codee-ts-code-conventions` |
| Any Medusa backend file - where it goes, what it is named, its JSDoc - and the plain functions beside it |  | `codee-medusa-backend-conventions` |
| Test for a Medusa step, workflow, module, API route, or util |  | `codee-medusa-testing` |
| User-facing UI text |  | `codee-ui-copy` |
| Prose that explains: a docs page, a README, an Admin guide |  | `codee-technical-writing`, `codee-writing-style` |
| Any other prose, in English or Polish: a spec, a note, a lesson, a PR description, a brand file |  | `codee-writing-style` |
| Write or restructure specifications |  | `codee-spec-writing` |
| Review a Medusa specification |  | `codee-spec-review-medusa` |
| Working notes, including exploration for one spec module |  | `codee-spec-notes` |
| Non-obvious finding worth recording, or looking one up |  | `codee-lessons` |
| Code review of any scope: a change, the code a spec built, a domain, files, or a folder |  | `codee-code-review` |
| Pull request description |  | `codee-generate-pr-description` |
| Client or stakeholder questions |  | `codee-writing-questions` |
| New agent skill |  | `codee-skill-creator` |
| Configure or re-configure the agent pipeline |  | `codee-setup-agent-pipeline` |

`db-generate`, `db-migrate`, and `learning-medusa` are listed for completeness. The user invokes them explicitly, so the router is not expected to match them on its own.
