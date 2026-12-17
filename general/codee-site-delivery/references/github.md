# GitHub

The branch, the PR script and template, CI and PR labels, then the settings made by hand, and how a site
leaves `main` and changesets.

## The branch

- **`develop`** is the default branch and the production branch. The host deploys the live site from it.
  There is no `main`.
- **Topic branches** are `feat/<name>`, `fix/<name>`, `refactor/<name>`, `chore/<name>`, `docs/<name>` and
  `deps/<name>`. The prefix gives the PR its label. A hotfix is a `fix/` branch like any other.

## `scripts/create-pr.sh`

`package.json` runs it as `"pr:create": "bash scripts/create-pr.sh"`. It names `origin` with `--repo`, as
`gh` may pick another remote of the clone, such as an old one named `github`.

```bash
#!/usr/bin/env bash
set -euo pipefail

# Opens a GitHub PR from the current branch into develop.
# The body is .ai/pr-description.md when it exists (codee-generate-pr-description writes it),
# otherwise the PR template's headings to fill in.
# The title is the branch's first commit subject, a conventional commit, unless PR_TITLE is set.
# Requires: an origin remote, the branch pushed, and an authenticated gh CLI.
# Usage: yarn pr:create

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Error: the repository has no origin remote." >&2
  exit 1
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: gh CLI is required but not found in PATH." >&2
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Error: gh CLI is not authenticated. Run 'gh auth login'." >&2
  exit 1
fi

CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ -z "$CURRENT_BRANCH" || "$CURRENT_BRANCH" == "HEAD" ]]; then
  echo "Error: unable to determine the current branch." >&2
  exit 1
fi

FIRST_SUBJECT="$(git log --reverse --format=%s "origin/develop..HEAD" | sed -n 1p)"
PR_TITLE="${PR_TITLE:-${FIRST_SUBJECT}}"
if [[ -z "$PR_TITLE" ]]; then
  echo "Error: the branch has no commit over develop. Set PR_TITLE or commit first." >&2
  exit 1
fi

BODY_FILE=".github/PULL_REQUEST_TEMPLATE.md"
if [[ -f .ai/pr-description.md ]]; then
  BODY_FILE=".ai/pr-description.md"
fi

gh pr create \
  --repo "$(git remote get-url origin)" \
  --base develop \
  --head "$CURRENT_BRANCH" \
  --title "$PR_TITLE" \
  --body-file "$BODY_FILE"
```

## `.github/PULL_REQUEST_TEMPLATE.md`

```markdown
## What

<!-- What changes, in a sentence or two. -->

## Why

<!-- The problem or the need behind it. Link the issue, if there is one. -->

## How

<!-- The approach, and anything a reviewer should look at first. -->

## Testing

<!-- What was run, and which pages were checked locally. -->

## Checklist

- [ ] The gate passes: <the commands of AGENTS.md, "Validation Commands">
- [ ] The changed pages were checked locally
```

## `.github/workflows/ci.yml`

Optional. It runs the gate on every pull request into `develop`, with the site's own scripts. A site
without it says so in `SDLC.md`, and the author runs the gate.

```yaml
name: CI

# Runs the validation gate of SDLC.md on every pull request into develop.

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
    steps:
      - name: Checkout
        uses: actions/checkout@v7

      - name: Setup Node.js
        uses: actions/setup-node@v7
        with:
          node-version: 24

      - name: Enable Corepack
        run: corepack enable

      - name: Install dependencies
        run: yarn install --immutable

      # One step per row of AGENTS.md, "Validation Commands", in its order.
      - name: Lint
        run: yarn lint

      - name: Build
        run: yarn build
```

A build that needs a key, such as a captcha's site key, gets a test value in the step's `env`, never the
real one.

## PR labels

Optional. `.github/workflows/pr-labeler.yml` labels a PR by its branch prefix.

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

`.github/labeler.yml`:

```yaml
"type: feature":
  - head-branch: ["^feat/", "^feature/"]

"type: bug":
  - head-branch: ["^fix/", "^bug/"]

"type: chore":
  - head-branch: ["^refactor/", "^chore/", "^deps/"]

"type: docs":
  - head-branch: ["^docs/"]
```

## Settings made by hand

- **The default branch is `develop`**, under the repository's settings.
- **Automatically delete head branches is on.** No PR comes from `develop`, so only topic branches are
  deleted after their merge. The commits stay in `develop`, and the PR's page offers to restore its branch.
- **PRs are merged with a merge commit**, which keeps every commit of the branch in `develop`.

## Leaving main and changesets

A site that had versions, a release PR into `main` and changesets drops them in one PR:

1. **Check the host's production branch first.** When the host already deploys from `develop`, the
   documents that say `main` are only out of date. When it deploys from `main`, the user moves it to
   `develop` in the host's settings, in step with the merge.
2. **Remove** `.changeset/`, the release script, such as `scripts/prepare-release.sh`, the release
   workflow, such as `.github/workflows/release.yml`, the `changeset`, `version` and `prepare-release`
   scripts, the `version` field of `package.json`, and `@changesets/cli`. The user runs `yarn install`
   before the merge, as the host installs with the lockfile as it is.
3. **Update** the PR script, the host's config comments, `CONTRIBUTING.md`, `SDLC.md` and `AGENTS.md`,
   and any note that planned a move to `main`. `CHANGELOG.md` may stay as the history of the old
   versions, with one sentence saying it is no longer updated.
4. **After the merge**, the user deletes `main` on GitHub. Locally, `git remote set-head origin develop`
   points `origin/HEAD` at `develop`.
