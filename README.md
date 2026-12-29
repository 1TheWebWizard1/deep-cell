# Deep Cell

**[Play Deep Cell / Jouer à Deep Cell](https://1thewebwizard1.github.io/deep-cell/)** · Free, bilingual, no account required.

A biology trivia game where the obvious answer barely scratches the surface. Seven open prompts, 25 seconds each: any correct answer counts, but the rarer it is, the deeper you dive, from the skin down to the DNA, 7,000 µm below.

*Un jeu de culture biologique, jouable en français et en anglais : plus ta réponse est rare, plus tu plonges.*

## How it plays

- **Daily dive:** the same seven prompts for everyone, renewed at midnight, with a streak and a result to share.
- **Practice:** unlimited rounds on cells, genetics, metabolism, the human body, microbes, or the living world and statistics.
- **Review:** after each prompt, the accepted answers, an optional scientific field note and a conceptual follow-up with an explanation.

| Tier | Depth |
|---|---|
| Red blood cell | 100 µm |
| Platelet | 250 µm |
| Neutrophil | 450 µm |
| Eosinophil | 650 µm |
| Basophil | 850 µm |
| Stem cell | 1,000 µm |

The cell tiers illustrate depth. They are not measured blood-cell frequencies or player rarity statistics.

## Run it

Download the repository and open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: the page, its drawings and the game logic.
- `data.js`: the original 44 scoring prompts and accepted answers.
- `content-v3.js`: 12 expansion prompts, accepted answers, bilingual conceptual follow-ups and suggested reading links (56 playable prompts total).
- `check.js`: checks the base and expansion prompts. Run it with `node check.js` after editing either content file.

## Add an answer

In `data.js` or `content-v3.js`, each prompt has six lines of answers, from most obvious to rarest. Answers are separated by `;`, and one answer is written `English/French/other spelling/other spelling`.

## Known limits

- Rarity is an editorial estimate. It is not measured from what players answer.
- The lists are not exhaustive, so a correct answer can be refused.
- This is a study game, not a medical reference.

## Credits

Inspired by the daily trivia game [Krillion](https://krillion.io). Deep Cell is an independent project, not affiliated with it. Built with Claude.
