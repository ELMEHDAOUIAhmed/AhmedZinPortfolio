# Self-hosted fonts

All three families are by [Collletttivo](https://www.collletttivo.it) and released under the
SIL Open Font License 1.1 (see `OFL.txt` in each folder). The OFL allows use, embedding and
redistribution, including on a commercial site; the licence file must travel with the fonts and
the fonts must not be sold on their own.

| Role    | Family         | Source (commit)                                          | Files kept |
|---------|----------------|----------------------------------------------------------|------------|
| Display | Mazius Display | github.com/collletttivo/mazius-display (5798d69)         | Regular, Bold, Extra Italic, Extra Italic Bold |
| Text    | Ronzino        | github.com/collletttivo/ronzino (24df8cd)                | Regular, Medium, Bold + obliques |
| Mono    | Necto Mono     | github.com/collletttivo/necto-mono (db9edb7)             | Regular |

`@font-face` rules live in `src/fonts.css`. Tailwind exposes them as `font-display`,
`font-sans` and `font-mono` (see `tailwind.config.js`).
