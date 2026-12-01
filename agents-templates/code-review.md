# Code Review Template

Copy the block below into the repository's root as `CODE_REVIEW.md`, then fill in the placeholders:
the stack, any priority of the repository's own, and its repo-specific checks. `codee-code-review` runs
a review by this file, and adds no rule of its own.

````markdown
# Code review

Review rules for this repository. They apply whether the reviewer is a human or a skill, and they sit on
top of, never instead of, the conventions skills named in the Skill Router in [AGENTS.md](AGENTS.md).

The stack under review: <the framework, the language, how it is built and tested>.

## Review priorities

Read the diff in this order. A finding high on the list outranks a finding lower down when review time is
short.

1. **Correctness against the spec.** For anything non-trivial there is a spec under `<the specs folder>`.
   Check the change against it, not against a guess at the intent. A statement the spec makes about a
   package or the codebase is checked like code: a false one is a finding, and so is the code built on
   it.
2. **Data and contract safety.** <What this repository's public contract is.> A breaking change must be
   deliberate and stated.
3. **Test coverage at the right altitude.** Every new unit owes the test its testing skill names, or an
   explicit reason why not.
4. **Convention compliance.** The conventions of every skill the Skill Router routes the files to.
5. **Clarity.** Naming that states what a value represents, and JSDoc where the conventions require it.

## Repo-specific checks

- <A trap of this repository - severity.> Background: <a lesson, when one explains it>.
- **A claim about an outside package** in a comment, JSDoc, docs page, lesson or changeset is checked in
  `node_modules`. A false claim is a finding, and so is the code that relies on it.
- **Secrets.** No tokens, `.env` content, or credentials in code, tests, fixtures, comments, or commit
  messages.

## The validation gate in review

A review of a change - the uncommitted changes, a branch, a pull request - is not complete until the gate
in [SDLC.md](SDLC.md) has been run and its result reported. A review of files or a folder does not run
it.

## Severity

| Severity | Meaning | Effect |
|---|---|---|
| **Blocker** | Data loss, a trap from the list above, a contract break, a security defect, or a contradiction of an active spec | Request changes. |
| **Major** | A real defect in the happy path, a missing test the testing skill requires, or a convention breach that will propagate | Request changes, unless the author states why it is deferred. |
| **Minor** | Naming, comment density, small clarity wins | Note it. It does not hold the commit. |

When signals conflict, pick the higher severity and say why. A defect in code the change did not touch
is reported apart, as pre-existing.

## Reporting a review

State what you actually checked and what you ran: the skills and references you loaded, the files no
Skill Router row matches, and each check that did not run, with the reason. A finding without a concrete
failure path is a question, not a finding.
````
