# README

A plugin repository has two READMEs:

- **The package's README**, `packages/<name>/README.md`, is the package's page on npm. Its reader is
  deciding whether to install the plugin, then installing it. Everything after the first working setup
  (guides, option references, recipes) is a page of the package's `docs/` that the README links to
  (`docs-folder.md`). Most of this reference is about it.
- **The root README**, `README.md`, is the repository's front page on GitHub. It says what the
  repository holds and lists its packages ("The root README" below).

Keep the package's README to roughly 150 lines. A README that grows past that is carrying a guide.

## Sections, in this order

Leave out a section that has nothing to say; never reorder.

1. **Title** - `# Medusa <what it is>`, the name a person would say: `# Medusa CMS`,
   `# Medusa notifications`. Under it, the package name in code, then two or three sentences: what the
   plugin does, for Medusa v2, and what a host gets from it. A pre-1.0 plugin says so here in one line.
   A branded product (`listing.md`, "Name") is titled with its brand, `# <Brand>`, the package name
   under it as usual.
2. **Features** - bullets of what is built and released. Nothing planned, nothing behind an unreleased
   flag. One line each, the user's words, not the module's.
3. **Compatibility** - Medusa from `peerDependencies` (`@medusajs/framework`), Node.js from `engines`.
   Copy the values; never state a range the package does not declare.
4. **Installation** - `npm install` and `yarn add` of the package. Peer dependencies the host must add
   itself, and why, in a sentence (Medusa Cloud installs no `devDependencies`, for example).
5. **Basic setup** - the smallest `medusa-config.ts` registration that works, `resolve` and `options`.
   When the plugin owns tables, `npx medusa db:migrate`. When the host must write something before the
   plugin does anything (a config, a model, a subscriber switched on), say so and link the page.
   End with one line sending the reader to the Documentation section.
6. **Documentation** - a list of links to every `docs/` page, in reading order, each with its title.
7. **Exports** - every public entry point from `package.json` `exports`, one bullet each, with what a
   host imports from it. An entry point that is not listed here is not public.
8. **License** - the licence's name, matching `package.json` and `LICENSE`.
9. **Author** - `Codee Team - [https://codee.dev](https://codee.dev)`.

## Skeleton

````markdown
# Medusa <what it is>

`@codee-sh/medusa-plugin-<domain>`

<Two or three sentences: what it does in a Medusa v2 project.>

## Features

- <What a host can do with it.>

## Compatibility

- Medusa: `<from peerDependencies>`
- Node.js: `<from engines>`

## Installation

```bash
npm install @codee-sh/medusa-plugin-<domain>
# or
yarn add @codee-sh/medusa-plugin-<domain>
```

## Basic setup

Register the plugin in `medusa-config.ts`:

```typescript
module.exports = defineConfig({
  plugins: [
    {
      resolve: "@codee-sh/medusa-plugin-<domain>",
      options: {},
    },
  ],
})
```

Then continue with the guides under [Documentation](#documentation).

## Documentation

- [Configuration](./docs/configuration.md)

## Exports

- `@codee-sh/medusa-plugin-<domain>` - <what the root exports>
- `@codee-sh/medusa-plugin-<domain>/workflows` - <workflows and their input types>

## License

MIT

## Author

Codee Team - [https://codee.dev](https://codee.dev)
````

## The root README

A short page that sends a visitor to the right package. It repeats nothing of a package's README: no
installation, no setup, no features.

````markdown
# <Brand, or Medusa <what it is>>

<One or two sentences: what the plugin is, for Medusa v2.> This repository holds its packages.

<A branded product links its docs site: The docs are at [<domain>](https://<domain>).>

## Packages

| Package | What it does |
|---|---|
| [`<package name>`](packages/<name>) | <The package's `description`, shortened.> [npm](https://www.npmjs.com/package/<package name>) |

Each package has its own version, changelog and releases.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to work on the packages, and [SDLC.md](SDLC.md) how a
change is released.

## License

MIT
````

## What stays out of the package's README

- Option references, field-by-field tables, recipes - a `docs/` page.
- Local development and tests - `CONTRIBUTING.md`. The release process - `SDLC.md`.
- Upgrade notes, an `Upgrading` section included - the changeset, which becomes the release's
  `CHANGELOG.md` section and its GitHub release (`codee-medusa-plugin-delivery`,
  `references/changesets.md`).
- Roadmaps and planned features - the specs, or nowhere public.
- The name of any client or project the plugin was built for.
- Badges and screenshots that go stale; one screenshot of the Admin is fine when it is kept current
  under `docs/images/`.
