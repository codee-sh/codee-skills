# GitHub

CI, PR labels, the PR template and the release workflow, then the settings made by hand on GitHub and
npm. The workflows run once the repository has a GitHub remote; until then they wait in `.github/`.

### `.github/workflows/ci.yml`

Runs the validation gate of `SDLC.md` at the root, so in every package, on every pull request into
`develop`. It runs on the lowest Node.js that `engines` allows and on the current LTS, without stopping
the other run when one fails.

```yaml
name: CI

# Runs the validation gate of SDLC.md on every pull request into develop, on the lowest Node.js the
# package supports (engines) and on the current LTS.

on:
  pull_request:
    branches:
      - develop

permissions:
  contents: read

concurrency:
  group: ci-${{ github.event.pull_request.number }}
  cancel-in-progress: true

jobs:
  validate:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        node-version: [22, 24]
    steps:
      - name: Checkout
        uses: actions/checkout@v7

      - name: Setup Node.js
        uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node-version }}

      - name: Enable Corepack
        run: corepack enable

      - name: Install dependencies
        run: yarn install --immutable

      - name: Lint
        run: yarn lint

      - name: Typecheck
        run: yarn typecheck

      - name: Admin typecheck
        run: yarn typecheck:admin

      - name: Format
        run: yarn format:check

      - name: Unit tests
        run: yarn test:unit
```

### `.github/workflows/pr-labeler.yml`

```yaml
name: PR Labeler

on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  label:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
    steps:
      - name: Label the PR by its branch prefix
        uses: actions/labeler@v7
        with:
          repo-token: "${{ secrets.GITHUB_TOKEN }}"
          configuration-path: .github/labeler.yml
          sync-labels: true
```

### `.github/labeler.yml`

Labels sort PRs on GitHub. They build no release notes, which come from the changesets. A `type:` label
comes from the branch prefix, and a `package:` label from the packages whose files the PR changes, one
entry per package.

```yaml
# Labels a PR by its branch prefix (actions/labeler v7, `head-branch` regexps), and by the packages
# whose files it changes (`changed-files` globs).
# The release PR's branch, changeset-release/develop, counts as a chore.

"type: feature":
  - head-branch: ["^feat/", "^feature/"]

"type: bug":
  - head-branch: ["^fix/", "^bug/"]

"type: chore":
  - head-branch: ["^refactor/", "^chore/", "^deps/", "^changeset-release/"]

"type: docs":
  - head-branch: ["^docs/"]

"type: breaking":
  - head-branch: ["^breaking/"]

"package: <name>":
  - changed-files:
      - any-glob-to-any-file: ["packages/<name>/**"]
```

### `.github/PULL_REQUEST_TEMPLATE.md`

```markdown
## What

<!-- What changes, in a sentence or two. -->

## Why

<!-- The problem or the need behind it; link the issue, if there is one. -->

## How

<!-- The approach, and anything a reviewer should look at first. -->

## Testing

<!-- What was run, and what was checked by hand. -->

## Checklist

- [ ] A changeset is added (`yarn changeset`), or the PR says why it needs none
- [ ] The gate passes: `yarn lint`, `yarn typecheck`, `yarn typecheck:admin`, `yarn format:check`, `yarn test:unit`
```

### `.github/workflows/release.yml`

Medusa's release flow through `changesets/action` v2, as `SDLC.md`, "Release", describes: `select-mode`
picks `version` while `develop` has changesets and `publish` once the release PR is merged. `publish`
builds and publishes in one job, because Changesets publishes a Yarn project with `yarn npm publish`,
which takes no packed tarball. Yarn exchanges the job's OIDC token with npm and signs provenance from
`publishConfig.provenance`. `yarn pack:check` stops a publication without the build
(`release-tooling.md`, "`scripts/check-pack.sh`").

In a workspace, Changesets versions and publishes each package on its own. It tags each published
version `<package name>@<version>` and creates a GitHub release of that name. Keep the file's name: the
trusted publisher of every package names it.

