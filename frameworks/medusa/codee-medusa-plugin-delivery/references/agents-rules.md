# Plugin rules for AGENTS.md and CODE_REVIEW.md

What a plugin's `AGENTS.md` files and `CODE_REVIEW.md` add to the rules every project has. Merge each block into the matching section of the existing file. Replace a rule only where it says the opposite, and leave the rest of the file as it is. The Skill Router is `agents-templates/medusa-plugin.md` in `codee-skills`.

A workspace has two kinds of `AGENTS.md`:

- **The root `AGENTS.md`** holds the rules of every package, from the blocks under "The root AGENTS.md".
- **`packages/<name>/AGENTS.md`** holds one package's own rules and its "Plugin Contract", with paths written from the package's folder.

## The root AGENTS.md

Open the file by saying what the repository is:

```markdown
The repository holds the plugin's packages, each in a folder of its own under `packages/`, in one Yarn workspace. The rules below apply to every package. Each package adds its own in its `AGENTS.md`: [packages/<name>/AGENTS.md](packages/<name>/AGENTS.md) for `<package name>`.

It is a plugin, not an application: it runs only inside a Medusa project that installs it, and what each package exports is a public contract other projects build on.
```

### Always

```markdown
- **MUST read the `AGENTS.md` of every package the task changes** before changing code in it.
- **MUST, on a Medusa version bump,** read the GitHub release page of every release in the range, move every `@medusajs/*` dev and peer dependency of every package to the new version together, run the gate and the linked project's tests, and prune the lessons per `codee-lessons`, "Pruning".
- **MUST let the user's `yarn dev` carry a change to a linked project.** Do not run `yarn build` while it runs: a build removes `.medusa/server`, and with it the link `yarn dev` makes to the Admin source, until `yarn dev` starts again. To refresh the declarations the project typechecks against, run in the package's folder `npx tsc -p tsconfig.json --emitDeclarationOnly`, then `yalc publish --push --no-scripts`.
```

### Dependencies

```markdown
## Dependencies

What a package exports and how it is versioned is its public contract, in its `AGENTS.md`.

- **Medusa packages** are `devDependencies` at the installed version and `peerDependencies` from that version within 2.x, `^<version>`, so a project on a later 2.x release installs without peer warnings. Declare nothing Medusa or the dashboard already brings with yarn, such as `@tanstack/react-query`, `react-router-dom` or `@medusajs/js-sdk`.
- **The Admin is a browser bundle loaded by the project.** It imports only types from backend code; a value import pulls Node code into it.
- **yarn only.** A pnpm command here moves the dependencies aside into `node_modules/.ignored`.
```

### Ask First

```markdown
- **Before committing, merging or creating a branch.** Commit only when the user explicitly asks for it.
- **Before adding a remote, pushing, opening a PR, or merging the release PR.** The merge of the release PR publishes to npm (SDLC.md, "Release"); only the maintainer merges it. Nothing is published by hand but the first version's placeholder, which the user publishes.
- **Before adding a dependency** of any kind. Check what Medusa and the dashboard already ship.
- **Before changing the public contract** in a way that is not additive.
```

### Never

```markdown
- **Never run `yarn install`, `yarn dev`, `medusa develop`, or another long-running or dependency-install command**, here or in a linked project. The user runs them; tell them what to run and what to check.
- **Never create or run migrations.** Schema belongs to the user, the test module's included: its migrations come from the user's `yarn test:db:generate`.
- **Never import from a project.** A project depends on the plugin, not the other way round.
```

### Validation Commands

```markdown
Run them at the root. Each runs the script of the same name in every package that has it.

| Check | Command |
|------|---------|
| Lint | `yarn lint` |
| Typecheck | `yarn typecheck` |
| Admin typecheck | `yarn typecheck:admin` |
| Format | `yarn format:check` |
| Unit tests | `yarn test:unit` |
| Build | `yarn build` |
| Tarball holds the build | `yarn pack:check`, after `yarn build` |

- HTTP and workflow integration tests run in the package's folder, manually, when a step's verification asks for them, and the user runs them. The agent runs none of `yarn test:db:up`, `yarn test:integration:http`, `:modules`, `yarn test:db:down` or `yarn test:db:generate`. It names in its report the test files the step needs and the commands. Unit tests stay the agent's routine check. How to run and extend them is in [CONTRIBUTING.md](CONTRIBUTING.md#testing-<package>).
```

## packages/<name>/AGENTS.md

Open the file by naming the package and pointing at the root:

```markdown
The rules of `<package name>`, in `packages/<name>/`. The [root AGENTS.md](../../AGENTS.md) holds the repository's rules, which apply here too. This file adds the package's own. Paths below are written from `packages/<name>/`.
```

### Plugin Contract

```markdown
## Plugin Contract

- **The public contract** is <the config types, what the package root and its subpaths export, the shapes of the Admin and store routes, the inputs and outputs of the exported workflows, and the events>. From 1.0 an additive change is a minor version and anything else is breaking: a major version, stated in its changeset and its commit message. Below 1.0 a breaking change is a minor, which its changeset and commit message call breaking; anything else is a patch.
- **Until the first release to npm the contract changes freely.** No project depends on a published version yet, so a change to the contract keeps no compatibility bridge and is not marked breaking. The rule above applies from the first published version on.
```

## CODE_REVIEW.md

A plugin without one starts from `agents-templates/code-review.md` in `codee-skills`. Under its repository-specific checks:

```markdown
- **A breaking change to the public contract** without the changeset the package's "Plugin Contract" asks for - a major from 1.0, a minor called breaking below it - and the note in the commit message - blocker.
- **A dependency Medusa or the dashboard already brings**, declared again - major.
- **A migration file in the diff - blocker.** There are two exceptions. The first is a test module's migrations under `packages/<name>/integration-tests/modules/`, generated by the user with `yarn test:db:generate` and committed with their `.snapshot-*.json`. The second is a plugin module's migrations under `packages/<name>/src/modules/*/migrations/`, generated by the user with `medusa plugin:db:generate` and committed with their `.snapshot-*.json`.
```
