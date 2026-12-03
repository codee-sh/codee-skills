# The docs folder

`docs/` holds one page per topic a host developer looks up after the basic setup works. The README
links to every page. A page links to the README only for installation and setup, never repeats it.

## Pages

Use these names when the topic exists, so every plugin has the same map. Add a page of your own for a
topic none of them covers, named after the topic in kebab case.

| Page | Holds |
|---|---|
| `configuration.md` | Every plugin option: its key, type, default, and what it changes, with one full `medusa-config.ts` example. |
| `admin.md` | What the Admin screens let an editor do, and how a host extends them (widgets, zones, routes). |
| `translations.md` | The languages shipped, how a host overrides a text, and the namespace or key it overrides by. |
| `user-guide/` | A guide for the people who use the plugin's Admin screens: what they click and what it does, in the imperative, each label in bold as the Admin shows it, and no config. A docs site shows it as a tab of its own, as Medusa keeps its User Guide apart from its developer docs. A developer page says what the Admin shows for a config, and links the guide for the clicks. |
| `store-api.md`, `admin-api.md` | The plugin's own routes under `/store` and `/admin`, one page per API, laid out as [API reference](#api-reference) says. |
| `tests.md` | How the plugin's tests run and where a new one goes. For contributors. |
| `development.md` | Running the plugin linked into a project with `yarn dev` and yalc. For contributors. |
| `contributing/<topic>.md` | A contributor's guide to extending the plugin itself, such as adding a template. |
| `images/` | Screenshots and other images the pages show. |
| `media/` | Videos the pages show. |

Contributor pages (`tests.md`, `development.md`, `contributing/`) are linked from `CONTRIBUTING.md` as
well as from the README's Documentation list.

A folder of pages, such as `contributing/` or `guides/`, groups the pages of one theme. Its `index.md`,
when it has one, introduces the folder. A page and a folder of the same name (`guides.md` beside
`guides/`) never both exist.

## Page

- Starts with `# <Topic>` and one sentence saying what the page covers and what it leaves to which page.
- One topic. When a page explains two things a reader looks up apart, split it.
- Sections answer the reader's questions in the order they arise: what it is, how to turn it on, the
  options, an example, the edge cases.
- Code examples use the package's public entry points and the current config types. An example that no
  longer compiles is a bug.
- Links are relative (`./configuration.md#subscribers`), and an anchor is the heading's GitHub slug.
- A rule is explained in one page and linked from the others, never copied.
- **What Medusa documents stays in Medusa's docs.** Authentication, the publishable API key, `fields`,
  pagination, the error format, the JS SDK, and Medusa's own modules and workflows get a link, not an
  explanation: a link in the sentence, or a `[!NOTE]` that says what the reader finds behind it. The
  page explains only what the plugin adds or changes, such as its routes, its defaults and limits, and
  its messages.

  ```markdown
  > [!NOTE]
  > The routes take Medusa's `fields`, `limit` and `offset`. [Select Fields and Relations](https://docs.medusajs.com/api/store#select-fields-and-relations) in Medusa's reference explains them.
  ```

## Section layout

A reader scans a section for the option, the shape or the error they need. Prose explains, and a table,
a list or a code block holds what they look up.

- **Opening.** One to three sentences on what the feature is and what it is for, then the smallest
  example that works, before any option.
- **Options.** A table, one row per key: `| Option | Type | Default | Description |`, with a description
  of one sentence. An option that needs an example, or more than two sentences, gets a `###` of its own
  below the table.
- **Values of an option.** A list, each value in bold code: ``- **`"create"`** - adds a document``.
- **Data shapes.** A config object, a request body, a response or a stored value is a code block, never
  a sentence: a `ts` block for its type, and a `json` block for an example value. Name the exported type
  when there is one. The prose after the block says what its parts mean.
- **Functions.** A function gets a `###` with its call, such as ``### `parseRichText(value)` ``, one
  sentence on what it returns, an example, and its edge cases. Several small helpers can share a table:
  `| Function | Returns | Description |`.
- **Errors.** What fails is a list under a heading of its own, named after the part it belongs to, such
  as `### Slug errors`. Each item is one case: the condition first, then the message in a code span, and
  the HTTP status when there is one.
- **Asides.** A GitHub alert: `[!NOTE]` for what matters but is not critical, `[!WARNING]` for lost data
  or a trap. A section has one or two at most.
- **Sentences and paragraphs** follow `codee-writing-style`, and a list item is one or two sentences.
- **Code blocks** always name their language. Code from a file starts with a comment naming it,
  `// src/cms/config.ts`, and `// ...` marks what is left out.

