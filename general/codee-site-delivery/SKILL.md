---
name: codee-site-delivery
description: How a website's repository is developed and deployed - one production branch, develop, pull requests through yarn pr:create, the validation gate and its CI, the deploy on Cloudflare Workers Builds and its rollback, and the site's SDLC.md, CODE_REVIEW.md and AGENTS.md rules. Use when setting up or aligning a site's repository, when a site drops main, versions or changesets, and on "deploy the site", "the site's CI", "write the SDLC", "how does a change go live", "the build did not start". Not for a Medusa plugin, which uses codee-medusa-plugin-delivery, nor for the autonomous agent pipeline, which uses codee-setup-agent-pipeline.
---

# Site Delivery

How a website's repository works from a change to the live site, and how to set it up. A site differs from
a package: nothing installs it, so it has no version, no changeset and no release. A merge into `develop`
is the release, and the host deploys it.

## When to use

- A new site repository needs its process and tooling.
- An existing site is brought to the same way of working, such as one that still has `main`, versions or
  changesets.
- A question about how a change of the site lands, is checked, goes live or is rolled back.

`codee-setup-agent-pipeline` configures the autonomous agent pipeline, with tickets, labels, QA and merging
by skills. A site uses this skill instead. It may run that skill as well only when it wants the pipeline,
and that skill never overwrites the `SDLC.md` written here.

## What it sets up

| Area | Reference |
|---|---|
| `SDLC.md`: the work lifecycle, the gate, the deploy and its rollback | `references/sdlc.md` |
| `AGENTS.md` and `CODE_REVIEW.md`: the site's rules, its copy rules, the gate, the Skill Router | `references/agents-rules.md` |
| The branch, the PR script, the PR template, CI and PR labels, the GitHub settings made by hand, leaving `main` and changesets | `references/github.md` |
| Cloudflare Workers Builds: the production branch, the build, the keys, the rollback, a deploy hook | `references/cloudflare.md` |

What the site says to visitors follows the brand's voice and `codee-ui-copy`. The prose of these documents
follows `codee-writing-style`.

## Steps

1. **Read the repository first**: `package.json` (scripts, `packageManager`), the framework and its build
   output, `.github/`, `.changeset/`, `scripts/`, the host's config such as `wrangler.jsonc`, and the
   existing `AGENTS.md`, `SDLC.md`, `CODE_REVIEW.md`, `CONTRIBUTING.md` and `README.md`. Run `git status`
   and preserve what is there.
2. **Ask what the repository cannot tell**: the host and its production branch, which may differ from what
   the files say. A screen of the host's deployments settles it.
3. **Show the plan before writing.** List per area what is missing, what differs and what already
   matches. An existing document is merged block by block: add what is missing, and replace a rule only
   where it says the opposite. Write only after the user approves.
4. **Work on a topic branch**, `chore/site-delivery` from `develop`. When the site still has `main`,
   versions or changesets, drop what `references/github.md`, "Leaving main and changesets", lists.
5. **Write the files** of `references/github.md` and `references/cloudflare.md`, and the documents:
   `SDLC.md` from `references/sdlc.md`, and the blocks of `references/agents-rules.md` merged into
   `AGENTS.md` and `CODE_REVIEW.md`. The gate's commands come from the site's own `package.json` scripts,
   never from another repository.
6. **Validate**: the gate, `bash -n` on each script, and a YAML parse of each workflow.
7. **Report** what was written, what the user runs, and what waits for a setting on GitHub or the host.

## What the user runs

The agent writes files. The user runs what installs, starts long processes, or changes a setting outside
the repository:

- `yarn install` after any dependency change, before the change is merged, as CI and the host install
  with the lockfile as it is
- `yarn dev` while developing
- the GitHub settings in `references/github.md`, "Settings made by hand"
- the host's settings in `references/cloudflare.md`
- deleting a remote branch, such as `main`, when the agent cannot push a deletion
- merging a PR into `develop`, which deploys the site

## Output format

The files of each reference at the repository paths they name, on a topic branch, uncommitted, and a
report: per area what was added or changed, the validation run and its result, and the user's commands in
order.
