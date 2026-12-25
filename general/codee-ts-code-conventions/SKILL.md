---
name: codee-ts-code-conventions
description: TypeScript code conventions for comments, JSDoc, the names of functions and files, how a function's body reads, and where plain code goes. Use when writing or reviewing TypeScript code, making it easier to read, naming a function or a file, or deciding where a helper or a folder goes. Leave mechanical formatting to the project's formatter and linter.
---

# TypeScript Code Conventions

Apply semantic conventions that formatters and linters cannot reliably enforce. Follow the project's Prettier, ESLint, or equivalent configuration for mechanical formatting.

## References

This file holds comments, JSDoc, identifier names, closed sets of values and function bodies, with the check of a function's body at its end. Load a reference before the work it covers:

- **Naming a function, a symbol or a file?** MUST load `references/function-and-file-names.md` first: the verb table, file names, the verbs not used, and how to propose a new verb.
- **Creating a file or a folder, or deciding where a helper goes?** MUST load `references/code-layout.md` first: folders by domain, folder roles, the narrowest owner, when a helper leaves its unit, pure functions.
- **Reviewing or planning where files sit** - a code review, a spec step that creates or moves files, a restructuring? MUST load `references/code-layout.md` and run the check at its end on each file, never a choice of its rules.

A framework skill may narrow both for its own units; it lists only the difference and links here.

## Comments

### When to comment

Document every named function and class method with JSDoc, including private helpers, one-line functions, accessors, and constructors. Inline anonymous callbacks do not require JSDoc.

State the function or method's purpose concisely. Add implementation comments only when the why is non-obvious: a hidden constraint, subtle invariant, external-system quirk, or workaround for a specific bug. Prefer identifiers that make the implementation self-explanatory.

A comment states how the code behaves now. Leave out history ("changed from 2 to 3"), dates, measurements and the names of callers: they go stale while the code stays the same, and nothing flags them. Measurements and decisions belong in specs or commit messages; callers are found with search.

### Wording

MUST load `codee-writing-style` before writing or editing a comment or JSDoc. It says how the sentences and the words read. This skill says when to comment and in which format, and wins where the two differ, such as on the hyphen between spaces (`a - b`) after the name of an `@param`.

### Format

| Situation                        | Format                        |
| -------------------------------- | ----------------------------- |
| Single-line note                 | `// note`                     |
| Multi-line block                 | `/** */`                      |
| Multi-line type-field annotation | `/** */` inside the type body |
| Function or method documentation | Multi-line `/** */` block     |

Do not use consecutive `//` lines as a substitute for a documentation block. Do not collapse function or method JSDoc to a single-line `/** ... */` block.

### Characters

Use plain ASCII in comments and JSDoc.

Do not use:

- Unicode arrows such as `→`, `←`, or `⇒`
- Unicode dashes such as `–` or `—`
- Other decorative Unicode symbols

Prefer words such as "to", "from", "returns", and "depends on".

### JSDoc

When a documented function or method declares parameters, include an `@param` tag for every parameter in signature order. This is required even when the parameter name and type already make its purpose clear.

Use the remaining JSDoc tags when they add information that is not already clear from the signature:

- `@param name - description` for every declared parameter
- `@returns description` when the result's shape or semantics need explanation
- `@throws` for non-obvious error conditions
- `@example` for non-trivial usage

## Identifier names

Use descriptive names that state what a value represents. Avoid unexplained abbreviations and single-letter identifiers.

A generic word is not a name. A variable, a parameter or a field named after a kind of value says nothing of what it holds: `values`, `result`, `data`, `writes`, `items` and `list` are examples, not the whole list. Name it after its content, such as `translations`, `draftChanges` or `translationBatch`. A generic word passes only when the name it belongs to says the rest, as `order.items` does. A key that a framework or an API returns, such as `data` of a query result, keeps its name where it is read, and the value takes a name of its own when it is passed on.

```ts
// Wrong
const writes = pickDraftWrites(snapshot, fields)
const result = buildTranslationWrites({ writes, live })

// Correct
const draftChanges = pickDraftChanges(snapshot, fields)
const translationBatch = buildTranslationBatch({
  translations: draftChanges,
  live,
})
```

Name callback parameters after the represented value:

```ts
// Wrong
items.filter((a) => a.active)
addresses.map((a) => a.id)

// Correct
items.filter((item) => item.active)
addresses.map((address) => address.id)
```

Apply this rule to `map`, `filter`, `find`, `reduce`, `forEach`, `sort`, and other higher-order functions.

Name a React component's props type `<Component>Props` - `ReviewCardProps` for `ReviewCard` - even when it is local to the file. A file with several bare `Props` types cannot be searched, and the name says whose props they are.

An Astro component keeps the name `Props`, as `interface Props` or `type Props` in its frontmatter: Astro types `Astro.props`, and the props a caller passes, by that name alone. The file's name already says whose props they are.

## Closed sets of values

A closed set is a fixed list of values that a field or a parameter takes, such as an order's status or a page's column. Its one source is a TypeScript enum with string values, named in the singular, with its members in upper case.

```ts
export enum OrderStatus {
  PENDING = "pending",
  PAID = "paid",
  CANCELED = "canceled",
}
```

