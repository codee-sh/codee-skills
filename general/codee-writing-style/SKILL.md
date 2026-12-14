---
name: codee-writing-style
description: How any prose reads, in English or Polish - sentences, punctuation and words. Use whenever you write or edit prose longer than a line or two, such as a spec, a note, a lesson, a README, a PR description or a post, and on "fix the wording", "proofread", "too long". Not for UI text, which is codee-ui-copy.
---

# Writing Style

How the sentences of a text read, in English or in Polish. What the text says, who reads it and how it
sounds come from the skill or file that owns it: `codee-technical-writing` for a docs page, a README or
a guide, the brand's voice for marketing text, where the repository's `AGENTS.md` points to it,
`codee-spec-writing` for a spec. This skill is the sentences, the punctuation and the words around that
content.

## When to use

- You write or edit prose: a spec, a note, a lesson, a README, a docs page, a PR description, a
  changeset, a brand file, a post, or a landing page's text.
- A reader or the user says a text reads badly, is hard to follow, or is full of semicolons.
- Prose is checked before it is handed over or committed.

## Steps

1. **Read what the text is for**: its audience, its voice and its terms, from the skill or file that
   owns it. That file wins where it is more specific, such as the imperative of a task guide or the
   fixed layout of a spec template.
2. **Load the rules of the text's language**, with their examples:
   - English: [references/rules-en.md](references/rules-en.md)
   - Polish: [references/rules-pl.md](references/rules-pl.md)
3. **Write by the rules below and the language's rules.**
4. **Run both checks**, the one at the end of this file and the one in the language's rules, on every
   text you touched.

## Sentences

- **Talk to the reader** when the text addresses one: the present tense and the active voice. The form
  of address comes from the owning file.
- **An action is a verb.** A sentence has a subject that does something, not an action turned into a
  noun.
- **The passive only when the actor does not matter**, or when several actors can do it.
- **One idea per sentence**, 25 words at most. Split a longer one, or make it a list. A sentence with
  more than two commas is usually a list.
- **One idea per paragraph**, about 60 words at most.
- **Name the thing.** When a pronoun could point at two nouns, repeat the noun.
- **Plain word order**: subject, verb, object.
- **The condition first** when the sentence depends on it.
- **A term is explained where it first appears**, in a clause or a link to the page that explains it.

## Punctuation

- **No semicolons.** Write two sentences, or a list.
- **A colon** introduces a list, an example or a code block, and nothing else.
- **No dash in prose**: no ` - `, `--`, en dash or em dash. Language models overuse dashes, so a text
  full of them reads as generated. Use a comma, parentheses or a new sentence. The one exception is the
  ` - ` after a bold term that opens a list item: ``- **`"drawer"`** - edits the row over the table``. A
  fixed layout that a template prescribes, such as a spec's step titles, keeps its own separators.
- **No arrows, no ellipsis character, no emoji.**
- **Headings** are in sentence case and end without a period.
- **A list item** that is a full sentence ends with a period. A fragment does not. The items of one
  list are all one or the other.

## Words

- **One name per thing**, the one the product uses, the same everywhere. The owning skill or file
  lists the names.
- **Code names in code spans**, exactly as the code spells them: `defineConfig`, `store.list`.
- **What a screen shows in bold**, exactly as it shows it.
- **Plain words.** Leave out the empty words the language's rules list. The owning file may forbid
  more, such as a brand's words to avoid.

## Check before you finish

- Search each text for `;`, `--`, an en dash, an em dash, and ` - ` outside a list item's bold term or a
  template's fixed layout.
- Read again every sentence over 25 words.
- Check that every pronoun points at one noun.
- Compare a rewritten text with its version before: no fact is dropped, changed or added.
