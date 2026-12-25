# Changesets

A changeset is the release note a host developer reads before upgrading. The release PR (`chore: release`) shows it as the next section of each named package's `CHANGELOG.md`. The merge of that PR makes the section the body of the package's GitHub release, or the text built from it in a repository with `tools/release-notes/` ([The text of the GitHub release](#the-text-of-the-github-release)), and `yarn pr:create` uses its first paragraph as the PR summary when there is no PR description. Write it for all three. When a changeset is owed and which bump it takes is `references/sdlc.md`.

## Shape

```markdown
---
"@<scope>/<package>": minor
---

<One sentence: what a host can now do, or what changed for them.>

**Behaviour changes - read before upgrading**
- <What behaves differently, and the exact change to make, with code.>

**Fixes**
- <What was wrong, as the host saw it.>

**Features**
- <What is new: the option, export, route or screen, by its public name.>
```

- The front matter names each package the change reaches, each with its own bump. A change to two packages that a host meets differently gets one changeset per package, each written for that package's reader.
- The first paragraph is one sentence on one line and stands alone: the PR summary and the changelog's lead line.
- Use only the groups that apply, in this order. A small change is the first sentence alone.
- A change that asks something of the host goes under **Behaviour changes** with the code to write. The changelog is the one place a host reads it: the README holds no upgrade notes.
- Name what the host meets: config keys, exports, routes, events, Admin labels in bold. Leave out internal files, functions, tables the host never touches, spec names and client names.
- Say what happens, in the present tense: "The subscribers are opt-in", not "Made the subscribers opt-in".

## How it renders

`@changesets/changelog-github` turns each changeset into one bullet under its bump's heading (`### Minor Changes`, `### Patch Changes`):

```markdown
- [#12](https://github.com/<owner>/<repo>/pull/12) [`a1b2c3d`](https://github.com/<owner>/<repo>/commit/a1b2c3d) Thanks [@login](https://github.com/login)! - <the first line>

  <every later line, indented under the bullet>
```

- Only the first line follows the links; keep the lead sentence on it.
- The rest stays inside the bullet. Bold labels and nested bullets render there, a heading does not read as one, so the groups are bold labels, as in the shape above.
- `#123` and `@login` in the text become links, inside a code span too: `` `photo #1.jpg` `` renders as a broken span with a link to issue 1. In an example, such as a file name, never put a digit right after `#`: write `#A`, not `#1`.
- The links come from the commit that added the changeset, looked up on GitHub when the release PR is built; a commit merged through a PR links that PR. A line `pr: 12`, `commit: <sha>` or `author: <login>` of its own overrides the lookup.

## The text of the GitHub release

A changelog section lists every change in full, so a host cannot see at a glance what an upgrade asks for. A repository with `tools/release-notes/` builds the text of the GitHub release from the same changesets. The release PR shows that text in a comment, its merge approves it, and the release workflow writes it to the release after the publish. Nobody writes a release's text by hand. `SDLC.md`, "Release", of that repository is the authority on the groups.

There, a changeset has these groups besides the ones in [Shape](#shape). Each is a bold label on a line of its own:

| Label | What it has | Where it shows in the GitHub release |
| --- | --- | --- |
| `**Summary**` | One or two sentences on the release as a whole | At the top, with no heading |
| `**Run migrations**` | The command | **Run migrations** |
| `**Breaking: <title>**` | A change that asks something of a host: a quote that starts with "Affects" and says whom, then what to do, with the code before and after | **Highlights**, first, marked as breaking |
| `**Highlight: <title>**` | A change a host notices, with code where there is code to write | **Highlights** |
| `**Other changes**` | One line per change | **Other changes** |
| `**Details**` | The rest of a highlight, such as each new option | Only in the changelog |

```markdown
An invalid config stops Medusa's start.

**Breaking: An invalid config stops Medusa**

> Affects projects whose config breaks a rule.

Medusa no longer starts with an invalid config. The log names the part to fix.

**Behaviour changes - read before upgrading**
- <Every change to make, in full.>
```

- **Write the groups in this order**: Summary, Run migrations, Breaking, Highlight, Behaviour changes, Features, Fixes, Other changes, Details.
- **Behaviour changes** stays the full list, which only the changelog shows. Give it a **Breaking** group that introduces it. Without one, the release lists the changeset's first sentence with a link to the changelog.
- **Features**, **Fixes** and **Other changes** have one line per change, as the release takes the first line of each bullet. Nested bullets stay in the changelog.
- **A change is in a highlight or in Features**, not in both. Its details go to **Details**.
- **A group of one-line changes left empty** takes the changeset's first sentence. A changeset with no such group and no highlight is listed under **Other changes**.
- **Only the labels above and in Shape are allowed.** Any other bold label on a line of its own fails the `version` job, so a typo never loses a text.

In a repository without `tools/release-notes/`, use only the groups in [Shape](#shape).

## Changesets that wait for a release

Changesets pile up between releases, one per user-facing change, and are not merged before one. Each entry of the changelog keeps the link to its own PR, so each PR leaves every waiting changeset correct:

- **One subject per PR.** A PR has one subject for a host developer, so its changeset has one too. A rename of public names goes in a PR of its own, apart from a new feature.
- **A waiting changeset stays true.** When a PR changes something a waiting changeset describes, the PR corrects that changeset too. Before the PR opens, search `.changeset/` for every public name it renames or removes.
- **The next step of an unreleased feature** goes into the feature's own changeset, not into a new one. The reader meets the feature once, as it is released, and no name or option that came and went on the way.
- **A changeset with Behaviour changes** is at least a `minor`. A `patch` asks nothing of a host.
- **A feature released in steps says what is missing**, such as a part the Admin does not show yet.

## The first release

Its reader has seen none of the steps, so the waiting changesets are merged into one before the release PR is merged. Read them all, drop what a later one undid or replaced, group the rest by what the host meets, and commit the new changeset with the deletion of the others.

That one changeset introduces the plugin, and it becomes the first GitHub release:

- The first line says what the plugin is and what a host gets from it.
- **Features**, grouped by area in nested bullets, reads like the README's Features list, at more detail.
- **Getting started** - the install command, the `plugins` entry and the smallest config - in a few lines, ending with a link to the README.
- **Documentation** - a link to each `docs/` page, by its title.

In a repository with `tools/release-notes/`, **Getting started** and **Documentation** are not groups it knows. Write them as `**Highlight: Getting started**` and `**Highlight: Documentation**`.

It is a `minor` from `0.0.x`, so the first version is `0.1.0`; no **Behaviour changes** or **Fixes**.

## A package under a new name

A published name cannot change, so a renamed plugin is a new package (`codee-medusa-plugin-docs`, `references/listing.md`, "Name"), released from the same repository:

- **Its first version** comes the way any first version does: `package.json` goes back to `0.0.1`, the placeholder published by hand, and one `minor` changeset releases `0.1.0`. The changeset opens with **Moving from `<old name>`**, or `**Breaking: Moving from <old name>**` in a repository with `tools/release-notes/`: the package to uninstall and install, the imports and the `resolve` to rename, and what does not change (data, tables, routes, config keys). The README carries the same under `## Moving from <old name>` until the next release that asks something of the host.
- **The old entries in `CHANGELOG.md`** go under `## Published as <old name>`, below every release of the new name, and their version headings name the old package: `` ### `<old name>@0.1.0` ``. Changesets inserts a release before the first heading that starts with a version, and the release action takes a version's notes from the heading that is exactly that version. An old `### 0.1.0` puts the new release inside the old section, and the old notes into the new GitHub release.
- **The old tags** stay as they are. The release tags each version with the package's name, `<new name>@<version>`, so no old tag collides with a new one, and the old changelog still links to them. `SDLC.md`, "Earlier tags", says which name they belong to.
- **The old package** is deprecated with `npm deprecate <old name> "Moved to <new name>"` once the new version is on npm.
