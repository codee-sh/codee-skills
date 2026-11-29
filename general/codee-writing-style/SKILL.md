---
name: codee-writing-style
description: How any English prose reads, whoever reads it and whatever it is for. It sets the sentences, the punctuation and the words. Use whenever you write or edit English prose longer than a line or two, such as a spec or a sub-spec, a working note, a lesson, a README, a docs page, a guide, a pull request description, a changeset, a brand file such as BRAND.md, a post, or a landing page's text. Use it together with the skill or file that owns what the text says and how it sounds (codee-technical-writing for a docs page, a brand's BRAND.md for marketing text). Trigger on "this reads badly", "fix the wording", "too many semicolons", "too long", "rewrite this paragraph", "proofread", "clean up the text", and before you hand over or commit any English prose. Not for the text an interface shows, which is codee-ui-copy, nor for Polish text.
---

# Writing Style

How the sentences of any English text read. What the text says, who reads it and how it sounds come
from the skill or file that owns it: `codee-technical-writing` for a docs page, a README or a guide, a
brand's `BRAND.md` for marketing text, `codee-spec-writing` for a spec. This skill is the sentences,
the punctuation and the words around that content.

## When to use

- You write or edit English prose: a spec, a note, a lesson, a README, a docs page, a PR description, a
  changeset, a brand file, a post, or a landing page's text.
- A reader or the user says a text reads badly, is hard to follow, or is full of semicolons.
- English prose is checked before it is handed over or committed.

## Steps

1. **Read what the text is for**: its audience, its voice and its terms, from the skill or file that
   owns it. That file wins where it is more specific, such as the imperative of a task guide or the
   fixed layout of a spec template.
2. **Write by the rules below.**
3. **Run the check** at the end of this file on every text you touched.

## Sentences

- **Talk to the reader** when the text addresses one. Use "you", the present tense and the active
  voice: "When you publish a page, the store shows it."
- **An action is a verb.** A sentence has a subject that does something, not an action turned into a
  noun:

  | Not | But |
  |---|---|
  | A save sends each area the editor changed. | When an editor saves, the Admin sends each area they changed. |
  | The start fails on a column naming no field. | Medusa does not start when a column names no field. |
  | A publish checks the required fields. | Publishing a page checks its required fields. |

- **The passive only when the actor does not matter**, or when several actors can do it: "until the
  link is fixed" fits a write that may come from an editor or from code.
- **One idea per sentence**, 25 words at most. Split a longer one, or make it a list. A sentence with
  more than two commas is usually a list.
- **One idea per paragraph**, about 60 words at most.
- **No semicolons.** Write two sentences, or a list.
- **Name the thing.** When "it" or "its" could point at two nouns, repeat the noun. Never chain
  possessives: "the fields of the block's model", not "its model's fields".
- **Plain word order**: subject, verb, object. Not "A block whose type its area no longer takes, as the
  config changed, stays in place", but "When you remove a block type from an area, its blocks stay in
  place."
- **The condition first** when the sentence depends on it: "If the collection has drafts, ...".
- **A term is explained where it first appears**, in a clause or a link to the page that explains it.

## Punctuation

- **A comma before the last item** of a list in a sentence: "a page, a block, and an area".
- **A colon** introduces a list, an example or a code block, and nothing else.
- **No dash in prose**: no ` - `, en dash or em dash. Use a comma, parentheses or a new sentence. The
  one exception is the ` - ` after a bold term that opens a list item: ``- **`"drawer"`** - edits the
  row over the table``. A fixed layout that a template prescribes, such as a spec's step titles, keeps
  its own separators.
- **ASCII only**: straight quotes, no arrows, no ellipsis character, no emoji.
- **Headings** are in sentence case and end without a period.
- **A list item** that is a full sentence ends with a period. A fragment does not. The items of one
  list are all one or the other.

## Words

- **One name per thing**, the one the product uses, the same everywhere. The owning skill or file
  lists the names.
- **Code names in code spans**, exactly as the code spells them: `defineConfig`, `store.list`.
- **What a screen shows in bold**, exactly as it shows it: **Publish**, **Save draft**.
- **Plain words.** Leave out "simply", "just", "obviously", "of course", and "easy". The owning file
  may forbid more, such as a brand's words to avoid.

## Check before you finish

- Search each text for `;`, and for ` - ` outside a list item's bold term or a template's fixed layout.
- Read again every sentence over 25 words, and every sentence that opens with a verb turned into a
  noun: "A save", "A read", "A publish", "The start".
- Check that every "it" and "its" points at one noun.
- Compare a rewritten text with its version before: no fact is dropped, changed or added.
