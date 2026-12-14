# Site rules for AGENTS.md and CODE_REVIEW.md

What a site's `AGENTS.md` and `CODE_REVIEW.md` hold. Merge each block into the matching section of the
existing file. Replace a rule only where it says the opposite, and leave the rest of the file as it is.

## AGENTS.md

The sections, in this order: the opening, Always, Copy, Ask First, Never, Validation Commands, then the
repository's own sections, such as Specs, then the Skill Router.

### The opening

```markdown
# AGENTS.md

Operational guide for AI agents working in this repository.

<What the site is, its framework, its languages, and where its pages read their text from.>

Rules are grouped by the authority they carry: `Always` is the default, `Ask First` needs the user's
explicit approval, `Never` has no exception. How a change lands and is deployed is in [SDLC.md](SDLC.md).
```

### Always

```markdown
- **MUST check `git status`** before editing, and preserve existing user changes.
- **MUST match the task against every applicable row in the Skill Router,** by the task and by every file
  it changes or reviews, through the router's `Files` column. A single task often maps to several rows.
  Load them all, and report any unavailable skill and any file no row matches.
- **MUST report a proposed skill change** at the end of the task whenever a skill stood in the way of the
  work: the user overrode one of its rules, the work filled a gap it leaves, or the code or an installed
  package proved one of its statements wrong. Name the skill, the file, the change and why.
- **MUST write code, comments and documentation in English.**
- **MUST record non-obvious findings** as one kebab-case record in `.ai/lessons/` plus one row in the
  `.ai/lessons.md` catalog, per `codee-lessons`.
- **MUST keep one authoritative source per topic.** A rule is explained in full in one file. Every other
  file carries the trigger and a link to it.
```

Add the site's own rules, such as one for a site in two languages:

```markdown
- **MUST change both files of a language pair together**, such as `<page>.tsx` and `<page>En.tsx`. A change
  to one file leaves the languages apart.
```

### Copy

The brand's voice is not repeated here. The section points to where it lives, and holds only the rules
of this site's text.

```markdown
## Copy

<Where the brand's voice, words, names and calls to action are, such as a wiki page or a file, and how to
read it.> This section holds only the rules of the site's text.

- <A rule of this site only, such as the proof a claim needs on the landing page, or how a portfolio
  entry starts.>
```

A public repository names a private source only in the way that source allows, and may leave the
pointer out.

### Ask First

```markdown
- **Before implementing anything.** Describing, analyzing, reviewing, and planning are the default. Create
  or edit files only after an explicit instruction to implement.
- **Before committing, pushing, or opening a PR.** Commit only when the user explicitly asks for it. One
  approved commit does not license the next. A merge into `develop` deploys to production (SDLC.md,
  "Deploy").
- **Before adding a dependency** of any kind.
```

### Never

```markdown
- **Never run `yarn install`, `yarn dev`, or another long-running or dependency-install command.** The user
  runs them. Tell them what to run and what to check.
- **Never edit an installed skill** under `.agents/skills/`. The next install overwrites it.
- **Never put a secret in the repository**, such as a deploy hook URL, a token or an `.env` value.
```

### Validation Commands

One row per script of the site's `package.json` that checks it, in the order the gate runs them, the build
last.

```markdown
## Validation Commands

| Check | Command |
|---|---|
| Lint | `yarn lint` |
| <Typecheck, when the site has the script> | `yarn typecheck` |
| <Format, when the site has the script> | `yarn format:check` |
| Build | `yarn build` |
```

### Skill Router

Start from the stack's template in `agents-templates/` of `codee-skills`, fill its `Files` column with the
site's paths, and keep these rows:

```markdown
| Text on the site: headings, descriptions, FAQ | `<the paths of the pages' text>` | [Copy](#copy), `codee-writing-style` |
| A short interface string: a button, a label, an error message | `<the paths of the components>` | `codee-ui-copy`, [Copy](#copy) |
| Code review of any scope: a change, the code a spec built, a domain, files, or a folder | the scope the user names | `codee-code-review` |
| Pull request description | `.ai/pr-description.md` | `codee-generate-pr-description` |
```

## CODE_REVIEW.md

Start from `agents-templates/code-review.md` of `codee-skills`, and fill it for the site:

- **The stack**: the framework, the language, how it is built, and where it is served.
- **Review priorities**: what the visitor gets (pages that render, in every language, and links that
  resolve), then the site's own priority, such as the source of synced docs, then convention compliance,
  then clarity.
- **Repo-specific checks**: a link to a route the site does not build, a change to one file of a language
  pair, a generated file in the diff, a claim about an outside package, and secrets.
- **The validation gate in review**: the checks of `AGENTS.md`, "Validation Commands".
