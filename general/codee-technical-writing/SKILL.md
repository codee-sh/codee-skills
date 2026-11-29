---
name: codee-technical-writing
description: The voice of English text that explains something, such as a documentation page, a plugin's README and docs/, an Admin guide, or a how-to, and how such a text quotes the text a product shows. Its sentences, punctuation and words follow codee-writing-style, which loads with it. Use whenever such prose is written, rewritten or reviewed, together with the skill or file that says what the text holds and who reads it (codee-medusa-plugin-docs for a plugin's docs, the guide's own README for an Admin guide). Trigger on "rewrite this page", "this reads badly", "fix the wording", "proofread the docs", "make the guide clearer", "write a docs page", "review the README text". Not for the text an interface shows, which is codee-ui-copy, nor for marketing copy, whose voice lives in the brand's repository.
---

# Technical Writing

How a text that explains something sounds, and how it quotes the product. What the text holds, who
reads it and the terms of its product come from the skill or file of that text: `codee-medusa-plugin-docs`
for a plugin's README and `docs/`, the guide's README for an Admin guide. Its sentences, punctuation and
words follow `codee-writing-style`.

## When to use

- A documentation page, a README or a guide page is written, rewritten or reviewed.
- A reader or the user says such a text reads badly or is hard to follow.
- Prose is checked before a docs change is committed.

## Steps

1. **Read what the text is for**: its audience, its terms and its layout, from the skill or file that
   owns it. That file wins where it is more specific, such as the imperative of a task guide.
2. **Load `codee-writing-style`** for the sentences, the punctuation and the words.
3. **Write in the voice below**, and quote the product as the last section says.
4. **Run both checks**, the one in `codee-writing-style` and the one at the end of this file, on every
   page you touched.

## The voice

- **Expert, but approachable.** Explain a hard topic in plain words and with an example. Never use a
  term to sound clever when a common word says the same.
- **Concrete.** A fact, a number, a key, a screen or an example says more than an adjective.
- **A partner, not a mentor.** Say what happens and what to do. Leave out "simply", "just",
  "obviously", "of course", "easy", and "you should know".
- **No hype.** Never write "powerful", "seamless", "revolutionary", "best-in-class", "world-class",
  "cutting-edge", "game-changing", "robust", or "blazing fast". "Flexible", "complete", and
  "production-ready" appear only next to the fact that earns them.

## Text the product shows

A button, a label or an error message is written in the code, under `codee-ui-copy`. A page quotes it
exactly, in a code span for a message and in bold for a label, and never rewords it. When a message
reads wrong, fix it in the code first, then quote the new text.

## Check before you finish

- Search each page for the words in "The voice".
- Check that every label and message the page quotes matches the product's text exactly.
