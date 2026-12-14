# The workspace

A plugin repository is a Yarn workspace, even when it holds one package. Each package lives in
`packages/<name>/` and is released on its own version. A second package then joins without a move, a
new tag scheme or a new release workflow.

## Layout

```
<repository>/
├── package.json              private root: workspaces, the gate scripts, Changesets, the PR script
├── .yarnrc.yml  .prettierrc
├── .changeset/               the changesets of every package
├── .github/                  CI, PR labels, the PR template, the release workflow
├── scripts/                  create-pr.sh, check-pack.sh
├── docker-compose.test.yml   the test Postgres, shared by every package
├── AGENTS.md  SDLC.md  CODE_REVIEW.md  CONTRIBUTING.md
└── packages/
    └── <name>/
        ├── package.json      the published package: name, files, exports, publishConfig, scripts
        ├── AGENTS.md         the package's own rules and its public contract
        ├── README.md  CHANGELOG.md  LICENSE  docs/
        ├── src/
        ├── medusa-config.ts  jest.config.js  integration-tests/
        └── tsconfig.json  eslint.config.ts  index.d.ts
```

`<name>` is the last part of the package's name: the domain of a plugin
(`packages/<domain>/` for `@codee-sh/medusa-plugin-<domain>`), or the layer of a branded product
(`packages/cms/` for `@<brand>/cms`). `codee-medusa-plugin-docs`, `references/listing.md`, "Name", owns
the names.

## Where a command runs

- **At the root**: `yarn install`, the gate (`yarn lint`, `yarn typecheck`, `yarn typecheck:admin`,
  `yarn format:check`, `yarn test:unit`), `yarn build`, `yarn pack:check`, `yarn changeset`,
  `yarn pr:create`, `yarn test:db:up` and `yarn test:db:down`. A gate script runs the script of the same
  name in every package.
- **In `packages/<name>/`**: `yarn dev`, `npx medusa plugin:publish`, the integration tests and
  `yarn test:db:generate`.

## The root `package.json`

```json
{
  "name": "<repository>",
  "private": true,
  "description": "<what the packages are, in one line>",
  "license": "MIT",
  "workspaces": ["packages/*"],
  "scripts": {
    "lint": "yarn workspaces foreach --all --no-private --topological-dev run lint",
    "typecheck": "yarn workspaces foreach --all --no-private --topological-dev run typecheck",
    "typecheck:admin": "yarn workspaces foreach --all --no-private --topological-dev run typecheck:admin",
    "format:check": "yarn workspaces foreach --all --no-private --topological-dev run format:check",
    "test:unit": "yarn workspaces foreach --all --no-private --topological-dev run test:unit",
    "build": "yarn workspaces foreach --all --no-private --topological-dev run build",
    "pack:check": "yarn workspaces foreach --all --no-private --topological-dev run pack:check",
    "test:db:up": "docker compose -f docker-compose.test.yml up -d",
    "test:db:down": "docker compose -f docker-compose.test.yml down -v",
    "changeset": "changeset",
    "pr:create": "bash scripts/create-pr.sh"
  },
  "devDependencies": {
    "@changesets/changelog-github": "^1.0.1",
    "@changesets/cli": "^3.0.3"
  },
  "engines": {
    "node": "<the lowest Node.js every package supports>"
  }
}
```

- **`--no-private`** leaves the root out, so a script never calls itself.
- **`--topological-dev`** runs a package after the packages it depends on, dev dependencies included.
- **A package without a script** is skipped: a package with no Admin needs no `typecheck:admin`.
- `packageManager` comes from `corepack use` at the root. A package has none of its own.

The package's `package.json` is in `release-tooling.md`, "The package's `package.json`".

## Adding a package

1. Create `packages/<name>/` with its `package.json`, `AGENTS.md`, `README.md`, `LICENSE` and `src/`.
2. Add its row to the Skill Router's `Files` column when a path pattern does not cover it yet, and its
   `package: <name>` label to `.github/labeler.yml` (`github.md`).
3. Add its sections to `CONTRIBUTING.md`, named after it (`release-tooling.md`, "`CONTRIBUTING.md`").
4. Its first version is published by hand and its trusted publisher set on npm, as for any first version
   (`sdlc.md`, "The first version").

## Moving a plugin of one package into the workspace

A plugin whose package sits at the repository's root moves before anything else is aligned, on its own
branch, in commits git still reads as renames (`git status --short` shows `R`).

1. **Move the package's files** with `git mv` into `packages/<name>/`: `src/`, `package.json`, `README.md`,
   `CHANGELOG.md`, `LICENSE`, `docs/`, `index.d.ts`, `tsconfig*.json`, `eslint.config.*`, `jest.config.js`,
   `medusa-config.ts`, `integration-tests/` and the package's `.prettierignore`. What serves the whole
   repository stays at the root: `.changeset/`, `.github/`, `scripts/`, `docker-compose.test.yml`,
   `.yarnrc.yml`, `.prettierrc`, `.gitignore`, `yarn.lock` and the process documents.
2. **Commit the move alone**, then edit: a moved file edited in the same commit can lose its rename.
3. **Write the root `package.json`** above. Move `packageManager`, the Changesets dev dependencies, the
   `changeset`, `pr:create` and `test:db:*` scripts from the package to it. The package keeps
   `test:db:generate`, which runs its own test app.
4. **Fix the paths** the move broke: `pack:check` in the package, `repository.directory` and `homepage`,
   links between the documents, and the README's links to `docs/`.
5. **The user runs `yarn install`** at the root, which rewrites `yarn.lock` for the workspace.
6. **Earlier tags stay.** The release now tags `<package name>@<version>`, so the old `v<version>` tags
   never collide with it. `SDLC.md` says which package and which period they belong to, under
   "Earlier tags".
7. **A renamed repository** changes the trusted publisher of every package: npm validates a new
   connection only by a publish, so it is replaced right before the next release PR (`github.md`,
   "Settings made by hand").