```yaml
name: Release

# Versions and publishes the packages from develop, as SDLC.md "Release" describes.
# While develop has changesets, the `version` job keeps one "chore: release" PR open; its merge leaves
# no changesets, and the `publish` job publishes each versioned package to npm, tags it
# <name>@<version> and creates its GitHub release. npm's trusted publisher of every package names
# this file: renaming it breaks publication.

on:
  push:
    branches:
      - develop

permissions: {}

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}

jobs:
  select-mode:
    runs-on: ubuntu-latest
    outputs:
      mode: ${{ steps.select-mode.outputs.mode }}
    permissions:
      contents: read
    steps:
      - name: Checkout
        uses: actions/checkout@v7
        with:
          persist-credentials: false

      - name: Setup Node.js
        uses: actions/setup-node@v7
        with:
          node-version: 24
          package-manager-cache: false

      - name: Enable Corepack
        run: corepack enable

      - name: Install dependencies
        run: yarn install --immutable

      - name: Select mode
        id: select-mode
        uses: changesets/action/select-mode@v2

  version:
    if: needs.select-mode.outputs.mode == 'version'
    needs: select-mode
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
    steps:
      - name: Checkout
        uses: actions/checkout@v7
        with:
          persist-credentials: false

      - name: Setup Node.js
        uses: actions/setup-node@v7
        with:
          node-version: 24
          package-manager-cache: false

      - name: Enable Corepack
        run: corepack enable

      - name: Install dependencies
        run: yarn install --immutable

      - name: Open or update the release PR
        uses: changesets/action/version@v2
        with:
          commit-message: "chore: release"
          pr-title: "chore: release"
        env:
          # @changesets/changelog-github reads it to link each entry's PR, commit and author.
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

  # Builds and publishes in one job: Changesets publishes a Yarn project with `yarn npm publish`, which
  # cannot publish a packed tarball, so the build cannot be split into a job without `id-token`. Yarn
  # exchanges the job's OIDC token with npm (trusted publishing) and signs provenance
  # (`publishConfig.provenance`).
  publish:
    if: needs.select-mode.outputs.mode == 'publish'
    needs: select-mode
    runs-on: ubuntu-latest
    permissions:
      contents: write
      id-token: write
    steps:
      - name: Checkout
        uses: actions/checkout@v7
        with:
          persist-credentials: false

      - name: Setup Node.js
        uses: actions/setup-node@v7
        with:
          node-version: 24
          package-manager-cache: false

      - name: Enable Corepack
        run: corepack enable

      - name: Install dependencies
        run: yarn install --immutable

      - name: Build
        run: yarn build

      # Each package's pack:check names the files its tarball must hold (scripts/check-pack.sh).
      # Stop before publishing an empty package.
      - name: Check each package holds its build
        run: yarn pack:check

      - name: Publish, tag and create the GitHub release
        id: publish
        uses: changesets/action/publish@v2
```

### A step after a release

A step that must follow the release of one package, such as rebuilding a docs site that reads the
package's release tag, goes after `publish` in the same job. It runs only when that package was
published, which the action's outputs tell:

```yaml
      - name: Rebuild the docs site
        if: steps.publish.outputs.published == 'true' && contains(fromJSON(steps.publish.outputs.published-packages).*.name, '<package name>')
        env:
          DOCS_DEPLOY_HOOK: ${{ secrets.DOCS_DEPLOY_HOOK }}
        run: curl --fail --silent --show-error -X POST "$DOCS_DEPLOY_HOOK"
```

Add it only when the repository has such a step. Its secret is the user's to store.

## Settings made by hand

The user makes them; the agent lists them in its report.

- **GitHub repository** - `develop` as the default branch; branch protection on `develop` with CI as a
  required check; in Settings, Actions, General, Workflow permissions: "Read repository contents" and
  **Allow GitHub Actions to create and approve pull requests**, without which the `version` job fails
  with "GitHub Actions is not permitted to create or approve pull requests". In an organisation the
  repository's option stays greyed out until the organisation's own Actions settings allow it, and a
  repository transferred to another organisation takes that organisation's settings, so check both
  after a transfer.
- **npm trusted publisher, one per package** - on each package's Settings page on npmjs.com, GitHub
  Actions with the owner, the repository and `release.yml`, no environment, and **Allow `npm publish`**
  checked. `changeset publish` publishes directly, so a connection that only stages a version fails with
  a 403. Every package gets the same values. A connection can be set only on a package that exists, so
  it follows the hand-published placeholder (`SDLC.md`, "The first version"). No npm token is stored in
  the repository or its secrets.
- **A changed trusted publisher** - npm cannot edit a connection. A new owner, repository or workflow
  name means a new connection for every package, and npm validates it only by a publish within 2 days,
  even for a package that already has versions. Replace it right before the next release PR of that
  package is merged, never ahead of time.
