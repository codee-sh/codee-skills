# Function and File Names

What a function, a file and a symbol are called. The rules hold in any TypeScript project; a framework skill may narrow them for its own units - a workflow step, a route - and then states only the difference, linking here. The names of variables, callback parameters and props types are in `SKILL.md`, "Identifier names".

## Contents

- [Files](#files)
- [Verbs](#verbs)
- [Choosing between close verbs](#choosing-between-close-verbs)
- [Verbs not used](#verbs-not-used)
- [Extending the table](#extending-the-table)
- [Other names](#other-names)

## Files

- **A file is named after its export, in kebab-case.** `validate-order-lines.ts` exports `validateOrderLines`; a component file exports the PascalCase component of the same name. A reader who sees the symbol finds the file, and the other way round.
- **A file holds one subject:** one named function, its export. A helper it calls by name has a file of its own beside it (see `code-layout.md`, "When a helper leaves its unit"). A pair that writes and reads one format, with the constant they share, is one subject - `formatErrors` and `parseErrors` in `errors.ts` - as splitting them would put the format in two places. So are functions that call each other, in a file named after the one called from outside, as two files would import each other.
- **Constants and types go by their scope** (see `code-layout.md`): the domain's to a file of its folder's `constants/` and `types/`, named after the subject it holds (`types/link-policy.ts`), a unit's own to the unit's file. A table that holds components or functions - a data table's `columns`, a toolbar's controls, a registry of definitions - keeps a file named after it.
- **No file is named after a kind of code:** `helpers.ts`, `utils.ts`, `string.ts`, `misc.ts`, `types.ts` or `constants.ts` collect what has nothing in common but its kind, and each grows without a limit. Each function goes to a file of its own. The domain's `types/` and `constants/` folders are the one exception, as each holds one kind of declaration of one domain, a file per subject.

## Verbs

A function's name starts with a verb from this table, its subject after it: `listOpenOrders`, not `openOrdersList`. The table binds every function - an export, a private helper in the file - and every file name.

| Verb | Does | Returns | Example |
| --- | --- | --- | --- |
| `get-` | takes one thing that must exist, by its key | the thing; throws when it is missing | `getSetting(settings, key)` |
| `retrieve-` | in the code that holds the data - a module service, a provider - reads one record from its store by id or key | the record; throws when it is missing | `retrieveActiveVersion(id)` |
| `fetch-` | in technical code - a client, an adapter - and in the framework's units that call it, reads from outside the app: a foreign API, a foreign database, a file | what it read; throws an error its caller can act on | `fetchProduct(client, id)` |
| `list-` | gathers every item of what it was given that fits a rule | a list, empty when none fits | `listActiveUsers(users)` |
| `count-` | counts the items of what it was given that fit a rule | a number | `countFormErrors(errors)` |
| `find-` | searches for one item, or for the problems of a value | the item or `undefined`; the problems, empty when none | `findUserByEmail(users, email)`, `findFormErrors(values)` |
| `describe-` | reads a definition as it is, judging nothing | a plain description of it | `describeSchema(schema)` |
| `validate-` | checks its input against rules | nothing, or what it matched; throws at the first violation, or returns the verdict when the caller records failures instead of stopping. A check that also warns throws at an error and returns its warnings, empty when none | `validateOrderLines(lines)` |
| `prepare-` | shapes its input into what a known consumer reads next; holds no check of its own, and runs the `validate-` helpers of its domain | the shaped value | `prepareInvoice(order, customer)` |
| `build-` | builds a new object from a description | the object | `buildQuery(filters)` |
| `map-` | copies a list or a tree with each item turned by a function the caller gives | the copy | `mapTree(tree, mapNode)` |
| `pick-` | copies a value keeping only the keys or items it is told to keep | the copy | `pickKeys(row, keys)` |
| `omit-` | copies a value leaving out the keys or items it is told to leave out | the copy | `omitKeys(row, keys)` |
| `add-` | puts an item into a collection, or a rule onto a schema, that its caller holds in memory - or finds the item already there | the entry it added or found, or the value it extended | `addCall(calls, key, open)`, `addFieldRules(schema, fields)` |
| `push-` | puts an item into a list, a map or an object its caller holds in memory | nothing | `pushRow(calls, key, row)`, `pushError(errors, path, message)` |
| `apply-` | writes a value into an object with a state of its own that its caller holds, such as an editor or a form, through that object's API | nothing | `applyMarkdown(editor, markdown, features, tag)` |
| `split-` | divides one value into named parts | the parts | `splitAddress(address)` |
| `format-` / `parse-` | turns a value into text / text back into the value; a pair is the reverse of each other | the text / the value | `formatPrice(amount)`, `parsePrice(text)` |
| `translate-` | puts the text of the reader's language in place of each translation key a value holds | the text, or the copy with its texts | `translateMenu(menu, t)` |
| `normalize-` | brings a value to its canonical form | a value of the same kind | `normalizeEmail(email)` |
| `sanitize-` | makes a value safe to output, dropping what is unsafe | the safe value, or a fallback | `sanitizeHtml(html)` |
| `escape-` | encodes the characters a target format gives a meaning to, so a text shows as written | the encoded text | `escapeHtml(text)` |
| `report-` | hands a finding to the handler its caller gave, or to the log when there is none | nothing | `reportUnknownNode(node, reason, context)` |
| `render-` | in a component, or for one, draws a part of its output | elements of the UI framework, or nothing to draw | `renderSelectOptions(options)` |
| `register-` | adds a handler, a listener or an extension to an object with a state of its own, such as an editor or a registry | the function that removes it, or nothing when it stays for good | `registerPasteHandler(editor, onPaste)` |
| `upload-` | in technical code, sends a file outside the app, itself or through a function its caller gives | what the other side answered, or the value with the stored files in place | `uploadChosenFiles(values, upload)` |
| `wait-` | in technical code, holds its caller until a state outside the code is reached, such as a page's fonts loaded and its images decoded, and changes nothing | nothing; throws when a wait with a limit runs out | `waitForPageAssets(page)` |
| `restore-` | puts back a state its caller saved before, such as a selection or a scroll position | nothing | `restoreSelection(saved)` |
| `open-` / `close-` | in a component or a hook, shows / hides a part of the UI, such as a popover, a modal or a full screen view | nothing | `openPopover()`, `closeFullScreen()` |
| `toggle-` | in a component or a hook, switches a part of the UI or a flag of its state to the other of its two states | nothing | `toggleFullScreen()` |
| `set-` | in a component or a hook, replaces a value of the UI's state with the one it is given, as a React state setter does | nothing | `setMarkdown(markdown)` |
| `handle-` | in a component, runs when an event happens; the component passes it to an `on…` prop | nothing | `handleChange(event)` |
| `throw-` | raises an error, for a callback that must never return normally | never returns | `throwEditorError(error)` |
| `is-` / `has-` / `matches-` | answers a yes-or-no question about its input | a boolean | `isEmpty(value)`, `hasDiscount(order)`, `matchesPattern(name, pattern)` |
| `define-` | types a config or a registration where it is written, or declares one to a package from its user's config | its input, unchanged, or nothing when it registers | `defineConfig(config)`, `defineOptionsHook(name, hook)` |

**A name the framework gives keeps the framework's word.** A method that implements a framework's interface or mirrors its providers - `upload`, `delete`, `list` on a media provider - and a method the framework generates, such as `listAndCountProducts` of a module service, keep the framework's name. The table names the project's own functions.

**A name a package's user writes in their config is declarative.** A package exports some functions for its users to write inside their own config, and the user reads each one as part of that config, not as a call:

- A function written as an item of a list, a spread or the value of a key is named after what it returns, with no verb: `features: [BoldFeature(), HeadingFeature({ levels })]`, `...collectionColumns()`, `label: translationKey("pages.title")`. The shapes of established packages, such as a CMS's feature factories, are taken as they are.
- A function the user calls once, at the top of a file, to declare something to the package takes `define-`, even when it registers what it is given and returns nothing: `defineOptionsHook("products", useProductOptions)`. The user knows `define…` from the framework's own config.

The package's own code, internal and exported for code rather than config, follows the table.

## Choosing between close verbs

- **`get-`, `retrieve-` or `fetch-`:** by where the record comes from and which layer the code is in. `retrieve-` is the data layer's own read - a module service, a provider - as the framework's generated methods name it; `fetch-` reads from outside the app; `get-` takes one thing everywhere else - a workflow step, a plain function, an accessor. A step that reads one record is `get-`, even when the service it calls says `retrieve`.
- **`get-` or `find-`:** `get-` when the thing must exist and its absence is an error; `find-` when coming back empty is a normal answer.
- **`list-` or `find-`:** `list-` returns every item that fits; `find-` the first one, or the problems.
- **`list-` or `count-`:** `count-` when the caller needs the number alone; a caller that reads the items too takes `list-` and its length.
- **`validate-` or `prepare-`:** `validate-` judges and changes nothing; `prepare-` shapes and judges nothing itself. A function that does both is a `prepare-` that calls a `validate-`. A `validate-` that warns returns its warnings, and the `prepare-` that calls it gathers them.
- **`prepare-` or `build-`:** `prepare-` readies input for a known next consumer - the registry a server reads, the rows a write makes; `build-` produces an object that stands on its own - a schema, a query, a message.
- **`build-` or `map-`:** `map-` keeps the shape of its input and turns each item; `build-` makes a shape of its own.
- **`pick-` or `map-`:** `pick-` keeps items as they are and drops the rest; `map-` turns each one.
- **`pick-` or `omit-`:** by what the caller names. `pick-` gets what to keep, `omit-` what to leave out. A function that drops the items failing a rule is a `pick-` named after what stays: `pickFilledValues`, not `omitEmptyValues`.
- **`add-` or `push-`:** both extend what the caller holds; `add-` returns something - the entry, or the extended value - and `push-` returns nothing.
- **`apply-` or `push-` / `add-`:** `push-` and `add-` extend a plain collection in memory; `apply-` changes an object that keeps its own state and is changed only through its API, such as a rich text editor's document or a form's values. A function that only reads such an object takes the verb of what it returns, such as `format-` for its content as text.
- **`set-` or `apply-`:** `set-` replaces a value of the state a component or a hook keeps, such as a `useState` value; `apply-` writes into an object with a state of its own through that object's API, such as an editor's document.
- **`handle-` or `on…`:** `on…` is no verb of the table: it names a prop a component takes, such as `onChange`. The function the component passes to it is a `handle-`: `<Input onChange={handleChange} />`. A function of the component's own named `on…` is renamed.
- **`wait-` or `prepare-`:** `prepare-` shapes a value its caller reads next. `wait-` changes nothing and returns once something outside the code is ready, such as a page in a browser. A function that also changes that thing, such as scrolling the page first, is a `prepare-`.
- **`add-` / `push-` or `build-`:** `add-` and `push-` extend what their caller already holds - a list of calls being gathered, a schema being refined; `build-` starts from nothing. Both touch memory only: a function that writes to a database or a file is no plain function.
- **`translate-` or `format-`:** `translate-` looks a text up by its key in the reader's language; `format-` writes a value as text by a rule, such as a date or a price, even when the rule depends on the language.
- **`render-` or `build-`:** `render-` returns elements the UI framework draws; `build-` returns data, such as a render tree or an element's props. A part with a state or props of its own is a component, not a `render-` function.
- **`register-`, `add-` or `define-`:** `register-` connects code that runs later, when the object calls it; `add-` and `push-` put a value into a plain collection; `define-` types a registration where it is written, or declares one from a package user's config, as "A name a package's user writes in their config is declarative" says.
- **`escape-`, `sanitize-` or `format-`:** `escape-` keeps every character and encodes the ones the target format reads as markup, so `<b>` shows as text; `sanitize-` drops or replaces what is unsafe; `format-` turns a value of another kind into text.
- **`get-` never names a computation:** `formatFullName(user)`, not `getFullName(user)`; `get-` takes, it does not work anything out.

## Verbs not used

Each is a synonym of a verb above, and where both are in play they drift until they name the same job under different words.

| Instead of | Use |
| --- | --- |
| `check-`, `verify-`, `assert-`, `ensure-` | `validate-` |
| `resolve-` | `prepare-`, or `validate-` when it checks and returns what it matched |
| `to-`, `convert-` | `build-`, `format-` or `normalize-`, by what it returns |
| `place-` | `map-` |
| `load-`, `collect-`, `gather-` | `get-` or `list-`, or `push-` when it fills what its caller holds |
| `select-` | `pick-`, or `push-` when it fills a selection its caller holds (`add-` when it also returns the entry) |
| `read-` | `describe-`, or `parse-` when it reads text |
| `walk-`, `visit-`, `traverse-` | the verb of what the walk does: `validate-`, `list-`, `map-` |
| `fetch-`, `retrieve-` in a plain function | neither: a plain function does no I/O (see `code-layout.md`); it takes what technical code fetched or a step read |
| `create-`, `update-`, `delete-`, `save-` | a plain function writes nothing; `build-` when it builds a new object |

## Extending the table

A verb outside the table is not used on its own judgement, even when it reads better. Propose it to the user with what it does, what it returns and an example, and ask; until it is accepted, take the nearest verb of the table. An accepted verb is added to this table, in the skills repository, so every project reads it - a project never keeps a list of its own.

## Other names

- **A name does not repeat its package or its folder.** Inside a `billing` package, `formatInvoice`, not `formatBillingInvoice`; the import path already says it. A consumer whose own name clashes renames it on import (`import { Config as BillingConfig }`); the package does not add a prefix for it. Three cases keep a longer name:
  - a name in a namespace the framework holds for the whole app, such as a workflow's id, and the export named after it - the framework skill names these;
  - a name the framework generates, such as a service method built from a model's name;
  - a name that clashes with a global of the platform (`Text` and `Document` in the DOM) or with an export the same code imports (`useTranslation` of `react-i18next`). It takes a noun that says more about its role; the package's name is the last resort.
- **Constants** are `SCREAMING_SNAKE_CASE`; **types, classes and components** `PascalCase`.
