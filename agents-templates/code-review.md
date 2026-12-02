# Code Review Template

Copy the block below into the repository's root as `CODE_REVIEW.md`, then fill in the placeholders:
the stack, any priority of the repository's own, and its repo-specific checks. `codee-code-review` runs
a review by this file, and adds no rule of its own.

````markdown
# Code review

Review rules for this repository. They apply whether the reviewer is a human or a skill.

Review a file as if you were writing it. Every skill the Skill Router in [AGENTS.md](AGENTS.md) routes the
file to is loaded and followed in full, and the skill decides which of its references apply.

The stack under review: <the framework, the language, how it is built and tested>.

## What a review covers

The user names the scope, and the uncommitted changes are the default:

- **A change**, such as the uncommitted changes, a branch, a commit range or a pull request. The changed
  files get the full review. The code around them is checked only for what the change does to it: every
  file that uses what the change altered, and the tests, docs pages and spec that describe the changed
  behavior.
- **The code a spec built**, for a spec, a sub-spec or one of its phases. It is reviewed as a change,
  made of the code the steps wrote, which the steps and their commits name.
- **A domain**, such as rich text. The code that implements it, wherever it lives, gets the full review,
  with its tests, docs pages, active spec and lessons. Its spec names the code, and a search finds the
  rest. A file that only uses the domain is checked for how it uses it.
- **Files or a folder.** Only those files.

A review of the spec itself follows `codee-spec-writing` and the stack's spec review skill, not this file.

## Reviewing against a spec

Specs live under `<the specs folder>`. The spec of the code is the one whose steps name its files,
or the one its commits or branch name. When the code has a spec, the review checks the code twice and
reports each check apart. The user may ask for one of them only.

- **Against the spec.** For each step and acceptance criterion: whether the code does it, deviates from
  it or leaves it out, and what the code does that the spec does not ask for. A deviation the spec
  records as a decision is not a finding. A statement the spec makes about a package or the codebase is
  checked like code: a false one is a finding, and so is the code built on it.
- **Against the skills**, as if there were no spec. When the code follows the spec and a skill says
  otherwise, the finding is against the spec, and the user decides which one changes.

Code without a spec gets the second check only.

## Review priorities

Read the code in this order. A finding high on the list outranks a finding lower down when review time is
short.

1. **Data and contract safety.** <What this repository's public contract is.> A breaking change must be
   deliberate and stated.
2. **Test coverage at the right altitude.** Every new unit owes the test its testing skill names, or an
   explicit reason why not.
3. **Convention compliance.** The conventions of every skill the Skill Router routes the files to.
4. **Clarity.** Naming that states what a value represents, and JSDoc where the conventions require it.

## Repo-specific checks

- <A trap of this repository - severity.> Background: <a lesson, when one explains it>.
- **A claim about an outside package** in a comment, JSDoc, docs page, lesson or changeset is checked in
  `node_modules`. A false claim is a finding, and so is the code that relies on it.
- **Secrets.** No tokens, `.env` content, or credentials in code, tests, fixtures, comments, or commit
  messages.

## The validation gate in review

A review of a change or of the code a spec built is not complete until the gate in [SDLC.md](SDLC.md) has been run and its
result reported. A review of a domain, files or a folder does not run it.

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
