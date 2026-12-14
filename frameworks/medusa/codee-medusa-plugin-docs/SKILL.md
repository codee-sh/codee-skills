---
name: codee-medusa-plugin-docs
description: What a Medusa plugin says to its users - the README, `docs/`, the package's name, description and keywords, and the GitHub description and topics. Use when they are written or reviewed, an option needs documenting, or a plugin is named, and on "write the README", "add a docs page", "npm keywords". Not for changesets, which is codee-medusa-plugin-delivery, nor for UI text, which is codee-ui-copy.
---

# Medusa Plugin Docs

Every Codee plugin presents itself the same way: a short README that gets someone from "what is this"
to a running plugin, one `docs/` page per topic behind it, and package metadata that npm and Medusa can
find. They live in the package's folder, `packages/<name>/`, as a plugin repository is a workspace. The
root README only lists the packages. This skill holds that shape. How the plugin is released and
published, and the changesets that become its release notes, are `codee-medusa-plugin-delivery`.

## When to use

- A README or a `docs/` page is written, restructured, reviewed or grows past its topic.
- A feature, a config option, an export or a route a host uses needs documenting.
- A plugin is named or renamed, or its `package.json` metadata changes.
- A plugin is about to be published for the first time, or its GitHub repository is created.

## What lives where

| Topic | Reference |
|---|---|
| The package's `README.md`: its sections, their order, what stays out, and the root `README.md` | `references/readme.md` |
| `docs/`: one topic per file, names, links, section layout and headings, the API reference, what stays in Medusa's docs, splitting the README | `references/docs-folder.md` |
| `package.json` name, description, keywords and links; npm, Medusa's directory, GitHub | `references/listing.md` |

## Voice and terms

The prose follows `codee-technical-writing` for its voice and `codee-writing-style` for its sentences. What a plugin's docs add to them:

- **The reader** is a developer adding the plugin to a Medusa project. Write as a colleague who knows
  the plugin well. A page of `docs/user-guide/` is for an editor instead, who uses the Admin and never
  sees the config.
- **The plugin is "the plugin"**, and the app it runs in is "your project". No client or project name
  appears.
- **The product's terms**, one name each: the Admin, the Store API, a collection, a document, a field,
  a block type, a block, an area, a route, a singleton, a draft, a version. An editor is a person who
  edits content in the Admin, and the tool is "the rich text editor".
- **Medusa's terms as Medusa writes them**: module, data model, service, workflow, step, subscriber,
  scheduled job, Query, the File Module.

## Steps

1. **Read what is there**: in `packages/<name>/`, `README.md`, `docs/` and `package.json` (`name`,
   `description`, `keywords`, `exports`, `peerDependencies`, `engines`, `repository`, `homepage`), the
   root `README.md`, and the README of the most recently updated Codee plugin as the working example. Run `git status` and keep what the user changed.
2. **Load only the reference the task needs.** A new option touches `docs-folder.md`, and `readme.md`
   only when it changes the Features list. For any prose you write or edit, load `codee-technical-writing` and `codee-writing-style`, with the voice and terms below.
3. **Write for the plugin's user**, a developer installing it into a Medusa project: the config keys,
   exports, routes, events and Admin screens they meet. Internal file names, spec numbers and the
   name of any client project stay out.
4. **Move before you rewrite.** Text that changes place moves word for word in its own commit, and
   is edited after, so the diff of the move is reviewable.
5. **Check**: every relative link and anchor resolves, each code example matches the current exports
   and config types, every image, video, aside and HTML tag is one `references/docs-folder.md`,
   "Allowed elements", allows, every heading follows its "Headings", and both READMEs still follow
   `references/readme.md`.

## Output format

The edited `README.md`, `docs/*.md` or `package.json` fields, uncommitted, and a
short report: what changed, what moved, and any text the user sets by hand (the GitHub description and
topics).
