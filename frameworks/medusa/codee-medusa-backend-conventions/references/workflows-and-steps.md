# Workflows and Steps

Where data is read and written, how a workflow is composed, what a step does and returns, and what their JSDoc says, with the check a review runs on a workflow. Names are in `step-and-workflow-names.md`; where a helper goes is in `file-layout.md`.

## Contents

- [Where data is read and written](#where-data-is-read-and-written)
- [Workflow composition](#workflow-composition)
- [One job per step](#one-job-per-step)
- [What a step's data costs](#what-a-steps-data-costs)
- [Step shape](#step-shape)
- [Workflow JSDoc](#workflow-jsdoc)
- [Step JSDoc](#step-jsdoc)
- [Check](#check)

## Where data is read and written

**Query and module services are called in steps only.** A route handler, a middleware, a subscriber and a scheduled job reach data by running a workflow, reads included: a list or detail route runs a `list-` or `get-` workflow composed of steps - `useQueryGraphStep` for a plain `query.graph` read - never a module service or `query.graph` in its handler. A read written once as a step is reused by every route and workflow that needs it; a read inside a handler can only be copied.

A middleware that reads no data - a header, a token checked against the owning module's options - runs no workflow. A workflow util and every other plain function take what a step read and return what a step writes, per `codee-ts-code-conventions` `references/code-layout.md`, "Plain functions are pure".

This narrows `codee-medusa-backend`, whose route examples read with `query.graph` in the handler: Medusa allows it, and we do not.

## Workflow composition

**Every `when()` is named:** `when("sync-variant-images", input, (input) => ...)`. The name is what the workflow engine shows for the branch, and it lets several `when()` blocks run one after another in the same workflow. Medusa's own constraint - a nested `when()` breaks the outer block at composition - is in `codee-medusa-backend` `references/workflows.md`, "Conditional Logic".

**A step whose result one branch alone uses runs in that branch's `when()`.** It does not run for every input while a `transform()` drops its result. A read that runs for nothing costs a query on every call, and the workflow's JSDoc then lists a step that does nothing for that input:

```ts
// Wrong: the versions are read for every save, and used with drafts only
const versions = listVersionsStep({ document_id: input.id })
const latest = transform({ versions, options }, ({ versions, options }) =>
  options.drafts ? versions[0] : undefined
)

// Correct: the read runs only where its result is used
const versions = when("list-draft-versions", { options }, ({ options }) => options.drafts)
  .then(() => listVersionsStep({ document_id: input.id }))
const latest = transform({ versions }, ({ versions }) => versions?.[0])
```

A `when()` that is skipped returns `undefined`. A later step that needs a value either way gets it from a `transform()` that fills in the skipped case, as `latest` does above.

**Steps that do not depend on each other run in `parallelize()`.** Medusa runs the steps of a workflow one after another, in the order the composition calls them, even when no step uses the result of another. `parallelize()` runs them at once and returns their results in the order it takes them:

```ts
// Wrong: the second read waits for the first, though it needs nothing from it
const latest = listVersionsStep({ document_id: ids, latest: true })
const published = listVersionsStep({ document_id: ids, status: "published" })
  .config({ name: "list-published-versions" })

// Correct: both reads run at once
const [latest, published] = parallelize(
  listVersionsStep({ document_id: ids, latest: true }),
  listVersionsStep({ document_id: ids, status: "published" })
    .config({ name: "list-published-versions" })
)
```

Writes run in one `parallelize()` only when neither the writes nor their compensations depend on their order.

**A read takes only what the workflow uses.** A `transform()` narrows the input of a read to the records a later step uses, and a read does not take a whole history to keep one row of it:

```ts
// Wrong: the versions of drafts are read, and the workflow uses those of published documents only
const ids = transform({ page }, ({ page }) => page.documents.map(({ id }) => id))

// Correct: only the published documents are read
const ids = transform({ page }, ({ page }) => listPublishedDocumentIds(page.documents))
```

When the module offers no read of that one row, the workflow's JSDoc says why the wider read stays.

**A `transform()` callback stays one level deep.** It takes the step results and assembles the output. The work done for each item - finding its related records, deciding a value from them - goes into a named function that the callback calls once per item:

```ts
// Wrong: the per-item logic is nested inside the callback
transform({ result, versions }, ({ result, versions }) => ({
  ...result,
  documents: result.documents.map((document) => {
    const latest = versions.find((version) => version.document_id === document.id)
    return { ...document, has_draft: latest?.status === "draft" }
  }),
}))

// Correct: the callback only maps, and the function holds the logic
transform({ result, versions }, ({ result, versions }) => ({
  ...result,
  documents: result.documents.map((document) => buildListedDocument(document, versions)),
}))
```

A nested `map`, `find` or condition inside the composition function is read between step calls, and nothing names it, documents it or tests it. A step's body is tested in place through the `createStep` harness, but a transform callback has no test of its own. So the function goes in `<domain>/utils/` and carries the unit test an exported util owes, per `codee-medusa-testing`, even with one caller.

## One job per step

A step reads, decides, or writes - one of the three, which are the three groups of prefixes in `step-and-workflow-names.md`, "Step naming". A step whose body needs two groups is two steps.

- A read step (`list-`, `get-`, `fetch-`) changes no state.
- A decision step (`validate-`, `prepare-`) changes no state.
- A write step (`create-`, `update-`, `delete-`, `upsert-`, `link-`, `unlink-`) writes what it is given and decides nothing. It may read in two cases, and both belong to the write rather than being a second job:
  - before writing, the current values it is about to overwrite, so that its compensation can put them back - Medusa's own update steps do the same;
  - after a create fails on a unique key, the row it collided with, to tell a lost race from a real failure. That read decides whether the write failed at all, so it cannot move to a following step.

An operation that needs all three - take a unit of work, close a batch, sync a record - is a workflow named after the operation (see `step-and-workflow-names.md`, "Workflow naming"). A caller that needs it as one node runs it with `.runAsStep()`, and the nested workflow's steps are compensated when the caller rolls back.

A sequence that repeats in several workflows becomes a nested workflow only when it runs several steps with writes or checks whose order and compensation matter, and its callers run it the same way. A nested workflow costs an id, an export and a copy of its input at its border. A read between two functions, or a chain each caller feeds with values of its own, stays in each workflow, and the workflow's JSDoc lists its steps in order.

## What a step's data costs

Medusa copies a step's input on each call, and a field read in the composition function, such as `page.products`, copies the whole object it is read from. A step's result stays in memory until the workflow ends. So mind what large data a step takes and returns, such as a page of records, a record with its relations or a snapshot:

- **Narrow once.** A `transform()` picks what later steps use, and every step reuses its result.
- **A step takes what it uses.** A check that reads a status takes the status, not the whole record.
- **A step returns what later steps use.** A split passes ids, calls or tags, not a copy of the record. Compensation data holds only what the compensation needs.
- **Plain data.** A step gets its input as JSON data: a `Date` as a string, a `Map` or a `Set` as an empty object, a class instance without its methods. A step that needs a `Date` parses it.

```ts
// Wrong: each field read copies the whole page, or the whole input
const page = listProductsStep(input)
const images = listProductImagesStep({
  region_id: input.region_id,
  products: page.products,
})
const cards = prepareProductCardsStep({
  region_id: input.region_id,
  products: page.products,
  images,
})

// Correct: each value is picked once, and every step reuses it
const page = listProductsStep(input)
const regionId = transform({ input }, ({ input }) => input.region_id)
const products = transform({ page }, ({ page }) => page.products)
const images = listProductImagesStep({ region_id: regionId, products })
const cards = prepareProductCardsStep({ region_id: regionId, products, images })
```

## Step shape

**A step that drives a branch returns a discriminated union.** Where a workflow calls `when()` on a step's result, that result carries an `action` to switch on, and the arm that does nothing carries a `reason`:

```ts
export type RegenerationPlan =
  | { action: "skip"; imageId: string; reason: SkipReason }
  | { action: "regenerate"; imageId: string; widths: number[] }
```

The workflow then reads as `when(..., ({ plan }) => plan.action === "regenerate")`. Keeping the signal in the type rather than in the step's name lets the compiler hold the two together; a prefix cannot.

**A step that accepts `fields` accepts a union, not strings.** A step promises the shape of what it returns. A caller free to pass any field string can ask for one the output type has no room for - it will be read from the database and then silently dropped:

```ts
/** Fields readable on top of the defaults, bounded by what the output type can hold. */
export type ProductExtraField = "thumbnail" | "variants.id" | "variants.thumbnail"
```

A caller that genuinely needs arbitrary fields does not need this step - it needs `useQueryGraphStep`, which `codee-medusa-backend` covers. Do not rebuild it.

**A step that guards a rule reads the rule's facts itself.** When a host can run the step, and the read is cheap, such as config in memory, the step reads what the rule depends on instead of taking it from its caller. A fact taken from the caller lets the caller's workflow pass a wrong value and skip the rule, such as a `singleton: false` that lets a second record in.

**A service taken from the container is named after its module, with `Service` at the end.** A step often holds two services at once, such as the module's own and another module's, so a bare `service`, or the module's name alone, leaves the reader to look up which one a call goes to. The names Medusa gives keep their word: `query`, `logger`.

```ts
// Wrong
const cms = container.resolve<CmsModuleService>(CMS_MODULE)
const service = container.resolve(registry.module)

// Correct
const cmsService = container.resolve<CmsModuleService>(CMS_MODULE)
const contentService = container.resolve(registry.module)
const translationService = container.resolve(Modules.TRANSLATION)
```

## Workflow JSDoc

Every `createWorkflow` call must have a JSDoc block that describes:

1. What the workflow does.
2. The step dependency order: the steps that run one after another, and those that run at once in a `parallelize()`.
3. Non-obvious constraints and compensations.

Example:

```ts
/**
 * Synchronizes one product with an external catalog.
 *
 * Step order:
 *   1. loadProductStep - loads the local product
 *   2. fetchCatalogProductStep - runs with step 1 in one parallelize()
 *   3. updateProductStep - depends on steps 1 and 2
 *
 * updateProductStep restores the previous product data during compensation.
 */
export const syncProductWorkflow = createWorkflow(...)
```

## Step JSDoc

Every `createStep` call must have a JSDoc block that describes:

1. What the step does and returns.
2. Non-obvious data sources or transformations.
3. Important edge cases, fallbacks, and compensation behavior.

Example:

```ts
/**
 * Maps catalog attributes to the product metadata shape.
 *
 * Unknown attributes are omitted and returned separately as
 * unsupportedAttributes for diagnostics.
 *
 * The compensation function restores the metadata received as input.
 */
export const mapCatalogAttributesStep = createStep(...)
```

## Check

Run it on every `createWorkflow` you write or a review touches, one workflow at a time, with the steps it calls. Each question names the rule that answers it, and a review reports each "no" as a finding, with the line and what the workflow costs or hides there.

1. **Steps.** Does every step run only for an input that uses its result, and a step that one branch alone uses run in that branch's `when()`? See [Workflow composition](#workflow-composition).
2. **Branches.** Is every `when()` named, and none inside another? See [Workflow composition](#workflow-composition) and `codee-medusa-backend` `references/workflows.md`, "Conditional Logic".
3. **Order.** Do steps that do not depend on each other run in one `parallelize()`? See [Workflow composition](#workflow-composition).
4. **Reads.** Does each read take only what the workflow uses? See [Workflow composition](#workflow-composition).
5. **Transforms.** Does each `transform()` callback stay one level deep, with the work for each item in a named function? See [Workflow composition](#workflow-composition).
6. **Repeated steps.** Does a step called more than once get a name of its own through `.config({ name })`? See `codee-medusa-backend`, "Workflow Composition Rules".
7. **Jobs.** Does each step read, decide or write, one of the three? See [One job per step](#one-job-per-step).
8. **JSDoc.** Does the workflow's JSDoc list its steps in the order they run, say which run at once, and match the code? See [Workflow JSDoc](#workflow-jsdoc).
9. **Copies.** Does each large value reach only the steps that use it, picked once in a `transform()` rather than read field by field? See [What a step's data costs](#what-a-steps-data-costs).
