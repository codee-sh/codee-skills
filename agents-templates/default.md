# Default Agent Template

Copy this section into the repository's agent instruction file. Remove rows for
skills that are not installed or relevant.

## Skill Router

Match every applicable row before acting. Use all listed skills; report any
unavailable skill.

| Task | Skills |
|------|--------|
| Bug report, before proposing or writing a fix | `codee-root-cause` |
| TypeScript implementation or review, naming a function or a file, placing a helper | `codee-ts-code-conventions` |
| User-facing UI text | `codee-ui-copy` |
| Prose that explains: a docs page, a README, an Admin guide | `codee-technical-writing`, `codee-writing-style` |
| Any other prose, in English or Polish: a spec, a note, a lesson, a PR description, a brand file | `codee-writing-style` |
| Write or restructure specifications | `codee-spec-writing` |
| Working notes, including exploration for one spec module | `codee-spec-notes` |
| Non-obvious finding worth recording, or looking one up | `codee-lessons` |
| Pull request description | `codee-generate-pr-description` |
| Client or stakeholder questions | `codee-writing-questions` |
| New agent skill | `codee-skill-creator` |
| Configure or re-configure the agent pipeline | `codee-setup-agent-pipeline` |
