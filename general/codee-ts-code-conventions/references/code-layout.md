# Code Layout

Where plain code goes: the folders, what each holds, and when a helper leaves the code that uses it.
The rules hold in any TypeScript project. A framework skill names the folder of each role and adds the
cases its framework brings; it does not restate these rules.

## Contents

- [Folders by domain](#folders-by-domain)
- [Folder roles](#folder-roles)
- [The narrowest owner](#the-narrowest-owner)
- [When a helper leaves its unit](#when-a-helper-leaves-its-unit)
- [Plain functions are pure](#plain-functions-are-pure)
- [Calls to the outside](#calls-to-the-outside)
- [Code that predates these rules](#code-that-predates-these-rules)
- [Layout check](#layout-check)

## Folders by domain

- **Group by what the code is about, never by its kind.** `orders/`, `pricing/`, `media/` - not
  `checks/`, `builders/`, `helpers/` or a top-level `types/`. A reader looking for how an order is
  priced opens one folder instead of guessing which kind of work answers the question. Inside a domain,
  `types/` and `constants/` are the two folders named after a kind of declaration, as below.
- **Constants and types have two scopes: the domain and the unit.** Ask what a declaration belongs to,
  never how many files read it today, so it has its place from the start and a second reader moves
  nothing.
  - **The domain's** go to the domain folder's `constants/` and `types/`: a table of values, a limit,
    a message, a flag of a format, the shape of the data the domain handles. Each folder holds one file
    per subject, named after it - `types/link-policy.ts`, `types/document-events.ts`,
    `constants/format-bits.ts` - even when the domain has one subject. A subject is what a reader looks
    up together: a config object with the types only it uses, an event with its payloads, the messages
    of one check. The folders hold no `index.ts`: an import names the subject's file.
  - **A unit's own** stay in the unit's file, where a unit is a function, a component, a workflow or a
    step: its contract, such as a workflow's input and output or a component's props, and the parts of
    its algorithm, such as a mask built from other constants or the context its walk carries. A
    contract stays there for good: another caller imports it from the unit's file, as it imports the
    unit. The one exception is a contract that a helper in another folder needs too, such as the part's
    `utils/`. It goes to the domain's `types/`, as the two folders would import each other. A message, a
    limit or a rule of the domain is the domain's even while one unit reads it, so it goes to
    `constants/` from the start.
  - **A table that holds components or functions,** such as a toolbar's controls or a registry of
    definitions, is neither: it keeps a file named after it.
- **A subfolder groups a part of the domain the rest reads as a unit** - a family of implementations,
  one provider per file in `providers/` - never a kind of file.
- **A subfolder's entry is the file named after its main export,** such as
  `schema/build-document-schema.ts` or `table/validate-table.ts`. `index.ts` is only a package's entry,
  or a component folder's where a framework skill says so.
- **A domain folder is split into parts by topic.** A part is the functions about one topic of the domain,
  such as its schema or its table. It gets a subfolder named after the topic, never after an action:
  `schema/` or `table/`, not `prepare/` or `validate/`. A folder stays flat only while the whole domain is
  one topic, such as `cache/`. The topics decide, not the number of files. `types/` and `constants/` are
  no parts.
- **In a domain folder, `utils/` is for small helpers only.** A helper that one file calls stays in that
  file (see [When a helper leaves its unit](#when-a-helper-leaves-its-unit)). For a function with a file
  of its own, what it does decides where it goes, not who calls it:
  - **A step of the domain** prepares, validates or builds something of it, such as
    `validateTableColumns`. It goes to the top of its part. A helper that runs a step is a step too.
  - **A small helper** answers a question, finds, lists, picks or formats something, or puts an item into
    a list, such as `isSortableColumn`. It goes to the `utils/` of its part, or to the domain's `utils/`
    when several parts use it.
  - **A part's main functions** stay at its top whatever they do. So a part made of small helpers alone
    has no `utils/`.
- **Beside a unit of the framework, every plain function is a helper.** In the folder of a component or a
  workflow, the unit is the main thing. A function beside it goes to `utils/`, also when it builds or
  validates something.
- **No two folders import each other.** A folder reads only the folders it builds on. When two need
  each other, the part both need moves to the lower one, or the caller composes them: it calls the
  first and hands the result to the second.
- **A file holds one subject,** named after its export (`function-and-file-names.md`, "Files").

## Folder roles

Every folder of plain code plays one of three roles. The framework skill names the folder of each; the
defaults below apply only where there is none.

| Role | Holds | Default folder |
|---|---|---|
| **Helper** | a pure function of one domain or feature | `utils/`, beside its owner |
| **Technical** | code bound to a technology and to no domain: an SDK client, an adapter, a wrapper of a library | `lib/<technology>/` |
| **Shared** | pure code that also runs outside the app or package - a storefront, another service | `shared/` |

- **No role is a dumping ground.** A business rule is never technical code because two modules read it;
  it stays in its domain.
- **Shared code imports nothing of the framework or of the app's other folders;** they import from it.
  Hold the boundary with a lint rule where the project can.

## The narrowest owner

**Search before you write a helper.** Search the whole package by what the helper does, not by its name. When
one exists, import it, and extend it when it misses a case. Never write a second copy.

A helper sits with the narrowest code that uses it, and moves up only when a consumer outside that
owner appears:

1. one file - in that file, not exported (see [When a helper leaves its unit](#when-a-helper-leaves-its-unit));
2. several files of one part of a domain or one feature - a file of its own, in the part or in the
   feature's `utils/`;
3. several features of one domain - the domain's helper folder;
4. several domains - the app's helper folder, by the domain the helper is about;
5. code outside the app or package - the shared folder.

A rule belongs to the domain that owns it, even when another domain reads it; the reader imports it
from there.

## When a helper leaves its unit

A unit is the function, component, route or framework step whose body holds the code. A helper leaves
it in one of two ways, each with its own rule.

- **The unit's own algorithm stays in its body** while it reads at a glance. A short step of it, such as
  writing one line of a message, is no subject of its own and gets no name. A step that would put work
  inside a literal, or a second chain inside a callback, gets one (see `SKILL.md`, "Function bodies").
- **A named helper that one file calls stays in that file, not exported.** A function the unit calls
  by name, such as a check, a builder or a formatter, keeps its name, its parameters and its JSDoc, and
  sits above the unit. The file still exports one function, the unit, and is named after it. A reader
  opens one file to read the unit, and the file's export is all the rest of the code can use.
- **A helper gets a file of its own in one of these cases:**
  - a second file calls it: it moves to the narrowest owner of both (see
    [The narrowest owner](#the-narrowest-owner));
  - the caller's file would pass 300 lines with it, JSDoc included: the largest helper moves to a file
    of its own beside the caller, with the private helpers only it calls;
  - one of the exceptions below.

  Its file goes to the caller's folder or to the `utils/` of that folder, as
  [Folders by domain](#folders-by-domain) says. A set of parallel helpers, such as the checks of one
  config, moves together or stays together. A framework skill may narrow both rules for its units, such
  as a step that keeps every helper whatever its length, or a component file that only renders and
  leaves every helper to a `.ts` file.
- **Functions that call each other stay in one file,** named after the one called from outside. They are
  one subject, such as a block's schema and the schema of the areas inside it, and two files would import
  each other.
- **Up, out of its owner's folder, for a second consumer** (see [The narrowest owner](#the-narrowest-owner)).
  Before moving, check that something else calls it:
  `grep -rl '\bmyFunction\b' src | grep -v __tests__` lists more than the file it came from.
- **Exceptions, which move it up with one consumer:**
  - code the framework gives no test where it sits - the framework skill names these cases;
  - code another runtime imports, such as a browser bundle reading a rule the server also runs: it goes
    to a file that imports nothing of the server;
  - a rule of another domain than the unit's: it goes to that domain.
- **Testability alone is never a reason** for either move. A unit is tested where it is, through the
  test harness its framework provides; production code stays shaped by its real use.

## Plain functions are pure

A helper and a shared function do no I/O and hold no state: they reach no container, database, network
or file, and read no global. They take what their caller read and return what it writes. Reading and
writing belong to the framework's units - a workflow step, a route handler, a loader - and to technical
code, the one role that talks to the outside.

## Calls to the outside

Technical code is the one role that reaches another system, and it owns how that call behaves: anything
crossing a network boundary can fail.

**Every outbound HTTP call has a timeout and retries transient failures** - a network error, a
timeout, 429, 502/503/504 - a bounded number of times with a growing delay; any other status fails
at once. The numbers are named constants. Tell a transient error by its `name` (`TypeError`,
`TimeoutError`, `AbortError`), not by `instanceof`: an error from `fetch` or an abort signal may come
from another realm. The error a call throws names what it called, without credentials or query string.

A caller of a client that already owns this policy adds nothing on top: a second retry loop multiplies
the attempts. A framework skill says which of its units call technical code.

## Code that predates these rules

Code written before these rules breaks them in places. Do not rewrite it on its own. When a task
changes such code, bring the unit it changes - the function, the route handler, the step - to the
rules in the same change; the code the task does not touch stays as it is.

Say so in the report of the task, apart from the task's own changes: each unit brought to the rules,
the rule it now follows, and what changed beyond the task - a rename, a moved file, a new step. A
reader of the report must be able to tell what the task asked for from what the rules added.

Record what is left in the project's own notes or specs, not here: a shared skill states the rule,
and the backlog belongs to the project that carries it.

## Layout check

Run it on every file a review or a plan touches - created, moved or reviewed - one file at a time, the
whole folder for a review of a domain. Each question names the rule that answers it. A framework skill
adds its own questions, such as where an Admin component's folder goes, and a review reports each "no"
as a finding.

1. **Role.** Is the file a unit - a function the app calls, a component, a workflow, a step - a helper,
   technical code or shared code? See [Folder roles](#folder-roles).
2. **Folder.** Does it sit where its role and domain put it: in a part named after its topic and not after
   an action, a step of the domain at the top of its part, a small helper in the `utils/` of its part or
   of the domain, and flat in the domain folder only while the domain is one topic? See
   [Folders by domain](#folders-by-domain) and [The narrowest owner](#the-narrowest-owner).
3. **Name.** Is the file named after its export, a subfolder's entry after its main export, a file in
   `types/` or `constants/` after its subject, and no file or folder after a kind of code but those two
   folders? See `function-and-file-names.md`, "Files".
4. **Scope.** Is each constant and type in its scope: the domain's in a subject's file of its folder's
   `constants/` or `types/`, a unit's contract and algorithm parts in the unit's file, a table of
   components or functions in a file of its own? See [Folders by domain](#folders-by-domain).
5. **Subject.** Does the file export one function, keep unexported each named helper that only it
   calls, stay under 300 lines, and leave a helper that a second file calls to a file of its own? A pair
   that writes and reads one format is one subject, and so are functions that call each other. See
   [When a helper leaves its unit](#when-a-helper-leaves-its-unit).
6. **Imports.** Does no folder import one that imports it back, and does shared code import nothing of
   the framework or of the app's other folders? See [Folders by domain](#folders-by-domain) and
   [Folder roles](#folder-roles).
