# Medusa Plugin Agent Template

Copy this section into a Medusa plugin repository's agent instruction file. Remove rows for skills that are not installed or relevant. The plugin's rules - public contract, dependencies, `yarn dev`, who runs what - come from `codee-medusa-plugin-delivery`, `references/agents-rules.md`. Fill the `Files` column with this repository's own paths, as [Agent instruction templates](../README.md#agent-instruction-templates) explains.

A plugin has no storefront, no `src/scripts` and no hosting of its own, so the storefront, scripts, client-questions and Cloud skills are left out.

## Skill Router

Match every applicable row before acting, by the task and by every file you change or review. Use all listed skills. Report any unavailable skill, and any file no row matches.

Report a proposed skill change at the end of the task whenever a skill stood in the way of the work: the user overrode one of its rules, the work filled a gap it leaves, or the code or an installed package proved one of its statements wrong. Name the skill, the file, the change and why. A change that holds for every project goes to the skill, in codee-skills. A change for this repository only goes to this file or a lesson. Never edit the installed skill.

| Task | Files | Skills |
| --- | --- | --- |
| Medusa backend |  | `codee-medusa-backend` |
| Medusa Admin UI, including forms, and where a file goes in `src/admin` |  | `codee-medusa-admin-dashboard` |
| Bug report, before proposing or writing a fix |  | `codee-root-cause` |
| TypeScript implementation or review, naming a function or a file, placing a helper |  | `codee-ts-code-conventions` |
| Any Medusa backend file - where it goes, what it is named, its JSDoc - and the plain functions beside it |  | `codee-medusa-backend-conventions` |
| Test for a Medusa step, workflow, module, API route, or util |  | `codee-medusa-testing` |
| Plugin tooling, release, npm publication, CI, integration test app, yalc, changeset text |  | `codee-medusa-plugin-delivery` |
| Plugin README, `docs/` pages, package name, description and keywords, GitHub description and topics |  | `codee-medusa-plugin-docs`, `codee-technical-writing`, `codee-writing-style` |
| User-facing UI text |  | `codee-ui-copy` |
| Prose that explains: a docs page, a README, an Admin guide |  | `codee-technical-writing`, `codee-writing-style` |
| Any other prose, in English or Polish: a spec, a note, a lesson, a PR description, a brand file |  | `codee-writing-style` |
| Write or restructure specifications |  | `codee-spec-writing` |
| Review a Medusa specification |  | `codee-spec-review-medusa` |
| Working notes, including exploration for one spec module |  | `codee-spec-notes` |
| Non-obvious finding worth recording, or looking one up |  | `codee-lessons` |
| Code review of any scope: a change, the code a spec built, a domain, files, or a folder |  | `codee-code-review` |
| Pull request description |  | `codee-generate-pr-description` |
| New agent skill |  | `codee-skill-creator` |
