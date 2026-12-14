---
name: codee-medusa-plugin-delivery
description: How a Medusa plugin repository is developed, tested, released and published - a Yarn 4 workspace of packages, branches, Changesets and the release PR, npm trusted publishing per package, CI, integration tests on a test app, yalc. Use when setting up or aligning a plugin repository, and on "release the plugin", "publish to npm", "write the changeset", "plugin CI". Not for an application, which uses codee-setup-agent-pipeline.
---

# Medusa Plugin Delivery

How a Medusa plugin repository works from a change to a published package, and how to set it up. A
plugin differs from an application: it runs only inside a project that installs it, owns at most its own
module's tables, is linked into a project through yalc while developed, and what it exports is a public
contract versioned on npm.

The repository is a Yarn workspace, even with one package. Each package lives in `packages/<name>/` and
is released on its own version, so a second package joins without a move.

## When to use

- A new plugin repository needs its tooling and process.
- An existing plugin is brought to the same way of working as the others.
- A question about releasing, publishing, versioning, CI, integration tests or yalc in a plugin.

`codee-setup-agent-pipeline` configures the autonomous agent pipeline - tickets, labels, QA, merging by
skills - for any repository. A plugin uses this skill instead; it may run the pipeline skill as well only
when it wants that pipeline, and that skill never overwrites the `SDLC.md` written here.

## What it sets up

| Area | Reference |
|---|---|
| The workspace: the layout, the root `package.json`, where a command runs, adding a package, moving a plugin of one package into it | `references/workspace.md` |
| `SDLC.md`: branches, changesets, the gate, the release PR, the first version | `references/sdlc.md` |
| The root `AGENTS.md`, each package's `AGENTS.md` and `CODE_REVIEW.md`: the plugin contract, dependencies, `yarn dev`, who runs what | `references/agents-rules.md` |
| Yarn 4, Changesets, the PR and pack check scripts, the package's `package.json` (`files`, `publishConfig`), `CONTRIBUTING.md`, leaving the earlier process | `references/release-tooling.md` |
| `.github`: CI, PR labels, the PR template, the release workflow; the GitHub and npm settings made by hand | `references/github.md` |
| A changeset's text, and one changeset for a release | `references/changesets.md` |
| The test app, a test module, migrations, the tests section of `CONTRIBUTING.md` | `references/integration-tests.md` |

What the plugin says - its README, `docs/`, its name, description and keywords, and the GitHub texts -
is `codee-medusa-plugin-docs`. A changeset's text belongs here: it is the release note.

## Steps

1. **Read the repository first**: the root `package.json` and each package's (name, scripts,
   `packageManager`, dependencies, `workspaces`), the modules and whether they own models, `.github/`,
   `.changeset/`, `scripts/`, and the existing `AGENTS.md` files, `SDLC.md`, `CODE_REVIEW.md`,
   `CONTRIBUTING.md`, `docs/`. Run `git status` and preserve what is there.
2. **Show the plan before writing.** List per area what is missing, what differs and what already
   matches. An existing document is merged block by block - add what is missing, replace a rule only
   where it says the opposite - never replaced wholesale. Write only after the user approves.
3. **Work on a topic branch** - `chore/plugin-delivery` from `develop`, or create `develop` from `main`
   when it does not exist, with the user's approval. A plugin on the earlier process drops what
   `references/release-tooling.md`, "Leaving the earlier process", lists.
4. **The workspace first.** A plugin whose package sits at the root moves into `packages/<name>/`, as
   `references/workspace.md` describes. Ask the user to commit the move alone before any edit, so git
   keeps the renames. A new plugin starts in the workspace.
5. **Yarn 4.** Write `.yarnrc.yml`, then hand the user the Corepack commands in
   `references/release-tooling.md`, run at the root. Everything after relies on Yarn 4.
6. **Release tooling and `.github`**: write the root `package.json` from `references/workspace.md`, and
   the files from `references/release-tooling.md` and `references/github.md`, for the user's install.
7. **Integration tests**: follow `references/integration-tests.md`. A package that owns no models gets a
   test module; the user generates its migrations.
8. **Documents**: `SDLC.md` from `references/sdlc.md`, the blocks of `references/agents-rules.md` merged
   into the root `AGENTS.md`, each package's `AGENTS.md` and `CODE_REVIEW.md`, and `CONTRIBUTING.md` from
   `references/release-tooling.md`. When `.ai/agentic.config.json` is missing, write one with only
   `validation` (the gate commands) and `lessons` (path, index, `modulesFrom`, areas, topics), which
   `codee-lessons` reads.
9. **Validate**: the gate, `bash -n` on each script, a YAML parse of each workflow, and the build check
   in `references/integration-tests.md`.
10. **Report** what was written, what the user runs, and what waits for a remote.

## What the user runs

The agent writes files; the user runs what installs, starts long processes, generates migrations or
publishes:

- `corepack enable` and `corepack use yarn@4`, then `yarn install` after any dependency change, at the
  root;
- `yarn dev` while developing, and stopping it before a publication;
- `yarn test:db:generate` after a change to a test model;
- the integration test cycle - `yarn test:db:up`, `yarn test:integration:http` or `:modules`,
  `yarn test:db:down` - for which the agent names the test files and the commands;
- creating the GitHub repository and the `origin` remote, and its settings in `references/github.md`,
  "Settings made by hand" - Actions allowed to create pull requests among them;
- the first version of each package by hand: `npm publish --access public --provenance=false` of the
  placeholder `0.0.1` in its folder, then `npm deprecate` on it, and its npm trusted publisher, with
  **Allow `npm publish`**, right before the release PR of `0.1.0` is merged;
- merging the release PR, which publishes every later version.

The agent runs the gate, unit tests included. It starts no database and runs no integration test.

## Output format

The files of each reference at the repository paths they name, on a topic branch, uncommitted but for
the move into the workspace, and a report: per area what was added or changed, the validation run and its result, and the user's commands
in order.
