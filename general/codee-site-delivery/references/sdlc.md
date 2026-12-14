# SDLC.md

The site's `SDLC.md`, at the repository's root. Fill every `<placeholder>` from the repository. Leave out a
row or a paragraph that does not apply, such as the CI paragraph of a site without CI.

````markdown
# Software delivery process

## Purpose

This file documents how work reaches `develop` and how `develop` reaches `<the site's domain>`. Humans read
the process here, and the agent rules are in [AGENTS.md](AGENTS.md). <When the site has CONTRIBUTING.md:
The branch model, the commands and the host's setup are in [CONTRIBUTING.md](CONTRIBUTING.md).>

This repository runs the process **without autonomous agents**. No skill claims work, commits, or merges on
its own. Every outward action is taken by a human or after explicit approval, per `Ask First` in
[AGENTS.md](AGENTS.md).

The site has no version of its own: nothing installs it, so there are no changesets, tags or releases. A
merge into `develop` is the release.

## Roles

- **Author** - the human or agent who writes the change.
- **Reviewer** - reads the diff before the commit. The rules in [CODE_REVIEW.md](CODE_REVIEW.md) apply
  whether the reviewer is a human or a skill.
- **Maintainer** - owns this document, and decides what is merged into `develop`.

## Work lifecycle

| Stage | What happens | Driven by | Done when |
|---|---|---|---|
| Shaping | An idea is talked through before anything is built. Non-trivial work gets a spec. | A human, `codee-spec-writing` | A decision, or a spec draft |
| Implement | On a topic branch from `develop`, make the change and run the validation gate. | `codee-root-cause` for a bug | Gate passes |
| Verify | <How the changed pages are checked locally, such as `yarn build` and `yarn preview`, in every language the site has.> | A human | Works locally |
| Review | Read the diff against [CODE_REVIEW.md](CODE_REVIEW.md). | A human, or `codee-code-review` | No blocker left |
| Land | Open a PR into `develop` with `yarn pr:create`, with `.ai/pr-description.md` from `codee-generate-pr-description` as its body when it exists, and merge it when asked. | A human | Merged and live on `<the site's domain>` |

## Validation gate

Every change passes the checks in [AGENTS.md, "Validation Commands"](AGENTS.md#validation-commands)
before it lands, in their order. Any non-zero exit fails the gate and blocks the commit.

<With CI: CI in `.github/workflows/ci.yml` runs the gate on every pull request into `develop`.>
<Without CI: No CI runs the gate on a pull request, so the author runs it and says so in the PR.>

## Deploy

<The host> runs `<the build command>`, then `<the deploy command>`, for every push to `develop`, such as a
merged PR. A pull request gets no deploy.

<When another repository's release changes the site: A release of `<the package>` changes the site without
a change here. Its release workflow calls the site's deploy hook once the package is published.>

A broken deploy is rolled back in <the host's dashboard, where its deployments are listed>, to the previous
version. Then it is fixed in a PR.
````
