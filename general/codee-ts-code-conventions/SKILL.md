---
name: codee-ts-code-conventions
description: TypeScript code conventions for comments, JSDoc, the names of functions and files, and where plain code goes. Use when writing or reviewing TypeScript code, naming a function or a file, or deciding where a helper or a folder goes. Leave mechanical formatting to the project's formatter and linter.
---

# TypeScript Code Conventions

Apply semantic conventions that formatters and linters cannot reliably enforce.
Follow the project's Prettier, ESLint, or equivalent configuration for mechanical
formatting.

## References

This file holds comments, JSDoc and identifier names. Load a reference before
the work it covers:

- **Naming a function, a symbol or a file?** MUST load
  `references/function-and-file-names.md` first: the verb table, file names, the
  verbs not used, and how to propose a new verb.
- **Creating a file or a folder, or deciding where a helper goes?** MUST load
  `references/code-layout.md` first: folders by domain, folder roles, the
  narrowest owner, when a helper leaves its unit, pure functions.
- **Reviewing or planning where files sit** - a code review, a spec step that
  creates or moves files, a restructuring? MUST load `references/code-layout.md`
  and run its Layout check on each file, never a choice of its rules.

A framework skill may narrow both for its own units; it lists only the
difference and links here.

## Comments

### When to comment

Document every named function and class method with JSDoc, including private
helpers, one-line functions, accessors, and constructors. Inline anonymous
callbacks do not require JSDoc.

State the function or method's purpose concisely. Add implementation comments
only when the why is non-obvious: a hidden constraint, subtle invariant,
external-system quirk, or workaround for a specific bug. Prefer identifiers
that make the implementation self-explanatory.

A comment states how the code behaves now. Leave out history ("changed from 2
to 3"), dates, measurements and the names of callers: they go stale while the
code stays the same, and nothing flags them. Measurements and decisions belong
in specs or commit messages; callers are found with search.

### Wording

MUST load `codee-writing-style` before writing or editing a comment or JSDoc. It
says how the sentences and the words read. This skill says when to comment and
in which format, and wins where the two differ, such as on the ` - ` after the
name of an `@param`.

### Format

| Situation | Format |
|-----------|--------|
| Single-line note | `// note` |
| Multi-line block | `/** */` |
| Multi-line type-field annotation | `/** */` inside the type body |
| Function or method documentation | Multi-line `/** */` block |

Do not use consecutive `//` lines as a substitute for a documentation block.
Do not collapse function or method JSDoc to a single-line `/** ... */` block.

### Characters

Use plain ASCII in comments and JSDoc.

Do not use:

- Unicode arrows such as `→`, `←`, or `⇒`
- Unicode dashes such as `–` or `—`
- Other decorative Unicode symbols

Prefer words such as "to", "from", "returns", and "depends on".

### JSDoc

When a documented function or method declares parameters, include an `@param`
tag for every parameter in signature order. This is required even when the
parameter name and type already make its purpose clear.

Use the remaining JSDoc tags when they add information that is not already clear
from the signature:

- `@param name - description` for every declared parameter
- `@returns description` when the result's shape or semantics need explanation
- `@throws` for non-obvious error conditions
- `@example` for non-trivial usage

## Identifier names

Use descriptive names that state what a value represents. Avoid unexplained
abbreviations and single-letter identifiers.

Name callback parameters after the represented value:

```ts
// Wrong
items.filter((a) => a.active)
addresses.map((a) => a.id)

// Correct
items.filter((item) => item.active)
addresses.map((address) => address.id)
```

Apply this rule to `map`, `filter`, `find`, `reduce`, `forEach`, `sort`, and
other higher-order functions.

Name a React component's props type `<Component>Props` - `ReviewCardProps` for
`ReviewCard` - even when it is local to the file. A file with several bare
`Props` types cannot be searched, and the name says whose props they are.

An Astro component keeps the name `Props`, as `interface Props` or `type Props`
in its frontmatter: Astro types `Astro.props`, and the props a caller passes,
by that name alone. The file's name already says whose props they are.

## Related Skills

| When you are also... | Load |
|----------------------|------|
| Writing or reviewing Medusa TypeScript code | `codee-medusa-backend-conventions` |
| Writing user-facing strings | `codee-ui-copy` |
