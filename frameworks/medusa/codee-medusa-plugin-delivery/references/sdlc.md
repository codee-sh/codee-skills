# SDLC.md for a Medusa plugin

The template of a plugin's `SDLC.md`. Copy the block below, resolve the `<...>` placeholders, and keep the
sentence of each `<!-- IF ... -->` block that matches the repository, removing the markers.

````markdown
# Software delivery process

## Purpose

This file documents how work reaches `develop` and how `develop` is released to npm in this repository.
Every package under `packages/` follows it, and each is released on its own version. Humans read the
process here, and the agent rules are in [AGENTS.md](AGENTS.md).

This repository runs the process **without autonomous agents**. No skill claims work, commits, or merges on
its own; every outward action is taken by a human or after explicit approval, per `Ask First` in
[AGENTS.md](AGENTS.md).

## Roles

- **Author** - the human or agent who writes the change.
- **Reviewer** - reads the diff before the commit. The rules in [CODE_REVIEW.md](CODE_REVIEW.md) apply
  whether the reviewer is a human or a skill.
- **Maintainer** - owns this document, and decides when a package is released and published.

## Work lifecycle

| Stage | What happens | Driven by | Done when |
|---|---|---|---|
| Shaping | An idea is talked through before anything is built: the problem is questioned, alternatives are weighed, and the conversation ends in a decision. Non-trivial work gets a spec. | A human, `codee-spec-writing` | A decision, or a spec draft |
| Spec review | The spec is checked structurally, then against Medusa-specific technical rules. | `codee-spec-writing` review, then `codee-spec-review-medusa` | Spec approved |
| Implement | On a topic branch, locate the minimal change surface, then implement with the test the change owes and run the validation gate. | `codee-root-cause` for a bug, then `codee-medusa-testing` for the test layer | Gate passes |
| Verify in a project | With `yarn dev` running, walk through the change in a project linked through yalc. | A human | Works in the project |
| Review | Read the diff against [CODE_REVIEW.md](CODE_REVIEW.md) while it is still uncommitted. | A human, or `codee-code-review` | No blocker left |
| Land | Commit on the topic branch and merge it into `develop` when asked, with a changeset for a user-facing change. | A human | Merged into `develop` |

## Definition of Ready

Work is ready when these answers are in its brief or a spec it links:

- the problem or need, and who has it;
- the expected outcome, and how it will be checked;
- what is out of scope;
- open questions, each marked blocking or non-blocking, with no blocking question left unanswered.

For a bug, ready means reproducible.

## Landing a change

<!-- IF no remote -->
The repository has no remote yet. CI in `.github/workflows/ci.yml` runs the gate on pull requests once it
has one; until then the rules below are the whole safety net.
<!-- IF remote -->
CI in `.github/workflows/ci.yml` runs the gate on every pull request into `develop`, and
`.github/workflows/pr-labeler.yml` labels it by its branch prefix and by the packages it changes
(`.github/labeler.yml`).
<!-- END -->

Run the validation gate, have the diff looked at while it is still uncommitted, then commit.

Branches:

- `develop` - the default branch; every release is cut from it. There is no `main`.
- Topic branches - `feat/<name>`, `fix/<name>`, `refactor/<name>`, `chore/<name>`, `docs/<name>`,
  `deps/<name>`, `breaking/<name>`; the prefix gives the PR its label.

Once there is a remote, a topic branch reaches `develop` through a PR: `yarn pr:create` opens it, titled
with the branch's first commit subject - a conventional commit - and with `.ai/pr-description.md` from
`codee-generate-pr-description` as its body when it exists. The template in
`.github/PULL_REQUEST_TEMPLATE.md` asks for What, Why, How and Testing.

The PR's title names what the branch delivers, the feature or the fix, never a spec, a sub-spec, a phase
or a spec's close: a spec closes inside the PR of its work. The branch's first commit subject becomes the
title, so it follows the same rule. A `docs/` PR that changes specs alone names the change it makes to them.

A user-facing change carries a changeset (`yarn changeset`), whose text becomes the release note. It names
each package the change reaches. The version bump follows "Plugin Contract" in the package's `AGENTS.md`,
and a breaking change also says so in its commit message. A change to tooling or process (`chore/`) needs
none.

A file moved and edited in one commit must still show as `R` after `git add`. When it shows `D` plus `A`, commit the move alone first, then the edit.

An agent commits only when the person asks it to, and says where the change went.

## Validation gate

Every change passes the full gate before it lands, run at the root, which runs each script in every
package, in this order:

- `yarn lint`
- `yarn typecheck`
- `yarn typecheck:admin`
- `yarn format:check`
- `yarn test:unit`

Any non-zero exit fails the gate and blocks the commit. A linked project sees a change through the user's
`yarn dev`; `yarn build` runs only in the release workflow.

**Integration tests are manual.** They run in the package's folder against its test app and the Docker
Postgres that `yarn test:db:up` starts at the root, when the risk is real, and the report says so. How is
in [CONTRIBUTING.md](CONTRIBUTING.md#testing-<package>).

## Release

`.github/workflows/release.yml` releases from `develop`; nobody versions, tags or publishes by hand.

1. While `develop` has changesets, every push opens or rewrites one PR, `chore: release`, from
   `changeset-release/develop`. For each package with changesets, it holds the next version in the
   package's `package.json`, the new section of its `CHANGELOG.md` and the consumed changesets.
   `@changesets/changelog-github` links each entry to its PR, commit and author. A package without
   changesets keeps its version.
2. The maintainer reads that PR - the version, and the section as the release note it becomes - and
   merges it when the release is wanted. GitHub runs no CI on a PR the workflow opened; when branch
   protection requires CI, close and reopen the PR.
3. The merge leaves `develop` without changesets, so the workflow builds every package and checks each
   tarball with `yarn pack:check`. It publishes to npm each version npm does not have yet, through
   trusted publishing (OIDC, with provenance). For each, it tags `<package name>@<version>` and creates
   the GitHub release of that name, whose body is the version's `CHANGELOG.md` section.

A push to `develop` with no changesets runs the same job, which builds and checks every package and
publishes nothing, as every version is already on npm.

Changesets bumps a package whose peer is released only when the new version leaves the peer's range
(`onlyUpdatePeerDependentsWhenOutOfRange` in `.changeset/config.json`). The option is experimental, so
check it on every upgrade of `@changesets/cli`.

A failed publish job is re-run: `changeset publish` skips a version npm already has. A broken version is
deprecated with `npm deprecate` and fixed in a patch.

**The first version.** npm publishes a package's first version only with a credential, never through
OIDC, and its trusted publisher can be set only on a package that exists. So each package's `0.0.1` is
published once by hand, from the maintainer's machine, and deprecated as a placeholder. Its trusted
publisher (`<owner>`, `<repository>`, `release.yml`) is set on npm right before the release PR of
`0.1.0` is merged, as npm expects its first publish within 2 days. It has **Allow `npm publish`**
checked, as `changeset publish` publishes directly and a connection that only stages fails with a 403.
Every package has its own trusted publisher, with the same three values and the same checkbox. No npm
token is stored anywhere.

**A changed trusted publisher.** npm cannot edit a trusted publisher. A new repository or workflow name
means a new connection, which npm validates only by a publish within 2 days, even for a package that
already has versions. So the connection is replaced right before the next release PR of that package is
merged, never ahead of time.
<!-- IF the plugin moved into the workspace or was renamed -->

**Earlier tags.** <Until when the package sat at the repository's root, or under which name it was
published.> `v<first>` to `v<last>` are the releases of `<package name>` from that time.
<!-- END -->
````
