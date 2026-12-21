# Payload Agent Template

Copy this section into the repository's agent instruction file. Remove rows for skills that are not installed or relevant. Fill the `Files` column with this repository's own paths, as [Agent instruction templates](../README.md#agent-instruction-templates) explains.

## Skill Router

Match every applicable row before acting, by the task and by every file you change or review. Use all listed skills. Report any unavailable skill, and any file no row matches.

Report a proposed skill change at the end of the task whenever a skill stood in the way of the work: the user overrode one of its rules, the work filled a gap it leaves, or the code or an installed package proved one of its statements wrong. Name the skill, the file, the change and why. A change that holds for every project goes to the skill, in codee-skills. A change for this repository only goes to this file or a lesson. Never edit the installed skill.

| Task | Files | Skills |
| --- | --- | --- |
| Payload API, field, hook, query, or debugging |  | `codee-payload` |
| New Payload collection or data type |  | `codee-payload-build-collections` |
| Payload Admin view or field component |  | `codee-payload-build-modules` |
| Next.js frontend component or page |  | `codee-payload-frontend-build-components` |
| Payload best-practices audit |  | `codee-payload-review` |
| Payload security audit or hardening |  | `codee-payload-security` |
| Bug report, before proposing or writing a fix |  | `codee-root-cause` |
| TypeScript implementation or review, naming a function or a file, placing a helper |  | `codee-ts-code-conventions` |
| User-facing UI text |  | `codee-ui-copy` |
| Prose that explains: a docs page, a README, an Admin guide |  | `codee-technical-writing`, `codee-writing-style` |
| Any other prose, in English or Polish: a spec, a note, a lesson, a PR description, a brand file |  | `codee-writing-style` |
| Write or restructure specifications |  | `codee-spec-writing` |
| Review a Payload or Next.js specification |  | `codee-spec-review-payload` |
| Working notes, including exploration for one spec module |  | `codee-spec-notes` |
| Non-obvious finding worth recording, or looking one up |  | `codee-lessons` |
| Code review of any scope: a change, the code a spec built, a domain, files, or a folder |  | `codee-code-review` |
| Pull request description |  | `codee-generate-pr-description` |
| Client or stakeholder questions |  | `codee-writing-questions` |
| New agent skill |  | `codee-skill-creator` |
| Configure or re-configure the agent pipeline |  | `codee-setup-agent-pipeline` |
