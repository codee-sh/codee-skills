---
name: codee-writing-style
description: How every text a person reads is written, in English or Polish - sentences, punctuation and words. Load it for any text you write or edit, of any length and in any file - a page, a heading, a label, a message, a code comment, a spec, a README, a PR description, a post - and on "fix the wording", "proofread", "too long". A skill that owns the text, such as codee-ui-copy or codee-ts-code-conventions, is loaded with it and wins where it is more specific.
---

# Writing Style

How the sentences of a text read, in English or in Polish. What the text says, who reads it and how it sounds come from the skill or file that owns it: `codee-technical-writing` for a docs page, a README or a guide, `codee-ui-copy` for UI text, `codee-ts-code-conventions` for a comment in TypeScript, `codee-spec-writing` for a spec, and the brand's voice for marketing text, where the repository's `AGENTS.md` links to it. This skill is the sentences, the punctuation and the words around that content. A text no skill owns, such as a post or an email, follows this skill alone.

## When to use

- You write or edit any text a person reads, of any length and in any file: a spec, a note, a README, a docs page, a PR description, a changeset, a post, a landing page's text, a label, a message, or a comment in code. The names of functions and variables are not text.
- A reader or the user says a text reads badly, is hard to follow, or is full of semicolons.
- A text is checked before it is handed over or committed.

## Steps

1. **Read what the text is for**: its audience, its voice and its terms, from the skill or file that owns it. That file wins where it is more specific, such as the imperative of a task guide, the fixed layout of a spec template, the period a label leaves out, or the hyphen between spaces (`a - b`) of a JSDoc `@param`.
2. **Load the rules of the text's language**, with their examples:
   - English: [references/rules-en.md](references/rules-en.md)
   - Polish: [references/rules-pl.md](references/rules-pl.md)
3. **Write by the rules below and the language's rules.**
4. **Run both checks**, the one at the end of this file and the one in the language's rules, on every text you touched.

## Sentences

- **Talk to the reader** when the text addresses one: the present tense and the active voice. The form of address comes from the owning file.
- **An action is a verb.** A sentence has a subject that does something, not an action turned into a noun.
- **The passive only when the actor does not matter**, or when several actors can do it.
- **One idea per sentence**, 25 words at most. Split a longer one, or make it a list. A sentence with more than two commas is usually a list.
- **One idea per paragraph**, about 60 words at most.
- **Name the thing.** When a pronoun could refer to two nouns, repeat the noun.
- **Plain word order**: subject, verb, object.
- **The condition first** when the sentence depends on it.
- **A term is explained where it first appears**, in a clause or a link to the page that explains it.

## Punctuation

- **No semicolons.** Write two sentences, or a list.
- **A colon** introduces a list, an example or a code block, and nothing else.
- **No dash in prose**: no hyphen between spaces (`a - b`), no `--`, en dash or em dash. Language models overuse dashes, so a text full of them reads as generated. Use a comma, parentheses or a new sentence. The one exception is the hyphen between spaces after a bold term that opens a list item: ``- **`"drawer"`** - edits the row over the table``. A fixed layout that a template prescribes, such as a spec's step titles, keeps its own separators.
- **No arrows, no ellipsis character, no emoji.**
- **Headings** are in sentence case and end without a period.
- **A list item** that is a full sentence ends with a period. A fragment does not. The items of one list are all one or the other.

## Words

- **One name per thing**, the one the product uses, the same everywhere. The owning skill or file lists the names.
- **Code names in code spans**, exactly as the code spells them: `defineConfig`, `store.list`.
- **What a screen shows in bold**, exactly as it shows it.
- **A plain verb for a plain fact.** Write what the thing is, has or does. A thing does not sit, know or hold. Keep a figurative verb only when it is the usual word for it. The language's rules give examples.
- **Plain words.** Leave out the empty words the language's rules list. The owning file may forbid more, such as a brand's words to avoid.

## Line breaks

- **A paragraph is one line** in a Markdown file, and so is a list item or a table row. The reader's editor wraps it to their window. A break the writer adds fits only the writer's width, so in a narrower window every broken line ends in a short tail.
- **A line break ends a block**: a heading, a list item, a table row, a line of code. A comment in code keeps the format its language skill sets.

## Check

Run it on every text you write or a review touches, with the check in the language's rules.

1. **Punctuation.** Search the text for `;`, `--`, an en dash, an em dash, and a hyphen between spaces (`a - b`) outside a list item's bold term or a template's fixed layout. See [Punctuation](#punctuation).
2. **Length.** Read again every sentence over 25 words. See [Sentences](#sentences).
3. **Verbs.** Check each verb against its subject: can the subject do that? See [Words](#words).
4. **Pronouns.** Check that every pronoun refers to one noun. See [Sentences](#sentences).
5. **Facts.** Compare a rewritten text with its version before: no fact is dropped, changed or added.
6. **Line breaks.** Is every paragraph and list item of a Markdown file one line? See [Line breaks](#line-breaks).
