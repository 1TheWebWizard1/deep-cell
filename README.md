# Deep Cell

A biology trivia game where the obvious answer barely scratches the surface. Seven open prompts, 25 seconds each: any correct answer counts, but the rarer it is, the deeper you dive, from the skin down to the DNA, 7,000 µm below.

*Un jeu de culture biologique, jouable en français et en anglais : plus ta réponse est rare, plus tu plonges.*

## How it plays

- **Daily dive:** the same seven prompts for everyone, renewed at midnight, with a streak and a result to share.
- **Practice:** unlimited rounds on cells, genetics, metabolism, the human body, microbes, or the living world and statistics.
- **Review:** after each prompt, the accepted answers, rarest first, and a short fact about a rare one.

| Tier | Depth |
|---|---|
| Red blood cell | 100 µm |
| Platelet | 250 µm |
| Neutrophil | 450 µm |
| Eosinophil | 650 µm |
| Basophil | 850 µm |
| Stem cell | 1,000 µm |

The tiers follow how rare each cell is in blood.

## Run it

Download the repository and open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: the page, its drawings and the game logic.
- `data.js`: the 44 prompts and their answers. The format is explained at the top of the file.
- `check.js`: checks the prompts for mistakes. Run it with `node check.js` after editing `data.js`.

## Add an answer

In `data.js`, each prompt has six lines of answers, from most obvious to rarest. Answers are separated by `;`, and one answer is written `English/French/other spelling/other spelling`.

## Known limits

- Rarity is an editorial estimate. It is not measured from what players answer.
- The lists are not exhaustive, so a correct answer can be refused.
- This is a study game, not a medical reference.

## Credits

Inspired by the daily trivia game [Krillion](https://krillion.io). Deep Cell is an independent project, not affiliated with it. Built with Claude.
