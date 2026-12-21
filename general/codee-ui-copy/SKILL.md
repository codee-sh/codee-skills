---
name: codee-ui-copy
description: Create or review the text a product's interface shows, in Polish or English, using Codee language-specific copy rules. Use for labels, buttons, headings, descriptions, placeholders, validation messages, notifications, empty states, and tooltips in an Admin, a storefront or an app. Not for documentation pages (README, docs/), which codee-medusa-plugin-docs covers, nor for marketing copy, whose voice lives in the brand's repository.
---

# UI Copy

Prevent recurring copy mistakes when creating or revising text shown to users.

## Workflow

1. Determine the target language from the request, repository instructions,
   translation file, locale, and neighboring copy.
2. Load the matching rules:
   - English: [references/rules-en.md](references/rules-en.md)
   - Polish: [references/rules-pl.md](references/rules-pl.md)
   - Both languages: load both files
3. Load `codee-writing-style` for the sentences and the words. Where the two
   differ, such as on the period after a single sentence, this skill wins.
4. Read adjacent UI text and relevant specs to identify established terminology,
   tone, and capitalization.
5. Create or revise the copy using the shared rules and the selected
   language-specific rules.
6. Run the check at the end of this file on every changed string before returning or applying it.

If the language remains ambiguous and the choice changes the result, ask which
locale is required.

## Shared Rules

- Be clear, direct, neutral, and concise.
- Use established domain terminology consistently.
- Do not expose internal identifiers, implementation details, or developer
  terminology unless users need them.
- Preserve interpolation variables, markup, and formatting tokens exactly.
- Write complete translatable messages instead of concatenated sentence
  fragments.
- Do not rename translation keys or change i18n integration unless the task
  explicitly requires it.
- Give icon-only controls and other non-text controls an accessible name.
- Do not use a tooltip as a substitute for a required visible label.

## Translation Keys

- A validation message is a translation key, translated where it is shown, never English text in
  the schema: `z.string().min(1, "reviews.form.titleRequired")`.
- A word every screen uses - Cancel, Save, Close, Not available - lives once in a shared namespace
  (`general.*`), not once per feature.
- A key nothing reads any more is removed with the code that used it.

## Check

Run it on every string you write or a review touches.

1. **Language.** Were the rules of the string's language applied? See [Workflow](#workflow).
2. **Terms.** Does the wording match the UI around it and the project's terms? See
   [Shared Rules](#shared-rules).
3. **Meaning.** Can the user tell what happened and what they can do next? See
   [Shared Rules](#shared-rules).
4. **Values.** Do dynamic values still fit the grammar? See the language's rules.
5. **Tokens.** Is every placeholder, variable, markup and translation key unchanged? See
   [Shared Rules](#shared-rules) and [Translation Keys](#translation-keys).

## Output

When creating copy, return the final strings in the requested structure.

When reviewing copy, provide the corrected version first. Explain corrections
briefly only when the rationale is useful or the user asks for it.
