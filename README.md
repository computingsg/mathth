# TH Maths Thinkers · Prathom 1 to Prathom 6

Free, interactive maths-thinking practice for Thai pupils from Prathom 1 to Prathom 6 (ป.1–ป.6), mapped to the
mathematics indicators of Thailand's Basic Education Core Curriculum (B.E. 2551, revised B.E. 2560). In English, with a
full **Thai (ภาษาไทย)** toggle on every page.
**Live site:** https://computingsg.github.io/mathth/ (once GitHub Pages is switched on; the home page lists every grade)

- 🔍 **Let's Explore** (มาสำรวจกัน): worked examples revealed one step at a time
- 💡 **Remember** (จำไว้นะ): the key ideas in a few sentences
- ✏️ **Practise** (ฝึกทำ): questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage key `thctmath:v1`; stars from the key this
  site used to share with its sister editions are copied over once)

## Why
Thailand scored 407 in mathematics in PISA 2025, up 13 points on 2022, but only about 41% of 15-year-olds reached the
baseline Level 2, against about 65% across the OECD
([Khaosod English, Sep 2026](https://www.khaosodenglish.com/news/2026/09/18/thai-students-improve-in-pisa-2025-but-remain-below-oecd-average/)).
These pages are higher-order-thinking problem solving that builds understanding, set in everyday Thai life: the night
market, the noodle stall, Songkran and Loy Krathong, temple fairs, colour sports day, the BTS Skytrain and villages in
every region. Pupils meet Chang Noi the baby elephant and four friends: Fatimah (Pattani), Tawan (Bangkok), Boonmee
(Khon Kaen) and Ami, an Akha girl from Chiang Rai.

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1), by way of its Malaysian edition [MY Maths Thinkers](https://github.com/computingsg/mathmy): the Primary 1
to 6 pages were localised for Thailand and translated into Thai. Questions and stories are **original**. Each grade's
topic sequence is modelled on the contents list of a maths-thinking workbook; no text or images from those books are
reproduced. Scene illustrations are **AI-generated** (most were made for the Singapore edition; pictures that only fit
Singapore or Malaysia are being replaced with Thai scenes); Chang Noi and all maths diagrams are hand-coded SVG drawn to match each question.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`), and progress is stored by topic id.

| Grade | Route | Pages | Questions | Topics include |
|---|---|---|---|---|
| Prathom 1 (ป.1) | `#/p1` | 34 | 278 | place value to 100, comparing length, mass and speed, missing signs, < and >, making tens, solids and flat shapes, patterns, counting shapes, queues, sum and difference, undoing number sentences |
| Prathom 2 (ป.2) | `#/p2` | 35 | 313 | odd and even, length and mass, the meaning of × and ÷, brackets, perimeter and area on grids, cube puzzles, missing digits, patterns, trees and intervals, sum and times, difference and times, working backwards |
| Prathom 3 (ป.3) | `#/p3` | 38 | 338 | decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, calendars, meeting and catching up, bar models, age problems, counting, overlapping groups |
| Prathom 4 (ป.4) | `#/p4` | 36 | 315 | number sense, calculation power, seeing shapes, logical thinking, maths modelling, draw a model, work backwards, make a supposition, addition and multiplication principles, overlapping groups, the worst case |
| Prathom 5 (ป.5) | `#/p5` | 36 | 315 | factors and primes, area and surface area, logical thinking, journey graphs, diagrams, supposition, equations, counting routes, colouring maps, overlapping, the worst case and the pigeonhole principle |
| Prathom 6 (ป.6) | `#/p6` | 31 | 277 | clever calculation, recurring decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements, clock hands, work problems, equations, biggest and smallest |

Each grade ends with a Challenge Zone, and has Maths Stories and Maths in Life pages along the way.

One page in each grade starts from something only Thai life provides (`js/content/pN/life.js`, and `js/content/life.js`
for ป.4). Answers are checked by `tools/verify/life.py`.

| Grade | Page | Thai idea |
|---|---|---|
| ป.1 | `#/t/p1L5` Thai Numerals Around Us | the digits ๐ to ๙ |
| ป.2 | `#/t/p2L6` Weighing in Khit at the Market | 1 kg = 10 khit (ขีด) |
| ป.3 | `#/t/p3L5` Two Names for One Year | Buddhist Era and Common Era years |
| ป.4 | `#/t/L3` How Big Is a Rai? | rai, ngan and square wah |
| ป.5 | `#/t/p5L4` When Does It Rain in Bangkok? | a line graph of real rainfall averages |
| ป.6 | `#/t/p6L5` The Morning After Loy Krathong | a pie chart of the krathongs collected in Bangkok |

Each grade also has a **Data and Charts** unit (`js/content/pN/stats.js`, and `js/content/stats.js` for ป.4): pictographs
(ป.1 to ป.3), tables (ป.3, ป.4), bar charts (ป.4, ป.5) and pie charts (ป.6). The charts are drawn by `js/content/charts.js`
from each page's `DATA`, and `tools/verify/stats.py` checks the answers against the same numbers.

ป.3 and ป.4 also have an **Adding and Subtracting Fractions** unit (`js/content/p3/fractions.js` and
`js/content/fractions.js`). The bars are drawn by `js/content/fracs.js`, and `tools/verify/fracs.py` checks the answers.

**Curriculum fit.** Each topic's "Notes for parents & teachers" says where it fits in the Thai indicators. Many pages are
enrichment, and some deliberately go beyond primary (negative numbers, powers, recurring decimals, cylinders and cones,
arrangements, the pigeonhole principle, clock-hand problems). The topic-by-topic map, with the indicators no page covers
yet (mainly mass, percentages and constructions), is in [docs/CURRICULUM-ALIGNMENT.md](docs/CURRICULUM-ALIGNMENT.md).

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution. A few money questions were rescaled ×10 to give
believable baht prices; their verify scripts were updated with them.

## English and Thai
The **EN | ไทย** switch in the top bar saves the choice in `localStorage` (`mmt-lang`) and reloads the page; a link with
`?lang=th` (or `?lang=en`) sets it once. `<html lang>` is `en` or `th`. Thai text uses Mitr (headings) and Noto Sans
Thai Looped (body) from Google Fonts. Answer checking is the same in both languages: numbers never change, Thai digits
(๐–๙) are read as 0–9, and the answer parser ignores units such as `฿`, `baht`, `บาท`, `ซม.`, `กก.` and `นาที`.

How the Thai text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary in `js/i18n.js`; `t('English')`
   returns the Thai in Thai mode.
2. **Catalog** (grade, part and unit titles, blurbs, topic titles): `i18n/th/catalog.json`, English → Thai, fetched at startup.
3. **Topic content**: translators write `i18n/th/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/th/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                  # build js/i18n/th/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, Thai]`. Before a topic is shown in Thai mode, the browser
   fetches that grade's file once, walks the topic with `js/walk.js` and swaps in each string whose English hash still
   matches. A missing, stale or unreachable translation simply stays in English.

Text drawn inside SVG diagrams (labels such as "Snacks & drinks") is not yet translated and shows in English.
See `LOCALISE.md` for the localisation and translation rules.

## Develop
A plain static site, with no build step (only the Thai content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # Thai layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has Thai
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Prathom 4) and `js/content/p1/` … `js/content/p6/` (the other grades); each folder
has a `catalog.js` course map. SVG drawings (Chang Noi, the pupils and the maths diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg) via [computingsg/mathmy](https://github.com/computingsg/mathmy).