### Headings

A docs site lists a page's headings in its table of contents, so a heading is read out of its page.

- **A short noun phrase** that names the thing or the task, in sentence case: `Slugs`, `Table buttons`,
  `Editing a row`. No article and no possessive: not `The Admin's routes, and the table's buttons`.
- **Errors** are `<Part> errors`, such as `Slug errors` or `Section errors`, never a sentence such as
  `When the plugin refuses a slug`.
- **One level per idea.** A `##` with a single `###` under it merges into one, and a part of a topic
  sits under the topic's `##`, not beside it.
- **Every 200 to 300 words.** A page whose table of contents passes about 15 entries holds two topics,
  and splits.
- **A renamed heading** changes its slug, so every link to it changes along.

## API reference

A page of the plugin's routes follows Medusa's API reference (`https://docs.medusajs.com/api/store`), so
a reader finds a route where Medusa's own docs taught them to look:

1. **The opening** says what the routes are for and their prefix, such as `/store/cms`.
2. **General sections**, only for what the plugin adds, each linking Medusa's section for the rest:
   authentication, field selection, pagination, and the workflows behind the routes.
3. **The routes, grouped by resource**, a `##` per resource. Each route has:
   - a `###` title in words, such as `### List documents`, with the method and path under it in a code
     span, such as `` `GET /store/cms/:collection` ``
   - one sentence on what it does, and the workflow it runs
   - **Path parameters**, **Query parameters** and **Request body**, each a bold label over a table,
     left out when the route has none
   - **Responses**: the success answer and its shape, then each error status the route gives, with the
     plugin's message
   - **Example**: a request and its answer, as code tabs: `JS SDK`, `cURL`, and `Result`

   The parts of a route are bold labels, not headings. A docs site builds its table of contents from
   the headings, so it then lists the resources and the routes by their titles, and never a path or
   the same five labels per route.
4. **No general errors section.** Each route lists its own errors, and the error format links to
   Medusa's docs.
5. **The config that shapes a route** lives on the page of what it configures, such as a collection's
   page, and the reference links to it.

## Allowed elements

A page, and the README, is GitHub Markdown, with no front matter and no MDX: a docs site can be built
from it, as mostrajs.com builds the CMS docs, and it then renders the same on GitHub, on npm and on the
site.

- **An image** is a relative link to a file under `docs/images/`: `![The collection form](./images/collection-form.png)`.
  PNG, JPEG, GIF, WebP, AVIF or SVG.
- **A video** is an HTML tag, as Markdown has no syntax for one: `<video src="./media/demo.mp4" controls></video>`,
  with the file under `docs/media/`, as MP4 (H.264) or WebM. Keep it short: every clone of the
  repository carries it. A video uploaded to GitHub, by dropping it into the file's editor there, goes
  in with its `https://github.com/user-attachments/...` address as the `src`.
- **An aside** is a GitHub alert, one of `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and
  `[!CAUTION]`, never nested in a list or another quote:

  ```markdown
  > [!WARNING]
  > Deleting a model deletes its entries.
  ```

- **Code tabs** are code blocks in a row whose info string carries `tab="<label>"`, such as a request
  in the JS SDK and in cURL, and its result. GitHub and npm show them one after another, and a Fumadocs
  site, as mostrajs.com builds, shows them as tabs:

  ````markdown
  ```ts tab="JS SDK"
  const { document } = await sdk.client.fetch("/store/cms/page/slug/about-us")
  ```

  ```json tab="Result"
  { "document": { "id": "cntpage_01JD8Q0Z4V7K", "title": "About us" } }
  ```
  ````

- **HTML** is limited to `a`, `br`, `details`, `div`, `img`, `kbd`, `p`, `picture`, `source`, `sub`,
  `summary`, `sup` and `video`, with quoted attribute values and no `class`, `id` or `style`, which
  GitHub strips.
- **A component, a type or a tag named in prose** goes in a code span: `` `<Container>` ``,
  `` `Map<string, Field>` ``. Bare, GitHub drops it as unknown HTML.
- **An HTML comment** (`<!-- -->`) holds a note for maintainers only. Neither GitHub nor the site shows
  it.

## Splitting the README

When a README carries guides, split it before adding more:

1. Map each README section to a page, in a table, before moving anything.
2. Move the sections word for word into their pages, in one commit with no edits, so the diff shows
   text only changing place.
3. In the same commit, rewrite the links the move broke: README anchors become page links.
4. Edit the moved text afterwards, in its own commit.
5. Check that every relative link and anchor in `README.md`, `CONTRIBUTING.md` and `docs/` resolves.
