# Icons, marks and buttons

One meaning has one mark. One job has one size and one button. Colour always means something.

This is the whole rule set. It is enforced in four places: the sizes in `src/ui/nl.tsx`, the look in
`src/styles/consistent.css`, the buttons in `src/styles/buttons.css`, and two checks (`npm test` for the source, `npm run test:style` for every page).

## 1. Sizes: three, chosen by the job

| Name in code | Size | Use it | Not for |
|---|---|---|---|
| `sm` | 16 px | inside a line of text: tags, status, "late", source and safety lines | buttons |
| `md` | 20 px (default) | inside a control: button, menu row, field, filter, tip, close | headings |
| `lg` | 22 px in a 40 px white circle | heads a box, a tile or a note; an empty state | running text |
| `art` | 120 px or more | a drawing on the home page or a tool's title, never carrying meaning | anything a reader must understand |

## 2. Colour

| Colour | Means |
|---|---|
| The text's own colour (black, or grey in a grey line) | nothing extra. This is the default |
| Blue | something you can press; tile icons (decided 11 December 2026) |
| White | on a filled blue or black button |
| Black | the button you are on: under the mouse, the keyboard or the finger (section 6) |
| Green, yellow, red | a status or an importance, always beside its word; amber and red also as the tint of a notice (section 5). Red only for something negative |

No other shades. A caution is a black triangle on an amber tint.

## 3. One mark for each meaning

| Meaning | Mark |
|---|---|
| Information | circle with "i" |
| Take care | triangle, black |
| Something is wrong (why it matters, a late publication) | triangle or calendar, red |
| Found / partly / not found / not checked | check (green) / minus (yellow) / barred circle (red) / question (black) |
| Importance: Substantial / Important / Small | 10 px dot: red / yellow / black. Never an icon |
| Go on / go back / leave this site / further down | → ← ↗ ↓, typed, in the size and colour of the text |
| A framed block that opens and closes | blue + and − at the right edge |
| A button that opens a list | chevron pointing down |
| Close | × in a blue square button |

## 4. Drawn or typed

Arrows are typed characters. Everything else is an icon from one set (Lucide), placed with `NlIcon`.
Do not type ticks, crosses, triangles or half circles (✓ ✔ ✕ ✖ ◐ ▶): fonts draw each one differently.

## 5. Notices: when something is tinted

Ask one question: **what goes wrong for a reader who skips this?** The answer picks the kind. Nothing else does:
not the page it is on, and not how important it feels.

| Kind | Skipping it means the reader… | Look | Examples |
|---|---|---|---|
| `stop` | misses that something **is wrong**, or uses something that must not be used | red tint, red triangle | a recording published 15 days late; a page that is for local viewing only |
| `care` | **expects something that will not happen**, **takes something for what it is not**, or **does something they will regret** | amber tint, black triangle | a report is not sent anywhere; the text was read by a machine; the figures are invented examples; do not type personal details |
| `note` | only **knows less** | white, black "i" | what a word on the page means; when a snapshot was taken; where a request started from; what is not finished yet |

The three tests for `care`, in full:

1. **Expectation:** the reader may believe something is sent, saved, official or available when it is not.
2. **Trust:** the reader may take as checked or real something that is machine-made, invented, a preview, a sample or not legal advice.
3. **Action:** the reader is about to type, publish, call, accuse or decide, and the wrong choice has a cost.

A sentence that limits what **our own checked data** shows ("not found does not mean it does not exist") is a `note`:
it explains how to read. Tinting it would put amber on most pages, and then amber would mean nothing.
The exception: where the wrong reading would **accuse someone** (a named company, a person), it is `care`.

### Placing them

- Use the `Notice` component and give it a `kind`. There is no default, so the choice is always made.
- Put it before, or right beside, the thing it is about: above the machine-read text, next to the button that sends nothing.
- One tinted notice per block. Two warnings about the same thing are one notice, and a second one on the same page
  about the same thing is a `note`.
- One or two sentences. A tint is not a place for explanation.
- A sentence that passes a `stop` or `care` test is never left as small print.
- Pages that are entirely about the matter (privacy, accessibility) say it in their text, without boxes.
- The amber strip over a prototype tool's title is part of the frame, not a notice. It keeps its own look.
- A tool's screens are white buttons with an icon on a pale blue strip under its title, the open one black with white text. The site's menu alone is blue.

Every notice has a 1 px edge and 16 px corners. Cards on a finding's page stay white, the closing record grey.
One exception (23 December 2026): the first box has the tint and edge of the finding's importance. For Substantial
it is "Why it matters", red with a red triangle; for Important it is "What we found", amber with a black triangle.
The importance is in words above it.

## 6. Buttons

Ask two questions: **what is behind the button**, and **is it the main thing to do here**?

| Button | Use it | At rest | Under the mouse, the keyboard or the finger | In code |
|---|---|---|---|---|
| Main | the one thing to do in a block or a card, on a light background | blue, white text | **black, white text** | `sm-btn--blue`, `NlButton` primary |
| Second | another action beside or instead of it, on a light background; search | white, blue edge and text | **black, white text** | `sm-btn--line`, `NlButton` outline |
| Quiet | back, cancel, delete, previous and next page | blue words, no box | black words, underlined | `NlButton` ghost |
| On dark | every button on a blue or black background | green, black text | **white, black text** | `sm-btn--green` |

- Light means white, grey, sky blue, green or amber. Dark means our blue, black, or a dark picture.
- One main button in a block. In a row of cards each card is its own block.
- With the keyboard the button also gets a 3 px outline: black on light, white on dark.
- A button that cannot be used yet is grey (`#d9dbe2`) and does not change.
- “Copied” is the one state with its own colour: green, for as long as the word shows.
- Words, then the arrow (section 3), together inside the button. An arrow alone is only for moving a row of cards.
- At least 48 px high; 44 px in the header of a phone. Corners `--k-radius`.
- Where a whole card is the link, the card’s button changes when the mouse is anywhere on the card.
- Filters, tabs, switches, map marks and links in a text are not buttons, and this section is not about them.

Every colour of a button is in `src/styles/buttons.css`. A page never gives a button its own.

## 7. Adding something new

1. Find its meaning in section 3. If it has one, use that mark. For a button, answer the two questions in section 6.
2. Pick the size from the job in section 1.
3. Leave the colour alone unless section 2 names one.
4. Run `npm test` and `npm run test:style`.

A new meaning is added to section 3 first, then built.
