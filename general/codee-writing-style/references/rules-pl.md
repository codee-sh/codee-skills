# Polish rules

Apply these rules, with the shared ones in `SKILL.md`, to Polish prose.

## Sentences

- An action is a verb, not a noun ending in -nie or -cie:

  | Not | But |
  | --- | --- |
  | Zapisanie dokumentu powoduje wysłanie zmian. | Gdy zapisujesz dokument, Admin wysyła zmiany. |
  | Publikacja strony wymaga uzupełnienia pól. | Zanim opublikujesz stronę, uzupełnij wymagane pola. |

- Avoid the passive with "zostać" and "być": not "Plik został zapisany przez system", but "System zapisał plik", or "Plik jest zapisany" when the actor does not matter.
- One "który" per sentence. A second one starts a new sentence.
- At most two nouns in a genitive chain: not "pola modelu bloku kolekcji", but "pola modelu w bloku kolekcji", or a new sentence.
- No calques from English:

  | Not                            | But                 |
  | ------------------------------ | ------------------- |
  | w oparciu o                    | na podstawie        |
  | posiadać (a feature, a field)  | mieć                |
  | wspierać (a format, a version) | obsługiwać          |
  | adresować problem              | rozwiązywać problem |
  | dedykowany (for)               | przeznaczony        |

## Punctuation

- Polish quotes: „tekst”. Keep the Polish characters, never ASCII.
- No comma before "i", "oraz" or "lub" in a list: "strona, blok i obszar".
- The ban on dashes holds in Polish too, though Polish uses a dash for an aside. Use a comma, parentheses or a new sentence.
- Numbers: a space between thousands and a decimal comma: "1 000", "2,5".

## Words

- Leave out "po prostu", "wystarczy", "oczywiście", "łatwo", "jedynie".
- A plain verb, not a figurative one:

  | Not                             | But                               |
  | ------------------------------- | --------------------------------- |
  | Plik siedzi w głównym folderze. | Plik jest w głównym folderze.     |
  | Raport trzyma trzy sekcje.      | Raport ma trzy sekcje.            |
  | Formularz zna Twój adres.       | Formularz sam wpisuje Twój adres. |
  | Link wskazuje na cennik.        | Link otwiera cennik.              |

## Check

Run it on every Polish text, with the check in `SKILL.md`.

1. **Passive.** Search for "został", "zostanie" and "zostały", and rewrite in the active voice where the actor matters. See [Sentences](#sentences).
2. **"Który".** Search for sentences with two "który". See [Sentences](#sentences).
3. **Verbs.** Search for "siedzi", "trzyma", "zna", "wie", "wskazuje na" and "żyje", and keep one only where it is the usual word. See [Words](#words).
4. **Nouns.** Read again every sentence that opens with a noun ending in -nie or -cie. See [Sentences](#sentences).