- **Every copy of the set reads the enum.** A type, a schema's choices and a column's choices take it, never a list of its strings: `z.enum(OrderStatus)`, `Object.values(OrderStatus)`.
- **Code takes a value from the enum**, in a comparison, an assignment and a test alike. A string of the set is written in the enum alone.
- **A part of the set is named from the enum**: `OrderStatus.PAID | OrderStatus.CANCELED` or `Exclude<OrderStatus, OrderStatus.CANCELED>`, never a union of strings.
- **A parameter that holds a value of the set has the enum's type**, not `string` or `unknown`, so a typo fails the typecheck. A value read from outside, such as a request, is checked against `Object.values(...)` before it gets that type.
- **A type that an outside caller fills in takes the enum's texts**, written `` `${OrderStatus}` ``: a package's config or the options of its public function. The caller then writes `"paid"` or `OrderStatus.PAID`, with no import needed, and a typo still fails the typecheck. Everything inside keeps the enum. The one place that reads the caller's value converts it, with `as OrderStatus` when the type has already checked it.
- **The enum is the domain's.** It goes to `constants/`, in the lowest layer that every code using it may import. See `references/code-layout.md`.

```ts
// Wrong
type Order = { status: "pending" | "paid" | "canceled" }
const isPaid = (order: { status?: unknown }) => order.status === "paid"

// Correct
type Order = { status: OrderStatus }
const isPaid = (order: { status?: OrderStatus }) =>
  order.status === OrderStatus.PAID

// Correct, for a type the users of a package fill in
type OrderConfig = { initialStatus: `${OrderStatus}` }
```

An intersection or an `Extract` of such a type with the enum itself gives `never`. Use `Omit` for the first, and the texts of the member, `` `${OrderStatus.PAID}` ``, for the second.

A string enum is nominal. A caller that passed `"paid"` must pass `OrderStatus.PAID` instead. When the set is part of a public contract, turning its union into an enum is a breaking change, and the change says so. A type that a caller reads breaks the other way: once it holds the texts, a variable of the enum's type refuses the value.

## Function bodies

A body reads from top to bottom, one decision or one computation at a time. The rules hold for every function, a framework's units included.

- **One body does one job.** A body that reads, then builds, then logs calls a named helper for each part, and itself only says in which order they run.
- **Compute first, then build.** An object, an array or a call's arguments take values that are ready. Work that takes more than one short expression gets a constant or a named helper above it:

  ```ts
  // Wrong
  const order = {
    ...row,
    lines: listLines(row).map(({ id, sku, quantity }) => ({
      id,
      sku,
      quantity,
    })),
    ...buildTotals(row),
  }

  // Correct
  const lines = listLineSummaries(row)
  const totals = buildTotals(row)
  const order = { ...row, lines, ...totals }
  ```

  A short callback that reads at a glance may stay: `ids: rows.map(({ id }) => id)`.

- **An optional key is added by an `if`,** not by a spread of a condition:

  ```ts
  // Wrong
  const filters = { ...query, ...(status ? { status } : {}) }

  // Correct
  const filters = { ...query }

  if (status) {
    filters.status = status
  }
  ```

- **One decision is made in one place.** The same condition is not checked again further down, and a value is not set by one condition and extended by another. Both become one helper that returns the whole value. An object's optional keys, as above, are the exception:

  ```ts
  // Wrong
  const fields = selection ? listSelectedFields(selection) : ["*"]

  if (withLines && !selection) {
    fields.push("lines.*")
  }

  // Correct
  const fields = selection
    ? listSelectedFields(selection)
    : listAllFields(withLines)
  ```

- **No condition inside a condition.** A nested ternary becomes a helper with early returns.
- **A condition of more than one part gets a name.** A `filter`, `some` or `find` whose test does not read at a glance calls an `is-` or `has-` helper:

  ```ts
  // Wrong
  const lateOrders = orders.filter(
    (order) =>
      !order.shipped_at &&
      !holidays.some((day) => day.country === order.country && day.date === today)
  )

  // Correct
  const lateOrders = orders.filter(
    (order) => !order.shipped_at && !isHoliday(holidays, order.country, today)
  )
  ```

  When the callback also builds the items, a plain loop is clearer.

- **Nothing that can throw is called inside a literal or a computed key.** It gets a line of its own.
- **A callback of `map`, `filter` or `flatMap` has no second chain in it.** The inner chain becomes a named helper.

Where a helper goes is in `references/code-layout.md`, "When a helper leaves its unit".

## Check

Run it on every function you write or a review touches, one at a time, with its private helpers and its callbacks. Questions 1 to 7 check the rules of [Function bodies](#function-bodies), in their order, question 8 checks [Identifier names](#identifier-names), and question 9 checks [Closed sets of values](#closed-sets-of-values). A review reports each "no" as a finding, with the line and what a reader has to work out there.

1. **Job.** Does the body do one job, with a named helper for each part of it?
2. **Values.** Is every value that takes more than one short expression computed and named before it goes into an object, an array or a call?
3. **Decisions.** Is each decision made once, and each value set in one place, an object's optional keys apart?
4. **Optional keys.** Is each added by an `if`, with no spread of a condition?
5. **Conditions.** Is there no condition inside a condition, and does each one that does not read at a glance have a name?
6. **Errors.** Is everything that can throw on a line of its own?
7. **Chains.** Is there no second chain inside a callback?
8. **Names.** Does each variable, parameter and field say what it contains, with no generic word in place of a name?
9. **Sets.** Does each value of a closed set come from its enum, and does each set have one? Does a type that an outside caller fills in take the enum's texts?

The length of a file is no answer to any of them: JSDoc and named helpers make a file longer and its bodies shorter.

## Related Skills

| When you are also... | Load |
| --- | --- |
| Writing or reviewing Medusa TypeScript code | `codee-medusa-backend-conventions` |
| Writing user-facing strings | `codee-ui-copy` |
