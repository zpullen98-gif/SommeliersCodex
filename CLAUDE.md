# The Sommelier's Codex — PWA

Installable, offline-first study app covering **all four CMS levels** —
Introductory, Certified, Advanced, Master — in one install. Vanilla JS, no
frameworks, no build step. Split from the single-file
`Downloads/cms-certified-practice-exam_22_1.html` into this project (Aug 2026),
then extended with the Intro import and authored Advanced/Master banks.

**The owner's rule, 2 November 2026.** Outside Of Time is the owner's own study tool, never sold and used by the owner
alone: the Codex carries no privacy policy, terms, pricing page, legal footer, disclaimer, paywall, subscription, account
or permission gating, and none may be added. codex25's non-affiliation line (`V25_NONAFFIL`) stays a constant, since
`check-home.js` reads it, and is drawn nowhere: codex54's section 15 makes `v25Colophon` draw nothing and takes the line
out of codex32's More (its About group, which held it alone, leaves whole) and codex53's CMS root, and `check-card.js`
holds home, the level page, the CMS root, the Library and More free of it.

**Who maintains what, 15 November 2026.** On 15 November 2026 the owner said he no longer works with ChatGPT, so from
that date Claude maintains every file, test and gate in this repository, including those this document calls ChatGPT's.
They are changed with care, a pin moving only with the fact it pins. The rule that published layers are never edited
(`js/codex1.js` to `js/codex58.js`, `boot.js` and `core.js`) is unchanged. Where a section below says a layer edits
none of ChatGPT's files or that no gate of ChatGPT's changed, it records how that edition was built.

## The review edition, 11 October 2026

Every question of the four banks was read line by line (the Régionale and Village banks in their rewrite modules, the
Premier Cru and Grand Cru banks in place), with the four levels' chapters, the 47 grape profiles, the Floor, Pairing and
Service data, and the exam format against the Court's own pages (`docs/certified-exam-2026.md`). The reviewers' logs
are under `.scripts/review/findings/`; what each integrator applied, every gate and every moved id are in
`.scripts/review/applied-rewrite.json` and `.scripts/review/applied-direct.json`. What moved: the Village tasting is
four wines, two white and two red, the written grid, 45 minutes (codex39, below); Ausbruch is taught as the current law
(the name Rust's alone since 2016, Ruster Ausbruch DAC at Trockenbeerenauslese weight from the 2020 vintage), never as a
rung between Beerenauslese and Trockenbeerenauslese; red Rioja Gran Reserva is 60 months with at least 24 in cask and 24
in bottle in every bank, chapter and region article; and the shown strings of the banks (the Régionale reference rows of
`js/data-intro.js` among them), chapters, grapes, producers, Floor and Pairing carry no em or en dash, no glyph at or
above U+2190, never the retired word, and per cent and towards wherever the string is not a stem (an accept list is
never shown, keeps its old form and gains the British one where the grader would not already take it). **Stems move
ids.** In the Régionale and Village banks an id is minted from the stem when `rewrite/ship.py` builds the bank, so a
reworded stem is a new question: its old progress is orphaned and it starts fresh (52 moved in this edition, each listed
old to new in both applied files; until the edition is committed `rewrite/check-ids.py` and `rewrite/check-regression.py`
exit 1 against HEAD, and `--logged .scripts/review/applied-rewrite.json` accepts exactly the logged moves and revoked
answers and fails on any other). Reword a Régionale or Village stem only when the stem itself is wrong or breaks a house
rule, and log the move. The Premier Cru and Grand Cru ids are frozen
literals, so a stem edit there moves no id, but it moves the stem-prefix keys of `rewrite/check-paid.py`: re-key an
entry of `rewrite/paid_known.py` only when it is the same flag on the same question with only the stem prefix changed,
never to admit a new flag. American spelling left in stems stays, listed for the owner. `rewrite/check-primer-similarity.py`
compares the Régionale chapters with the imported source at `8d535c8^` (`--ref` or `OOT_PRIMER_REF` changes it), since
`js/data-primers-intro.js` has held the rewrite itself since that commit.

## Illustrated reading guides (codex33, October 2026)

`js/data-teaching-images.js`, `js/teaching-cache.js`, `js/codex33.js` and
`css/house-teaching.css` add optional, closed teaching guides to reference views.
Layer 36 also links guides from revealed cards, never question/card fronts.
See `assets/teach/README.md` for the exact image budget,
caption and versioning contract, separate future zoom-map collection and source
checks. Current atlas-v3 artwork retains the reviewed geometry, joins and
installation-specific offline map keys.
Source worker is `codex-v125`; its two teaching imports have query versions which
must follow the matching index versions. New work belongs in the next layer
(codex61: codex34 is the colour/bottle-shape layer, codex35 the components layer,
codex36 the illustrated study index, codex37 the culinary companion, codex38 the producers layer,
codex39 the regions in depth, codex40 The Cellar Compass, codex41 Brennan's, the house tab,
codex42 the Learning Compass, codex43 short study rounds, codex44 unified library search,
codex45 the Regional Field Atlas, codex46 The Wine Workshop, codex47 the Wine Atlas tab,
codex48 the focused house learning flow, codex49 the house answer readings,
codex50 explicit spoken assessment, codex51 exact missed-skill recovery,
codex52 contextual Wine Atlas links, codex53 the CMS edition, codex54 the five-star card and the flow,
codex55 the Wine Atlas tab and More's Library, codex56 the Wine Atlas as a course,
codex57 the Grapes tab at the table, codex58 the producers and their flagships,
codex59 the Champagne houses of the house tab, codex60 the past wine list: their sections follow).

## The producers and the words (codex77, 24 December 2026)

The review's wave 6d on the Codex side: rows 30 (living people) and 31 (judging superlatives) in every served body. No
layer is drawn; the worker is `codex-v143` and `index.html` moved the `?v=` of each data file changed (data-producers,
data-master, data-advanced, data-intro, data-questions, data-regions, data-flagships, data-cms, data-champagne). The
pack and the list are the Wave 6d edition (WorldTable fd8a46f, edition `2026-12-24T22:00:00.000Z`).

- **The gate**: `.scripts/check-people.js` reads WorldTable's `tools/house/people.json` and the word list of its
  `tools/house/praise-lint.mjs` (through `WORLDTABLE_SRC`, else `../WorldTable` beside the Codex root) and keeps no
  copy of either, with the flagship and Champagne people lists and `.scripts/people-codex.json` (the living names only
  the Codex carries, and a `dead` list of people another list holds as living whom two sources record as dead: John
  Gladstones, Richard Smart). A name that is a house's own (a Library producer or wine, a flagship producer or wine, a
  Champagne house, a WorldTable houseName) stands. It skips ids, category names, source titles, the grader's accept
  lists and the Court's own guide as the CMS tab quotes it, and its `ALLOW` list names the plain senses the word list
  reads as praise (the great majority, the Great Plain, a name's translation, a year the house judges exceptional, the
  greatest share, the best chance, two sayings quoted as said). It fails on any body naming a listed living person or
  carrying a judging word, and on a retired question dealt; `--report` prints the counts, `--list <body>` the findings;
  one mutation or more per check, caught by name.
- **The counts, judging words and living people, before and after**: producers 226 and 142 to 0 and 0; Introductory
  144 and 2; Certified 77 and 2 (1 once Gladstones was found dead); Advanced 49 and 25; Master 72 and 22; regions 113;
  grapes 0; Champagne 1; flagships 36; CMS 32; all now 0.
- **The paths**: the Library, Master and Advanced by exact replacement asserted once inside each record; the rewrite
  modules, then `build.py --all`, `ship.py --dry-run`, `ship.py`, `fix-accents.cjs`, `check-ids.py --logged
  .scripts/review/applied-codex77.json` (one logged move), `check-regression.py` (0 lost), `check-cross-category.py`
  (0 pairs); the region fragments then `build-regions.cjs` (1524 kept, `pin-ids.cjs --check`); the flagship, Champagne
  and CMS fragments through their builds, the frozen keys files unchanged.
- **The ids**: every reworded stem keeps its id. 66 rows join `PINNED_IDS` in `rewrite/lib.py`; the CMS gains
  `.scripts/cms/pinned.json` (id to the stem as it now reads, read by `build-cms.cjs` and `check-cms.js`), seven stems.
- **Retired, never deleted**: a question whose answer is a living person is kept whole with its id, a `retired` date
  and a `why`, and never dealt: `m-aj8wnc3y` and `m-bsg27up0` in `MASTER_RETIRED` (after `m-web6mt5j`), `a-zqn7pble`
  in the new `ADV_RETIRED` (`js/data-advanced.js`), `i-x6dl663k` in the new `INTRO_RETIRED` (`js/data-intro.js`, after
  INTRO_QUESTIONS, which ship.py preserves). Each is replaced under a new minted id (`m-9tqx65f5`, `m-jy0qkoyy`,
  `a-fje9ko9m`, `i-4qifh8dn`), so the banks keep 576, 720 and 1778.
- **Pins moved**: the worker mutations of check-codex61 to 76 and check-winelist start from `codex-v143`; the swapped
  tags mutations of check-champagne and check-flagships name the moved `?v=`; check-cms reads the CMS pins; the four
  PUBLISHED record prints of check-flagships moved with the reworded fragments (the keys prints unchanged). The find
  facets were rebuilt on the 6d list (its Champagne section renamed), `data-find-facets.js?v=2`.
- **Left**: the rewrites say "top", "leading" or "most widely known" where the fact behind the praise is not in the
  record; the WorldTable lint passes them, the flagship schema's stricter rule refuses "top", and a later pass may
  want each said as its fact. The accept lists still carry the old answers (people's names among them), as graders.

## Older rooms: the old rows folded, the founding typed (codex90, 28 December 2026)

The review's Wave 8, its content half. The owner's rule: nothing is deleted; a room that only repeats a newer one
comes off the main menus and is kept whole under one Older rooms door in More, and every old address still opens
it. `.scripts/older-rooms/MEASURE.md` (from `.scripts/older-rooms/measure.cjs`) measures each candidate by count:
the Terroir Atlas (TERROIR, 61 rows, every one repeated by its region page and the map sheets' guides) and the old
Producer Codex (PRODUCERS, 75 rows, every one matched in WINE_PRODUCERS) fold; `#/practise` (the Flashcards root,
66 of its 70 doors nowhere else) and the map tables of js/data-maps.js (all read by `mapRegions`, the sheets hold
the owner's drawn maps) stay. No data file loses a row; TERROIR and PRODUCERS stay loaded for their live readers.

`js/codex90.js` is loaded after codex89 and before boot (`?v=1`), with `js/data-founding.js` (`FOUNDING`, by join
key, built by `.scripts/founding/build-founding.cjs`, `--check --complete`) just before it; the worker is
`codex-v158` (v157 at the cut; v158 joins the menus of 29 December 2026). The Older rooms page is `#/v/olderrooms` (a row in More, `#v90-more-row`); the old Producer Codex
opens whole at `#/v/oldproducers`, drawn by reference.js's own prodView (`_v16ProdView`); each folded room carries
"An older room, kept whole. Its newer home: ..." with a door. After each draw of Home, the Library, More, the Atlas
root and the bar's roots, a door to a folded room (`V90_DOORS`) is taken off the page; Find finds the rooms in an
Older rooms group. The founding line, "Founded {year} by {foundedBy}, {place}" with each empty part left out and
the note and sources folded beneath, stands on the house producer's page, the Producers index row and the flagship
page; a print of the same year alone is replaced, a print that says more stays beside it, a print whose year
differs stays and the line leaves its year out (the differences are listed in MEASURE.md). The Library's voice:
published layers' shown strings are swapped once each by `V90_VOICE` (a selling word, an American spelling, a
living person's name); js/reference.js is swept by `.scripts/older-rooms/voice.cjs` (`--check`). Every shown
string is in `V90_WORDS`, `V90_ROOMS` or `V90_VOICE`. Its gate is `.scripts/check-codex90.js`.

## Weight: the flagships split (codex89, 28 December 2026)

The review's Wave 8, its engineering half (engineering-03 and 04). Nothing the owner sees changes: every flagship's
content, ids and addresses are as they were. `.scripts/flagships/build-flagships.cjs` now writes
`js/data-flagships.js` as a boot file (about 1.1 MB, was 4.0 MB): `FLAGSHIPS` with each record's boot fields only
(id, key, group, region, producer, producerId, place, the wine's name and appellation, the two cards and the two
questions), `FLAGSHIP_GROUPS`, `FLAGSHIP_META` and `FLAGSHIP_SPLIT` (the shipped order of the fields and each group
file with a stamp). The rest of each record (say, founded, the wine in full, table, story, others, traps, sources)
stands in `js/flagships/<group>.js`, one file a group, setting `FLAGSHIP_LONG[group]`. The measure of which reader
needs which field is `.scripts/flagships/SPLIT.md`; cards and questions stay at boot because the due counts, decks,
drills and the engine's qidAudit, findByKey and srsRecord read them at once. `--check` holds every file to the build;
the rejoin (`.scripts/flagships/rejoin.cjs`, `WHOLE_SHA`) proves boot and group files together are the whole master
held at 223bd40, key for key. Every tool that reads the flagships' text (check-people, the gates) reads them through
the rejoin, never the boot file alone.

`js/codex89.js` is loaded after codex88 and before boot (`?v=1`; the data is `?v=7`); the worker is `codex-v156`.
`v89Long(group)` loads a group once by a script tag and makes its records whole in `FLAGSHIPS` (`v89Whole(id)`); a
house page and a group page (the views `flagship` and `flaggroup`, the only published draws of a long field) wait
for their group with a Loading line and then draw unchanged; a failure says "Could not load; try again" with a
retry. `v89Settle()` folds groups whose files a sandbox has already run. Every shown string is in `V89_WORDS`.
The worker installs `ASSETS` (now with the 137 group files and codex89) with `cache: 'no-cache'` in batches of six,
writes nothing until every answer is in and ok, and fails the install otherwise, so no half cache is kept. Its gate
is `.scripts/check-codex89.js`.

## The Wine class (codex88, 27 December 2026)

The review's wave 7k. The 38 Wine class must knows of the Brennan's pack (the owner's three class sheets of 15
November 2026) become three short courses (the owner's "Read, then questions"): the aroma wheel (15 notes), Burgundy
(12) and the vocabulary (11). `js/data-class-courses.js` (`CLASS_COURSES`, built by
`.scripts/class-courses/build-class-courses.cjs` from `courses.json`, reading the pack from `OOT_SHARED`; never edited
by hand; `--check` exits 1 when stale) holds each course's notes by must know id and title, in the sheets' order, and
two questions a note, four options each, ids `wcq-<10 hex>`, every answer said in its note. A note's body is never
copied into the file: the page reads it from the house pack as the pack holds it. Notes that disagreed with the
Codex's records were fixed in the pack (WorldTable wave7k), each old wording kept under `was`.

`js/codex88.js` is loaded after the data file, both after codex87 and before boot (`?v=1`); the worker is
`codex-v155`. The layer edits no earlier layer and no data body; its wrappers (`v32Apply`, `v32Arg`,
`v32ParentRoute`, `v27IsHouseKey`, `v27IsHouseQ`, `v78AfterDraw`, `v72MenuHtml`, `v32SearchResults`) are typeof
guarded; every shown string is in `V88_WORDS`; its CSS is in `v88-style`. Its gate is `.scripts/check-codex88.js`;
`check-people` reads the courses as a body.

- **The Wine class** (`#/v/wineclass`): the three courses, each "n of m done". A course
  (`#/v/wineclass/<course>`) lists its notes, ticked or not yet, with a Continue to the first note not ticked. A note
  (`#/v/wineclass/<course>~<note>`) shows the pack's title and body, then its two questions; it is read when drawn and
  ticked when read and both questions answered. A question whose front another shares with a different answer, or
  whose options say its answer twice, is never dealt.
- **The store**: `oot-codex-wineclass-v1`, one of codex63's carried slots (`{ notes: { <id>: { read: 1, a: { <qid>:
  1 } } } }`), so the backup holds the ticks. Answers are recorded with statRecord under their `wcq-` ids as house
  questions, so no level, Court bar or sitting card counts them. The stored level never moves; no wine or dish is
  drawn.
- **The doors**: Burgundy from the Burgundy region page (`#v88-region`, after codex69's chapter, whichever sheet is
  chosen); the aroma wheel from the tasting hub (`#v88-hub`, after `#v71-hub`); the vocabulary from the service
  practical's menu (`#v88-sheet`); all three from Brennan's Rehearse (`#v88-rehearse`) and Find ("wine class", "class
  notes", "aroma wheel").

## The Champagne houses and districts (codex87, 27 December 2026)

The review's wave 7j. Three houses join the houses room after the class sheet's 23, the three with no page and the
most current rows on the list (the owner's "List count"): Charles Heidsieck, Rare (list key `rare-champagne`) and
Benoît Lahaye, a grower at Bouzy. They are `plan.json`'s `more` roster, each a fragment refuted and built by
`build-champagne.cjs` into `js/data-champagne.js` (26 houses, 78 cards, 78 questions) with no class sheet entry, and
joined by `build-join.cjs`. `js/data-champagne-districts.js` (`CHAMPAGNE_DISTRICTS`, built by
`.scripts/champagne-districts/build-districts.cjs` from `districts.json`, reading the pack from `OOT_SHARED`; never
edited by hand; `--check` exits 1 when stale) holds the four districts the region record gives villages (Montagne de
Reims, Vallée de la Marne, Côte des Blancs, Côte des Bar), ids `chd-<key>`: villages with their Grand Cru flags, soils,
the lie of the land, the grape each leans to and its style, every fact on the region record or two sources by
different publishers; the houses whose record places them there; and the list's current rows (entries, never past) by
the village the pack or a house record gives, else under elsewhere.

`js/codex87.js` is loaded after the data file, both after codex86 and before boot (`?v=1`); the worker is
`codex-v154`. The layer edits no earlier layer and no data body; its wrappers (`V59_VIEWS.champagne.draw`,
`v32Apply`, `v32Arg`, `v32CardFace`, `v32CardHtml`, `v32DeckDef`, `v32Grade`, `v32ParentRoute`, `v27IsHouseKey`,
`v27IsHouseQ`, `v78AfterDraw`, `v32SearchResults`) are typeof guarded; every shown string is in `V87_WORDS`; its CSS is
in `v87-style`. Its gate is `.scripts/check-codex87.js`; `check-people` reads the districts as a body, and
check-champagne peels codex87's wrappers as it peels codex79 to 86.

- **The houses room**: the sheet's 23 in the sheet's order under the sheet's heading, then the three under "On our
  list, not on the class sheet", then the four districts. A house page says "n on our list" (the join's current rows
  of the house's keys) and In the Codex holds a door to its district.
- **A district page** (`#/v/champdistrict/<id>`): villages and grand crus, soils, the lie of the land, the grape it
  leans to, style, the houses there (doors), and On our list by village, each producer's rows folded, a row a door to
  its card where the floor holds a current wine. Doors: the Champagne region page (`#v87-region`, after codex69's
  chapter), the houses room, each house page in it and Find (a district's name, or "district").
- **The drill** (`chd:all`, `chd:<key>`) on codex32's card screen: a village to its district, a district to its grape;
  a front with two right answers is never dealt. Answers are recorded under their `chd-` ids, a house drill, so no
  level, Court bar or sitting card counts them. The stored level never moves.
- **Open**: the list counts all current entries, so Rare reads 13 (its glass row among them) and Benoît Lahaye 9 (one
  red still wine), where the owner's question counted 12 and 8.

## The sources' dates and Rules that moved (codex86, 27 December 2026)

The review's wave 7i. Every source of the region readings (941) keeps its `asOf` as it was and now carries two dates,
written into the fragments by `.scripts/regions/source-dates.cjs` (`--check` exits 1 when one disagrees) and built into
`js/regions/<sheet>.json`: `published`, the edition or publication date, empty where none is known (306), and `read`,
the date it was read (a full `asOf` from October 2026 on, else the author date of the first commit whose copy of the
fragment holds that title; the whole history is needed). Titles settled by hand are in `source-dates-hand.json`, each
with its reason. `.scripts/regions/law-sections.cjs` names each record's law sections (an article's or a technique's
`law`, a country's `ladder` and `labels`, and `deeper.law`) and the sources each rests on, in `law-sections.json`;
`build-regions.cjs` gives each a `recheck` date a year after the latest read date of its sources (the owner's "A year
after read"). `js/data-rules-moved.js` (`RULES_MOVED`, built by `.scripts/rules-moved/build-rules-moved.cjs` from
`rules.json`, newest first; `--check`, with `--against <file>` for a gate's copy) holds forty rule changes, each resting
on a record whose text carries the year or on two sources by different publishers.

`js/codex86.js` is loaded after the data file, both after codex85 and before boot (`?v=1`); the worker is
`codex-v153`. The layer edits no earlier layer and no data body; its wrappers (`v39Sources`, `v45CourseSources`,
`v46Sources`, `v39Details`, `v46Section`, `v32Apply`, `v32Arg`, `v32CardFace`, `v32CardHtml`, `v32DeckDef`,
`v32Grade`, `v32ParentRoute`, `v27IsHouseKey`, `v27IsHouseQ`, `v78AfterDraw`, `v32SearchResults`) are typeof guarded;
every shown string is in `V86_WORDS`; its CSS is in `v86-style`. Its gate is `.scripts/check-codex86.js`;
`check-people` reads the rules as a body.

- **The two dates**: codex39's source lists, codex45's references from the regional reading and codex46's technique
  sources say "published {date} · read {date}" in place of the asOf wording; an empty published is left out.
- **The recheck**: a law section says "Recheck by {date}" (the earliest of its sections' dates), and "Due a recheck"
  once the device's date is past it, never worded as wrong.
- **Rules that moved** (`#/v/rulesmoved`, arg a region slug or country key for that place's changes): each change a
  card with its year, what it was, what it is now, a door to its region and its sources where no record holds it. A
  drill (`rm:all`, `rm:<slug>`) on codex32's card screen: the front the region, the year and what it was, the back what
  it is now; a front two changes share with different answers is never dealt. Answers are recorded under their `rm-`
  ids, a house drill (codex27's house key test widened), so no level, Court bar or sitting card counts them. Doors: the
  Atlas, Find ("rules", "changed", "moved") and each region or country page with a change (`#v86-door`). The stored
  level never moves.

## Compare pairs and twins (codex85, 27 December 2026)

The review's wave 7h. `js/data-compare-pairs.js` (`COMPARE_PAIRS`, built by `.scripts/compare-pairs/build-compare-pairs.cjs`
from `pairs.json`, `chosen.json` and the wine list read on 28 November 2026 through `measure.cjs`; never edited by hand;
`--check` exits 1 when stale) holds thirty region pairs, the ones a guest is likeliest to ask about from the list's
busiest sections (the owner's "List first"), each with 3 to 5 lines on what separates the two, one guest line, and each
side's current rows on the list by row number (the list file's entries, never its past). `js/data-twins.js` (`TWINS`,
built by `.scripts/twins/build-twins.cjs` from `facts.json`; `--check` exits 1 when stale) holds fifty facts, each asked
by two or more questions across the banks. Both builds take `--against <file>` with `--check`, for a gate's copy.
`js/codex85.js` is loaded after both, all three after codex84 and before boot (`?v=1`); the worker is `codex-v152`. The
layer edits no earlier layer and no data body; its wrappers (`v56CmpHtml`, `v32SearchResults`, `render`, `statRecord`,
`v39StartDrill`, `v70StartThread`, `v56StartDueDrill`, `v63StartCourtDue`, `v58StartQuiz`, `v25FirstTen`,
`v53StartDrill`, `v73QuestionItems`, `v73VillageQs`, `v73Quick`, `v73Skip`, `v84Dealable`, `v84Round`) are typeof
guarded; every shown string is in `V85_WORDS`; its CSS is in `v85-style`. Its gate is `.scripts/check-codex85.js`;
`check-people` reads the pairs as a body.

- **Compare**: a Pairs list of the thirty (`#v85-pairs`, each a door to `#/v/v56compare/a~b`) after the free chooser,
  which stays; a curated pair, either way round, draws its lines, its guest line and each side's "n on our list"
  (`#v85-pair`, the count codex29's read of the list file, a fold that opens the rows, those with a floor card first,
  each a door to its card) above codex56's side by side, which stays. A region page carries Compare with (`#v85-with`):
  its pairs and the free chooser. Find answers "compare" and "versus" with the pairs, those naming the regions asked
  for first.
- **The bury, the whole day** (the owner's answer): answering any member of a fact (`statRecord`, wherever) writes the
  fact's day (the device's local date) and the member in `oot-codex-twins-v1`, one of codex63's carried slots, so the
  backup carries it and an import joins it. For the rest of that day the other members are held back from every deal
  that draws from a pool larger than it deals: the chained session (questions due, something new, and in the run), the
  quick quiz, Review, the daily round, endless and the other core rounds, The guest says and the subject deck, Test me
  and the three before a chapter, the Atlas and Court rounds due, the thread drill and a drill of several regions. A
  fixed whole set (a region drill of one region, a mock, an exam, a whole section or subject) keeps its size, the
  twin moved to the end and marked Asked today. No grade changes; the next day the twin is dealt as before. The
  stored level never moves.

## The region questions (codex84, 27 December 2026)

The review's wave 7g. Twelve regions, the twelve with the most current wines on the house list weighted toward what the
Certified syllabus asks (`.scripts/regions/twelve-7g.json`, measured by `measure-7g.cjs`: burgundy, bordeaux,
champagne, napa-sonoma, rhone, alsace, rioja, piedmont, veneto, loire, douro, tuscany), now hold 17 to 21 questions
each, written into their fragments and built into `js/data-regions.js` by `build-regions.cjs` (never edited by hand;
the old ids pinned). They need no code: the region drill, the quick quiz and the session's Wine Atlas questions deal
them through `REGIONS`. `js/data-guest-court.js` (`GUEST_COURT`, 60 questions over the 44 syllabus subjects, generated
by `.scripts/guest-court/build-guest-court.cjs` from `questions.json`, never edited by hand; `--check` exits 1 when
stale) holds the Court's facts asked as a guest would ask them, each under one subject with the CMS ids it rests on.
`js/codex84.js`, loaded after it, both after codex83 and before boot (`?v=1`); the worker is `codex-v151`. The layer
edits no earlier layer and no data body; its wrappers (`v27IsHouseKey`, `v27IsHouseQ`, `v73GradeQ`, `v73SrcName`,
`v73QuestionItems`, `v70SubjectPage`, `v74GuestHtml`) are typeof guarded; every shown string is in `V84_WORDS`; its
CSS is in `v84-style`. Its gate is `.scripts/check-codex84.js`; `check-people` reads the guest questions as a body.

- **The guest's questions**: a deck on each syllabus subject page (`#v84-deck`, after the step), a round of every
  subject under The guest says (`#v84-guest`), both dealt on codex73's sheet, and in the chained session's question
  pool every one asked and not yet held, the ones last missed first, each once (one never asked is not due, so a
  fresh device's questions due stay empty, as codex73 holds).
- **One front, one answer**: a guest question whose stem a guest, Certified or region question shares with a different
  right answer is never dealt.
- Answers are recorded under `gq-` ids, which codex27's house key test now reads as house drills: no level, no Theory
  bar, no sitting card and no spaced review counts them, and a miss goes to no miss list. The stored level never moves.
- The compare pairs and the fact tags are the next edition, not this one (codex85).

## The grape tiers (codex83, 26 December 2026)

The review's wave 7f. `js/data-grape-tiers.js` (`GRAPE_TIERS`, generated by `.scripts/grape-tiers/build-grape-tiers.cjs`
from the research files of `.scripts/grape-tiers/research`, never edited by hand; `--check` exits 1 when stale) and
`js/codex83.js`, both loaded after codex82 and before boot (`?v=1`); the worker is `codex-v150`. The first twelve are the
twelve of the Court's twenty with the most current rows on the list (`twelve.json`, counted by `count-list.cjs`); the
twenty blind tells are in `research/blind.json`, each resting on lines of that grape's `GRID_READS`, and the faults any
wine can show (cork taint, oxidation from a failed closure) are named once, in `research/common.json`. The layer edits no
earlier layer and no data body; its wrappers (`v68GrapePage`, `v32SearchResults`, `v32CardFace`, `v32CardHtml`,
`v32DeckDef`, `v27IsHouseKey`, `v27IsHouseQ`) are typeof guarded; every shown string is in `V83_WORDS`; its CSS is in
`v83-style`. Its gate is `.scripts/check-codex83.js`; `check-people` reads the grape tiers as a body.

- **The grape page**: after codex68's structure card, Tiers (each rung's term, meaning and law, low rung first in the
  law's own order, or the reason a grape has none; where the grape's ladder exists a door to `#/v/ladder/<id>` with
  codex81's own "n on our list", never a second count), The ageing arc (young, developing, mature: the grape, not the
  bottle), What can go wrong (In the glass, then At service) and The blind tell (the twenty alone). Each folded beneath
  its heading; codex68's chips gain one after Structure for each section drawn.
- **The drills**: Which tier does this term name (`gtr:t`) and Which grape does this blind tell describe (`gtr:b`), a
  round of ten on codex32's card screen. A card whose front another card shares with a different answer (Premier Cru,
  Grand Cru, Riserva) is never dealt. Answers are recorded under `gtr-` ids (the grape table keeps `gt-` as its own, as check-grapes-table requires), which codex27's house key test now reads as
  house drills: no level, Court bar or sitting card counts them (codex70's rule).
- **Find**: the word tier, a rung's term (Spätlese, Gran Selezione) and the words blind tell open the right grape's
  section.
- Nothing is stored beyond the drill records, no wine of the list is drawn but through codex81's count, and the stored
  level never moves.

## The maps (codex82, 26 December 2026)

The review's wave 7e. `js/data-field-atlas.js` (`FIELD_ATLAS`, 146 maps, generated by
`.scripts/atlas-regions/build.cjs`, never edited by hand) now holds a map for every region, the fourteen that had none
among them, and Burgundy in three sheets (`burgundy-chablis`, `burgundy-cote-d-or`, `burgundy-chalonnaise-maconnais`,
each `part: true`, `slug: 'burgundy'`) beside its overview, which is unchanged. Each map's numbered places are the
must-show places of `.scripts/atlas-regions/must-show.json` (`must-show.cjs`, its hand review in
`must-show-curation.cjs`; `--check` exits 1 when an input moved) with the places drawn before; `areas` are labelled in
italics without a number; `context` holds the filler towns, off the drawing and never deleted. `js/codex82.js`, loaded
after codex81 and before boot (`?v=1`); the worker is `codex-v149`, and the new SVGs live under `maps/regions-v1/`,
held by the worker's field map cache as the others are. The layer edits no earlier layer and no data body; its
wrappers (`v55MapHtml`, `v55Choose`, `v55PinShow`, `v56FoldRoute`, `v45SearchText`, `v56QPlaces`,
`v56MapName`) are typeof guarded; every shown string is in `V82_WORDS`; its CSS is in `v82-style`. Its
gate is `.scripts/check-codex82.js`.

- **The sheet chooser**: Burgundy's region page draws Overview, Chablis, Côte d'Or, Chalonnaise and Mâconnais as
  codex55's chips, the overview first and pressed, each redrawn in place with its own areas and Other towns; a
  district's mark chooses the overview again first. A sheet's address `#/v/fieldmap/<id>` (folded by codex56 into the
  region's page) opens Burgundy with that sheet chosen.
- **Under each map** (region page, country page): the areas, then the folded Other towns, the map's `context`
  places. The atlas filter reads both.
- **The map quiz** deals every numbered place but a context town and the map's own name; codex63's rule that a dot
  within 24 px of another at 390 is asked by name stands. A sheet is named by its own title. Virginia has three
  numbered places and no quiz.
- Nothing is stored: no address beyond the new maps' own `#/v/fieldmap/<id>`, and the stored level never moves.

## The ladders (codex81, 26 December 2026)

The review's wave 7d. `js/data-ladders.js` (`LADDERS`, generated by `.scripts/ladders/build-ladders.cjs` from
`INTRO_CLASS`, the sources of `.scripts/ladders/reference.json` and the printed list, reusing codex80's answer file and
hand map, never edited by hand; `--check` exits 1 when stale) and `js/codex81.js`, both loaded after codex80 and before
boot (`?v=1`); the worker is `codex-v148`. The layer edits no earlier layer and no data body; its wrappers
(`v32Apply`, `v32Arg`, `v32ParentRoute`, `v32CardFace`, `v32CardHtml`, `v32DeckDef`, `v27IsHouseKey`, `v27IsHouseQ`,
`v32SearchResults`, `v78AfterDraw`) are typeof guarded; every shown string is in `V81_WORDS`; its CSS is in
`v81-style`. Its gate is `.scripts/check-codex81.js`; `check-people` reads the ladders as a body.

- **The pages**: `#/v/ladders`, the 21 ladders in the file's order (the 1855 first) and the trap questions no ladder
  holds, by country; `#/v/ladder/<id>`, its rungs top first, each with its line, where the line comes from and "n on
  our list" opening its rows (current rows only: list line, price, bin, doors to the served card and the vertical,
  never a past wine's). A rung with no row draws no count; a rung beside the ladder is marked and never ordered.
- **The traps**: each ladder's trap questions answered in place, graded as the classification quiz grades them
  (`statRecord`, `missAdd` on a miss), the question as `INTRO_CLASS_TRAPQ` holds it, so its key is unchanged; the
  `tq-` keys of `trap-keys.json` stop the build when a question moves.
- **Two drills** on codex32's card screen: `lad:o:<id>` (Put it in order) and `lad:r:<id>` (Which rung is this row),
  a round of ten. A row's front is its name masked of the rung's words, its vintage and its list page; a front shared
  by two rungs is never dealt (`v81Shared`), and the tawny styles and the Austrian categories have no row drill
  (their rungs are not exclusive), nor does a ladder whose rows all stand on one rung. Answers go to `statRecord` under the `lad-` card id; codex27's house key test is
  widened to `lad-`, so no level, no Court bar and no sitting card counts them. The stored level is never moved.
- **The doors**: `#v81-atlas` on the Atlas root, `#v81-class` on the classification pages (the index, and each
  country's own ladders), `#v81-cms` under the thread Ladders and labels, `#v81-find` in Find (ladder, 1855,
  Prädikat, a ladder's name). Back returns where the page was opened from, a country's classification page to that
  country.

## The list drills (codex80, 26 December 2026)

The review's wave 7c. `js/data-list-drills.js` (`LIST_DRILLS`, generated by `.scripts/drills/build-list-drills.cjs`
from the printed list with the hand map `corrections.json` and the rosters of `reference.json`, never edited by hand;
`--check` exits 1 when stale) and `js/codex80.js`, both loaded after codex79 and before boot (`?v=1`); the worker is
`codex-v147`. The layer edits no earlier layer and no data body; its wrappers (`v32CardFace`, `v32CardHtml`,
`v32DeckDef`, `v32ParentRoute`, `v27IsHouseKey`, `v27IsHouseQ`, `v78AfterDraw`) are typeof guarded; every shown string
is in `V80_WORDS`; its CSS is in `v80-style`. Its gate is `.scripts/check-codex80.js`; `check-people` reads the answer
file as a body.

- **One front, one answer:** a card whose masked name and vintage match another card's with a different answer is never
  dealt (`v80Shared`), since its question would have two right answers; the answer file keeps it.
- **Three drills** on codex32's card screen, decks `ld:burgundy`, `ld:bordeaux` and `ld:germany`, a round of ten (never
  asked first, then last missed): Burgundy asks a row's village, then its level; Bordeaux a chateau's growth on the
  roster the card names; Germany a row's Pradikat (or its dry term), then the Pradikat's place in the order. Choices are
  the deck's own answers. The answer shows each pick, the row's list line and price, the reference, and doors to its
  served card and its vertical. Past rows are never dealt.
- **The store**: each answer is recorded with `statRecord` under `ld-<card>-<question>`. codex27's house key test is
  widened to the `ld-` prefix, so the house drill rule holds: no level, no Court bar and no sitting card counts them,
  and the spaced review never deals them. The stored level is never moved.
- **The doors**: `#v80-rehearse` on Rehearse, `#v80-list` under the full list's head, `#v80-region` on the Burgundy,
  Bordeaux and German region pages.

## The verticals (codex79, 25 December 2026)

The review's wave 7b. `js/data-verticals.js` (`VERTICALS`, generated by `.scripts/verticals/build-verticals.cjs` from
the printed list, never edited by hand; `--check` exits 1 when stale) and `js/codex79.js`, both loaded after codex78
and before boot (`?v=1`); the worker is `codex-v146`. The vintage table gains `seasons` (the research files bordeaux,
burgundy-early, loire, napa, santa-barbara, veneto and alsace, linted by build-vintages as a Burgundy note is). The
layer edits no earlier layer and no data body; its wrappers (`v78RowCell`, `v78WineCell`, `v78Line`, `v78NoteHtml`,
`v32Apply`, `v32Arg`, `v29DetailHtml`, `v32SearchResults`, `v78AfterDraw`) are typeof guarded; every shown string is
in `V79_WORDS`; its CSS is in `v79-style`. It adds no storage key and no record. Its gate is
`.scripts/check-codex79.js`; `check-people` reads the verticals as a body.

- **A vertical**: current list rows (never past rows) of one section, one producer key and one name without its
  vintage and size (a cuvee's quoted words kept), in three vintages or more; 218 on the list of 28 November 2026.
  **The twelve** ("What guests order"): the most vintages under $250 a 750 ml bottle, a producer with a card next,
  one a producer, two each for Burgundy, Bordeaux and California and elsewhere first.
- **The page** (`#/v/verticals`, under the full list, whose head carries `#v79-list-door`, and from Find by the word
  or a producer): the floor's twelve first, then every vertical by section and producer, each group folded, its
  vintages oldest first with price and size. **The vertical card** (`#/v/vertical/<id>`, the twelve): each vintage
  with price, size and bin, the vintage table's line where a cell matches, and a door to its served wine card.
- **The door** (`.v79-door`): on a list row or a served card in a vertical, "n vintages on the list", to its card or
  to the page open at it. Never on a past wine.
- **The seasons** (`data-vintage-kind="season"`): a list row matches by its section and its producer's region (left
  bank Bordeaux by commune or appellation, the red Cote d'Or before 2010, red Bourgueil, Chinon and Saumur-Champigny,
  the Veneto reds, Alsace whites, Napa Valley and Santa Barbara County reds by AVA), the year exact; a served card by
  its own row on the list. Worded as codex78 words it: the season, as judged in 2026, not this bottle.

## The vintage table (codex78, 25 December 2026)

The review's wave 7. `js/data-vintages.js` (`VINTAGES`, generated by `.scripts/vintages/build-vintages.cjs` from the
checked research under `.scripts/vintages/research`, never edited by hand; `--check` exits 1 when stale) and
`js/codex78.js`, both loaded after codex76 and before boot (`?v=1`); the worker is `codex-v145`. The layer edits no
earlier layer and no data body; its wrappers (`v29DetailHtml`, `v32SearchResults`, `render`) and its reassignment of
codex76's `v76VintageNote` are typeof guarded; every shown string is in `V78_WORDS`; its CSS is in `v78-style`. It adds
no storage key and no record. Its gate is `.scripts/check-codex78.js`; `check-people` reads the table as a body.

- **The owner's ruling**: declared years are facts (the Port declarations, the Champagne houses' vintage years); the
  Burgundy notes are the weather and the style of the Cote d'Or season, two sources each, no score, marked as judged
  in 2026, and say they describe the season, not the bottle. The build's lint refuses a cell with fewer than two
  sources of two publishers, a score or points, a ranking word (WorldTable's list and the plain words), a dash, a
  living person, a declared year without houses and a Burgundy note without its marks.
- **The page** (`#/v/vintages`, under the Atlas root): three folded sections, Port (each declared year and its houses,
  and the single quinta years by house), Champagne (each house, its years and cuvees), Burgundy (each year, the weather,
  the red and the white style, the sources named). Doors from the Atlas root (`#v78-atlas-door`) and from Find.
- **The hook** (`.v78-note`): a list row or a served card whose place and year match a cell exactly shows one line;
  the place is read from the list's place and the producer's region, or the card's region, grapes and name, and
  nothing is shown when unsure (the regional Bourgogne, Chablis, the Chalonnais, the Maconnais and Beaujolais are not
  the Cote d'Or; a Colheita, a Late Bottled Vintage or a single quinta is not a declaration). Never on a past wine.

## The list and the rows (codex76, 24 December 2026)

The review's wave 6c. `js/codex76.js`, loaded after codex75 and before boot (`?v=1`); the worker is `codex-v142`. It
edits no earlier layer and no data body; its wrappers (`v29DetailHtml`, `render`) are typeof guarded and outermost;
every shown string is in `V76_WORDS`; its CSS is in `v76-style`. It adds no storage key and no record. Its gate is
`.scripts/check-codex76.js` (one mutation or more per check caught by name; `CODEX_SHOTS` for the walk; it reads the
say dictionary from WorldTable's `tools/house/say.json`, through `WORLDTABLE_SRC` or two folders up from
`OOT_SHARED`). The pack and the list are the Wave 6c edition (WorldTable 4dff1e0, edition `2026-12-24T09:00:00.000Z`),
whose list splits every place line into `guest` and `note`.

- **The guest's sentence and the note** (`.v76-place`): on an open list row the place reads its `guest` sentence in
  view, under Say it, and the `note` folded under it (The note for you); the section's own line the same. On a served
  card the list prints, the same block (`#v76-cardplace`, Where the list prints it) before codex74's Yours to answer,
  the list read lazily on the card. The old `line` stays in the file, unread here; a place with no guest sentence
  draws as before. Never on a past card.
- **The assembled line** (`section.v76-asm`, `data-assembled`): on every list row with no card (3,273 of 3,560), one
  line put together from the producer and its region by the join (`CODEX_JOIN.list` to `CODEX_JOIN.keys`), the year
  the list prints (or non vintage) and the place's guest sentence, marked Assembled. Never drawn as a card (no card
  door, no card class) and never with a vintage verdict: `v76VintageNote` is Wave 7's hook for the vintage table and
  says nothing in this layer. Never on a row with a card, never on a past row (codex60's).
- **Poured tonight** (`#v76-tonight`, after the flagship page's `section.v58-table`): where a flagship's house is
  poured tonight, each served card of the house, its ten (`lines.s10`) and its first dish (the card's own first pick,
  else the first dish that names it as its pick, else the first that offers it among its bottles; never a past
  dish), each a door to its card. Joined by key alone: `CODEX_JOIN.flag` of the flagship equal to `CODEX_JOIN.wine`
  of the wine; a producer name the join holds ambiguous (read whole or bare) is never joined; a past wine is never
  drawn. 81 flagships, 124 cards, 65 with a first dish.
- **Row 34, the retired stem**: the Grand Cru stem `m-web6mt5j` ("its cult biodynamic estate", answered by two
  estates) is kept whole with its id in `MASTER_RETIRED` in `js/data-master.js` (a `retired` date and a `why`), never
  dealt; its place in `MASTER_QUESTIONS` is a new stem with one answer (Pyramid Valley Vineyards, from the flagship
  records), minted by `.scripts/mint-ids.py` as `m-gkcp2l0s`. 576 questions as before. This is how a Grand Cru stem is
  retired from now on: moved to `MASTER_RETIRED`, never deleted.
- **Rows 21 and 33 in the Codex's fragments**: `Lambrusco Marani` is an alias of the Lambrusco grape
  (`.scripts/grapes/plan.json` and its fragment, through the grapes build), so the pack's newly graped wines stand on
  their grape pages; the say respellings of the Champagne houses (Bollinger, Delamotte, Salon, Drappier), the grapes
  (Sémillon, Melon de Bourgogne) and the flagships (Bollinger, Egon Müller, Cheval des Andes, Pazo de Señorans) follow
  the dictionary, each through its fragment and its build. The seven Court grapes the dictionary respells otherwise
  (Albariño, Gewürztraminer, Cabernet Franc, Cabernet Sauvignon, Gamay, Nebbiolo, Zinfandel) keep the Court's own grid
  respelling, as the grapes schema requires: the gate's say check lets the Court's grid stand.
- **No stored level moved.**
- **Pins moved**: check-codex61 to 75 and check-winelist (their worker mutations start from `codex-v142`);
  check-grapes-table (the table's alias map holds 23, Lambrusco Marani the new one).

## The lines he says (codex75, 24 December 2026)

The review's wave 6b. `js/codex75.js`, loaded after codex74 and before boot (`?v=1`), with its data file
`js/data-requests.js` (`var CODEX_REQUESTS`, built by `.scripts/requests/build-requests.cjs` from `requests.json`,
loaded between codex74 and codex75); the worker is `codex-v141` and lists both. It edits no earlier layer and no data
body; its wrappers (`v28CardHtml`, `render`) are typeof guarded and outermost; every shown string is in `V75_WORDS`;
its CSS is in `v75-style`. It adds no storage key and no record. Its gate is `.scripts/check-codex75.js` (twenty
checks, one mutation or more per check caught by name; `CODEX_SHOTS` for the walk).

- **The writing builds** of the edition's text were run: the Champagne closes (`js/data-champagne.js`), the grape
  twenties and sale lines (`js/data-grapes-table.js`) and the appellation lines (`js/data-regions.js` and the reading
  files under `js/regions/`, whose wines[] entries now carry an optional `ten` and `twenty`). No id moved: both frozen
  keys files are the builds' own.
- **The cuvee ladder** (`#v75-ladder`, under the wine's name and codex74's keys): on a served card of a Champagne house
  (codex59's own match of a house to its wines) whose record names two cuvees or more, the house's prestige cuvees in
  the house's order: the record's `also` first where it stands before the cuvee, then the cuvee and its `forms` in the
  record's order, then an `also` that stands beside or after it. Names only, never a price; the rung that is this
  bottle is marked (the longest rung name its name holds, else the cuvee where the library files the wine under the
  cuvee's own producer), and the card's own vintage is said under the ladder. Open on a card that is a rung, folded on
  the house's other cards, so a glass's ten keeps its place on the first screen (check-floor). Never on a past wine. 23 served cards
  carry one, 6 of them a rung.
- **The guest asks for a wine** (`#v75-requests`): the twenty request workshops, each the ask, the one question that
  splits it and two or three roads (a reason and the line to say), drawn after the dish workshops in the Cellar
  Compass (`#/v/cellarcompass/workshops`, after `.v40-overview`) and at the foot of The guest says (`#v74-guest`),
  each road a door to its card. A road to a wine gone past is left out, and an ask left with one road leaves whole.
- **The appellation lines** (`#v75-lines`, beside codex69's `#v69-chapter`): each appellation's ten in view and its
  twenty folded, as the reading gives them.
- **The gate's data checks**: no Champagne close shape (a choice of two, a question, timing, a pour offer) more than
  twice in a row and no "Shall I"; every request road a served wine of the pack; all 75 grape twenties at 40 to 55
  words; no capitalised name in an appellation line that its record or its reading file lacks (a spot test by
  tokens); every data file the build of its sources (each build's `--check`, and the served bytes the built ones).
- **No stored level moved.**
- **Pins moved**: check-codex61 to 74 and check-winelist (their worker mutations start from `codex-v141`).

## At the card (codex74, 24 December 2026)

The review's wave 6, its small layer. `js/codex74.js`, loaded after codex73 and before boot (`?v=1`); the worker is
`codex-v140`. It edits no earlier layer and no data body; its wrappers (`v28Shown`, `v32SearchResults`, `v28CardHtml`,
`v65BeforeHtml`, `exportPayload`, `mergeStats`, `v27Export`, `render`) are typeof guarded and outermost; every shown
string is in `V74_WORDS`; its CSS is in `v74-style`. Its gate is `.scripts/check-codex74.js` (twenty three checks, one
mutation or more per check caught by name), driving devices through `.scripts/lib/device.cjs` and reading the truth of
the keys and the asks from the pack in the shared folder; `CODEX_SHOTS` for the walk.

- **The keys on the card** (`#v74-keys`, under the wine's name): the pack's `keys` of a served wine (sweet: dry, off
  dry, sweet; body: light, medium, full; oak: none, some, marked; fizz: still, sparkling), only those it holds, none on
  a past wine whatever it carries (`v74Keys`). The pack's first edition with keys is WorldTable ead6277 (Wave 6 edition
  one).
- **The filter row** (`#v74-filters`, under the List's search, and `.v74-findkeys` under Find's box on Home and in the
  Library): Dry (sweet dry), Full (body full), Oaky (oak some or marked), Sparkling (fizz sparkling), each with its
  count of served wines; on the List it narrows the rows (`v28State().v74f`, through `v28Shown`), in Find it types the
  word. Find's search answers the key words (dry, off dry, sweet, light, medium, full, oaky, oaked, unoaked,
  sparkling, bubbles, still) with the served wines the card calls so, any other word narrowing them
  (`#v74-findhits`).
- **The guest says** (`#/v/guestsays`, a view of its own under Dishes): the served wines' and dishes' kept "What do
  guests ask?" pairs, grouped by what the guest says (for a wine: Something dry, Not too oaky, Nothing too heavy, Like
  the wine the guest names, Is it ready?, Does it need air?, and on; for a dish: Is it spicy?, Can I have it without
  something?, and on), each with the card's answer and a door to the card. A lineup check (stock, the vintage in
  tonight, the house's policy: the wine director's, `v74Lineup`) or an ask that is a lineup question of the pack is
  left out. Its doors: `#v74-guest-door` on the Dishes room, and Find's `#v74-findguest` rows.
- **Yours to answer** (`#v74-yours`, on a served card before its foot): Is it ready to drink? (a wine with a vintage
  year), Should it be decanted? (not a sparkling wine), How sweet is it?, How oaky is it?; under each the card's facts
  (its vintage and the years from it, its key, the card's own answers and sentences on the subject) and a place for
  his sentence. **Tonight's note** (`#v74-note`): his note on the bottle for tonight, on the card and under Before
  service (`#v74-tonight` in `#v65-before`) on its day; after the day it is out of both and read under the card's
  Earlier notes (`#v74-history`). Nothing is deleted.
- **The store, `ST.v74own`** (`V74_SLOT`, one slot of the main record, codexStats): `{ v: 1, yours: { <wine id>:
  { ready|decant|sweet|oak: [entry] } }, notes: { <wine id>: [entry] } }`, an entry `{ t, d, ts }`: his words exactly
  as typed, the day and the moment. A save adds an entry and rewrites none; the newest is shown, the rest under it.
  It is not in `ST_DEFAULTS`, so a reset of progress leaves his words. **The backup** is version 6 and carries the
  slot inside stats; an import joins it entry by entry (a repeat adds nothing, a tampered entry is dropped, never
  rewritten), and a file of version 5 or older restores as before. **House notes' export** (`v27Export`) writes his
  words beside the pack as `codexOwn` (`{ from, store, v, exported, wines, yours, notes }`), the road back to the
  pipeline; the engine's reader passes over the key, so the file still imports. Nothing in WorldTable reads
  `codexOwn` yet.
- **No stored level moved.**
- **Pins moved**: check-codex61 to 73 and check-winelist (their worker mutations start from `codex-v140`);
  check-codex63's backup check reads version 5 or later, since the backup is version 6.

## The chained session (codex73, 23 December 2026)

The review's wave 5, the 5c row. `js/codex73.js`, loaded after codex72 and before boot (`?v=1`); the worker is
`codex-v139`. It edits no earlier layer and no data body; its one wrapper (`render`) is typeof guarded and outermost;
every shown string is in `V73_WORDS`; its CSS is in `v73-style`. It draws one sheet (`#v73-sheet`) outside the view, so
no address is minted, and it adds no storage key and no record: every grade goes to the store it already belongs to.
Its gates are `.scripts/check-codex73.js` (twenty one checks) and `.scripts/check-session.js` (six), one mutation or
more per check caught by name; both seed a device through `.scripts/lib/session-seed.cjs`; `CODEX_SHOTS` for the walk.

- **Start** (`#v73-start`) on Home's Today card, under its summary: one sitting in order. The floor (Before service's
  pours of the meal, codex65's `v65Pours`, when one is not yet said today; each marked through `v65Quick`, practice,
  never a pass); the cards due as one deck (the house's `v65Due`, the Wine Atlas's `v56Due`, the Grapes', the
  producers' and the Champagne houses' due cards, and the Court's `s:` and `r:` cards of `v63CourtDue`), each graded
  through `v32Grade` on a one card run so every layer's wrapper writes its own store; the questions due as one pool
  (`dueList`, the Wine Atlas's, the Court's `q:` keyed at Village), each question once, graded as core grades an answer
  (the miss list, then `statRecord`); something new from the step in hand (the subject last opened, else the one last
  marked read in `ST.sit.read`, else the first not done; its unlearnt cards or unmet questions, five); a line aloud (a
  served dish and its glass, `sayIt`). Thirty at most of the cards and of the questions, the rest said to stay due.
- **The rules**: a grade is written at the tap, before the session moves (`v73Move` is the one move); End stops at any
  point and keeps what was done; a part with nothing due is skipped and said so; a fresh device is offered something
  new, never an empty session. A past wine or dish is never dealt; a house drill counts toward no bar.
- **Test me** (`#v73-test`) beside Study on a syllabus subject page: ten of the subject's own Village and Court
  questions, keyed at Village. **Three questions first** (`#v73-offer`): drawn in the chapter page above its text, never
  over it, when none of the chapter's questions has been met; Skip keeps it away for the visit. Never drawn on a page
  opened by a tap on the floor (the floor's views, Rehearse, Before service) or from a door inside a run (a run view of
  `V32_RUN`, a sheet).
- **Progress** (`#v73-prog-door`, the top of More): by the Court's subject (questions held, cards learnt, and the
  house column, Brennan's present wines of the subject by `v54SubjectFor` right last time in `ST.hsrs`); by Brennan's
  section (wines, right last time, due today, not yet asked); the week (answers from `ST.days`, runs from `ST.hist`).
  No share, no state: the sitting card stays the one readiness figure.
- **No address minted; the stored level never moved.**
- **Pins moved**: check-codex61 to 72 and check-winelist (their worker mutations start from `codex-v139`).

## The service practical (codex72, 23 December 2026)

The review's wave 5, the second 5b row. `js/codex72.js`, loaded after codex71 and before boot (`?v=1`), with its data
file `js/data-court-cocktails.js` just before it; the worker is `codex-v138`. It edits no earlier layer and no data body;
its one wrapper (`render`) is typeof guarded and outermost; every shown string is in `V72_WORDS`; its CSS is in
`v72-style`. It draws one sheet (`#v72-sheet`) outside the view, so no address is minted. Its gate is
`.scripts/check-codex72.js` (twenty three checks, one mutation or more per check caught by name), driving a device
through `.scripts/lib/device.cjs`; `CODEX_SHOTS` for the walk.

- **The doors**: `#v72-door` on CMS under the tasting hub's door and the sitting card (moved under them when they are
  drawn after it), and `#v72-rdoor` on Rehearse after codex65's doors. The sheet's menu: a service run, four service
  calls, the Court's cocktails, the list's arithmetic, Sit a mock day.
- **The service run**: seven stations dealt from data the Codex holds: one of the 7 rites (`SERVICE`), timed from Start
  to Said it, its steps shown only after; two of the 28 floor situations (`FLOOR`); one of the 26 pairings (`PAIRS`); a
  cocktail of the Court's with its spec; a Village question of the thread Producers and vintages; a sale from the
  present list (a served dish beside it when its ladder names the wine). Then the four heads (the sale, the knowledge,
  the task at the table, the welcome), none marked for him, Keep held until all four are; a whole run only is written,
  through codex70's `v70ServiceRun`, so the Service bar fills. A house drill or a Régionale answer counts for nothing.
- **The Court's cocktails**: the 33 CMS names. The service references' table holds 24 (the Gibson under the Dry
  Martini, the Whiskey Sour under the Whisky Sour); the nine it lacked (Aviation, French Martini, Greyhound, John
  Collins, Kamikaze, Pimm's Cup, Rusty Nail, Sea Breeze, White Russian) are written in `.scripts/cms/court-cocktails.json`
  from two published sources each (the IBA where it lists the drink, Difford's Guide, Wikipedia), read 23 December
  2026, and generated into `js/data-court-cocktails.js` (`COURT_COCKTAILS`) by `node .scripts/build-court-cocktails.cjs`
  (`--check`, `--report`), which refuses a missing spec, fewer than two sources, a spec the table already holds and any
  dash.
- **Four service calls**, each from a present wine card's own pour notes (its serve line, How do I pour it?, What
  should I watch for?, and for a refused bottle How do I sell it?), every line drawn the card's own words: a refused
  bottle in three branches (faulty: the card's bin and bottle price with its cork line; not to the guest's taste: the
  card's step up; the opened bottle: the card's recork line), drawn when two branches or more speak; a Coravin glass;
  an old bottle (ten years or more from its vintage) whose card speaks of sediment; a large format (1.5 L or more).
  Nothing is drawn where the card is silent.
- **The list's arithmetic**: four sums from a present wine's own price and format at the service references' glass pour
  (150 ml): pours per bottle, the glass at the bottle's price, a Coravin glass's yield (the standard 750 ml where the card
  prints no format, said so), a split bill.
- **Sit a mock day**: the theory mock (`V25_GO.mock`), the tasting run on the Court's grid (`V25_GO.villagetasting`,
  codex71's run of four) and one service run, each ticked from the record it already writes in `ST.sit`; the day's
  starting marks in `ST.v72day` in the main record (no storage key added; an import does not merge a day in progress). The Theory bar keeps a
  Village mock only, so on another level the step says so and stays open; the level is never moved. A line on CMS
  (`#v72-dayline`) while a day begun today is open.
- **No address minted; the stored level never moved; nothing claims the Court's clocks or checklist or says ready.**
- **Pins moved**: check-codex61 to 71 and check-winelist (their worker mutations start from `codex-v138`).

## The tasting hub (codex71, 23 December 2026)

The review's wave 5, the first 5b row. `js/codex71.js`, loaded after codex70 and before boot (`?v=1`); the worker is
`codex-v137`. It edits no earlier layer and no data body; every wrapper (`v53DealGlass`, `v53TastingDeal`,
`v53GrapeAct`, `gridStart`, `v39GridStart`, `mergeStats`, `render`) is typeof guarded and outermost; every shown string is in
`V71_WORDS`; its CSS is in `v71-style`. Its gate is `.scripts/check-codex71.js` (nineteen checks, one mutation per
check caught by name), driving a device through `.scripts/lib/device.cjs`; `CODEX_SHOTS` for the walk.

- **The hub** (`#v71-hub`) at the top of Grapes' Tasting, and one door on CMS (`#v71-door`) under the sitting card:
  five rounds in the Court's words. Warm up (codex20's Blind Grid), Recall (a named glass on the Court's grid), Deduce
  (a read's structure lines, the grapes of the colour whose reads the structure allows as the short list), Blind glass
  and Real glass (his own glass on the Court's lines, kept in the main record (`ST.v71real`, carried by the backup), nothing marked,
  no grape claimed). codex54's four Tasting rows (The Court's grid drill, The Village tasting, Warm up: call the
  structure, The deductive grid) fold under The earlier tasting rows (`#v71-older`), never taken off.
- **The blind glass** offers every grape of its colour on the tasting list (`v53PourList`): all 8 whites or all 12
  reds, through codex53's grid glass, so codex70 keeps it with `all: 1` and the Tasting bar counts it. Pour another
  glass after it pours another whole list glass. The old drill's six choice glass still counts for nothing.
- **What separates them** (`#v71-sep`), after a wrong grape: the grid lines on which the called grape's nearest read
  shares no option with the poured read, from `GRID_READS` alone; nothing after a right grape.
- **The level test and the mock**: the level test's glasses (codex21's grid phase) and the Village tasting mock
  (codex39's `v39GridStart`) deal codex53's run of four on the Court's lines, every grape of the colour offered; the
  level test keeps no clock and goes on to the floor with its tasting share and misses. Warm up keeps codex20's grid.
- **The sale lines** (programme J): the 29 `sell` lines of `.scripts/cms/grid` at thirty words or fewer, cut from
  each line's own words; `build-cms.cjs` refuses a longer one (`MAX_SELL_WORDS`); `js/data-grid.js` regenerated.
- **At Brennan's: sell it for this dish** (`#v71-brennans`) on a glass's result: the first served dish, in the pack's
  order, whose pairing ladder names a wine of the grape on the present list, with the wine, its rung and the house's
  words. A past dish never (`v60IsPast`); nothing drawn when none (Torrontés, Malbec, Sangiovese today).
- **No address minted; the stored level never moved.**
- **Pins moved**: check-codex61 to 70 and check-winelist (their worker mutations start from `codex-v137`).

## The syllabus and the sitting card (codex70, 22 December 2026)

The review's wave 5, its two 5a rows. `js/codex70.js`, loaded after codex69 and before boot (`?v=1`), with its data file
`js/data-syllabus.js` just before it; the worker is `codex-v136`. It edits no earlier layer and no data body; every
wrapper (`render`, `finish`, `mergeStats`, `v53CourtGridNote`, `v53RowCards`) is typeof guarded and outermost; every
shown string is in `V70_WORDS`; its CSS is in `v70-style`. Its gates are `.scripts/check-codex70.js` (eighteen checks)
and `.scripts/check-sitting.js` (ten), one mutation per check caught by name, both driving a device through
`.scripts/lib/device.cjs`; `CODEX_SHOTS` for the walk.

- **The syllabus file**, `js/data-syllabus.js` (`CODEX_SYLLABUS`), is generated by `node .scripts/build-syllabus.cjs`
  (`--check` fails when it is stale, `--report` lists the producer names left out) from the guide, the Village bank,
  the two levels' chapters and the join. The 44 subjects in the guide's order, each naming by id its Village questions
  (its own categories), its Court questions, its chapters, its regions, its cards and its producers; and the four
  threads that hold the 272 Village questions no subject maps: Service and the sale (129), Producers and vintages (68),
  Ladders and labels (51) and Beyond the guide (24, Jura, Savoie and Corsica, shown apart and never counted). 1,660
  distinct Certified questions (1,283 Village less the 24, and the Court's 401).
- **The cards**: every Certified cell keeps codex53's id (`cms:{subject}/{row}`); the 202 Introductory rows with no
  Certified cell are cards under new ids (`cms:{subject}/i{row}`); a cell ending in one of the Court's directives
  (Connect, Identify, Know, Match, Recognize, Be able) splits, the first half keeping the id and the directive taking
  the id with `d` after it (17). 610 cards. The Court's words are said as words, as codex69 says its rows.
- **Producers**: the names the Court's producer rows print, joined to `CODEX_JOIN` keys whole or bare, the rest by the
  hand list `HAND` (subject and name); a word two producers share (Leroy) or a name the Codex lacks is left out. 153.
- **The subject as a step** (`#v70-step`, under the head): up to six parts as the data holds them, each ticked from
  records the device already keeps (the cards learnt, the chapter and the producers opened, the regions read, the
  Village and the Court questions held), and one Study button that deals the first part not done. codex53's chips are
  hidden, its readiness section hidden, its drill and its Drill this subject fold under More ways to study.
- **The sitting card** (`#v70-sit`, the top of CMS): Theory (the share of the 1,660 held, held being right twice
  running at Village, the bare key alone, each question once, beside the last Village mocks), Tasting (the last 12
  blind glasses with every grape of the colour offered) and Service (the last five runs marked on four heads), each
  against 60 per cent in one of four states (Not begun, Too little to read, Below 60 per cent, At 60 per cent or over),
  the weakest named. **The owner's ruling**: no date, no countdown and nothing that says ready. A Régionale answer, a
  six choice glass and a house drill never count. codex53's Readiness row sits beneath, folded, for this edition.
  Home carries one line (`#v70-home`) under Today, the three states and the weakest, a door to CMS.
- **ST.sit**, in the main record: the last Village mocks, the last blind glasses on the Court's grid (whether the
  whole list was offered), the service runs (`v70ServiceRun(heads)`, written by the service practical of wave 5b) and
  the chapter and producer marks of the step; the backup carries it (`mergeStats` wrapped).
- **Threads on CMS**: Beyond the subjects (three threads) and Shown apart (Beyond the guide), each a drill of twenty at
  Village keyed bare (codex63's `v63ExplicitKeys`); the stored level never moves.
- **No address minted**: `#/v/cms`, `#/v/cmssubject/{id}` and `#/v/cmsready` keep theirs.
- **Pins moved**: check-codex61 to 69 and check-winelist (their worker mutations start from `codex-v136`).

## One region page (codex69, 22 December 2026)

The review's wave 4, its fourth row. `js/codex69.js`, loaded after codex68 and before boot (`?v=1`); the worker is
`codex-v135`. It edits no earlier layer and no data body; its one wrapper (`render`) is typeof guarded and outermost;
every shown string is in `V69_WORDS`; its CSS is in `v69-style`. It works on the drawn page after each render, as
codex68 does, so codex39's, codex55's and codex56's region HTML (and every gate that reads it) is unchanged. Its gate is
`.scripts/check-codex69.js` (twenty one checks, one mutation per check caught by name; `CODEX_SHOTS` for the walk).

- **The chapter at the reader's level** (`#v69-chapter`): the four levels' chapters for the region, read from the
  Court subject's own chapter map (`v54SubjectFor`, `map.chapters`), the reader's level first and open, the others
  folded, drawn in place: the level never changes.
- **The Court's names beside the level names**: Introductory (Régionale), Certified (Village), Advanced (Premier Cru),
  Master (Grand Cru) on the chapters, the Court's columns, the head's Asked from, the districts' depth words and the
  places key (text nodes of those four only; a Burgundy ladder's own Régionale is never touched).
- **The Court's rows** (`#v69-court`): the subject's rows in one card, folded, each cell said as words (Medium plus, no
  spaced or leading hyphen); a blank Certified cell beside a filled Introductory one reads "From the Introductory course,
  still examined".
- **Producers once** (`#v69-producers`): the reading's producers, the flagships of the region's groups and the producers
  of its wines on our list, each once by its `CODEX_JOIN` key; a source the join leaves alone stands alone, and a name
  the reading prints with no id joins a row only where a source prints that name whole, never an `AMBIGUOUS` word
  (Domaine des Comtes Lafon and Les Héritiers du Comte Lafon stand apart). codex58's Five producers folds under it.
- **"n on our list" and On our list by district** (`#v69-list`): the present list's wines alone (`v60IsPast` never),
  grouped by the first part of the wine's region (Across the region when it names the region itself), each a door to
  its card; codex39's own On our list section and its chip are hidden.
- **Read all** (`#v69-all`): one button that opens every fold of the page (and codex56's Show all districts), and folds
  them again.
- **The offline boxes to More**: codex31's and codex45's storage boxes are hidden on every Atlas screen and drawn in More
  under Offline (`#v69-offline`), wired by their own layers.
- **Chips** (`#v69-chips`): one Study button (the region's drill, else its flashcards), Read all, and a chip for each
  filled section, wrapping at 390 px so none is off screen, sticky under codex32's Back; a jump lands under them.
  codex56's study row and codex55's Flashcards and drill fold under More ways to study.
- **The Atlas root**: the Countries list is the one country list, each row with "n on our list"; the study decks, the
  seventeen sheets and Every region fold under one door, which a root chip or a search opens.
- **No address minted**: `#/v/region/<slug>`, `#/v/worldmap` and the rest keep theirs.
- **Pins moved**: check-codex61 to 68 and check-winelist (their worker mutations start from `codex-v135`);
  check-atlas-nav (the root's sheets, region rows, country doors and map quiz door are opened through the one door,
  from the keyboard for the region row; a region's Flash and Drill through More ways to study; the region page's offline
  copy is held hidden there).

## One grape page (codex68, 21 December 2026)

The review's wave 4, its third row. `js/codex68.js`, loaded after codex67 and before boot (`?v=1`); the worker is
`codex-v134`. It edits no earlier layer and no data body; its one wrapper (`render`) is typeof guarded and outermost;
every shown string is in `V68_WORDS`; its CSS is in `v68-style`. It works on the drawn page after each render, as
codex63 and codex64 do, so `v53GrapeHtml` and `v53GrapesRootHtml` (and every gate that reads them) are unchanged. Its
gate is `.scripts/check-codex68.js` (nineteen checks, one mutation per check caught by name; `CODEX_SHOTS` for the walk).

- **One structure card** (`#v68-structure`), ahead of At the table: two labelled lines, The grape (the table's
  `glass.structure`) and The Court's grid, as examined (each read of `v53ReadsOf`, its rows said as words, "Medium plus"
  and never "Medium +"; a grape off the Court's list says so). A door, Present it in ten seconds. codex53's Colour and
  structure section is folded shut.
- **One region section** (`#v68-regions`, Where it grows): every region and country the join names for the grape,
  under its country (the four US sheets as United States), the countries in order, a country's own page first as All
  of it, each place once. The old section's Region articles and Countries lists are hidden; its prose stays.
- **At our tables** (`#v68-tables`), straight after codex64's By the glass tonight and On our list: every served dish
  whose pairing ladder (`v64Ladder`) names one of the grape's wines on the present list, a door each with the wine and
  its rung. A past dish never (`v60IsPast`); Agnolotti del Plin, Lamb Shank en Croûte, Cherries Jubilee and The Snickers
  are served and drawn.
- **Five sticky chips** (`#v68-chips`): Structure, At the table, On our list, At our tables, Regions, standing under
  codex32's sticky Back. A chip is drawn only when its section is drawn and holds more than its heading. codex53's row
  of thirteen chips is hidden.
- **Present it at ten seconds**: on `#/v/grapepresent/<slug>` the ask is the ten second line, with codex65's clock
  (`V65_CLOCK`, `v65Tick`) started at `V68_SECS` (ten); revealed, the ten second line leads and the forty five second
  line and the sale fold under Longer.
- **The Grapes root**: a find box (`#v68-q`; accents optional, words read at their start, `v66Tokens`' short forms, the
  name, the Court's name and the table's aliases); a hit opens the grape and never changes the level. One Grape cards
  door (`#v68-cards`) folds every deck (the cards at the table, the grape cards, white, red, every grape), moved under it,
  never taken off; the list of 75 stays below.
- **Cold**: a grape page drawn before the house arrives marks `V61_BOOT.drew.grape`, so codex61's wake draws it again
  with its house sections (codex64's and this layer's), which a cold load used to lose.
- **No address minted**: `#/v/grape/<slug>`, `#/v/grapes` and `#/v/grapepresent/<slug>` keep theirs.
- **Pins moved**: check-codex61 to 67 and check-winelist (their worker mutations start from `codex-v134`).

## One producer (codex67, 21 December 2026)

The review's wave 4, its second row. `js/codex67.js`, loaded after codex66 and before boot (`?v=1`), with its data file
`js/data-join.js` just before it; the worker is `codex-v133`. It edits no earlier layer and no data body; every wrapper
is typeof guarded and outermost; every shown string is in `V67_WORDS`; its CSS is in `v67-style`. Its gates are
`.scripts/check-join.js` (the join file, nine checks) and `.scripts/check-codex67.js` (the layer, sixteen checks), one
mutation per check caught by name.

- **The join file**, `js/data-join.js`, is generated by `node .scripts/build-join.cjs` (`--check` fails when it is stale,
  `--report` prints the near names the hand lists were read against) from the library (`WINE_PRODUCERS`), the house
  producers of the pack (codex38's rows), the house wines, the flagships, the Champagne houses and the printed list's
  producers: every source id to one key, 1,650 keys over 2,856 items on the pack of 21 December 15:00. The join is ids
  first (a flagship's or a Champagne house's `producerId`, a house producer's library page by codex38's rule), then a
  name folded whole or bare (the estate word off), then the hand list `ALIASES` (Leflaive is Domaine Leflaive, Maison Krug
  is Krug, Banfi is Castello Banfi and the like). `AMBIGUOUS` (Gouges, Michel, Drouhin, Drouhin-Vaudon, Coche, Colin,
  Colin-Morey, Heidsieck, Moreau, Boillot, Gros, Morey, Lafon, Fichet, Leroy, Liger-Belair) names words two producers
  share: a source printed under one is never joined, a name whose bare form is one joins only whole, and an alias may
  name none. A house producer takes its wines' producer as a name only where they print one (Rare Champagne stands apart
  from Piper-Heidsieck). Each key carries its name, country and region (the atlas's names), its kind (g grower, h house,
  f flagship) and whether it is on our list now (a served wine or a bottle the list prints now; a past wine never).
- **Read, never made.** The browser joins by id alone: no producer's name is folded or matched at draw time.
- **Also in the Codex** on the library's producer page, the house producer's page, the flagship's page, the Champagne
  house's page and the wine card: one line a page, a door each (the library, the flagship, the Champagne house, our
  producers, each wine card, the whole list opened at the producer). A past wine reads "A past wine" and "never offer
  it"; a producer the whole list printed only on a past list says when it was last printed.
- **One Producers index** at the flagships' own address, `#/v/flagships` (no address minted): Every producer, a search
  and three filters (On our list; a country or region; the kind, All, Grower, House, Flagship), the rows forty at a
  time, each opening in place to its Also in lines; codex58's study and the flagships by region follow it unchanged.
  Reached from Find (a Producers group after the house's two, a row a producer opening its first page) and from More
  (a Producers group after Practise and the Library).
- **Pins moved**: check-codex61 to 66 and check-winelist (their worker mutations start from `codex-v133`);
  check-flagships (codex67's wrapper of `prodProfileView` is peeled above codex58's) and the flagships build's prefix
  rule (`js/data-join.js` names the tab's ids and mints none); check-house-only (the Library's search may draw Find's
  Producers group, `v67prod`, beside Find's two).

## Find, and More drawn once (codex66, 13 December 2026)

The review's wave 4, its first row and its last. `js/codex66.js`, loaded after codex65 and before boot (`?v=1`), with
its data file `js/data-find-facets.js` just before it; the worker is `codex-v132`. It edits no earlier layer; every
wrapper is typeof guarded and outermost; every shown string is in `V66_WORDS`; its CSS is in `v66-style`. Its gates
are `.scripts/check-find.js` (Find's rules and the tasks) and `.scripts/check-codex66.js` (the wiring, the voice, the
chain, More), one check per rule, one mutation per check caught by name.

- **One index, two doors.** codex44's `v44Results` is the one index; codex66 puts two groups before its own: the
  house's facts (every dish, wine, drink, house word, must know, guest at the table, mix up and tasting, and the
  address, hours and dress code; a past item is said past and "never offer it") and the whole list's section paths.
  Home's box (`#v66-in`, above Today) and the Library's (`#cf-in`) draw the same rows by the same hand. A fact opens
  in place (its service note, its answer, its first pick), so the house reference's notes page is never scrolled; a
  served dish with a pairing and a wine of the present list keep a door to their own page.
- **The facet file**, `js/data-find-facets.js`, is generated by `node .scripts/build-find-facets.cjs` from the
  printed list in the shared folder (266 paths), never by hand; `--check` fails when it is not the list's own. A path
  opens the whole list at its section with its words typed in.
- **Word starts and short forms.** Find's rows match a word at its start only. `V66_SHORT` reads CdP, SB, Sauv Blanc,
  Cab Sauv, PN, Chard, Burg, BTG, 1er and the like as the words they stand for, in every group.
- **A search hit never changes the level.** A chapter of another level reads in place under its hit; codex44's door
  that changed the level opens nothing (`v66IsOther`).
- **More**: its first group is Practise, the question bank and the Library, each row named as its page names itself
  and opening that page. The Library keeps its search and its reading rooms and draws Practise nowhere (codex53's
  jumps and Practise section are taken off); Practise (`#/v/flashcards`) is drawn once, its groups folded and shut
  with their counts, a search or a jump opening them.
- **Pins moved**: check-atlas and check-atlas-nav (More's first group is Practise and the Library, its rows named as
  their pages); check-codex61 to 65 and check-winelist (the worker is `codex-v132`; between codex60 and boot a data
  file may stand, as `data-find-facets.js` does); check-house-only (the Library's search may draw the house's facts
  in Find's own two groups, `v66house` and `v66list`, and outside them the old sweep holds whole).

## Before service, aloud (codex65, 8 December 2026)

The review's wave 3. `js/codex65.js`, loaded after codex64 and before boot (`?v=1`); the worker is `codex-v131`. It
edits no earlier layer; every wrapper is typeof guarded and outermost; every shown string is in `V65_WORDS`; its CSS
is in `v65-style`. Its gates are `.scripts/check-codex65.js` and `.scripts/check-house-schedule.js` (one check per
rule, one mutation per check caught by name).

- **The house schedule, `ST.hsrs`** (in codexStats, carried by the backup and joined on import with `v63Join`): one
  entry a wine of the present list, `{ r, due, day }`, four rungs due after 1, 3, 7 and 14 days. Written by a wrapper
  on `v27RecordHouse` (and on `statRecord` for a house question the quiz engine records itself): a pass climbs a rung,
  a miss is the first rung, due tomorrow. A wine with records and no entry is seeded once from its longest streak,
  the backlog spread over fourteen days, the weakest first; a screen reads the seed (`v65Plan`) and writes
  nothing, and only a record or a mark keeps it. A past wine is never dealt; a wine with no record reads
  "New on the list". `ST.hmarks` keeps the practice marks (quick marks, the ladder's and the list's), `ST.hnote` his
  dated notes on lineup checks. House practice never counts toward the Court's readiness.
- **Before service** stands on Rehearse in place of the daily doors and inside Home's Today card (codex62's three
  doors kept): the meal he sets (`oot-study-meal-v1`), at most twelve open lineup checks touching the meal (his own
  call first, then the wine director's) with his dated note, five pours aloud from the meal's pours only (its glasses,
  its served dishes' first pick and second choice, its tasting's pours), one dish, one guest, Carry into service.
- **Rehearse** shows nine doors: Our wine cards (the three daily decks in one row, dealt from the schedule), Quiz our
  wine list, Say the pour, Our list by heart, Guest at the table, Pair the menu (Wine, Without alcohol, Both: ten a
  round, the why open), the focused fold (which now holds the cellar selection, the wine cards, the producers' and
  components' decks) and Rehearse service and tasting, then Browse the wine list.
- **Say the pour**: scopes counted from the pack (By the glass, On the tastings, Tonight's ladder, a section, Not yet
  said, Needs practice), a countdown at the length, a quick mode (Said it, Needs practice) kept as practice, never a
  pass. **Our list by heart**: the ladder as a second mode (each served dish with four live bottles, four guest asks),
  the list's calls worded as a guest asks, marks kept. **Quiz our wine list** deals its own questions (`h-<wine>-grape`,
  `-place`, `-level`, `-neighbour`, `-ask`) in place of the filing ones. **Guest at the table**: chips Wine, Food, Bar.
- **Pins moved**: check-house-only (the house's due is Our wine cards, `data-v65="cards"`) and check-house-flow (the
  rehearsal's order is Before service then the nine doors; the cellar selection and wine cards are opened from the
  focused fold).

## True tonight, the rest; the backup; the Court's schedule (codex63, 6 December 2026)

The review's waves 0 and 1, what codex61 and codex62 left. `js/codex63.js`, loaded after codex62 and before boot
(`?v=1`); the worker is `codex-v128`. It edits no earlier layer; every wrapper is typeof guarded and outermost; every
shown string is in `V63_WORDS`; its CSS is in `v63-style`. Its gate is `.scripts/check-codex63.js` (one check per
rule, one mutation per check caught by name).

- **True tonight.** The whole list has one name and one door (House reference's row is the same door), opens afresh,
  and its parent is the Wine list; neither its door nor its search promises a grape. A served card's line that names
  a dish off the menus is flagged, and Say the pour deals no such line. The bottle heads read "Champagne and sparkling
  bottles" with "Beyond Champagne (n)", and "Other whites and rosé" (display only). "By the glass only on the list of
  28 November". The Wine list's search: "A wine, a grape, a dish or a style". The CMS rows the guide gives to the
  Introductory course read "From the Introductory course, still examined"; the guide's two misprints carry a note;
  honours. The map quiz asks lesson towns, communes and towns, and a dot within 24 px of another (on the 342 px
  figure) is asked by name. The course: the two theory subjects claim no place, each country comes before its first
  region (153 steps, from France). The Court's rows on Grapes without spaced hyphens, "Medium plus". The five rooms
  one chip row with no Back on a room's bare address; the empty Revisit panel hidden. Library results only while typing.
- **Speed.** A memo for `v28CardOf`, `v40Rows`, `v28Rows` and two drill lines, keyed by the house's identity and
  `lastWrite`, every `stSave` (`V63_GEN`), the own bottles and the level; a bounded `v28Fold` memo. The Library
  search builds no wine row; the decision of 29 October keeps the house's wines out of it, and where a layer below
  still lists them they become one pointer row that opens the Wine list with the search typed in.
- **The chain.** `.scripts/lib/chain.cjs` reads the chain from index.html (`files`, `after`, `tail`); the gates that
  held its tail as a literal name only their own head. A new layer touches index.html, sw.js and its own gate.
- **The backup, version 5.** Its stats leave out ST.cellar's house rows; `slots` carry every study slot
  (`V63_STORE.carried`), joined on import (`v63Join`, idempotent). `V63_STORE` names every key the Codex writes and
  where it belongs; the gate holds the layers' declared keys and every key a walk writes to it.
- **The Court's schedule.** `ST.xsrs` ('q:', 's:' and 'r:' keys) schedules the Court's questions, its service cards
  and its row cards; Today's Certified line counts what is due and not met today; its door deals the due questions.
  The CMS tab deals at Village, passed explicitly (`V51_KEYS`); its headline counts each question once; the Study
  Plan's tasting line reads the Court's grid record. A change of level asks first where answers are held. A run
  screen lights the tab that started it. `v63Route` registers a view without a render wrapper;
  `.scripts/wrap-map.cjs` writes `docs/wrap-map.json`, which the gate holds current.
- **Left:** the Atlas's one count helper; a chapter at another level opening read only; a step read at Sources or a
  finished drill. Gates of other surfaces that moved: check-atlas-course (the course and the quiz), check-champagne
  and check-flagships (codex63's wrappers peeled), check-atlas-context, check-cellar-compass-ui, check-study-rounds.

## Today (codex62, 1 December 2026)

The review's wave 1 (`Today is true`). `js/codex62.js`, loaded after codex61 and before boot (`?v=1`); the worker is
`codex-v127`. It edits no earlier layer; every wrapper (23) is typeof guarded and outermost; every shown string is in
`V62_WORDS`; its CSS is in `v62-style`. Its gate is `.scripts/check-codex62.js` (one check per rule, one mutation per
check caught by name).

- **The Today card** stands above the present Home: Before service first (the rehearsal's three doors: recall the
  wine through the `list` deck, Say the pour, Guest at the table), then one line per source, each read from the due
  function the source keeps and each a door to its own round: Our list (`v53HouseDue`), the level's questions
  (`dueList`, the round `startDaily`), the Wine Atlas (`v56Due`), Grapes (`v57DueCards`), Producers (`v58DueCards`)
  and the Champagne houses (`v59DueCards`). The house's lines are drawn only on a device that holds the house. This
  follows the plan's default for the owner's question 5; the decision of 29 October ("Home keeps one plain row to
  the house") is relaxed in what Home prints, not in the stores, and `check-house-only` still holds Home outside the
  card.
- **One due count.** A day's ledger, `oot-codex-today-v1` (the device's own date: `met`, every id answered or graded
  today, and `fresh`, the new among them), keeps what was met. Every due function above leaves out what was met
  today, so a miss (due today by codex3's rule) is not dealt again until tomorrow. `v32DueToday().total`, the pill,
  is reviews alone across the five schedules (absent on a fresh device, never refilled by a round); new is a second
  figure, ten a day across every source, less the new met today. "Done for today" when both are nought.
- **Continue.** `oot-codex-continue-v1` keeps the last page (address, heading, scroll); Home offers it. Back, a word
  of the bar or the browser's Back from a question round with answers given asks first (`v25Leave`); the round left
  is kept in memory and Home offers to resume it.
- **Speed.** A save made inside `statRecord`, `statOverride` or `v32Grade` splices in the kept text of `ST.cellar`
  in place of serialising it; any other save drops the kept text. The shipped pack is not parsed again when its stamp
  (`exportedAt`, length, house id, read from the text's head) equals `oot-codex-pack-seen-v1` and the house is on
  the device.

## The past wine list (codex60, 28 November 2026)

The owner asked, in these words: "I want to do a deep dive review of the Brennan's wine list and wine by the glass
under the Sommelier's Codex and make sure it matches with current list. Any that are no longer there put in a past tab
like we did with the food." The list of 28 November moves seven floor bottles and two glass wines to the past (with
the two tasting pours already there); the pack files them under sections that begin "Past " (Past wines by the glass,
Past tasting pours, Past bottles) and the list file gains `past`, an array of groups, each the bottles last printed on
one date (WorldTable's spec, section 5a). codex60 is one layer, `js/codex60.js`, loaded after codex59 and before boot.
It edits no earlier layer, no data file and no published gate's facts; var and function only; every wrapper (24) typeof
guarded and outermost, none of a function codex57, codex58 or codex59 wraps; every shown string in `V60_WORDS` (read by
`v60W`); its CSS in its own `v60-style` element, every selector under `.wrap`, every colour a house token.

- **The past rule is the engine's own**: `v60IsPast` asks `OOT.houseLib.isPast` and, on an engine without it, the same
  rule written out (a section that, trimmed, begins "Past "). `v28Wines` reads the served wines, so every deck, drill,
  weak list, progress line, header sentence and chip count the Codex builds through codex28 (Our List, its chips and the
  floor chip, codex28's, codex29's and codex32's decks, the Wine list room, the cellar compass's rows, the Grapes tab's
  and the flagships' On the list) leaves past wines out; a cellar copy of a past wine leaves Our List's own rows; the
  producers (`v38Rows`) and the component cards the card screen deals (`v35Cards`) read the served house
  (`OOT.houseLib.liveHouse`, or the same rule); Our list by heart, Guest at the table and Say the pour deal none.
  codex35's house (`v35House`) is the served house too, so the component decks (every component, one wine's own),
  Practise with our wine list (codex36), the culinary lessons' Study buttons (codex37) and a served card's comparisons
  reach no past wine, and the videos of Our List and of the Videos view (`v30VideosHtml`) name served items only. A
  past wine is read whole only while its own card is drawn (`V60_WHOLE`); the served house is one object per house.
  Our List's search names no past dish or drink under Elsewhere (`v28Elsewhere`), and the line under it counts the
  dishes and drinks served (drawn again in codex28's words and links only when the house has a past item). A card's
  Where we pour it (codex54's `v54Pairings`) reads the dishes served, past card or not, as the pack's own
  `firstPickIds`, `secondFor` and `offeredWith` do: on the cut, eleven served wines (the house Champagne among them)
  were still offered as first pick for a dish filed as past (a Thanksgiving dish or a past menu item), found by
  check-card at the cut (20 wrappers).
- **The Past wine list** is a door at the foot of Our List (in the cellar view and the Wine list room), drawn on the
  whole list in place of the past chips: "Past wine list (n)", its rows drawn only while it is open (so the list's own
  rows are the room's only rows until then), one group a past section in the house's order. A row opens the whole card
  read only: no Flash cards, Say the pour, drill or edit, and no Practise this wine (codex54's block, with Guest at the
  table, Its producers and Its components, goes whole), its neighbours its own section's, a line that it is kept to be
  read and never dealt, and the note "Why did it leave the list?" (a pour's "Why did it leave the pairing?") first under
  the name, not drawn again among the card's notes. Back returns to the list with the door open.
- **The whole list, one tap from the room**: a plain door at the top of Our List, above the progress line, the search
  and the carded wines, "The whole list (3,560 bottles)", the count read from the list file. Drawing Our List starts the
  file's read once in the background (never at load); until it is read the door says "The whole list".
- **The past of the full list**: where the list file carries past groups, a chip "Past (n)" after the list's sections.
  Pressed, each group under "Last printed <date>", newest first, its rows under the list's sections in the list's order,
  each with its name, vintage, size (none for a glass), bin and last price; a row opens in place to the producer's line
  and tell and the section's line, and to Open the full card where the group's `cards` names a wine the house holds; a
  past row never says its bin is shared. The search and the price and size chips run over the past rows while the chip
  is pressed, and so do the section chips and Every section: pressed, they count the past rows drawn under them
  (Every section 60 on the cut), unpressed the live list's (Every section 3560), drawn so in the bar and taken again
  in place on the chips already drawn when Past is pressed (the owner's ruling of 28 November on the reviewer's first
  open fault). A past row's element id carries its group's date (`v60-d2026-10-03-15`), since n is unique only within
  a group.
- **The date a card's prices were printed** (the verifier's third fault of 28 November: every wine card said "Prices
  as printed on 3 October 2026", the line codex28 and codex54 draw from the house's `menusReadOn`, even on cards the
  list of 28 November first printed). The layer wraps `v28CardHtml` once more, outermost, and words the line from
  `V60_WORDS.asPrinted`. Once the list file is read for the house: a served wine whose every printed price the list
  prints for it (at the entry its `cards` names for the card, or, for a menu wine no card names, at an entry of the
  same vintage, the same kind of pour, a glass for a glass price, the same size for a bottle, and a producer word in
  common) names the list's `readOn`, read at run time and never written in; a past wine names the `lastPrinted` of the
  newest past group that prints its price the same way; every other card says what it said (a menu wine the list does
  not print, such as the Bubbles rosés at their happy hour prices and the two Birthday Bubbles half bottles the list
  lacks; a past wine no group prints; her own bottle, which draws no such line). The Codex draws no dish or drink
  card (its dishes link to the Table), and `v60PriceDate` answers nothing for one. While the list is unread, absent
  (404) or failed, every card is byte for byte as before; a card drawn before the list is read starts the read and
  takes the date in place once it is. On the cut: 269 of the 276 served wines with a printed price name 28 November
  2026 (the 246 floor cards and the 23 menu wines the list prints, the 17 glasses among them), 7 keep 3 October 2026,
  and the 9 past wines with a price name 3 October 2026, the day their group was last printed; the two past tasting
  pours print no price.
- **Past let go when the full list is left** (the reviewer's second open fault): leaving the full list for another
  room lets the Past chip go (`render`, wrapped outermost), and the full list opened afresh from a door starts with it
  let go (`v29Open`), as a cold start does; a door from a row (a past row's card, its producer) keeps the list's place
  and Past with it, so Back finds Past pressed and the row open.
- **A long name in a list row** (the reviewer's third open fault, at 320 px "CHARDONNA / Y"): one rule under `.wrap`
  in the layer's style element, `.wrap .v29-row .v28-name{overflow-wrap:break-word;word-break:normal;hyphens:manual;min-width:min-content}`,
  so a row breaks at its spaces first and its name keeps its longest word whole (the fault was a past row, whose
  longer price tag squeezed CHARDONNAY in two; the name's min-width was 0); the walk reads every row of the list and
  every past row at 320 px, day and night, with no word broken and no row or page wider than the screen.
- **A settled dispute is no open question** (the recheck's FIX 1 of 28 November: the pack settles the house
  Champagne glass at $30 and the Damien Martin at $18, each dispute carrying a `resolution`, yet codex28's
  `v28FloorBlock` drew every dispute that names a card under "Two sources disagree" with both old figures, so the two
  glass cards still showed "$28" or "$30" and "$17" or "$18.00"). The layer wraps `v28FloorBlock`, outermost (typeof
  guarded, 24 wrappers): a dispute that carries a resolution is settled; it leaves "Two sources disagree" and draws
  once, under `V60_WORDS.settled` ("Settled"), as the resolution the pack carries and nothing else, where codex28
  drew the disputes (before Not to be confused with, More notes and Earlier answers), inside On the floor, so
  codex54's card, which draws that block's body, keeps it. An open dispute draws exactly as before; a card with
  settled disputes only draws no "Two sources disagree"; a card with no settled dispute is byte for byte as before. The
  floor block is the only reader of the house's disputes in the chain: `v28Lineup` gathers them for it alone (codex54's
  floor, Here and Practise read its terms and scenarios only); codex8, codex25, codex32 and codex53 to codex59 read the
  grader's disputes, the marking ledger, not the house's; the engine only normalises, validates and stores them; the
  Maitre d's house block is a whitelist of dishes, wines and drinks with no disputes; no deck, drill, compass or ask at
  lineup reader deals one. On the cut five cards draw Settled (the house Champagne glass, the Damien Martin, the
  Durban, the Moulin d'Issan and the Courcel) and two stay open (the Rare's vintage and the Durand's producer and
  vintage). The pack's own words are untouched: the Durban's resolution and notes still name the $19.00 the menu page of
  3 October printed, the Moulin d'Issan's the 2021 the menu printed (its resolution leaves the open bottle's vintage to
  the owner), as history; and the cellar compass's guide (`js/data-cellar-compass.js`, a data file) still says the
  public pages disagree on the house Piper glass price, the Rare vintage and the Moulin vintage.
- **A list file with no past key and a pack with no past section draw exactly as before**: the gate holds the views,
  rows, details, decks, header sentence and served cards equal to the chain without codex60, save the whole list door.
- **The gate**: `.scripts/check-winelist.js` gains six codex60 sections on its fixtures (the bottled pack with three
  wines filed as past, the edition's own past wines taken off first, and the fixture list with two past groups):
  the rule; decks, drills and counts held equal to the house with its past wines taken off; the door and the past card;
  the whole list door; the full list's Past chip; a list and a house with no past against the chain without codex60;
  plus the layer's file, its tag, its worker and the chain rule (no gate's list goes from codex59.js to boot.js); and a
  seventh, the whole chain of index.html over the same fixtures (codex35's house, the component decks, Practise with
  our wine list, Our List's videos, a past card without Practise this wine, and a pack with no past section against the
  whole chain without codex60). The fixture also files one dish as past, and the served fixture takes every past item
  off, the edition's past dishes and drinks with the three wines and that dish. `node .scripts/check-winelist.js
  --mutations` then seeds 76 faults in a scratch copy, each caught by the check that names it
  (`WINELIST_MUTATION=word|word` runs only those). 169 checks: two sections more for the second cut, the date a
  card's prices were printed (11 checks, over the past list read on a later day: a served card by its card, a glass by
  its vintage, price and producer, a served card and a glass under another producer the list does not print, the date
  read at run time, a past card's newest group, a past card no group prints, a dish, a drink and her own bottle, no
  list by 404 and offline against the chain without codex60, a card drawn before the list is read, the voice rule)
  and Past let go (3 checks), the row rule in the style element, and the check that drawing Our List reads the list
  held on a device that has drawn no card (a card reads it too now); 16 mutations more. And one section for a settled
  dispute (10 checks, on the whole chain over the served fixture with three served glass wines given disputes, one
  settled price dispute, one open vintage dispute, and an open name dispute beside a settled price dispute, the old
  figures $61.50 and $47.25 against the chain without codex60: a settled dispute is never under Two sources disagree;
  it draws its resolution once, under Settled; no old figure of a settled price dispute is on the card; an open dispute
  draws exactly as before; a card with both draws both rightly; every card with no settled dispute draws as before;
  codex54's card keeps it inside On the floor; codex28's card on the gate's chain draws it too; every reader of the
  house's disputes in the chain is codex28's lineup or codex60; the voice rule on the word); 11 mutations more. The
  check that with no list file every card reads exactly as before leaves a card with a settled dispute to that section.
- **The pins that moved with the layer and the shell**: `index.html` (`js/codex60.js?v=1` after codex59.js), `sw.js`
  (`codex-v124`, `./js/codex60.js` in ASSETS), the literal order lists of `check-atlas-ui.js`, `check-brennans.js`,
  `check-cms.js` (its tail, its chain list and two descriptions), `check-components.js`, `check-nav.js`,
  `check-videos.js` and `check-winelist.js`, the list of `check-regions.js`, the conditional lists of
  `check-atlas-course.js`, `check-champagne.js`, `check-flagships.js` and `check-grapes-table.js` (and its base, which
  leaves codex60 out with the layers after codex57), and the worker mutations of `check-flagships.js` and
  `check-grapes-table.js`, which start from `codex-v124`.
- **The pins that moved at the cut** (the edition of 28 November 2026, WorldTable brennans-nov 1e5bba7: 293 wines, 40
  from the menus and 253 floor bottles, 282 served and 11 past, 4 menu and 7 floor; 86 dishes, 20 past; 3,560 list
  entries and 60 past rows). A count made through codex28 with codex60 loaded counts served wines (282: 36 and 246); a
  count made from the pack file counts every wine (293: 40 and 253). `check-house-flow.cjs` (282, 36, 246 in its words
  and values, the result count, the rows, the floor bottles, the wines kind), `check-cellar-compass-ui.cjs` (282, 36,
  246: the rows, the directory, floor and menu filters, Show more, Back, the reloads and the path filter),
  `check-visual-study-data.cjs` (293 joins, 40 menu wines, and the two past menu sections, Past wines by the glass and
  Past tasting pours, in its reviewed still set), `check-atlas-context.cjs` (293 resolve) and `check-card.js`'s
  comment (293). `js/data-visual-studies.js` wineGuides gains 22 keys by the file's own pattern, 293 in all: the six
  wines of 15 and 22 November (the Lemelson Pinot Gris, the Weinbach Sylvaner, the Vieux Lazaret blanc and the Kokomo
  with the bottle check and the still opening; the Jadot Les Pucelles 2008 by Coravin with the crystals and the
  ullage; the Courcel Pommard 2007 by Coravin with Pinot Noir, the crystals and the ullage) and the sixteen new floor
  cards (the bottle check each; the Charleux Maranges, a Red Burgundy, the crystals too; the magnums as the standing
  magnums). Shell: `index.html` `js/data-visual-studies.js?v=3`, `sw.js` `codex-v125`; the worker mutations of
  `check-flagships.js`, `check-grapes-table.js` and `check-winelist.js` start from `codex-v125`. The gates the cut
  pack's other facts moved (the Thanksgiving edition's 20 past dishes, the past wines, the new producers):
  `check-card.js` reads a wine's pairings from the dishes served, as the pack's derived fields do; `check-house.js`
  holds Say the pour to the served wines (282); `check-study.js` holds every served glass wine priced or poured (a past
  tasting pour is neither) and the rows in codex28's order, the menus' wines and then the floor's bottles (the pack
  files its past sections last); `check-producers-house.js` serves its three fixture wines the cut filed as past
  (Leflaive Mâcon-Verzé, Fichet Château London, Jadot Beaune), names Domaine du Vieux Lazaret beside the three the Codex
  files as wines (no record in the corpus yet), holds Banfi's list rows to no profile (its one house wine, the Florus,
  is past) and the seventeen glasses to a profile each but Lemelson, Kokomo and Courcel, which the house does not
  profile yet.
- **Results**: every gate on the 2 November shared layer (SITE_ROOT site-2nov): 53 run, 0 failed; check-winelist all
  132 checks pass on it and on the fixture layer (the scratch pack with its 11 past wines and the dry list with 60 past
  rows), 40 of 40 mutations caught by name; check-flagships' worker mutation 1 of 1, check-grapes-table's mutations
  31 of 31. The phone walk at 375 and 390 px, day and night, on the fixture layer: 84 ok, 0 failed (the whole list
  door at the top of the room, the Past wine list door at its foot, a past card with its note first, the full list's
  Past chip pressed with a row opened and a search, the decks dealt with no past wine, a clean console).
- **Results at the cut** (SITE_ROOT site-cut: the site's own shared scripts of 2 November with WorldTable's engine, UI,
  pack and list of brennans-nov 1e5bba7; the pack md5 a49ab3c2e68ef5d3a054bb5981963d1c, the list
  5b87b6d139b5c39fd0e178c5253a8d55): every gate 53 run, 0 failed (`check-visual-study-data` 293 wine joins and 40 menu
  service routes, `check-card` 223, `check-house` 282, `check-study` 105, `check-producers-house` 139); check-winelist
  all 144 checks pass and 49 of 49 mutations caught by name; check-flagships' worker mutation 1 of 1,
  check-grapes-table's mutations 31 of 31; the phone walk at 320, 375 and 390 px, day and night, on the cut: 138 ok,
  0 failed (The whole list (3,560 bottles), Past wine list (11), Past (60) with Every section 60 and the section chips
  counting the past rows, Every section 3560 again unpressed, the decks dealing no past wine with 246 floor bottles
  and 23 glass wines served).
- **Results at the second cut** (SITE_ROOT site-cut rebuilt with WorldTable brennans-nov f4af953: the pack md5
  20a4fbae7a546259ce6c503a2b250d81, 5,902,708 bytes, edition 2026-11-28T20:24:00.000Z; the list md5
  5b87b6d139b5c39fd0e178c5253a8d55, the first cut's bytes; the counts unchanged, 293 wines, 40 and 253, 11 past, 86
  dishes, 20 past): every gate on 46646ed before the repair 53 run, 0 failed, so the new pack moved no pin; after it,
  53 run, 0 failed; check-winelist all 159 checks pass on site-cut and on the 2 November layer, 65 of 65 mutations
  caught by name; check-flagships' worker mutation 1 of 1, check-grapes-table's mutations 31 of 31. The reviewer's
  equality probe (rv/eq.body.cjs, drawing every card again once the list is read) on the whole chain of index.html:
  the 2 November pack and list, and the 2 November pack with no list (404), byte for byte the same with codex60 at
  46646ed, with this layer and without codex60; the cut pack with no list byte for byte as at 46646ed; the cut pack
  and list differ from 46646ed in 269 cards and in their price date line alone. The phone walk at 320, 375 and 390
  px, day and night: 198 ok, 0 failed (a new served card, Lemelson Thea's Selection, and the house Champagne glass
  dated 28 November 2026; Pommery Rosé, a Bubbles price the list does not print, dated 3 October 2026; a past card
  dated 3 October 2026, its group's day; her own bottle with no date line; Past still pressed on Back from a past
  row's card and let go when the full list is left; every row and every past row whole at 320 px). The same walk on
  46646ed fails 20 of those steps, the faults this repair names. The worker stays `codex-v125` and codex60 `?v=1`:
  neither has been published since codex59's `codex-v123`, so no installed client holds them.
- **Results for the settled disputes** (SITE_ROOT site-cut, the pack and list of the second cut, unchanged):
  every gate 53 run, 0 failed; check-winelist all 169 checks pass on site-cut and on the 2 November layer, 76 of 76
  mutations caught by name. The reviewer's equality probe (eq2.body.cjs, every card drawn before and after the list
  is read, the decks, the rows and the full list) on the whole chain of index.html against codex60 at 580ed2e: the 2
  November pack and list, and that pack with no list (404), byte for byte the same; the cut pack, with its list and
  with none, differs in five cards alone, the five with a settled dispute, and each of them in its dispute block alone
  (the old card without Two sources disagree is the new card without Settled). The phone walk at 320, 375 and 390 px,
  day and night: 294 ok, 0 failed (the five settled cards with no "Two sources disagree", the resolution once under
  Settled inside On the floor, neither old side drawn, no $28 on the house Champagne glass and no $17 on the Damien
  Martin anywhere; the house Champagne bottle with no dispute and no $28; the Rare and the Durand still under Two
  sources disagree with both sides). The same walk on 580ed2e fails 30 steps, the five settled cards at every width
  and mode. The recheck's own walk (walk2.mjs, a byte copy run on port 8972): 46 ok, 0 failed, where it gave 42 ok and
  4 failed. The worker stays `codex-v125` and codex60 `?v=1`: neither has been published, so no gate asked a move.

The shell loads `js/codex60.js?v=1` after codex59.js and before boot.js; the source worker is `codex-v125`. The next
layer is codex61.

## The Champagne houses of the house tab (codex59, 22 November 2026)

The owner asked, in these words: "Also add a Champagne House tab under Brennan's Tab in the Sommelier's codex and do a
deep dive research and tableside description of each house and prestige cuvee", with a class sheet he photographed: two
columns, Champagne House and Prestige Cuvée, 23 rows. He will say the lines to guests and be asked in class to match
each house to its cuvée, so a wrong fact is worse than a missing one. codex59 is two pieces, like codex58: one record a
house in `js/data-champagne.js`, built by a pipeline, and one layer, `js/codex59.js`, loaded after the data and
codex58 and before boot. The layer edits no earlier layer, no data file and none of the published gates' facts beyond
the pins below; it declares with var and function only, every wrapper is typeof guarded and outermost (18 of them),
every registry is extended key by key, every string it shows lives in `V59_WORDS` (read by `v59W`) and its CSS in its
own `v59-style` element, every selector under `.wrap`, every colour a house token on its own ground. It is built on
the branch `champagne-wip` and integrated on 22 November 2026 for its publish.

- **The data** (`CHAMPAGNE_HOUSES = { meta, houses }`, one line a record in the sheet's order, 269,425 bytes): the 23
  houses of the sheet, the whole build (`meta.partial` false), 19 joined to `WINE_PRODUCERS` and 4 outside the library
  (Ayala, Delamotte, Duval-Leroy, Henriot), 7 with the library's own record of the cuvée, 4 with a record in Producers
  and flagships (Krug, Moët & Chandon, Louis Roederer, Bollinger), 4 with a second cuvée (Ayala's Grande Cuvée before
  Perle d'Ayala, Billecart-Salmon's Le Clos Saint-Hilaire beside Nicolas François, Henriot's Cuvée des Enchanteleurs
  before Hemera, Piper-Heidsieck's Hors-Série after Rare); 69 cards and 69 questions (answers A 18, B 17, C 17, D 17);
  30,139 reading words; 230 sources, 142 of them primary. Every record was written by an author, refuted by a refuter
  (its `checked` block and `reviews/check-<key>.json`) and read together by the integrator.
- **The record** (`.scripts/champagne/schema.cjs`, the one validator; `--caps` prints the caps, `--test` proves the
  pilots sound and 40 seeded faults refused by the rule that names each): the house (how to say it, the year it dates
  from and what that year is, its village, its letters in the appellation's terms with what they mean, its story as
  dated history, its style as the house states it and the non vintage a guest knows); the prestige cuvée in depth (the
  name as the label prints it, the first vintage or release, its kind and rhythm, blend in words, sites, making, lees,
  bottle, the glass young and aged, forms, service); the second cuvée where the plan gives one; six lines for the table
  (the house and the cuvée in forty five seconds of 90 to 110 words, ten second lines, a twenty, and the sale in exactly
  two sentences, each held to the Grapes tab's rules of a spoken line); what guests ask; the traps; what the sheet
  prints beside what the label prints; three cards (the house to its cuvée, the cuvée to its house, one number or term)
  and three questions (tagged match, house, cuvee); three to ten sources; and, never shipped, the report and the
  refuter's `checked` block. At most 1,700 reading words a record. The house voice is the Flagships tab's: no dash,
  British spelling, never the retired word, nobody living (`.scripts/champagne/people.json` beside the Flagships tab's
  list, a house or a cuvée keeping its own name), the dead with their dates, no price, no score, nothing volatile told
  as a present state (ownership as dated history), no superlative of judgement.
- **The pipeline**, under `.scripts/champagne/`, modelled on `.scripts/flagships/`: `BRIEF.md` (the authors', refuters'
  and layer engineer's contract, with the layer's ruling under "The layer"); `plan.json` (the sheet's 23 houses in its
  order, the cuvée as the label prints it, the sheet's own wording kept, the second cuvées and their standing, the
  library ids, the flagships picks and the chunks pilots and h1 to h5, its notes ruled at the integration for Henriot,
  Billecart-Salmon and Piper-Heidsieck); `schema.cjs`; `people.json`; `fragments/<key>.json`, one a house (23);
  `reviews/check-<key>.json`, one a house (23: the searches, what was tested per field, every change with was, now, why
  and its sources, what stays open, the living names met and the published Codex records in tension under
  `codexInTension`); `keys.v1.json`; `build-champagne.cjs` (`--lint <key>`, `--chunk`, `--all`; the writing build, whole
  or `--partial`; `--check`; `--plan`; `--freeze`); `show.cjs <key|chunk|--sheet>`. Authors and refuters run `--lint`
  alone; only the spec engineer, the layer engineer and the integrator run the writing build. The chunks were written
  and refuted in order (the pilots Ayala and Bollinger, then h1 to h5), the pilots refuted last, by a refuter of their
  own; the integrator read the 23 together (wording only: the spoken lines no longer recite one pattern from house to
  house, sister houses and the group's houses told alike as dated history), ruled the plan's three notes, set
  `people.json` right and ran the whole build with `--freeze`.
- **The ids**: `hc-` and eight base36 digits of FNV-1a 64 (build-regions.cjs's mint) over `JSON.stringify(['champagne',
  key])` for a record, `['champagne:' + id, front]` for a card and its stem for a question, a prefix nothing else under
  `js/` mints. The answer positions are dealt by the build, round robin from three times the house's place in the sheet
  and shuffled from the key, so a deal moves no id. `keys.v1.json` is frozen over its 161 ids (23 records, 69 cards, 69
  questions) since the integration: a build may add ids and never lose one, so a front or a stem reworded from here is
  a new card or question and orphans a learner's record.
- **The layer** (`js/codex59.js`): Champagne houses is the fifth room of the house tab (`V48_ROOMS` extended once,
  last; the row of rooms restyled for five, five columns wide, three then two between, two on a phone with the fifth
  across both). Three views owned and lit by the house tab, warm and cold: `champagne` (`#/v/champagne`, the root: the
  lesson of what a prestige cuvée is, Study, a filter by a word typed, the houses in the sheet's order with the cuvée as
  the label prints it, both names where a record has two; `#/v/champagne/<key>`, a house: the name, Say it, Founded,
  Where, the appellation's term, At the table for the house then for the cuvée, forty five first, then the sale, the
  ten and the twenty, then the cuvée in full, the second cuvée headed by its standing, the style, the story, guests,
  traps, the sheet beside the label, On the list, Study, In the Codex, the sources closed, the houses before and after
  and All; an address naming no house falls to the root); `champdrill` (`#/v/champdrill[/house|cuvee]`, the matching
  drill both ways, the answer the record's own, the wrong answers the other houses', never a name the shown house or
  cuvée answers to, a miss coming back once); `champpresent` (`#/v/champpresent/<key>`, Present it). A tap on the
  current room from a house page climbs to the root; Back climbs a house, the drill and Present it to the root, the root
  to the Wine list, the Wine list to Home. The tab needs no house: with none loaded the root and every house page draw
  whole and only On the list is absent. On the list reads the house's bottles through codex58's matching, by the house
  and the library's name for its cuvée, the producer over the wine, never a price or a vintage. The decks
  `champcards`, `champmatch`, `champcards:{key}` and `champdue` on codex32's card screen, the quiz through the core
  engine (a house's three, the matching questions, ten from every house with the due first) and Present it keep their
  due dates by codex56's steps in `oot-codex-champrs-v1` (`{ c, q, p }`) under `OOT.profiles.key`, no other slot
  touched; an `hc-` key is never level progress, never in codex3's rotation, never an orphan. A door from the
  Producers and flagships page of a house with a pick, through `V58_SECS`, last. No door outside the house tab.
- **The gate**: `node .scripts/check-champagne.js [jsDir] [--partial] [--mutations]` (with `OOT_SHARED` and
  `OOT_HOUSE_PACK`; a tree with no codex59.js is skipped), 69 checks in fifteen sections (the load; the data, the roster
  whole and `WHOLE` pinned exact, every record through `schema.cjs`, the data the build byte for byte, the ids against
  the keys, nobody living, `schema.cjs --test`; the spoken lines; the pages; the root; the room; the addresses warm and
  cold; On the list on the fixture house; study; the drill; the quiz; Present it; the door from Producers and
  flagships; the shell and the chain rule; the layer's file in the strictest voice) and 38 mutations, each caught by
  the check that names it (`CHAMPAGNE_MUTATION=word|word` runs only those whose names hold a word). `--partial` stays
  for a partial build and is no longer passed: the data is whole. At the integration the drill's fixture check was
  made to read every name Ayala answers to, since with Krug written its Krug Grande Cuvée stands ahead of the fixture
  and was the wrong answer the house way mutation offered, unseen.
- **The pins that moved with the layer**: `check-flagships.js` (section 4's sections gain `v58-s-champ`, last, on the
  page of a house of the sheet whose key is its pick; section 12's outermost check reads codex58's wrapper straight
  under codex59's where codex59 wraps the same function); `check-house-flow.cjs` (the fifth room in every walk of the
  rooms, five routes on a no-house page, the root drawn whole with no house); `check-house-only.cjs` (`HOUSE_DOOR` and
  `HOUSE_DECK` gain the tab's views and decks, the owners and the cold chains its addresses); `check-card.js` (its
  parents table gains the Champagne decks).
- **The pins that moved with the shell**: `index.html` (two tags after codex58); the literal order lists of
  `check-atlas-ui.js`, `check-brennans.js`, `check-cms.js` (and its chain list and two descriptions),
  `check-components.js`, `check-nav.js`, `check-videos.js` and `check-winelist.js`; the conditional lists of
  `check-regions.js`, `check-atlas-course.js`, `check-grapes-table.js` (section 1 and its section 8 base, which also
  leaves out codex59's two files and proves no `V59_WORDS` in it) and `check-flagships.js` (section 1).
- **The pins that moved with the whole build**: `index.html`'s data tag at `data-champagne.js?v=2` (the layer keeps
  `?v=1`); `sw.js` at `codex-v123` (`codex-v122` since the spec step, listing both files); `check-champagne.js`
  (`WHOLE`, its worker check reading `codex-v123` or later, its swapped tags mutation reading `?v=2`); and the worker
  mutations of `check-flagships.js` and `check-grapes-table.js`, which start from `codex-v123`.
- **At its integration**: every gate passed on the 2 November house engine and pack (53 run, 0 failed), `check-champagne.js`
  caught its 38 mutations by name, `check-grapes-table.js` its 31 (run whole, its worker mutation among them) and
  `check-flagships.js` its worker mutation (the only one of its 43 that names a value moved here; the whole run is the
  lead's before the publish), and the phone walk at 320, 375 and 390 px, day and
  night, was clean (564 ok, 0 failed); six houses were read on screen at 390 px, day and night (Krug, Salon, Delamotte,
  Piper-Heidsieck with Rare, Armand de Brignac, Billecart-Salmon).
- **Left open for the owner** (each in the record's `checked.open`, its report and its review file; nothing here
  edits a published record): the letters on the label (NM, CM) were read on a label for only a few houses (Nicolas
  Feuillatte's CM, Moët & Chandon's, Piper-Heidsieck's and Taittinger's NM, Perrier-Jouët's by a guide and a code) and
  inferred for the rest from the library or a guide; the malolactic conversion and some dosages are empty where no
  house page states them; Perle d'Ayala's first vintage (the house created it in 1995, its leaflet lists a 1990 and a
  1993) and how Grande Cuvée stands to it; Cuvée des Enchanteleurs' first vintage. The sheet's spellings are kept and
  taught beside the label in each record's sheet note and a trap: La Grand Année, Grand Cuvée (for Ayala and for
  Krug), Clos St. Hilaire and the cut off Franco, Cuvée Femme, Grand Sendrée, Cuvée Palms d'Or, Clos de Goisses,
  Formerly Rare, Comtes de Chamoagne, Belle Époque for the label's Belle Epoque, the NV of Brut Gold and the (Salon)
  of Delamotte's row. Tensions with published Codex records, listed and not changed: Krug's rosé decided at the 1976
  harvest and first shown in 1983 (Producers and flagships: in the 1970s, 1976 by its own account); Cristal six to
  seven years on lattes and six to twelve months after disgorging by the house's 2015 sheet, and first sold to the
  public in 1945 (the flagships record: about six years and eight months, the 1945 sale left out); Bollinger's
  Vieilles Vignes Françaises drawing on a third plot at Bouzy until the 2004 vintage (the flagships record: two plots
  in Aÿ); the library's Ruinart Brut for the house's R de Ruinart; Taittinger's purchase of Forest-Fourneaux in 1932
  by the library and most accounts, 1931 by the Union des Maisons de Champagne; the library's nine years for Palmes
  d'Or against the house's ten; the library's p-krug placing the Édition number on the back label where it is on the
  front; the Champagne region record's producers line calling Laurent-Perrier's rosé a saignée where the house says
  maceration.

The shell loads `js/data-champagne.js?v=2` then `js/codex59.js?v=1` after codex58.js and before boot.js; the source
worker is `codex-v123` and lists both. To publish: the lead runs `check-flagships.js --mutations` and
`check-grapes-table.js --mutations` whole, merges `champagne-wip` to master, and syncs the wing on the site
(`node tools/sync-wing.mjs codex`, then `bump-shared` and `check-all` there). The next layer is codex60.

## Producers and their flagships (codex58, 14 November 2026; wave two's batch A, 15 November 2026; batches B and C, 21 November 2026)

The owner asked, in these words: "add a tab under Study in Wine Atlas section of the Sommelier Codex that will contain 5
of the most famous and well known producers in each wine region such as Champagne, Piedmont, Napa etcetera. Also list
their most famous flagship wine with deep full details and backstory on each." The owner chose all 129 region records in
two waves, and asked for the best wine resource possible: a wrong fact is worse than a missing one. Wave one, built
here, is 43 classic regions in 51 groups of five (Burgundy, Bordeaux and Tuscany in three groups each, the Rhône and
Napa and Sonoma in two), each producer with the one flagship wine a sommelier is expected to know, in depth, and its
story. Wave two's batch A, published on 15 November 2026, adds the 32 region records of France, Italy, Spain and
Portugal that wave one left, one group of five each, batch B, published on 21 November 2026, the 27 of Germany,
Austria, Hungary and Greece, and batch C, integrated on 21 November 2026, the last 27 (the New York sheet, Argentina,
Chile, Australia, New Zealand and South Africa), so the built set is one, A, B and C, every region record the owner
chose: 137 groups, 685 records, 1,370 cards and 1,370 questions. No batch is still to come (the foot of this
section). codex58 is two pieces: one record a
producer in `js/data-flagships.js`, built by a pipeline, and one layer, `js/codex58.js`, loaded after the data and
codex57 and before boot. The layer edits no earlier layer, no data file and none of ChatGPT's files; it declares with
var and function only, every wrapper is typeof guarded and outermost (23 of them, v25NavWord and v32ParentRoute wrapped
twice), every registry is extended key by key, every string it shows lives in `V58_WORDS` (read by `v58W`) and its CSS
in its own `v58-style` element, every selector under `.wrap`, every colour a house token on its own ground. It is a
display overlay: `REGIONS`, `WINE_PRODUCERS`, the house and every earlier view are never changed, and no question id is
touched.

- **The data** (`FLAGSHIPS` by id, `FLAGSHIP_GROUPS` in the plan's order, `FLAGSHIP_META` naming the wave and the
  batches built; 4,001,443 bytes, one line a record, precached as a classic script so every page, the decks and the quiz
  work offline): 685 records in 137 groups over 129 region records in 17 countries of the atlas (wave one's 255 in 51
  groups over 43 regions, batch A's 160 in 32 groups over 32, batch B's 135 in 27 groups over 27, batch C's 135 in 27
  groups over 27, the New York sheet the one country new to the root); 299 joined to `WINE_PRODUCERS` (294 producers,
  5 wine records) and 386 outside the library; 1,370 cards and 1,370 questions (answers A 344, B 344, C 341, D 341);
  384,144 reading words; 3,416 sources, 1,833 of them primary, every record with four or five save one with three
  (Hatzis of Amyndeon) and 656 with at least one primary; 218 founding years left empty where nobody is sure, and 99
  houses with no respelling because a guest would not stumble (54 of them batch C's, whose houses mostly carry English
  names).
  Wave one alone was 1,516,535 bytes: 206 joined and 49 outside, 510 cards and 510 questions (answers A 128, B 128, C
  127, D 127), 145,602 reading words, 1,274 sources, 666 of them primary. One and A were 2,468,513 bytes: 415 records
  in 83 groups over 75 regions, 263 joined and 152 outside, 830 cards and 830 questions (answers A 208, B 208, C 207, D
  207), 237,312 reading words, 2,074 sources, 1,126 of them primary. One, A and B were 3,232,742 bytes: 550 records in
  110 groups over 102 regions, 275 joined and 275 outside, 1,100 cards and 1,100 questions (answers A 276, B 276, C
  274, D 274), 310,102 reading words, 2,746 sources, 1,518 of them primary.
- **The record** (`.scripts/flagships/schema.cjs`, the one validator; `node .scripts/flagships/schema.cjs --caps`
  prints the caps): `key`, `group`, `region`, `producer`, `producerId` (the library's id or ""), `say` (at most ten
  words, else ""), `place` (2 to 14 words), `founded` (a year or ""); `wine` (`name` holding the plan's words, the
  `appellation`, the `classification` or "", the `colour` of nine, the `grapes` in words with no yearly percentages,
  the `sites`, the `making` 20 to 80 words, the `glass` 20 to 60 words of named things, the `ageing`, the `serve` with
  degrees Celsius in figures, decanting and the glass, and two to four `label` terms with what each means); `table` (30
  to 50 words in one or two sentences, naming the house and the flagship); `story` (150 to 230 words, at least two
  dated turning points); `others` (one to three, the second wine first); `traps` (one to three); two `cards`; two
  `questions` (one tagged wine, one tagged story, four options); two to five `sources` (each primary or secondary, at
  least one https address); and, never shipped, the author's `report` and the refuter's `checked` block (date, by,
  verdict sound or changed, what changed, what stays open), which the whole build requires. At most 680 reading words
  a record. The build holds the house voice: no dash, British spelling, never the retired word, levels named, nobody
  living (`people.json`, 1,741 names, a house keeping its own name; in a source's address a listed name that carries a
  word of the producer's own name and stands beside a house word, winery, family, weingut and the like, every time it
  occurs is the house's and is kept, which is how Hatzis of Amyndeon and Kolonics of Somló keep the addresses that file
  them under the names they trade by), no price, no score, no allocation, nothing volatile (no current owner, hectares,
  winemaker or recent vintage report) and no superlative of judgement.
- **The pipeline**, under `.scripts/flagships/`: `BRIEF.md` the authors' and checkers' contract, `plan.json` the roster
  in order, 137 groups and 685 picks (wave one's 51 groups, then wave two's 86, each carrying its batch: A 32, B 27, C
  27), each group with its chunk (pilots, f1 to f17, then w1 to w29), each pick with its key, producer, producerId,
  wine, why and the swaps agreed, and `built` naming the batches the whole build ships (`["one","A","B","C"]` today);
  `plan-w2/` the nine lanes wave two's roster was merged from, kept as the record, where a region short of five houses
  waited, and the eight `thin-<region>.json` files of the thin regions sourced since, six merged into batch B and two
  (La Rioja, Elqui and Limarí) into batch C; `fragments/<group>.json`, one a group written (137), `people.json`, `keys.v1.json`, `build-flagships.cjs`, `show.cjs`
  and `reviews/`. Wave one's reviews are the 38 refuters' files (`check-<group>.json`, the three Burgundy groups
  together in `check-f1.json`), the fourteen rechecks of the French and German groups (`recheck-<group>.json`),
  `facts.json` (the facts read: all 255 records read again, 70 facts checked afresh, six fixes, the picks in doubt and
  their rulings, the Codex records in tension) and `voice.json` (the voice pass, 129 records and 157 fields reworded,
  wording only). Batch A's are its 32 refuters' files, one a group (`check-provence.json` to `check-alentejo.json`: the
  searches, per record what was tested, every change with was, now, why and its sources, what stays open, the living
  names met, the swaps ruled, the plan notes answered and the Codex records in tension); its eleven chunks (w1 to w11,
  three groups a chunk and the last of two) were each written, refuted and read together, the read together agent
  setting the names into `people.json` and the whys right in `plan.json`. Batch A has no facts read and no voice pass of
  its own yet: what its refuters left open stays in each record's `checked.open` in the fragments (449 questions) for a
  later read. Batch B's are its 27 refuters' files, one a group in the same manner (`check-ahr.json` to
  `check-samos.json`); its nine chunks of three groups (w12 to w18, then w28 and w29 for the six thin regions) were each
  written, refuted and read together. Two records were rewritten after their refuters for a wine their refuter
  accepted, each a rename that keeps the house and the key, and each was then refuted by a second reader whose entry
  stands under `secondReading` in the group's review file: Szőke Mátyás of the Mátra for its Peres Cuvée
  (`check-matra.json`) and Petrakopoulos of Kefalonia, the winery once labelled Melissinos and keyed `melissinos`, for
  its Robola Natural Palia Armakia (`check-kefalonia.json`). Batch B has no facts read and no voice pass of its own
  either: what its refuters left open stays in `checked.open` (240 questions). Batch C's are its 27 refuters' files in
  the same manner (`check-finger-lakes.json` to `check-robertson.json`); its nine chunks of three groups (w19 to w27,
  the last holding the two thin regions and Robertson) were each written, refuted and read together. Three of its
  records were written anew after their refuters and each was then read by a second reader, whose entry stands under
  `records` in the group's review file beside the first: Kingston Family Vineyards of Casablanca, rewritten for the wine
  its refuter accepted, Alazán Pinot Noir, a rename that keeps the house and the key (`check-aconcagua-casablanca.json`,
  a second `kingston` entry), and two Gisborne picks swapped on their refuter's ruling for houses at work today,
  Vinoptima for Bushmere Estate and Lindauer for Wrights Vineyard and Winery, keyed `bushmere` and `wrights`, the
  picks they replace never having been built or frozen (`check-gisborne.json`). Its gates agent set two Finger Lakes
  wine names to the order the label prints, Forge Cellars' Dry Riesling Classique and Hermann J. Wiemer's Riesling HJW
  Vineyard, each recorded as a rename in the group's swaps, and its integrator set one card's back to its story
  (Kingston). Batch C has no facts read and no voice pass of its own either: what its refuters left open stays in
  `checked.open` (211 questions). `node .scripts/flagships/show.cjs <group|producerId|key>` prints what the Codex holds on a house; `node
  .scripts/flagships/build-flagships.cjs --lint <group> [...]` (or `--chunk <name>`, `--all`) validates fragments and
  writes nothing; `node .scripts/flagships/build-flagships.cjs` is the writing build (the data file and the keys;
  `--partial` for a roster not yet whole); `--check` proves the shipped file and the keys are the build; `--plan` proves
  `plan.json` against the app (every region a record of REGIONS on its own country's sheet, every producerId a record of
  WINE_PRODUCERS) and the prefix against the Codex; `--freeze` freezes the keys. Authors and checkers run `--lint`
  alone; only the spec agent, the gates agent, the voice editor and the integrator run the writing build. The roster is
  changed in `plan.json` by a chunk's read together agent or the engineer, never by two agents at once; a refuter
  records a living name or a swap ruling in its review file for them.
- **The ids**: `fl-` and eight base36 digits of FNV-1a 64 (build-regions.cjs's mint) over `JSON.stringify(['flagship',
  key])` for a record, `['flagship:' + id, front]` for a card and its stem for a question, a prefix nothing else under
  js mints (codex21's keyOwned guard the one allowed). The answer positions are dealt by the build round robin in the
  plan's order and shuffled from the key, so a deal moves no id. `keys.v1.json` is frozen over its 3,425 ids (685
  records, 1,370 cards, 1,370 questions; wave one's 1,275 as master 6f65960 published them, batch A's 800 and batch
  B's 675 frozen with their publishes, batch C's 675 frozen at its integration): a build may add ids and never lose one, so reword a front or a stem only as a new card or question, which
  orphans its record. A frozen key the plan no longer holds refuses the build (`frozenLost` in `nextKeys`), so a swap or
  a rename keeps the pick's key.
- **The layer** (`js/codex58.js`, the producers and their flagships): the tab is Producers and flagships, owned by the
  Wine Atlas and lit Wine Atlas. Three views (`V58_VIEWS`, `V58_ARGS`, one listener on `[data-v58]`, `V58_ACTS`;
  `v32Arg`, `v32Apply`, `v32ParentRoute`, `v25NavWord`, `v25MainName` wrapped), each answering its address warm and
  cold with codex32's one Back: the root (the countries in codex56's atlas order as chips and sections, each region
  with its groups, each group's five as rows naming the flagship and a row opening the five at a glance, Study ahead
  of the countries); a group (the five as cards: the house, its flagship, the place and the year, the line for the
  table; then Study the five, the region, its other groups, the root, the groups before and after); a house (the
  house, Say it and Founded; At the table first, its line at 20 px in the house reading face as codex57 sets its
  forty-five second line; then the chips and the sections in order: The flagship in full, The story, Other wines of
  the house, Traps, On the house's list, Study, In the Codex; Sources closed at the foot; the houses before and after).
  In the Codex opens the library producer page, the region page, the grape pages of the grapes in the flagship's
  bottle (`v58GrapeSlugs` reads only the first statement of `wine.grapes` and refuses a grape denied, a crossing's
  parent, a name read short of a longer one, or another vintage or wine), the group and the root. Back climbs a house
  to its group, a group to the root, the root to the Wine Atlas root.
- **The doors** (`v55HubHtml`, `v55RegionHtml`, `prodProfileView` wrapped): Producers and flagships is the last of
  codex56's study doors on the Wine Atlas root, counting the houses and the regions of the data (685 across 129 with
  batch C); a region page with a group gains Five producers before In the Codex, each group a door with its houses
  named, and a Producers chip in codex56's study row straight after Read (none on a region with no group); a library
  producer page with a record gains Its flagship before its drill (294 pages), opening the house, Back returning to the
  producer. Fourteen of the 129 regions are mapless records of `REGIONS` (Jura, Savoie, South West France and Corsica among
  them), and their pages gain Five producers as any other.
- **On the house's list**: on a house page after Traps, the house's wines of that producer (`v53House()`, `v28Wines`;
  the producer over the wine, never a price), matched by codex38's own rule to the library, else by the house's name
  read whole (F.E. Trimbach is Trimbach; Latour-Martillac is never Latour), each opening its wine card through the
  list's own door and Back returning to the house; headed On {name} list where the name is already a possessive, else
  On the list at {name}; nothing drawn when no house is loaded or it pours none. On the fixture house 80 of the 685
  houses pour 119 wines.
- **Study**: the decks `flagcards` (all 1,370), `flagcards:{group}` (a group's ten) and `flagsdue` on codex32's card
  screen (`v32DeckDef`, `v32StartRun`, `v32CardFace`, `v32CardHtml`, `v32Learnt`, `v32Grade` wrapped), the card kind
  `flag` (the question over the house's name, then the answer with a door to the house); each grade a due date by the
  Codex's own steps (codex56's `v56Step`, `v56Today`, `v56AddDays`, typeof guarded), kept per device in
  `oot-codex-flagrs-v1` under `OOT.profiles.key` (`{ c, q }`: the cards and the questions by id), no other slot
  touched. The quiz deals the flagship questions through the core engine as codex39 deals a region's (`startDrill`
  wrapped): a group's ten, or ten a round from every flagship with the ones due first, the section the group's
  (Flagships: {title}, or Flagships: every region) so the results screen and codex19's report deal it again. A `fl-`
  key is never level progress, never in codex3's rotation, never an orphan (`keyOwned`, `srsRecord`, `qidAudit`,
  `findByKey`, `graderDisputes`, `badReports` wrapped). Study sits on the root (the cards with the count due today and
  the quiz on every flagship), on a group (Cards of the five, Quiz on the five) and on a house (its two cards with when
  each is due, Cards of the five, Quiz on the five).
- **The addresses**: `#/v/flagships` (the root), `#/v/flaggroup/{key}` (a group, keyed as `plan.json` keys it) and
  `#/v/flagship/{id}` (a house, by its `fl-` id); an address naming nothing the device holds falls to the root. The
  decks are `#/flashcards/flagcards`, `#/flashcards/flagcards:{group}` and `#/flashcards/flagsdue`.
- **Gate**: `node .scripts/check-flagships.js [jsDir] [--partial] [--mutations]` (with `OOT_SHARED` and
  `OOT_HOUSE_PACK`; a tree with no codex58.js is skipped) loads the shipped chain in check-card's loader with the house
  engine and the pack and runs 66 checks in twelve sections: the load; the data (the roster whole, the built set shipped
  whole, every group of the batches `plan.built` names and none of another, the counts pinned exact in one constant,
  WHOLE, a line a built set (`one`, `one+A`, `one+A+B`, `one+A+B+C`), every record through `schema.cjs`, the data the build byte for byte, the
  ids against the frozen keys with every frozen key a pick of the plan and shipped, the build's own refusal to lose a
  frozen id, the published sets as published (PUBLISHED, a line a published set, `one`, `A`, `B` and `C`: a sha256 over its
  records' and groups' lines in the data and one over its picks' entries of the keys file, so a later batch's build can
  carry no change to a published record unseen), the prefix, nobody living of `people.json` and that check's own test);
  the caps; the 685 pages drawn clean with every section and In the Codex's grapes (949 doors, 8 pinned by name); the
  root and the groups; the doors; On Brennan's list on the fixture house; the decks, the card face and the schedule on
  seeded grades; the quiz; the views warm and cold; the shell and the chain rule (every list in a gate that names
  `codex57.js` names `data-flagships.js` and `codex58.js` straight after it, or in the list that follows it); the
  layer's file in the strictest voice, its colours on their own ground (codex39's claret sources given the dark page's
  gold). `--mutations` seeds 43 faults (29 with `--partial`), each caught by the check that names it
  (`FLAGSHIPS_MUTATION=word|word` runs only those whose names hold a word; `FLAGSHIPS_KEYS`, `FLAGSHIPS_PLAN`,
  `FLAGSHIPS_GATES`, `FLAGSHIPS_BUILD` and `FLAGSHIPS_FRAGMENTS` name the scratch copies the mutations use).
- **The pins that moved**: `index.html` (two tags after codex57); `sw.js` (`codex-v117` on the branch, `codex-v118`
  since the merge with the records edition, `codex-v119` with batch A, `codex-v120` with batch B, `codex-v121` with batch C, two assets after
  codex57); the order lists of
  `check-atlas-ui.js`, `check-brennans.js`, `check-cms.js` (its order list and its chain list), `check-components.js`,
  `check-nav.js`, `check-videos.js`, `check-winelist.js`, `check-regions.js`, `check-atlas-course.js` and
  `check-grapes-table.js` (section 1), each holding the data and codex58 between codex57 and boot where the chain
  carries them; `check-atlas-course.js` (the root's study doors gain Producers and flagships, last, and a region with a
  group its Producers chip after Read with the jump landing on Five producers); `check-atlas-nav.cjs` (the root's study
  doors six where codex58 holds a record); `check-grapes-table.js` (its section 8 base, the chain less codex57's two
  files, also leaves out codex58's two where the chain carries them, so it stays the layers up to codex56, and the
  base's load check proves no `V58_WORDS` in it; its worker mutation starts from the worker's name of the day). No gate
  of ChatGPT's changed. With batch A: `index.html` (the data tag at `?v=2`), `sw.js` (`codex-v119`),
  `check-flagships.js` (WHOLE's `one+A` line, PUBLISHED's `A` line, the swapped tags mutation reading `?v=2` and the
  worker mutation starting from `codex-v119`, still leaving the worker below `codex-v118`) and `check-grapes-table.js`
  (its worker mutation starts from `codex-v119`); every other gate counts from the data and the layer and needed no new
  number. With batch B: `index.html` (the data tag at `?v=3`), `sw.js` (`codex-v120`), `check-flagships.js` (WHOLE's
  `one+A+B` line, PUBLISHED's `B` line, the swapped tags mutation reading `?v=3` and the worker mutation starting from
  `codex-v120`, still leaving the worker below `codex-v118`) and `check-grapes-table.js` (its worker mutation starts
  from `codex-v120`); `schema.cjs` and the gate read a source's address by the house rule of the record above; again no
  other gate needed a new number. With batch C: `index.html` (the data tag at `?v=4`), `sw.js` (`codex-v121`),
  `check-flagships.js` (WHOLE's `one+A+B+C` line, PUBLISHED's `C` line, the swapped tags mutation reading `?v=4` and
  the worker mutation starting from `codex-v121`, still leaving the worker below `codex-v118`) and
  `check-grapes-table.js` (its worker mutation starts from `codex-v121`); once more no other gate needed a new number.
- **Left alone on purpose**: `REGIONS`, `WINE_PRODUCERS` and every library producer record (the Codex records the
  refuters found in tension with what they read, 248 entries across the review files under `codexInTension`, four of
  them borne out again by the facts read: Dagueneau's Silex a Vin de France from the 2017 vintage, Kracher's numbered
  Trockenbeerenauslesen a density scale since 1995, Seppeltsfield's 1878 tawny a single vintage cask rather than a
  solera, and Monfortino taking a selection from Arione from the 2015 vintage), listed for the owner and not changed
  here, 112 more entries across batch A's 32 review files, 55 more across batch B's 27 and 58 more across batch C's
  27 (under `codexInTension`, `codexTension`, `codexTensions`, `tension` or `codex_tension`, a few of them saying that
  none was found), listed and not changed;
  `plan.json`'s whys, which no page
  shows, eleven of them loose by `facts.json`'s `planWhys` and left for the roster's editor; the picks the facts read
  kept with a note for wave two (Rioja's five all long aged and four of them Haro houses, Sicily without Planeta,
  Jerez's Harveys a blend beside four bodegas); and the house's own list wording.

The shell loads `js/data-flagships.js?v=4` then `js/codex58.js?v=1` after codex57.js and before boot.js (the data
stamp moved with each batch, A, B and C; the layer is unchanged and keeps its stamp); the source worker is
`codex-v121` and lists both. Wave two is the other 86 region records, in three batches that each shipped whole once
`plan.built` named them.

**Batch A, built and published on 15 November 2026** (32 regions, one group of five each, 160 records, 320 cards and
320 questions; 57 houses joined to the library and 103 outside it): France 6 (Provence, Languedoc-Roussillon, Jura,
Savoie and Bugey, South West France, Corsica); Italy 10 (Lombardy, Umbria, Abruzzo, Puglia, Sardinia, Emilia-Romagna,
Marche, Liguria and Valle d'Aosta, Lazio, Calabria and Basilicata); Spain 9 (Bierzo, Rueda and Toro, Navarra, Penedès
and Cava, La Mancha, Jumilla and Yecla, the Canary Islands, Txakoli and the Basque Country, Ribeiro, Ribeira Sacra and
Valdeorras); Portugal 7 (Vinho Verde, Dão, Bairrada, Lisboa, Tejo, Setúbal, Alentejo). At its integration every gate
passed on the 2 November house engine and pack, the ones WorldTable's `static/shared` held that day (52 run, 0
failed), `check-flagships.js` caught its 43 mutations and `check-grapes-table.js` its 31, each by name, and the phone
walk at 375 and 390 px, day and night, was clean (404 ok, 0 failed).

**Batch B, built and published on 21 November 2026** (27 regions, one group of five each, 135
records, 270 cards and 270 questions; 12 houses joined to the library and 123 outside it): Germany 7 (Ahr, Nahe,
Rheinhessen, Franken, Württemberg, Baden, Mittelrhein); Austria 3 (Wien, Weinviertel, Steiermark); Hungary 8 (Eger,
Mátra, Sopron, Badacsony, Somló, Szekszárd, Villány, Kunság); Greece 9 (Naoussa, Amyndeon, Goumenissa, Rapsani, Nemea,
Mantinia, Crete, Kefalonia, Samos). Six of the 27 were thin regions at batch A (Kunság, Amyndeon, Goumenissa, Rapsani,
Nemea and Samos): five houses were sourced for each and they joined the batch as the chunks w28 and w29. At its
integration every gate passed on the 2 November house engine and pack (52 run, 0 failed), `check-grapes-table.js`
caught its 31 mutations by name and the phone walk at 375 and 390 px, day and night, was clean (404 ok, 0 failed); of
`check-flagships.js`'s 43 mutations the seven that name the shell, the pin of the built set, the frozen ids and the
published sets were run and caught that day, and the whole 43 were run to their end at batch C's integration, on a
tree that holds batch B's records unchanged.

**Batch C, built and integrated on 21 November 2026 for its publish** (27 regions, one group of five each, 135
records, 270 cards and 270 questions; 24 houses joined to the library and 111 outside it): the New York sheet 3 (the
Finger Lakes, Long Island, Virginia); Argentina 4 (Salta and Cafayate, La Rioja, San Juan, Patagonia); Chile 4 (Elqui
and Limarí, Aconcagua and Casablanca, Curicó and Maule, Itata and Bío Bío); Australia 5 (Clare Valley, McLaren Vale,
Yarra Valley, Rutherglen, Tasmania); New Zealand 5 (Gisborne, Hawke's Bay, Martinborough, Nelson, Canterbury and
Waipara); South Africa 6 (Paarl, Franschhoek, Constantia, Elgin, Walker Bay and Hemel-en-Aarde, Robertson). Two of
the 27 were thin regions at batch B (La Rioja, Elqui and Limarí): five houses were sourced for each and they joined
the batch in the chunk w27, beside Robertson. @@INTEG-C@@

**No region waits and no batch is still to come.** Eight regions were thin at batch A: their lanes could not source
five houses a guest would know, and a group never ships short. Five houses were sourced for each since, six shipping
with batch B and the last two, Argentina's La Rioja and Chile's Elqui and Limarí, with batch C. Wave two is 86 region
records in 86 groups, so the plan holds 137 groups (51 and 86) over all 129 region records the owner chose, and every
one is built. What is still to come is reading, not building: batches A, B and C have no facts read and no voice pass
of their own (wave one has both), and what their refuters left open waits in `checked.open` (449, 240 and 211
questions).

A batch shipped in this order: its chunks are written, refuted and read together; its gates agent names it in
`plan.built`, runs the writing build and adds its line to WHOLE; its integrator runs `--lint --all`, the writing build,
`--check`, `--plan` and `--freeze`, adds its line to PUBLISHED from the final data and keys, moves the data stamp in
`index.html` and `CACHE` in `sw.js` with the two gates' mutation strings that name them, and runs every gate, both
mutation runs and the phone walk. The layer reads the data as it grows and is not edited. A published record changes
only by the integrator where a fact is found wrong, who moves its line of PUBLISHED in that commit and reports it. The
next layer is codex59.

## The records edition (11 November 2026)

The owner asked, in these words: "fix those out of date Codex records", meaning the older Codex records the codex57
second sommeliers flagged as out of date or wrong (`.scripts/grapes/reviews/check-g1.json` to `check-g12.json` under
`codexRecords`, `worlds.json` and `voice.json` under `unsettled`). Three research lanes tested each flag against the
governing bodies' own texts (`.scripts/review/records/L1.json` France and Spain, `L2.json` Italy, `L3.json` Hungary,
Austria, Greece, the source titles and the hand held rows), every entry read by an adversarial refuter. The 23 entries
whose final verdict is change were applied, 129 targets; the ten left stand with their reasons. Every applied change
(entry, file, record, path, old, new, why, sources), every entry left, the respellings, the pinned ids and the gates
with their last lines are in `.scripts/review/applied-records.json`.

- **What was corrected**: Muscadet (Melon alone in Sèvre et Maine and the two smaller zones, plain Muscadet admitting a
  little Chardonnay), Melon in Nantes before 1709, Bouzeron decreed in 1998, Rueda (one white category since the 2019
  vintage, the main whites at 75 per cent since August 2024), Verdejo and Verdelho different grapes rather than
  unrelated ones, Roussanne's Marsanne in Hermitage, Navarra's Garnacha and Tempranillo neck and neck; Ovada the third
  Dolcetto DOCG, Trebbiano Abruzzese the grape and Trebbiano d'Abruzzo the wine, Turbiana tied by DNA to Verdicchio
  rather than the same vine, Sicily's 2017 rule shared with the island's other DOCs and Grillo without a ranking,
  Sagrantino's tannin without a ranking; Egri Bikavér from at least four varieties, Kékfrankos the largest share and at
  most 65 per cent (`c-98c4i3oo` keyed Sixty-five per cent, `a-ih3g5con`'s gloss), dry single vineyard Furmint from the
  turn of the century, Furmint's disputed thin skin dropped, Tokaji Aszú served at 10 to 12 C, Tannat's row Moderate to
  warm, ginger left to Gewürztraminer, Naoussa's producers and Touriga Nacional without a ranking, Zweigelt leading the
  Seewinkel rather than all Burgenland, and the 34 source titles that named the living authors of Wine Grapes now read
  Wine Grapes (Penguin, 2012). The respellings: one form per grape across every region record's say field and the sous
  voile technique's, the grape table's (GRID_SAY agrees for the Court's grapes), for Sangiovese, Verdicchio, Trebbiano,
  Fiano, Carmenère, Blaufränkisch, Kékfrankos, Pinotage, Grenache, Monastrell, Carignan, Savagnin, Godello, Palomino and
  Pedro Ximénez, 24 entries moved; Tannat stays two ways, tah-NAH in France and tah-NAHT in Uruguay.
- **The paths**: each file through its own. The region fragments by a parse, the old asserted once in its field and
  the fragment written back in its one space layout, then `build-regions.cjs` (`--check` passes); the rewrite modules,
  then `build.py`, `ship.py --dry-run`, `ship.py` and the rewrite checks (`check-ids.py` all stable across 3061,
  `check-regression.py` 0 lost, `check-cross-category.py` 0 pairs for review); the CMS questions through `build-cms.cjs`;
  the grape fragments through `build-grapes.cjs` (`keys.v1.json` unchanged, the data now 644,478 bytes and 58,651
  reading words); the hand held files (INTRO_GRAPES after INTRO_QUESTIONS, `js/data-grapes-plus.js`, `js/reference.js`,
  `js/data-service-ref.js`, `js/data-producers.js`, `js/data-advanced.js`) by exact replacement asserted once. No
  question id moved.
- **The ids**: `node .scripts/regions/pin-ids.cjs` pinned the 112 codex56 question ids left unpinned (eight a region
  in the five `.more` fragments), so `pin-ids.cjs --check` now passes, 1524 pinned, and a reworded region stem keeps its
  id (`r-zd9qzdui`, Rueda's, was reworded here). The rewrite gains `PINNED_IDS` in `rewrite/lib.py`: a stem corrected
  in place keeps the id it ships under, and every minting path reads it (`i-2zibe7e9`, the Tokaji mainstay stem, the
  first; `rewrite/README.md`). A Régionale or Village stem reworded without a pin still moves its id, as before.
- **Section 8's new base**: `check-grapes-table.js` compares the 59 old pages with the same jsDir's chain less
  `data-grapes-table.js` and `codex57.js` (the same data, the layers up to codex56; `loadChain`'s new `skip` option in
  `.scripts/cms/chain.cjs`), never with git, so a deliberate data correction no longer trips it while it still proves
  that codex57 changes only what it says it changes. `GRAPES_BASE=<ref>` (7d14d1c, the codex56 master) or
  `GRAPES_BASE_DIR` compares with a git base, and with 7d14d1c it now fails by the corrected rows, as it should. 86
  checks (the base loads less exactly the two files); `--mutations` seeds 31 faults, the new one codex57 changing an
  old section it does not own.
- **Left on purpose**: TASTE (`js/data-tasting.js`, ChatGPT's, its hash pinned by `check-teaching-accuracy.cjs`), with
  the Riesling age line (ages further than any other white) and the dials the checkers listed (Zinfandel's tannin,
  Corvina's acid, Barbera's tannin and body, Sangiovese's tannin, Aglianico's acid and climate, Nerello Mascalese's body
  and alcohol, Xinomavro's body); the planting ranks, true today on the governing bodies' figures (France's Ugni Blanc
  and Merlot, the 2024 Merlot question open; Montepulciano; Nero d'Avola; Zweigelt in Austria; the Douro and Nemea);
  the Régionale rows' bare family words, which codex57 masks at display; GRID_SAY; and the notes the refuters left for
  the owner, listed in the log.
- **The shell**: `index.html` moved the `?v=` of every data file this edition changed (data-questions, reference,
  data-intro, data-grapes-plus, data-advanced, data-producers, data-regions, data-service-ref, data-cms and
  data-grapes-table), and `sw.js` is `codex-v117`; the two gate pins that named the old values exactly moved with them
  (check-grapes-table's worker and swapped tags mutations).

## The Grapes tab at the table (codex57, 9 November 2026)

The owner asked, in these words: "Now let's expand and improve our Grapes tab under the Sommeliers Codex and have a
table side description at the top of each grape, and be more descriptive than just using the word citrus, along with
any other improvements you as a master sommelier can see. Let's also describe the differences between old world vs new
world style of the same grape such as chardonnay or cabernet". A read-only review of master `7d14d1c` (codex56) found
no line to say at the table on any of the 59 grape pages (a Say it respelling on 20 of them), the glass summary, the
root row and the cards of twelve grapes drawing `INTRO_GRAPES.aroma` (11 of 53 a bare family word such as citrus),
the two worlds only as `TASTE.world`'s one word flag, twelve thin pages with no profile or tell (Cortese, Garganega,
Glera, Palomino, Pinot Blanc, Roussanne, Silvaner, Cinsault, Dolcetto, Nero d'Avola, Petit Verdot, Zweigelt), house
grapes with no page (Meunier on 23 of Brennan's wines, Petite Sirah, Graciano), label names resolving to nothing, and
nothing for service. codex57 is two pieces: one record a grape in `js/data-grapes-table.js`, built by a pipeline, and
one layer, `js/codex57.js`, loaded after the data and codex56 and before boot. The layer edits no earlier layer, no
data file and none of ChatGPT's files; it declares with var and function only, every wrapper is typeof guarded and
outermost, every registry is extended key by key, every string it shows lives in `V57_WORDS` (read by `v57W`) and its
CSS in its own `v57-style` element, every selector under `.wrap`. It is a display overlay: `GRAPES`, `GRAPES_PLUS`,
`INTRO_GRAPES`, `TASTE` and the grid data are never changed, and no question id, stem or card `g` name is touched.

- **The data** (`GRAPE_TABLE`, `GRAPE_TABLE_ALIASES`, `GRAPE_TABLE_META`; 644,386 bytes, one line a record, precached
  as a classic script so the page, the rows and search work offline): 75 grapes, the 59 the join held and sixteen new
  (Meunier, Petite Sirah, Graciano, Aligoté, Arneis, Fiano, Grenache Blanc, Macabeo, Müller-Thurgau, Pedro Ximénez,
  Trebbiano and Lambrusco as families, Verdicchio, Agiorgitiko, Montepulciano, Touriga Franca), the twelve thin grapes
  given a full profile; 24 side by side and 51 at home and abroad; 225 cards and 225 questions (answers A 57, B 56,
  C 56, D 56); 58,652 reading words; 22 aliases (Carignane, Rolle, Moscato Bianco, Pinot Meunier, Durif, Viura,
  Macabeu, Ugni Blanc, Fumé Blanc among them), each resolving to its own grape; Auxerrois, Traminer, Grenache Gris,
  Corvinone, Rondinella, Caladoc, Marselan, Clairette, Counoise and Welschriesling still resolve to nothing.
- **The record** (`.scripts/grapes/schema.cjs`, the one validator; `node .scripts/grapes/schema.cjs --caps` prints the
  caps): `name`, `colour`, `kind` (grape or family), `aliases`, `notIn` (phrases whose bank questions stay out of the
  grape's drill); `say` (a respelling, the stressed syllable in capitals); `lines` (`s10` 12 to 25 words, `s20` 25 to
  50, `s45` 90 to 110, `sale` 15 to 45 in exactly two sentences); `glass` (`lead`, `notes` by family with the fruit
  named, a `ladder` of cool, moderate and warm rungs with where and what changes, `structure`); `worlds`, either
  `contrast` (`old` and `new`, each where, the glass and the cellar, then `why`, `blur` and the blind `call`) or `home`
  (`home`, `abroad`), as `plan.json` fixes the mode; `service` (temperature, glass, decanting, age); `food.with` (three
  to five dishes with the reason); `labels`; `guest` (two to four questions with answers); `compare` (one to three
  neighbours and the tell); `profile` for a thin or new grape and `targets` for a new one; three `cards`, three
  `questions` (one tagged `worlds` on a side by side grape) and two to four `sources`. The build refuses a bare family
  word (citrus, red fruit, black fruit, stone fruit, tropical fruit, floral, spice, mineral, oak and their kin) as a
  note or alone in the prose of the glass, and holds the house voice (no dash, British spelling, nobody living, no
  price, nothing volatile, no superlative).
- **The pipeline** (`.scripts/grapes/`: `BRIEF.md` the writer's brief, `plan.json` the 75 in order with chunk, mode,
  aliases and status, `fragments/<slug>.json`, `keys.v1.json`, `build-grapes.cjs`, `show.cjs`, and `reviews/` with the
  checkers' twelve chunk reports, the worlds reading and the voice pass). `node .scripts/grapes/show.cjs <slug>` prints
  what the Codex holds on a grape; `node .scripts/grapes/build-grapes.cjs --lint <slug> [...]` (or `--chunk <name>`,
  `--all`) validates fragments and writes nothing; `node .scripts/grapes/build-grapes.cjs` is the writing build (the
  data file and the keys; `--partial` for a roster not yet whole); `--check` proves the shipped file and the keys are
  the build; `--plan` proves `plan.json` against the app and the id prefix against the Codex; `--freeze` freezes the
  keys. Authors and checkers run `--lint` alone; only the spec agent, the gates agent and the integrator run the
  writing build. Ids are `gt-` and eight base36 digits of FNV-1a 64 over `['grape:' + slug, text]` (a card's front, a
  question's stem), a prefix nothing else mints; the answer positions are dealt round robin by the roster's order.
  `keys.v1.json` is frozen over its 450 ids: a build may add ids and never lose one, so reword a front or a stem only
  as a new card or question, which orphans its record.
- **The join** (`v53GrapeJoin`, decorated once per object): the sixteen in the join's own record shape after the 59,
  their regions from their `targets` and the regions' join; the twelve thin grapes take the table's profile, `g` the
  join's name; the aliases become keys first writer wins, so every name that resolved at `7d14d1c` resolves as it did.
  The decks `grapes` and `grapes-all`, the blind flight, `v28GrapeProfiles` and the Régionale table read the raw lists
  and are untouched.
- **The page** (`v53GrapeHtml`): At the table first, where the lone Say it line stood (the forty-five second line at
  20 px in the house reading face, a gold rule, The sale, the ten and twenty second lines, Say it); the glass leading
  the fruit section, open (its lead, the notes by family, From cool to warm, Structure), the stock card's rows below
  under As the grape card reads it, a row item that is only a family word the table names drawn as the table's notes
  of that family (Albariño, Vermentino, Godello); Old World and New World as two cards (or At home and Abroad) before
  the regions, each side the house pours carrying a door to its part of On our list; Service and the table, What
  guests ask, On the label, Compare with and On our list before the Court's grid; Sources closed at the foot; each with
  its chip. Where it is grown leaves where the worlds are written; the six `v53-gs` sections, Previous, Next and All
  stay; Trebbiano and Lambrusco are headed A family of white grapes and A family of red grapes; the sections a reader
  opened are kept for the sitting. `v53StarPlaces` is wrapped so The regions that name it no longer cuts a starred
  place inside its bracket (eleven grapes read whole, Piedmont (Barolo, Barbaresco) among them).
- **On our list**: the house's wines of the grape (`v53House()`, `v28Wines`, `v28Grapes`, `v53GrapeKey`) under Old World
  and New World by the last part of the wine's region through `V57_WORLD` (a part it does not hold goes under neither),
  producer and wine alone, each opening its card through the house's own door and Back returning to the grape; nothing
  is drawn when no house is loaded.
- **The root** (`v53GrapeShort`, `v53GrapesRootHtml`): every row outside the Court's twenty shows the table's glass lead;
  At the table, a section ahead of Tasting with its jump chip (six chips now), holds Cards at the table with the due
  count, the three views and a filter (all, white, red, On our list) that hides rows without a redraw, kept for the
  sitting, with a line under the jumps saying what shows.
- **Study**: the decks `grapecards`, `grapecards:{slug}` and `grapesdue` on codex32's card screen (`v32DeckDef`,
  `v32StartRun`), the card kind `gtable` (`v32CardFace`, `v32CardHtml`), each grade a due date by codex3's steps
  (`v56Step`, `v56Today`, `v56AddDays` reused, typeof guarded) kept per device in `oot-codex-grapesrs-v1` under
  `OOT.profiles.key` (`{ c, p, w }`: the table's cards by id, the grapes presented by slug, the call drill's rounds);
  the stock grape cards keep `oot-codex-grapecards-v1` and their own decks (`v32Grade`, `v32Learnt` wrapped so both
  marks run). The table's questions join each grape's drill (`v53GrapeQuestions`) less the bank questions its `notIn`
  phrases shut out; a `gt-` key is never level progress, never in codex3's rotation and never an orphan (`keyOwned`,
  `srsRecord`, `qidAudit`, `findByKey`, `graderDisputes`, `badReports` wrapped). A grape's cards section gains Cards at
  the table (`v53GrapeCardsBody`).
- **The three views** (`V57_VIEWS`, `V57_ARGS`, one listener on `[data-v57]`; `v32Arg`, `v32Apply`, `v32ParentRoute`,
  `v25NavWord`, `v25MainName` wrapped), each owned by Grapes, climbing to the root and answering its address cold:
  `#/v/grapeworlds` (the side by side grapes as an index) and `#/v/grapeworlds/call` (ten glasses read from the blind
  calls, each keyed to the world its own half names, scored and kept); `#/v/grapecompare/{a}~{b}` (two grapes side by
  side); `#/v/grapepresent/{slug}` (the name shown, the line said aloud, revealed and marked; Another grape walks every
  grape once before any returns). The decks are `#/flashcards/grapecards`, `#/flashcards/grapecards:{slug}` and
  `#/flashcards/grapesdue`.
- **Gate**: `node .scripts/check-grapes-table.js [jsDir] [--mutations]` (with `OOT_SHARED` and `OOT_HOUSE_PACK`; a
  tree with no codex57.js is skipped; the base, since the records edition, is the same jsDir's chain less
  `data-grapes-table.js` and `codex57.js` (and, since codex58, less `data-flagships.js` and `codex58.js` where the
  chain carries them), and `GRAPES_BASE` or `GRAPES_BASE_DIR` names a git base such as `7d14d1c`)
  loads the shipped chain three times (chain.cjs's sandbox, check-card's loader with the engine and the pack, and the
  base) and runs 86 checks in fifteen sections: the load; the roster whole, every record through `schema.cjs`, the data the
  build, the ids against the frozen keys; every cap, the two sentence sale, no bare family word; both worlds on the 24
  and home and abroad on the 51; the names; compare; all 75 pages at four levels with At the table first, the family
  heads, the stock rows and The regions that name it; the 59 old pages section by section against the base, but for
  what the layer says it changes, each by the gate's own reading of the rule, and each drill the base's less its
  `notIn` phrases plus the new names and the table's three; the root; On our list split by world; the decks and the
  schedule on seeded grades; the drill; the three views warm and cold; the shell and the chain rule (every list in a
  gate that names `codex56.js` names `data-grapes-table.js` and `codex57.js` straight after it); the layer's file in the
  strictest voice. `--mutations` seeds 31 faults, each caught by the check that names it.
- **The pins that moved**: `index.html` (two tags after codex56), `sw.js` (`codex-v116`, two assets); the nine script
  order lists (`check-atlas-ui.js`, `check-brennans.js`, `check-cms.js` and its chain list, `check-components.js`,
  `check-nav.js`, `check-videos.js`, `check-winelist.js`, `check-regions.js`, `check-atlas-course.js`, which now holds
  the data and codex57 between codex56 and boot); `check-grapes.js` (the join 75 with a profile on every grape and none
  left to the Régionale book, the table the roster whole in its order, the join the 59 in codex53's order then the
  sixteen, the 28 the table fills to its profile word for word, Glera from the table, six root chips with At the table
  ahead of Tasting; `[--partial]` for a table still being written); `check-card.js` (the search's grapes group 75, no
  grape card synthesised, the 28 cards to the table's profile; `[--partial]`); `check-house-only.cjs` (the three views
  and the deck lit Grapes, their cold chains through the root). No gate of ChatGPT's changed.
- **Left alone on purpose**: the stock card itself and its decks; codex7's Intro summary of `INTRO_GRAPES.aroma`;
  `v53Readiness` and `v53ReadyBody` (codex56's); `GRID_SAY`, pinned to the Court's twenty (the table's `say` covers
  every grape); `TASTE.world` (the flag says where a grape is from, the plan what a guest meets on a list); the stock
  rows' qualified words (baking spice, sweet spice, earth, herbs) and the tell, trap, confuse and regions prose of the
  earlier data; the Court's grid wording. The Codex records the checkers believe out of date or in tension (the Rueda
  categories after 2019, the Muscadet rule, the Eger count, several respellings given two ways, volatile ranks in
  region records) are listed in `.scripts/grapes/reviews/`; they were corrected in the records edition of 11 November
  2026 (above), logged in `.scripts/review/applied-records.json`, and the ranks that hold were left.

The shell loads `js/data-grapes-table.js` then `js/codex57.js` after codex56.js and before boot.js; the source worker
lists both (`codex-v116` at codex57, `codex-v117` since the records edition). The next layer is codex58.

## The Wine Atlas as a course (codex56, 2 November 2026)

The owner asked for a deep review of the Wine Atlas to improve it, expand it and make the flow of learning easier. Two
read-only reviews of master `de167d5` found the content strong and the learning hard to reach: no study door on the
root, a region's drill below thousands of words of reading, no guided order, no schedule and no readiness for region
study, the map and the districts drawn twice, about 2 MB fetched on the first visit, and places the Court's Certified
curriculum names with no article of their own. codex56 is two pieces: fourteen new articles built into the data by the
regions pipeline, and one layer, `js/codex56.js`, loaded after codex55 and before boot, that makes the atlas a course.
The layer edits no earlier layer, no data file and none of ChatGPT's files (atlas-context.js and the field atlas are only
wrapped); it declares with var and function only, every wrapper is typeof guarded and was outermost when written
(codex57 now wraps nine of the same functions over it: `srsRecord`, `v25MainName`, `v25NavWord`, `v32Apply`, `v32Arg`,
`v32CardFace`, `v32DeckDef`, `v32Grade` and `v32ParentRoute`), every registry is
extended key by key, every string it shows lives in `V56_WORDS` (read by `v56W`) and its CSS in its own `v56-style`
element. The data's own fields are drawn as written. What a maintainer needs:

- **The fourteen articles off the map.** France: Jura; Savoie and Bugey; South West France; Corsica. Italy:
  Emilia-Romagna; Marche; Lazio; Calabria and Basilicata; Liguria and Valle d'Aosta. Spain: Txakoli and the Basque
  Country; Ribeiro, Ribeira Sacra and Valdeorras (Monterrei folded in); the Canary Islands. Germany: Mittelrhein. The
  United States: Virginia, on the New York sheet. Each was written at the Certified depth by an author and refuted by a
  second (every fact in two sources or one primary, depth tags on whatever only a higher level asks, nobody living, no
  superlative), staged under `.scripts/regions/staging/c1` to `c6` and merged into `fragments/<sheet>.more.json` in
  roster order. An article off the map is a record with `mapless: 1` and no `index`: it keeps its country's sheet and
  its reading lives in that sheet's file. check-fragment lets such an article stand at the Certified depth without a
  `deeper` list. In `roster.cjs`, `MORE` holds the fourteen, the exported `DEFERRED_MORE` the other fifteen articles and
  `DEFERRED_MAPLESS` the seven new countries; `NEW_MAPLESS` is empty, so the Georgia split does not run (apply-roster
  and build-regions guard it), and `CODEX_ROSTER_WHOLE=1` reads the whole roster for the deep fixture and the
  compatibility check. apply-roster moved 51 aliases to their new owners (Jura, Savoie and Bugey, South West France and
  Corsica off France; Lazio off Umbria; Marche off Abruzzo; Basilicata and Calabria off Campania; Valdeorras and Ribeira
  Sacra off Bierzo). The build holds 129 regions (115 on the maps, 14 off), 24 countries, 1,524 questions and 1,653
  cards, and every article's index record carries `districts`, its reading's count of places, so the root draws its
  counts with no reading on the device. The same edition: Toro is no longer a place inside Toro; Carmel, Israel and
  Snake River Valley, Idaho resolve to nothing (`ELSEWHERE` in the roster, written as `REGIONS.join.elsewhere` and
  mirrored in regions-join and codex39's `v39Index`, the one earlier layer touched, by the content workflow);
  Argostolion is an alias of Kefalonia; the region questions' answer positions are dealt round robin from record to
  record, as build-cms deals them; and every one of the 129 articles is reached by a Court subject's map (the 25 none
  reached and the fourteen new, each added in geographic order with a dated note). The fourteen field maps are
  ChatGPT's to draw: `.scripts/regions/brief-fieldmaps-codex56.md` names them in the `FIELD_ATLAS` contract. Until one is
  drawn, its article's root row says field map to come and its page shows its country's sheet with a line that the
  field map is to come.
- **The course order** (`v56Course`): each of the Court's 44 subjects in `CMS.subjects` order, its map's regions then
  its map's countries, each step once (148 steps), then every region and country no subject names, country by country
  in the order of the maps (its regions, then the country): 153 steps, the whole atlas. Previous and Next on the study
  row, on the article (codex39's sheet bound pair taken off) and on the country page follow it across the sheets
  (Rioja, Spain, steps on to Piedmont, Italy); a step to a step of the same kind replaces the screen, to the other kind
  pushes. A region is read by codex39's own read slot; a country page drawn whole is read in the layer's slot. The
  whole course is its own page, `#/v/v56course`, grouped under the subjects.
- **Region study scheduled.** Region and country cards, district cards and region questions gain due dates by codex3's
  rule exactly as `srsRecord` applies it to a bank question (SM-2 lite: right, one day, then three, then the interval
  times the ease, the ease up 0.05, never past 2.8; wrong, due today and the ease down 0.2, never under 1.3), kept per
  device in `oot-codex-regionsrs-v1` under codex39's profile key rule (`{ c, q, r, m }`: cards, questions, country
  pages read, map quiz rounds). codex39's grades and codex3's rotation are untouched (an `r-` question stays out of
  `ST.srs`; a technique's or a bank question is never scheduled here). The due count shows on the root and in a region's
  In one minute; Today's region cards is a deck on codex32's card screen (`regionsdue`, lit Wine Atlas, climbing to the
  root) and the questions due a drill; the Today door deals the cards due, else the questions due, else the next step's
  own cards. Readiness: `v53Readiness` counts, for every subject, the questions of every region and country its map
  names, right at any level (`out.regions`), and the readiness page says so.
- **The root** opens on the learner: Start here (nothing read: Begin with Champagne), Continue (the first unread step)
  or The course is read, with See the whole course; the study doors (Today's region cards with the due line, Drill a
  country, Map quiz, District cards, Compare two regions); Countries, each of the 24 in the order of the maps with its
  readiness line (its regions and page read, cards known, questions right); then codex55's chips (The World Map,
  Countries, Every region, Techniques: its Field maps chip and its country chips gone), its search, its sheets and its
  full list. A visit fetches no reading; the first search reads every reading through codex39's loader.
- **The region page leads with study**: a study row under Back that sticks as the page scrolls (Summary, Map,
  Districts, Read, Flash, Drill, Map quiz, Previous, Next; one line that scrolls sideways, its top set from Back's
  measured height), In one minute after the lead (the climate in a line, the main grapes, the ladder's top rungs, the
  first exam line, the first trap, its step in the course and what is due there), the inline map loaded only as it
  nears the view (200 px ahead, a blank of the artwork's shape until then), The districts showing eight with Show all,
  and a district marked shown beside itself in a close crop of the artwork as well as on the map, the page left where
  the reader is. The country page carries the course's Previous and Next, its techniques under its map.
- **The drills from the data**: the map quiz on any field map with four places or more (`#/v/v56mapquiz/{map}`, its
  chooser `#/v/v56mapquiz`): eight questions, find and name in turn, the map cropped to 130 to 1070 across and 270 to
  920 down of the artwork's units so the printed key never shows, a tap answering by the nearest dot read through the
  artwork's own box (or a number), the round kept per map for the chooser. District cards (`#/flashcards/districts:
  {slug}`, chooser `#/v/v56districts`): every place of the reading with a note at the level's depth, once a folded name,
  the district on the front and its region and note on the back, ids `d:{slug}/{name}`, scheduled with their two faces.
  Compare two regions (`#/v/v56compare/{a}~{b}`): the climate and the soils in a line, up to six grapes and wines, the
  ladder and two exam lines, side by side. Drill a country (`#/v/v56drill`): ten of its questions. Each lights Wine
  Atlas; a map quiz climbs to its region or country, compare to its first region, the rest to the root.
- **Duplicates folded**: `#/v/fieldmap/{map}` draws the region page (a country's map, its country page with that map
  chosen); `#/v/fieldatlas` and `#/v/regions` draw the root (the regions index at its countries, a sheet's row at that
  country's row), cold and warm, and codex39's and codex45's own doors to them land there too; an answer link to a
  region's field map opens the region page; the region page's map holder carries the map's own field notes and its
  offline copy where the door to the field map screen stood; the sheet view gains Flash, Drill, Map quiz and District
  cards; a technique or the Workshop opened from the atlas lights Wine Atlas and climbs back to the page it was opened
  from (kept for a reload in `sessionStorage` under `oot-codex-v56-techfrom`); from anywhere else it is the Library's,
  as before. codex45's field atlas data is shown cleanly: `v45Maps` hands out a copy of each map made once per edition
  of the data, its American spellings and en dashes put right, its names, sources and artwork as written.
- **Gates**: `node .scripts/check-atlas-course.js [jsDir]` (with `OOT_SHARED` and `OOT_HOUSE_PACK`; a tree with no
  codex56.js is skipped) loads the whole chain in check-card's loader and holds the course order equal to the Court's
  computed from `data-cms.js` alone; codex3's rule step by step, the due counts on seeded grades, Today's deck and door
  and the due drill; every subject's readiness counting its map's regions; the root's sections, a visit reading nothing
  and every count the index's; In one minute on every region from its record; the map quiz's key the pin on every map
  it deals, each place inside the crop; every region's district cards and compare drawn from the records; the folded
  addresses warm and cold; the fourteen off the map on the root, in the Court's part of the course, on their pages and
  their country pages; the field atlas shown cleanly; the strictest voice sweep (that of `check-producers-house.js`)
  over `V56_WORDS` and every page it draws, the tab word Practise excepted; var and function only, every wrapper
  guarded; the shell; and the chain rule (every list in a gate that names `codex55.js` names `codex56.js` straight
  after it). The pins moved one layer on: `check-atlas.js` holds codex55 as codex56 leaves it (no reading on a visit,
  four chips, the countries as rows, field map to come, the lazy inline map and the offline copy); `check-atlas-nav.cjs`
  the root's Start here and study doors, the field notes on the region page, the map quiz's chooser of every field map,
  the Workshop from the root lit Wine Atlas and the folded cold chains (a country climbs to the root); `check-house-only.cjs`
  the folded addresses lit and climbing; `check-cms.js` a subject's readiness totals with the regions' questions; every
  script order list names `codex56.js` before `boot.js`. Two of ChatGPT's gates changed, only where they pinned the
  folded field map screen: `check-atlas-links.cjs` (a regional answer's link is the region page's address) and
  `check-workshop-ui.cjs` (Back from a technique opened on a field map's address lands on its region page).
  One layer on (codex57), `check-atlas-course.js` holds `data-grapes-table.js` and `codex57.js` between `codex56.js`
  and `boot.js`, and its chain rule passes to `check-grapes-table.js`.
  `check-learning-flow.cjs`, `check-study-rounds.cjs` and `check-workshop-ui.cjs` run only against a served
  `CODEX_URL`.

The shell loads `js/codex56.js?v=1` after codex55.js and before boot.js, with `js/data-regions.js?v=6`,
`js/codex39.js?v=5` and `js/data-cms.js?v=2`; the source worker is `codex-v115` and lists it. The reading files whose
bytes changed are new addresses in `codexregions-v1-`, fetched fresh once the new index installs. The next layer,
codex57, is the Grapes tab at the table (above), on `codex-v116`.

## The Wine Atlas tab and More's Library (codex55, 2 November 2026)

The owner asked for the Library tab to move into More, for the Wine Atlas to come back to the bar, and for every region
to carry all of its regional maps, its knowledge and what the Codex holds about it and the districts within it.
`js/codex55.js`, loaded after codex54 and before boot, assembles what the Codex already holds (codex31's 17 sheets,
codex45's 129 field maps, codex39's 115 region and 24 country readings, codex46's 43 techniques, codex53's grapes, the
Court's subjects and grid reads); nothing is written new. It edits no earlier layer, no data file and none of ChatGPT's
files; every wrapper is typeof guarded and outermost, every registry is extended key by key (`V25_NAV` alone is
reassigned whole, as codex41 and codex53 reassigned it), every string it shows lives in `V55_WORDS` (read by `v55W`),
and its CSS lives in its own `v55-style` element. What a maintainer needs:

- **The bar** reads Home · the house's name · CMS · Grapes · Wine Atlas · More; the Wine Atlas word is codex47's key
  `worldmap`. The drawn bar keeps codex47's `v47nav` class off, so `css/house-atlas-nav.css` never applies. The due pill
  rides on More, where Practise lives now: inline on a wide screen, and at 420 px and below on More's corner inside its
  44 px box, so the five words keep their room. One row at 320, 375 and 390 px, night and day, every word at least
  44 px; the measured widths are in codex55's BAR WIDTHS comment. A tap on Wine Atlas or More opens that root from
  anywhere else; on the root itself it scrolls to the top and adds no history entry.
- **Owners and parents**: the six atlas views (`worldmap`, `regions`, `country`, `region`, `fieldatlas`, `fieldmap`)
  are owned by `worldmap` in `V32_OWNER`, `V25_UNDER` and `V25_HUB`; every key in those tables and in `V25_AREA` that
  said `library` says `more`. The root climbs to Home; a sheet, the regions index and the field atlas climb to the root;
  the Library climbs to More. The lit word answers More wherever it answered Library, with codex54's rule for content:
  a region's deck, its cards and a region drill light Wine Atlas wherever they were opened from, a region's deck climbs
  to its region, a sheet's deck to its country and the deck of every region to the root. The Workshop (techniques)
  lights More, since it lives in the Library's reading rooms. Every address keeps working.
- **More and the Library**: More opens with a group, The Library, whose rows (Practise with the due count, The question
  bank, The reading rooms) each open `#/library` at that heading (`data-go="v55lib"`, through codex41's `v41Jump`);
  More's own groups follow. The Library keeps its address, lights More and climbs to it; it loses its atlas section,
  its jump chip, codex39's regions door, codex45's field atlas door and the World Map row, and its line reads "For
  {level}: Practise and the question bank first, then the reading rooms." The Workshop door stays.
- **The Wine Atlas root** (`#/v/worldmap` with no sheet; a sheet's address `#/v/worldmap/{sheet}` still draws codex31's
  sheet): five chips (The World Map, Countries, Every region, Field maps, Techniques), a search in which a district's
  name finds its region, the 17 sheets as doors in `MAP_GROUPS` order, a chip for each of the 24 countries, then every
  country with each of its regions as a compact row naming its district count and its field map's count. The root
  fetches every sheet's reading through codex39's own loader, so the counts are whole and the readings are kept
  offline.
- **The region page** (codex39's region view wrapped): the head and the lead; the field map inline through codex45's
  own renderer (its figure, its enlarging viewer, its failure note), else a door to the sheet with the region marked;
  **The districts**, one list joining the reading's places (every depth, their notes and depth words) and the field
  map's places (kind and note), matched by folded name, then the map place's lessonName, then one item of a place named
  as a list, each mapped place with a button that marks its point on the inline map (the atlas builder's own
  projection, `V55_BOX`), a map place that joins none drawn under Also on the map; the reading as codex39 draws it,
  its The places folded into The districts; **In the Codex**: the techniques whose `usedBy` names the region, the
  Court's subject by codex54's `v54SubjectFor`, one Court's grid door a grape whose `GRID_READS` place resolves to the
  region, the grapes' pages by `v53GrapeKey`, the region's flashcards and drill; then codex39's own row of doors.
  codex45's field map door under the head is taken off the page; the field map screen keeps its address and its Read
  in depth door to this page.
- **The country page** (codex39's country view wrapped): its field map inline where the field atlas holds one (one of
  eight, chosen by a chip, for Eastern Europe), else its sheet with codex31's enlarging viewer; the reading as codex39
  draws it; its regions as rows with their district counts in place of codex39's list.
- **Gates**: `node .scripts/check-atlas.js [jsDir]` (with `OOT_SHARED` and `OOT_HOUSE_PACK`; a tree with no codex55.js
  is skipped) loads the whole chain in check-card's loader and holds the six words in order and the pill on More; the
  owners, the parents and the lit word on 27 screens; More's Library group; the Library without the atlas; the root's
  17 sheet doors and every country with every region and its counts; five regions (Burgundy, Champagne, Napa and
  Sonoma, Rioja, Mosel) with the inline map, The districts holding every name of the reading and of the map with none
  lost, every mark on the dot the artwork draws and every In the Codex door resolving and opening its screen; France and
  Italy with their sheets and region rows, Canada's field map and Eastern Europe's chooser; the strictest voice sweep
  (that of `check-producers-house.js`) over `V55_WORDS` and every page it draws, the tab word Practise excepted; var and
  function only, every wrapper guarded, nobody named, no key and no model name; the shell; and the chain rule (every
  list in a gate that names `codex54.js` names `codex55.js` straight after it). The pins that held the old bar moved:
  `check-atlas-nav.cjs` holds the Wine Atlas word, the root, the atlas views and a region's deck and drill lit Wine
  Atlas, the cold Back chains through the root, the leave guard on the Wine Atlas word and the Library under More;
  `check-house-only.cjs` the order, the pill on More, the Library's screens lit More and their cold chains through
  More; `check-card.js` the Library's line; `check-cms.js` its chain list; every script order list names `codex55.js`
  before `boot.js`. One more of ChatGPT's gates changed, only where it pinned the old bar: `check-library-search.cjs`
  reaches the Library through More's first group. One layer on (codex57), `check-house-only.cjs` adds the three grape
  views and the deck of the table's cards, each lit Grapes and climbing to the Grapes root.

The shell loads `js/codex55.js?v=1` after codex54.js and before boot.js; the source worker is `codex-v114` and lists it.
The next layer is codex56.

## The five-star card and the flow edition (codex54, 31 October 2026)

The owner asked for a deep review and editing pass of the Codex, above all every wine on the Brennan's list: a five-star
tableside description and a sale at the very top of each card, connected once to everything the Codex holds, with the
app's overlaps cut and its flow improved. `js/codex54.js`, loaded after codex53 and before boot, makes the card and the
flow. It edits no earlier layer, no data file and none of ChatGPT's files; every wrapper is typeof guarded and
outermost, every registry is extended key by key, every string it shows lives in `V54_WORDS` (read by `v54W`), and its
CSS lives in its own `v54-style` element. The pack's fields (the lines, the sale, the house's notes) are drawn as the
house wrote them. What a maintainer needs:

- **The card** (`v28CardHtml` wrapped last; her own rows with no house record keep the earlier card): the title row
  carries the position and one Next, the bin and the size on one line. Then **At the table** (the forty-five large, 20 px
  in the house reading face, as `#v28-s45`; **The sale** under a gold rule directly under it when the pack holds
  `lines.sale`; the ten `#v28-s10` and the twenty `#v28-s20` quiet; Say it); **Where we pour it** (First pick for, Second
  choice for, By the bottle with the tier's word and that tier's sayIt, On the tastings, the drink without alcohol; every
  list read from the dishes' own pairings); **The wine** (the facts, the profile, how we pour it, what it goes with,
  About it closed); **In the Codex** (one door per destination: the grape page by `v53GrapeKey`, the region or its
  country by codex39's door, one map, the producer, the chapter, the Court's subject by `v54SubjectFor`, On the Court's
  grid by `v54GridFor` only when a GRID_READS place is word for word a part of the wine's region, the illustrated guides
  and the culinary lessons mapped to it; Compare with as a sub list; The land closed); Who makes it without its library
  link; What it's made of without its per component films; Pronounced: for every respelling; The five parts closed;
  **On the floor** with The guide's line (the guest line, moved from the top, and never a repeat of a timed line); the
  service note; Watch, each film once; **Practise this wine** as one chip row; the footer Edit, Previous, Next.
- **The doors** are codex28 acts listed in `V28_DOORS` (`v54grape`, `v54subject`, `v54grid`, `v54illus`,
  `v54culinary`), so a door pushes the card's own entry and Back reopens the card with its open sections (kept in
  `v28State().v54open`). The DOM pass, a `cellarView` wrapper registered after codex33's and codex37's, takes codex33's
  guides and codex37's culinary row off the card and hides codex52's atlas box on the card only. The flash card back
  (`v28CardOf`, codex28's deck and codex32's runs) carries the sale under the ten.
- **The question bank**: `v53BankHtml` gains The whole paper, The regions, Service references and Hands on, lifted from
  the chain's own Quizzes page; `#/quizzes` draws the bank under its own scope chip and climbs to the Library; the
  Practise root's rounds row points at the bank, and its grape decks, Blind flight and the level test leave (the bank's
  lead keeps the test, once).
- **One Village tasting**: codex39's 45 minute row is cut where it enters the bank (its address still answers); Grapes'
  Tasting reads The Court's grid drill, The Village tasting (30 minutes), Warm up: call the structure, The deductive grid;
  Blind flight is cut from every door, its view kept by address; Study the grid shows only in the Library's reading
  rooms, as How to taste: the method.
- **Grapes owns the grape decks**: they leave Practise and Wine studies, a grape deck lights Grapes and climbs to it;
  codex44's index gains the 44 subjects (a group, The Court's subjects) and the 59 grape pages (the group Grapes, each
  hit opening `#/v/grape/{slug}`); the Library's search reads "A chapter, a grape, a place, a producer or a subject".
- **The level page** loses its search box, the World Map row and codex36's illustrated door, and keeps the Workshop row.
  **The Library** loses the Terroir row, carries codex39's regions door in The atlas and says what it holds; Another deck
  returns to it.
- **Brennan's rooms**: Service rehearsal folds the house due into one row, Wine cards to revisit (codex53's house step),
  drops the list-weak deck and the schedule note, names the producers' group Producer cards, and shows Recite your cellar
  and Quiz your cellar only when the person holds bottles of her own (codex28's own rows, never the house's 271); Wine
  studies loses the World Map, the grape study cards and the service reference, and owns the Culinary Companion.
- **The parents**: the run screens climb to the screen that started them (kept in `S._v54from` by a `render` wrapper),
  else to the bank; the house's drills, decks and due run climb to Service rehearsal; the grape decks to Grapes; Quizzes to
  the Library; the Culinary Companion to Wine studies; the Cellar Compass is unchanged. Stale words are fixed at display
  only (the section screens name Our wine list; the stored key `Our List` is unchanged).
- **Gates**: `node .scripts/check-card.js [jsDir]` (with `OOT_SHARED` and `OOT_HOUSE_PACK`) loads the whole chain on two
  devices, the pack as given and a copy with a sale written in memory into every wine that lacks one, so it passes on
  the shipped pack and on a pack that carries sales. It holds the block order on six wines (a glass wine, a pour, a
  Bubbles bottle, a half bottle, two floor bottles); the sale under the forty-five and on the card back when present and
  absent otherwise; every one of the house's cards drawn whole, Where we pour it equal to the dishes' pairings and to the
  pack's derived `firstPickIds`, `secondFor` and `offeredWith` (no false first pick), the guest line once, one door per
  destination with every target resolving and each kind of door opening its screen, each film once and one Next; the
  flow (the bank and `#/quizzes`, the Practise row, Grapes' four Tasting rows and no Blind flight door, the Library and
  level page rows, Brennan's rooms, the parents table, the search groups); the strictest voice sweep, that of
  `check-producers-house.js`, over codex54's words; var and function only; the shell; and the chain rule (every gate list naming
  `codex53.js` names `codex54.js` straight after it). `check-house-only.cjs` (the bank on Quizzes, the folded house due,
  the rooms, a grape deck lit as Grapes) and `check-grapes.js` (the four Tasting doors) hold this contract, and every
  script order slice names `codex54.js` before `boot.js`. One layer on (codex57), `check-card.js [jsDir] [--partial]`
  holds the search's grapes group to the 75 grape pages, no grape card synthesised from the Régionale fields, and the
  28 cards the table fills to its profile word for word (`--partial` follows a table still being written).
- **Four ChatGPT gates rewritten**, only where they pinned a door the owner's decision removed and nothing else in them:
  `check-house-flow.cjs` reads the ten from `#v28-s10` (codex41's ten box is folded into At the table);
  `check-atlas-links.cjs` takes the card's region or map door In the Codex instead of codex52's box, through a
  `detourDoor` beside `detour`, since the chips are buttons with no href; `check-culinary-routes.cjs` climbs from the
  companion to Wine studies; `check-library-search.cjs` opens a grape hit as the page route and, the level page having no
  search box, holds the caret and Back on the Library's `#cf-in`.
- **Served runs**: the source shell loads no shared layer, so a server for the browser gates' `CODEX_URL` must put
  `../shared/oot-house.js` and `../shared/oot-house-ui.js` before the chain, as the gates' own file mode does.
  `check-workshop-ui`, `check-learning-flow` and `check-study-rounds` run only against a server (127.0.0.1:8791 by
  default); `check-culinary-routes` only file routed.

The shell loads `js/codex54.js?v=1` after codex53.js and before boot.js; the source worker is `codex-v113` and lists it.
The next layer is codex55.

## The CMS edition (codex53, 29 October 2026)

The owner is preparing for the Court of Master Sommeliers, Americas Certified Sommelier Examination and uploaded the
Court's four documents: the exam syllabus (CMS-A 7.2023), the Introductory course and Certified theory curriculum guide
(CMS-A 8.2023, 44 subjects), the tasting exam's grapes and regions (CMS-A 9.2025) and the deductive tasting grid
(CMS-A 1-2025). `js/codex53.js`, loaded after codex52 and `atlas-context.js` and before boot, with `js/data-cms.js` and
`js/data-grid.js` just before it, makes them the study spine. It edits no earlier layer and none of ChatGPT's files;
every wrapper is typeof guarded and outermost, every registry is extended key by key, its CSS lives in its own
`v53-style` element. What a maintainer needs:

- **The bar** reads Home · the house's name · CMS · Grapes · Library · More (`V25_NAV` reassigned whole, so codex47's
  Wine Atlas word leaves the bar). The drawn bar loses codex47's `v47nav` class, so `css/house-atlas-nav.css` never
  applies, and the due pill rides on Library. One row at 320, 375 and 390 px, night and day, every tab at least 44 px;
  the measured widths are in codex53's BAR WIDTHS comment.
- **Owners and parents**: the six CMS views (`cms`, `cmsday`, `cmstasting`, `cmsgrid`, `cmssubject`, `cmsready`) light
  CMS; `grapes`, `grape`, `griddrill` and `courttasting` light Grapes; `bank`, every screen codex41 gave to the Practise
  word and codex47's six atlas views light Library; the house's own runs (cellarrecite, houserecite, housesay,
  houseguest) light the house. `v25NavWord` is wrapped for the context screens: a house deck, card or drill lights the
  house, a grape deck opened from Grapes lights Grapes, a subject's drill CMS, the rest Library. CMS and Grapes climb to
  Home and their children to them; `bank`, `flashcards`, `worldmap` and `regions` climb to Library. Quizzes keeps the
  Practise root and the Cellar Compass keeps the level page, both pinned by their gates. A cold address on any of the
  eleven new views is read again once, in codex51's form.
- **Brennan's wholly under its tab**: Due today is the level's arithmetic alone (`v32DueToday` reassigned; the house
  step is `v53HouseDue()`, drawn and dealt in Service rehearsal as `data-v53="housedue"`); the level page loses My
  restaurant and the Compass row; the Practise root, Quizzes, the Library and the search (codex44's `v44Results`) lose
  the house's decks, drills, doors and wording; the quick quiz deals eight from the level in the bank's own mix of
  formats (a floor of three multiple choice at Régionale and Village) and two from the regions; Service rehearsal gains
  Who makes our wines and What our wines are made of; the Culinary Companion is reached from Wine studies. Home keeps
  one plain row to the house. Cross-links from a reading to the house stay as doors.
- **The Library** carries jump chips (Practise, The question bank, Reading rooms, The atlas), codex44's search, the
  Practise root's body as its Practise section, the reading rooms and the atlas (the World Map and the Regional Field
  Atlas). The Practise root gains The Court's curriculum, a deck of each subject's rows (`cms:{id}`), after the
  service references, so codex42's filter still finds a region (its placeholder offers Champagne) once the house's
  decks have left. `#/practise`, `#/flashcards`, `#/quizzes` and every deck address keep working. **The bank** (`#/v/bank`) names
  the level's count and categories, the Whole bank, the level's mock (Régionale 70 in 45 minutes, Village 45 in 38,
  Premier Cru 60 in 35, Grand Cru's Gauntlet 50 in 50), the level test and every category with Drill and Exam in plain
  sight. Home's level cards read "{N} questions · {M} categories".
- **CMS**: the root, the exam day (the schedule, the three sections at 60 per cent in one sitting, the skills quoted;
  the syllabus's 30 minutes for the tasting and the exam guide's 45 for four wines both printed), the tasting list of
  twenty, both grids line by line, a page per subject (`#/v/cmssubject/{id}`: the Court's rows, a blank cell read as
  "not essential at this level"; the Codex's chapters, regions, countries, grapes, techniques and service tables; the
  drill; the deck `cms:{id}` of the Certified cells in codex39's region card slot; readiness) and Readiness, weakest
  first. The Court's words are quoted as printed, American spelling there and only there.
- **The CMS bank**: its questions carry `e-` ids (FNV-1a 64 over the subject and the stem, minted by the build; never
  `c-`, the Village bank's prefix). A drill deals the ACTIVE level's mapped questions and the subject's `e-` questions;
  an `e-` key is never level progress (`keyOwned`), never scheduled (`srsRecord`) and never an orphan (`qidAudit`).
  Readiness reads Régionale (`intro|`) and Village (bare) keys and the `e-` keys in every form. The engine never
  shuffles options, so the build deals the shipped copies (build-regions' round robin, carried from subject to subject;
  the fragments keep the authored order and key, and no id moves): each answer position holds a quarter of the bank
  within one, and `check-cms.js` fails any position under 17 or over 33 per cent.
- **Grapes**: one joined book of 59 grapes (`v53GrapeJoin`: GRAPES, GRAPES_PLUS, TASTE, INTRO_GRAPES, the regions' join
  and the reading files), the twenty tasting grapes first with their examinable places; a page per grape
  (`#/v/grape/{slug}`) with its one card deck `grape:{slug}` in the grape cards' slot, its drill and its record on the
  Court's grid; the Court's grid drill (`#/v/griddrill/{slug?}`: every line as the Court prints it, marked line by line
  by `v53GridGrade`, kept per device in `oot-codex-courtgrid-v1`, never exported; a blind glass never names its grape
  in the address); the Village tasting on the Court's grid (`#/v/courttasting`: two whites then two reds, 30 minutes,
  on codex39's clock rule). codex20's Blind Grid and codex39's 45 minute run stay reachable and untouched.
- **The data**: `js/data-cms.js` and `js/data-grid.js` are BUILT by `node .scripts/cms/build-cms.cjs` from the
  fragments under `.scripts/cms/` (`BRIEF-CMS.md` is the contract, `--check` proves the files); never edit them by hand.
- **Gates**: `node .scripts/cms/build-cms.cjs --check`; `node .scripts/check-cms.js [jsDir]` (the data, then the
  codex53 sandbox over the whole chain, the shell and the chain rule: every gate list naming `codex52.js` names
  `data-cms.js`, `data-grid.js` and `codex53.js` after it); `node .scripts/check-grapes.js [jsDir]` (the join, the
  reads' cover of the tasting list, every page, the decks, the drills, the grid and the run); and the browser gate
  `node .scripts/check-house-only.cjs [codexRoot] [playwright]` (the bar, the lit words, the cold Back chains, the
  house-only sweep, the rooms, the bank and the mocks, the grid and the run; `CODEX_URL` for a served edition,
  `OOT_SHARED` for the pack, `CODEX_SHOTS` for screenshots). `check-atlas-nav.cjs` holds the new bar with the atlas
  under Library. The two node gates take the wing's `codex/js` and skip a tree with no codex53; the site's
  `tools/check-wings.mjs` runs both. The VM gates' five-word pins stay: their chains stop at codex41 by design.

The source worker is `codex-v112`. The next layer is codex54.

## Contextual Wine Atlas links (27 October 2026)

Layer 52 and `atlas-context.js` connect answered quizzes and Brennan's wine
profiles to canonical regional field maps or clearly named country overviews.
Question ownership and dedicated wine-region fields take precedence over
conservative geographic matching. Never infer a bottle's origin from its grape
or its producer's headquarters, and never scan distractor options for links.
House question links are captured with the dealt answer. Unknown geography
does not receive an invented regional destination.

Links appear after answers and on results, including correct answers. Active
mock, simulation and final-test questions withhold the new atlas shortcuts;
completed reports may show them. Use the existing in-app hash router so Back
restores the same answered round, score, recovery target and opener. Never call
the tab navigation's leave/reset path for a reference detour. Starting a new
drill from the atlas still intentionally starts a new run.

Run `.scripts/check-atlas-context.cjs` and `.scripts/check-atlas-links.cjs`, plus
the answer-learning and recovery gates, before publication. The browser gate
uses isolated profiles. No question IDs, answer keys or progress formats change.

## Brennan's Certified preparation (27 October 2026)

The owner is preparing for CMS Certified. Keep the complete technical readings,
question difficulty and independent skill records. Clearer navigation must not
become easier assessment. Short guest descriptions exercise communication;
they do not replace theory, deductive tasting or observed service.

Layer 50 labels literal word matching as assistance, never an automatic pass.
Four explicit self-assessment criteria cover accuracy, reasoning, completeness
and delivery. Text or selection changes invalidate the exact-answer snapshot.
Recognition quizzes retain their objective keys. Layer 51 exposes unresolved
house skills with their original level and key, then retests the exact aspect.
Generic card recall cannot erase a separate service or pairing miss. No new
persisted schema or course-bank identities are introduced.

Run `.scripts/check-training-assessment.cjs` and
`.scripts/check-training-recovery.cjs` on the complete chain, alongside the
answer-learning and house-flow gates. Read
`docs/brennans-certified-training-2026-10-27.md` for scope and the CMS benchmark.
The source worker is codex-v113. Future layers start at codex55.

## Brennan's answer readings (26 October 2026)

Layer 49 adds a closed Learn why reading after house quiz answers and revealed
wine, term, component and producer cards, both list recitations, Say the pour
and Guest at the table. Correct and missed quiz answers retain their readings
in the result view. Full wine profiles remain available through the canonical
wine address; Back restores the answered round. Question readings are captured
when dealt, use the current saved house records and never grade or advance.
Keep the question/card IDs and option indexes stable. House quiz labels identify
saved recommendations so a pairing exercise never claims one universal answer.

All imported values must be escaped. Only person-kept marks enter readings;
the most recent matching kept description wins. Term readings also open the
linked component explanations. Native details provide keyboard disclosure,
with a capture guard preventing the older quiz Enter handler from advancing
while a reading has focus. The reading font is at least 17px and controls at
least 44px in day and night service. CSS is `css/house-answer-learning.css`.

Run `node .scripts/check-answer-learning.cjs` for the final loaded chain, or
set `CODEX_URL` for a served edition. `CODEX_REPORT` writes a JSON result;
`CODEX_SCREENSHOTS` points to an existing screenshot folder. The source gate
uses an isolated browser context and the canonical shared pack, never the
person's browser storage. The inventory and scope are recorded in
`docs/brennans-answer-learning.json`. The older house/navigation gates retain
their layer-specific fixtures; this browser gate covers the complete chain.

## The Wine Atlas tab (23 October 2026)

Layer 47 places Wine Atlas immediately after Practise in the main navigation.
Its root remains `worldmap`, with country overviews, field maps and canonical
country and regional readings owned by this tab. Their addresses, saved maps,
card identities and study records remain unchanged. Cold Back from the
reading index returns to the overview, then Home. Study rounds remain under
Practise; the Wine Workshop remains in Library and has a direct atlas door.
Keep layer 41's dynamic house name escaping and Practise due pill. On phones,
Home and the house share the first row; Practise, Wine Atlas, Library and More
share the second. `css/house-atlas-nav.css` holds this responsive layout.
Run `node .scripts/check-atlas-nav.cjs` against the isolated source preview,
or set `CODEX_URL` for the public preview, in addition to the release gates.
Since codex53 the Wine Atlas word has left the bar: the atlas, its countries and regions are the Library's again
(its section The atlas), at the same addresses, and check-atlas-nav holds that contract.
Since codex55 the word is back (Home, the house, CMS, Grapes, Wine Atlas, More): the six atlas views are the tab's
again, its root is the Wine Atlas hub, the Library lives under More, and check-atlas-nav holds that contract now.

## The Wine Workshop (23 October 2026)

Layer 46 makes the roster's complete 43-topic technique family available at
`#/v/techniques`, with one reading at `#/v/technique/{slug}`. Authored fragments
`techniques.1.json` through `techniques.3.json` build into the regional index
and the optional `js/regions/techniques.json` reading. Never hand-edit those
generated files. The separate 29-article and seven-country families are not
activated by this release.

The workshop's session depth starts at Village foundations. Premier Cru adds
advanced material; Grand Cru includes both deeper levels. Foundations remain
visible. This choice does not change `activeLevel` or course marks. Technique
cards use `t:{slug}/{originalIndex}` in the existing per-device region-card
store; map before filtering so depth never renumbers a card. Questions retain
the builder's pinned `r-` IDs and remain outside scheduled course questions.
Existing regional cards and question identities must retain their positions.

Today, Library, Practise, unified search and the regional Learning Compass path
lead to the collection. Explicit
authored `techniques` lists provide atlas and reading links; generated `usedBy`
provides the return doors. General process knowledge does not certify the
method, composition or current availability of an individual Brennan's bottle.
Reading uses codex39's lazy loader, retry and regional offline cache. The shell
precaches cards and questions; full reading is fetched when opened. Styles are
in `css/house-workshop.css`, with the existing day/night tokens.

Run `node .scripts/check-workshop-ui.cjs` against an isolated source preview
or set `CODEX_URL` for the public preview. Also run the fragment/build gates,
ID pin check, regional and navigation gates and the public release suite.
See the three dated technique source-review notes in `docs/` for evidence and
limits. Any later work belongs in layer 48.

## Regional Field Atlas (20 October 2026)

Layer 45 and `data-field-atlas.js` add all 115 regional field maps and 14
supplementary country maps. The existing 17 overview sheets and their joins
remain intact. See `maps/README.md` for geographic scope, attribution,
generation and optional offline storage. `check-field-atlas.cjs` verifies
coverage and immutable artwork hashes. Map pages reuse the canonical
regional readings and study identities; new spoken prompts record no marks.

## Learning flow review (20 October 2026)

The Learning Compass at `#/v/learning` connects six purposes to existing lessons,
decks and rehearsals. Home and Today lead into it; Practise gains a filter and
collection jump. Ordinary large decks offer ten, twenty or all cards, keeping
exact retries, Due and Cellar Compass selections intact. Library and Today share
one search across lessons, service references, places, grapes, all 147 chapters,
producers and available house records. Queries and round sizes are session
choices; existing marks and question identities retain their formats.

The Culinary Companion now has eight lessons. Service and pairing wording is
reviewed with primary sources; three service cards append after the original
36. See `docs/learning-review-2026-10-20.md` and
`docs/service-editorial-review-2026-10-20.md` for scope and browser gates.

## The Cellar Compass (15 October 2026)

`js/data-cellar-compass.js`, `js/codex40.js` and
`css/house-cellar-compass.css` add 12 guided studies, 60 unscored recall
prompts and eight fall-dish pairing workshops. Today, My Restaurant and
Flashcards (since codex41 Practise, with a door on the Brennan's page too) lead into the collection. `#/v/cellarcompass` is its root;
`path/{id}`, `workshop/{id}`, `workshops` and `wines` are its subroutes.
The wine directory searches the current house's developed wine cards,
including menu wines and floor bottles. The full printed reference is
separate and is never represented as fully researched or live stock.

The balanced `cellar-compass` deck chooses up to five menu wines and five
floor bottles, prioritising wines not yet studied on the local calendar day,
then weak, unseen and older reviews. `cellar-path:{id}` uses exact wine IDs
from the authored path. Both reuse existing `h-w-...` card grading and miss
retry. The existing Due today system and course banks remain unchanged.
House answers must never enter `ST.srs`. Optional
`ST.cellarCompassSeen[houseId][wineId]` timestamps provide recency only;
the layer registers the map in `ST_DEFAULTS`, validates and merges it during
progress import, and carries it through `v27Rekey`. Never infer a study date
for historical answers without timestamps. Export, reset and rename must
continue to cover this map. Reading prompts and workshop rehearsal text
do not record marks; rehearsal text is discarded when leaving the screen.

Exact bottle and producer corrections belong in World Table's canonical
Brennan's authoring pipeline, not in a second Codex bottle dataset.
See `docs/brennans-cellar-review.md` for review scope, sources and remaining
lineup checks. New source gates:
`node .scripts/check-cellar-compass-data.cjs [codexRoot] [worldTableRoot]`
and `node .scripts/check-cellar-compass-ui.cjs [codexRoot] [playwrightModule]`.
The latter accepts `OOT_SHARED` and `CODEX_URL` for a public preview;
it uses an isolated browser profile and never the owner's stored answers.

Layer 36 uses `data-visual-studies.js` for exact reviewed IDs and introduces no
new persisted state. Card dialogs preserve the current run and grade, isolate
keyboard shortcuts and restore focus. The 14 guides include four service
studies; captions distinguish generic practice from Brennan's current SOP.
The components overview defaults to wine-linked material; its full collection
remains accessible. Grape aliases and regional-overview links are explicit.

Layer 37 adds `data-culinary-studies.js`, `codex37.js` and
`css/house-culinary-studies.css`: eight guided lessons at `#/v/culinary`, two
aroma-reference plates and two reused World Table sauce/component plates.
Dish alternatives are unscored, distinguish printed menus from proposed
pairings, and never promise live bottle availability. Exact wine, component,
grape and primer IDs connect the lessons. Rehearsal text lives only in the
current screen; no stored marks, schema or question IDs change. Card dialogs
preserve the run and focus. Gates: `check-culinary-study-data.cjs`,
`check-culinary-studies.cjs` and `check-culinary-routes.cjs` under `.scripts/`.

`js/codex34.js` adds colour/rim reading at Sight in Study the grid, bottle shapes
at Compendium > Winemaking and beside the house's full-list door, and the Pinot
Noir portrait only in that Compendium grape entry. It qualifies the grid's old
colour shortcuts as observations rather than proof of grape or age. No teaching
art is added to flashcard fronts, quizzes or blind flights. The unnumbered Pinot
portrait uses an unordered reading list. Its botanical reference is Plantgrape,
with Wine Australia on variability; VIVC photographs could not be independently
retrieved for this edition and must not be described as verified.

The install icon master keeps its original wine colour/mark on house forest
green and antique gold. Regenerate its four PNGs with
`node .scripts/render-icons.cjs [path to @resvg/resvg-js]`; do not recolour raster
files separately. The renderer may be installed in scratch outside this repo.

## Brennan's, the house tab (17 October 2026)

The owner asked for the World Table's treatment here too: a tab of the house's own, the wine list grouped by how each
wine is sold, starting by the glass, and the three timed lines at the top of every card. `js/codex41.js`, loaded after
codex40 and before boot, does it by wrapping; it edits no earlier layer and no data file. What a maintainer needs:

- **The bar** reads Home · Brennan’s · Practise · Library and the quiet More (`V25_NAV` keys `home`, `brennans`,
  `practise`, `library`, `more`). The second word is the house's name (`v41TabWord`; the literal `Brennan’s`, the
  shipped pack's own name, at first paint), read again at every draw and escaped; the due pill rides on Practise.
  Owners and parents are set key by key in `V32_OWNER`, `V25_UNDER`, `V25_HUB` and `V32_PARENT`, never by replacing a
  registry (check-nav's mutations edit codex32's literals and must still be caught): the list, the card, the house's
  screens, the full list, the producers, the videos and The Cellar Compass are lit by the house's word; every screen
  codex32 put under Flashcards or Quizzes, and any later one still owned by either, by Practise.
- **The addresses**: `#/v/brennans` is the house's page, a root whose parent is Home; a bare `#/v/cellar` and the old
  `#list` land on it and print `#/v/brennans`. Practise is the Flashcards root relabelled at `#/practise` and
  `#/practise/all`; `#/flashcards[/all]` still reads as it and prints the new form; decks and cards keep
  `#/flashcards/{deck}[/card]`; `#/quizzes` stays with its h1 and rows, owned by Practise, its parent the Practise
  root. A section, a card, the producers, the videos, the full list and the house's own screens climb to the page. The
  Cellar Compass keeps codex40's parent, the level page, where two of its three doors are, since its own gate
  (`check-cellar-compass-ui.cjs`) pins a cold Back there; pushed from the page, Back pops to the page. The initial
  address is read again once for the three new forms, and the first render replaces. The producers' address is read
  again there too, from `V32.initialHash`: codex38 reads `location.hash`, which a render before it loaded (the house
  arriving) can already have written over with Home's, so a first visit on `#/v/houseproducers` sometimes landed on
  Home (3 of 6 cold loads on ba5dcf1).
- **The house arriving**: `v27Redraw` draws the house's page again in place (never over a search being typed), and
  Practise, Quizzes, the level page and the Library once when the house lands after they were drawn without it (a
  first visit, or a reload that drew before the house was read; `V41_DRAWN` records what the last render drew), so
  Practise shows the house's decks and drills, the level page its lead door and the Library The full wine list; never
  over a search being typed or holding words. codex27 never drew those four again.
- **The house's page** (`v41View`): `div.v25page.v32-root.v41-brennans`, the house's name as its h2 with the date the
  menus were read, the list's sentence, a jump row (`nav.v32chips.v41-jumps` of `button.v28-chip[data-v41="jump"]`, 44
  px, no address and no history: each scrolls to a `tabindex="-1"` heading clear of the sticky Back and the list's
  search, then focuses it; a chip whose heading is absent, the in-page search's included, is hidden), codex28's study view whole in `#v41-list` (its
  h2 retitled The list, `#v41-list-h`; the lede and the videos left to the page), then the doors: The Cellar Compass,
  Who makes our wines, Videos and The house (the full wine list, the Menu Desk, the house, the marks review). A section
  chip on the page pushes the section as its own screen (the chip remembered, so Back focuses it); open, edit and edit
  all switch to the `cellar` view first, and `v28Open` does the same, so a card always carries its own address. Edit
  the list and its way out replace the entry, as codex28 had them, so leaving the editor never stacks the page twice.
- **The grouping** (`v41Kind`, from the pack's fields only; no section is renamed, so every chip, deck and the section
  quiz hold): By the glass (a printed price and not a menu bottle, 15, the guide's style sections inside as h3), On
  the tastings (no printed price and a tasting course, 6), Bubbles at Brennan’s and Birthday Bubbles (a menu bottle
  whose section or meal says Bubbles, 12), Dessert by the half bottle (the menu bottle left, the Auslese), By the
  bottle (the floor's 237 in their twelve sections), then any bottles of the person's own. `v28MealRows` is wrapped to
  return that order, each section together where it first appears, so Previous and Next follow the page;
  `v28RowsHtml` puts `h2.v32-h2.v41-group#v41-g-{kind}` "{head} · {n}" before each group. check-study pins the list
  without codex41; check-brennans pins the grouped order.
- **The level page**: My restaurant keeps its h2, codex40's Compass door, the house line, the count line and the
  section chips; its three study rows become one lead door to the page (`data-go="brennans"`, the house's name) and
  its quiet row moves to the page.
- **The card**: `v28CardHtml` is wrapped last, as a string pass: the ten box, the first picks, the two buttons with
  their hidden lines and the guest line are cut and written back where the ten box stood as `section.v41-lines` (a
  visually hidden h3 The lines, the ten box `.v41-ten`, then In twenty seconds `#v28-s20` and In forty-five seconds
  `#v28-s45`, never hidden, the forty-five in the reading face at the size the ten had), then the guest line where it
  differs from the twenty, then the first picks, then About it and the rest as before. The flash card back and Say
  the pour are untouched.
- **Practise** (`v32FlashcardsHtml` wrapped): Due today, Quick quiz (its round pushes `#/quizzes/quick`, Back returns
  here), the house's decks with codex40's Your cellar selection first, Drills on our list, Who makes our wines, the
  level's decks with a row to The {Level} rounds (`#/quizzes`), What it's made of, Words, Reference cards, The regions
  and Service references, Hands on, and the level test last.
- **The retired word**: the eight gates' `voiceProblems` test `/practi[cs]e/i` on the string with the exact whole
  token `Practise` taken out, so the tab word passes and practice, practise and Practice in prose still fail;
  `.scripts/regions/check-fragment.cjs` keeps the full rule. The tab's key and address are the word in lower case and
  are markup: check-home sweeps the bar with that key's id and `data-nav` taken out, check-brennans the layer's source
  with the key and address taken out.
- **The bar's widths** at 375 and 390, measured in Chromium under codex32's phone rule, are written in codex41's
  comment: one row, no tab under 44 px, night and day; the 11 px fallback is not needed. The styles live in the
  layer's own `v41-style` element, with the house's tokens and classes.
- **Gate**: `node .scripts/check-brennans.js [jsDir]`: the shell's whole chain through codex41 in check-nav's VM with
  the shared pack; the bar, ownership, the addresses, the page, the grouping counted against the pack, the cards, the
  Practise order, the level page, the Back chains, the wiring, the chain rule (every list in a gate that names
  `codex40.js` names `codex41.js`) and the voice. It takes the wing's `codex/js`, so the site's check-wings can run
  it, and skips a tree with no codex41. check-nav's sixth word mutation now breaks codex41's literal.

## Focused Brennan's learning (23 October 2026)

`js/house-learning-flow.js`, `js/codex48.js` and `css/house-learning-flow.css`
organise the existing material into Wine list (`#/v/brennans`), Wine studies
(`#/v/housestudies`), Service rehearsal (`#/v/houserehearsal`) and House reference
(`#/v/housereference`). They load after layer 47 and before boot. The original
layer 41 still supplies the wine order, cards, tab name and compatibility routes.

The list opens in closed sale groups, with the large floor collection further
grouped by section. Search and the labelled section selector reveal matching
groups. Query, selected section and manual disclosure choices are held in memory
per house, so opening a wine and returning preserves the reading position. Shift
changes keep the query and reset the section. No wine, section or deck ID changes.

The three hubs group the existing Compass, illustrated lessons, workshops,
videos, daily selection, house drills, producers, printed reference and editing
tools. Reference keeps the full house reading surface, including its notes,
terms and scenarios. Hub disclosures are remembered in memory per house and view.
Cold house-video Back goes to Wine studies; cold full-list and house management
Back goes to House reference. The Compass keeps its original cold parent.
All normal pushed Back paths use the existing router and exact opener.

No new grades or storage schema are introduced. Reading leaves house records,
`ST.q`, `ST.srs` and the Compass recency map untouched. Existing historical VM
gates retain their layer-specific scope; `.scripts/check-house-flow.cjs` exercises
the actual final script chain, with `CODEX_URL` for a served public preview,
`OOT_SHARED` for the canonical pack, `CODEX_REPORT` and `CODEX_SHOTS` for evidence.

## Run it

```bash
py serve.py 8632
```

Then open http://localhost:8632. Use `serve.py` (not `python -m http.server`) — it sends
`Cache-Control: no-cache` so edits show up on reload.

## Architecture

- `index.html` — shell + script tags. **Load order matters**: classic scripts share one
  global scope and later files monkey-patch earlier ones (`var _origRender=render; render=function(){...}`).
  Asset URLs carry `?v=N`.
- `js/data-questions.js` — QUESTIONS (1,283 across 36 categories; mc / sa / mt / sel formats)
- `js/reference.js` — TERROIR atlas, PRODUCERS codex, GRAPES flashcard data + their views
- `js/core.js` — state `S`, quiz engine, mock/drill/endless/review, `render()`, `el()`, `topbar()`
- `js/codex2.js` — stats `ST` (localStorage `codexStats`), adaptive weakness mode, lightning,
  sudden death, flags, dashboard, encyclopedia
- `js/codex3.js` — SM-2-lite SRS + daily review, exam simulations, achievements, matching/select formats
- `js/codex4.js` — session history, notes, keyboard map, export/import merge, trend chart
- `js/codex5.js` — VIDEOS data + Video Scriptorium (curated YouTube searches per topic)
- `js/data-primers.js` — PRIMERS: 36 written study chapters (lead / exam focus / facts / traps)
- `js/codex6.js` — Codex VI layer: Deductive Tasting (grid reference + blind flights from GRAPES),
  Study Primers views, Service Ritual rehearsal checklist; wires new home tiles + routing
- `js/data-intro.js` — INTRO_QUESTIONS (1,778, own 31-cat taxonomy), INTRO_GRAPES (53),
  INTRO_ATLAS / INTRO_CLASS / INTRO_CLASS_TRAPQ / INTRO_WINE / INTRO_SOIL / INTRO_DESS, INTRO_GROUPS
- `js/data-primers-intro.js` — INTRO_PRIMERS: 39 HTML-body chapters `{g,id,t,body}`
- `js/data-grapes-plus.js` — GRAPES_PLUS: 24 extra profiles for Advanced/Master flights (47 total)
- `js/data-advanced.js` / `js/data-master.js` — ADV_QUESTIONS (720, SA-heavy), MASTER_QUESTIONS
  (576, all oral-style SA); both on the Certified 36-category taxonomy
- `js/data-primers-advanced.js` / `js/data-primers-master.js` — ADV_PRIMERS / MASTER_PRIMERS, 36 each
- `js/codex7.js` — **the level engine**: LEVELS registry, `applyLevel()`, key namespacing,
  Court Standing strip, Oral Gauntlet, Master origin call, Intro Compendium
- `js/codex8.js` — **the study coach**, in four parts: honest short-answer grading,
  the exam-date study plan, spoken oral mode, and the actionable dashboard + content report
- `js/codex9.js` — **list-aware short-answer grading**: enumeration questions are graded
  item by item instead of on first accept-hit
- `js/boot.js` — final `render()` (layers decorate home after core's first render), SW registration,
  update toast
- `js/menu-desk.js` — **GENERATED** by `WorldTable/tools/port-desk.mjs` from `src/lib/desk` (the
  Menu Desk: reader, sorter, desk file, inbox, the desk-share words); never edit it here, regenerate
  and re-run `check-port.mjs`. `js/wine-rows.js` is the wine half (`wineRowFromDesk`: page fields
  first, the Producers asked only about what the page left empty, every field naming its source,
  and a figure the page did not print blanked and named rather than filed: "4 oz" inside "3/4 oz"
  is not on the page), gated by `.scripts/check-wine-import.js`. `js/codex24.js` is the Menu Desk's screens (the
  `menudesk` view, a read-only review list with one-at-a-time Edit through codex16's form,
  `cellarAddMany`, the inbox band, `#live` + `say()`) and the Maître d' marks on a bottle
  (`maitre`, carried by `cellarSanitize` and the transfer merge, hers until kept).
- `js/codex25.js`: **the four-level home**, the Codex's half of the contract it shares with the
  World Table and the Bartender's Ledger. It takes over `homeView`, so on the home `#view` holds
  exactly `section.levels` (four `button.level`, ids `lv-1` to `lv-4`, each `lv-name` and
  `lv-stat`; the current one `on`, with `aria-pressed` and the words "Your level") then `nav.quiet`
  (the doors Today, Library, Record and Mine · Our Wine List), and the non-affiliation line is a
  `footer.colophon` beside `#view`. A card reads Untouched, N% met (clamped to 1..99) or Met: the
  MEAN of the level's counted subsections (the domains, Tasting, The Floor, Pairing, Service),
  and a question is met once it has been answered right once. `S.view` gains `level`, `library`,
  `record`, `mine` and `today` (the wing's), drawn by the outermost `render` wrapper with
  codex18's landmarks, and `nav.appnav` in the topbar (Home · Levels · Library · Mine) retires the
  Home button. Every destination is named once, in the registries `V25_TRAIN`, `V25_LIBRARY`,
  `V25_RECORD` and `V25_MINE`; every `data-go` resolves through `V25_GO`, which calls its handler
  by global name at click time so the wing's lock wrappers still apply. The level test is the
  Finals made scoreless by wrappers. `codexLevelChosen` (localStorage, not `ST`) is written only
  by a card tap. `HOME_SECTIONS` (codex14) and `V22_TILES` (codex22) are dead data from here on.
  **Named, never numbered** (the owner, 27 Sep 2026): no I to IV is shown or read aloud anywhere,
  hidden text included. The cards, the level page's h1, the Today line, the test ("The Village
  test"), the way back ("Back to Village"), the header seal (codex7, now a lozenge that fits
  Premier Cru) and the Court Standing strip all say the name; the integers 1 to 4 stay in ids,
  `data-level` and storage only.
  Gate: `node .scripts/check-home.js [jsDir]`, which runs against the wing's `codex/js` too and
  fails on any "Level" followed by a roman numeral in what the layer draws.
- `js/codex28.js`: **Our List, to study** (WorldTable `docs/study-menus-design.md`, sections 1, 2.4, 4.3). With a
  current house holding wines, `cellarView` returns the study view (header, the shift filter, a sticky search and
  section chips, compact rows, a card per wine); "Edit the list" (`S._v28edit`, never stored) shows codex27's list
  unchanged. The card draws KEPT marks only and links the grape profiles, the Terroir row, the level's chapter, the
  map sheet and the producer, each matched at runtime and drawn only when its target exists; cross-room links only
  on a `/codex` path. `#wine=<id>` and `#list` are read once at load (behind typeof and try) into `V28_WANT`.
  `startHouseDeck(scope)` is the house flash deck, recording `h-<id>-card` through `v27RecordHouse`;
  "Drill the list" and `startHouseSectionDrill` are codex27's house rounds and never call `startCellarDrill`.
  Opening a card or the deck pushes one history entry; a `popstate` closes it, or switches to the card the popped
  entry names. A step (Next, Previous) replaces only an entry the card itself pushed. A door followed from a card (the
  grape cards, the atlas, a chapter, the map, a producer, Say it, Guest) pushes `{v28:'door'}`, so back returns to the card;
  the atlas door lands on the card's region row. The 2.1 house door ("The house: must-knows, words and the table") calls
  `OOT.houseUI.readView(root, house, hooks, { study: true })` and stands only once the shared readView takes that option
  (a fourth parameter or `houseUI.study`); today's readView draws Kept, Edit and Discard, so the door is hidden.
  Styles in `css/house-list.css`; the card's and the deck's bars are padded 64px clear of the suite badge.
  Measured on Brennan's at Village: 19 of 20 wines link a chapter, 15 a grape, three a producer (Leflaive, Jadot,
  Inglenook). Gate: `node .scripts/check-study.js [jsDir]`.
- `js/codex32.js`: **the consolidation** (WorldTable `docs/consolidation-design.md`, sections 2 and 5, 4 Oct 2026).
  The bar read Home, Flashcards, Quizzes, Library and a quiet More (`V25_NAV` reassigned; More is `.v32more`, the
  ghost ink) until codex41 (17 October 2026, above) made it Home, Brennan’s (the house's page, `#/v/brennans`),
  Practise (the Flashcards root, `#/practise`), Library and More; the lit word is `V32_OWNER[S.view]`, one of those
  five keys; the Due today count rides on Practise as a pill. Home is
  `section.levels` alone (`v25HomeHtml` reassigned). The level page (`V25_VIEWS.level`, and `today` and `mine` land on
  the level page and More) is Today's study (Due today, Quick quiz, Next reading, Your first week), My restaurant
  (three study doors, the sections as chips to `#/v/cellar/section/{slug}`, quiet setup links; since codex41 one door
  to the house's page, the quiet links on that page), Search and a closed
  What {Level} holds. New views: `flashcards`, `deck`, `quizzes`, `more`, `housevideos`, `firstweek`; `housedeck` and
  `flash` are ONE card screen (`v32CardView`) for every deck (`v32DeckDef`: list, list:{slug}, list-weak, one:{id},
  bottles, bottles:{slug}, menu-words, grapes, grapes:r/w, grapes-all, misses, due); `startHouseDeck` opens the deck
  screen and `startFlash` starts a grape run there. Grape answers, which kept nothing before, go to the per-device
  slot `oot-codex-grapecards-v1` (never exported). `v32DueToday()` is the one count for the row, the root and the pill:
  the house's weak wines, else up to ten unseen in menu order, then codex3's `startDaily` exactly as it deals.
  **The router**: every render writes `#/...` (grammar in `v32Route`/`v32Parse`): a push when the screen key changes,
  a replace within a screen or when a run moves on; each entry carries `ootd` (the depth), mirrored to
  sessionStorage `oot-nav-codex-v1`, scroll in `oot-scroll-codex-v1`. A popstate applies the hash; a run renders from
  memory only while memory holds it (`state.run` looked up in `V32.toks`, the token each run number was made for, so
  the results under a pushed Study the misses still draw), else its parent; run numbers begin past `Date.now()` at
  load, so an entry from an earlier load never names a run of this one. The scope chip's level choice puts `S.view`
  back after `applyLevel` (which sends it home) and replaces in place. The search queries live in `S._v32q` (per box,
  `v32Query`), so a Back redraws the results before the scroll returns; the opener of a move is remembered by id or,
  for codex28's rows, by `data-v28`/`data-id` (`v32FocusKey`), and Back focuses it. codex28's and codex29's
  popstate listeners are REMOVED at load and `v28Push`/`v28Replace` only mark the next render, so one action makes one
  entry. Back (`#v32-back`, sticky, moved to x 64 once stuck) is drawn by the outermost render on every view but home;
  stuck is read from the sentinel above it (`v32StuckNow`) on every scroll, after the place is put back and by the
  IntersectionObserver, so a jump scroll never paints a frame with the stuck Back under the suite's badge:
  depth above 0 is `history.back()`, depth 0 replaces to `V32_PARENT`. Every older "Back to ..." button is stripped
  from `#view` as it is drawn (`V32_OLD_BACK`). Gate: `node .scripts/check-nav.js [jsDir] [--mutations]`.
- `js/codex35.js`: **what a wine is made of, and Compare with** (the component deep dive, 5 October 2026; WorldTable
  CLAUDE.md, "The components and the comparisons"). Wraps `v28CardHtml` to draw, before the five parts, the wine's
  components grouped Ingredients, Techniques, Stories (each a closed `v28-q` disclosure: say, explanation, card, videos
  through codex30's `v30Item`) with Flash these components (`v35flash` in a wrapped `v28Act`), and Compare with: a grape
  on the level's list through codex28's `grape` door, a house wine through `open`, a producer and a chapter through their
  doors, a Table technique or recipe and a Ledger cocktail as links on the suite's path, a classic as words. Wraps
  codex32's `v32DeckDef`, `v32Learnt`, `v32StartRun`, `v32Grade`, `v32CardFace` and `v32FlashcardsHtml` for the decks
  `components`, `components:{kind}` and `item-components:{id}` (dealt in the card's order; grades under
  `h-{id}-component` through `v27RecordHouse`). `#ref={grape|producer|primer}` is read once at load and opened on the
  first render (the outermost `render`). Gate: `node .scripts/check-components.js [jsDir]`.
- `js/codex38.js`: **who makes it** (the producers deep dive, section 3, October 2026). A component's kept producer
  mark (type, who, where, founded, history, facts, notes, sayIt, askKitchen) whose `itemIds` reach a house wine is a
  wine producer (`v38Rows`, memoised on the house object; the kitchen's and the bar's producers never show here). On
  the card, above codex35's What it's made of, Who makes it: each a closed `v28-q` disclosure (where, founded, say it,
  facts, the story in paragraphs, notes for the floor, Ask the sommelier only when `askKitchen` holds a question) and
  "In the Codex's producers" through codex28's `producer` door when `WINE_PRODUCERS` holds the house. That match is
  the folded whole name (the French et read as the and the fold makes of &, so Bouchard Père & Fils is Bouchard Père
  et Fils), else the same name with the estate word at the front taken off (Domaine, Château, Maison, Weingut and
  kin, the family words Famille, Familia and Familie among them, with de, du or des): Fichet is never Jean-Philippe Fichet, Comtes Lafon never Les Héritiers du Comte Lafon,
  Leflaive & Associés never Domaine Leflaive; a bare name two records share answers neither. A record also answers
  to its name up to an aside (Do Ferreiro (Gerardo Méndez) is Do Ferreiro, bare) and to the names in its optional
  `aka` list, each one a name its own text or the house's profile gives the estate (Thierry et Pascale Matrot for
  Domaine Matrot); 197 of the 200 Brennan's wine producers link, the three left being wines (`w-`) by design. Each
  card door carries its own id (`v38-lib-{c-id}`). Flash these producers (`item-producers:{id}`, in the card's order)
  and All producers under it. A producer is told once on a card: What it's made of (a `v35Groups` wrapper) leaves out
  the component of a producer Who makes it draws (its explanation is the opening of the profile's story) and a story
  under that producer's own name, unless it carries a film; their cards stay in the component decks. A door followed
  from a card (`v28DoorPush`) notes the card's open disclosures against its address and Back (`v32RestoreScroll`)
  opens them again before the scroll returns, so the page is as tall as it was and the pressed door takes focus. The view `houseproducers` (Our
  Wine List's Our producers, the level page's quiet The producers, `V25_GO.houseproducers`) is titled with the house's
  name, grouped by the region of each producer's first wine (`V38_GROUPS`: Champagne, Burgundy, Bordeaux, Rhône, the
  rest of France, Germany and Austria, Italy, Spain and Portugal, the United States, the rest of the world), region
  chips filter in place; a producer opens its profile with its wines as chips. Router: `v32Route`, `v32Apply` and
  `v32ParentRoute` are wrapped and `V32_OWNER`/`V32_PARENT` gain the view (owner home, parent cellar):
  `#/v/houseproducers/{c-id}` is a push, `#/v/houseproducers/g/{region}` a replace, and a reload on the view is read
  again at load; `v27Redraw` is wrapped so the view is drawn again when the house lands (a first visit on a
  producer's address). codex29's full list rows gain Read the full profile (the row's own card first, else its
  producer by the same name rule over the house's names (each wine's producer read whole and up to its aside, so
  Pazo das Bruxas (Familia Torres) answers to Pazo das Bruxas) and its Codex record's, else the list's own key: the
  other bottles of the row's producer key whose cards reach one house producer and no other, `v38ByListKey`; Duckhorn
  for Duckhorn Vineyards, Banfi for Castello Banfi; else the list's name, two words or more, as the opening of a house
  wine's label, `v38ByLabel`: Moulin d'Issan is Château d'Issan's whatever the vintage). Every one of the fourteen
  glasses offers its producer's profile. Decks `producers`, `producers:{region}`, `item-producers:{id}`
  on codex32's card screen, the engine's `buildFlashcards` producer cards (made here by the same rule for an older
  engine), each card graded on its own under `h-{component id}-producer-{n}` (the Table's card-producer-{n}), so a
  deck's learnt count is the cards answered; a group Who makes our wines on the Flashcards root under the house. `V27_CELLAR_KINDS`
  gains four kinds dealt by the engine over views (`v38ProducerView`: only the wines a kept producer reaches, each
  named without its maker, stems that two producers would share dropped and two wines of the same producers that
  fold to one stem kept once, so the glass and the bottle of one Champagne are never two options; `v38PourView`: each such wine named by its
  producer, for the first pick round): producerOf, producerWhere, producerDish, producerPour, recorded under
  `h-{item id}-{key}`. Nothing is drawn with no OOT or no wine producer. Gate:
  `node .scripts/check-producers-house.js [jsDir]`, on a fixture built from the shipped pack (its wine producers
  taken off, Domaine Leflaive, Domaine Fichet and Maison Louis Jadot under two names put on, two more for the quiz).
- `js/codex39.js`: **the regions in depth** (the regions edition, October 2026). `js/data-regions.js` is BUILT by
  `node .scripts/regions/build-regions.cjs` from the writers' fragments under `.scripts/regions/fragments/` (one per atlas
  sheet, or parts of one carrying `part: {indices, country}`, and the map-less countries; `schema.json` and `BRIEF.md`
  beside them are the contract, `check-fragment.cjs` proves one fragment, `--check` proves the files are the build of the
  fragments and `--partial` builds what exists) and is never edited by hand. **The build is split in two** (11 October
  2026: as one file it was 2.9 MB in the shell precache). `js/data-regions.js` (version 2) is the INDEX, in ASSETS: the
  join, the sheets, and for every record its names, place, levels, summary, grapes cut to name and role, cards and
  questions, so every deck and drill works from install, plus `REGIONS.parts`, the stamp (FNV-1a 64 of the bytes) of each
  READING file: `js/regions/<sheet>.json`, one per atlas sheet with its articles and its country, and
  `js/regions/mapless.json`, holding every other field. codex39 fetches a file the first time a page of that sheet opens
  (`v39LoadPart`, prefetched when the atlas sheet is drawn) and merges it into the index's records (`v39TakePart`); a page
  waiting on its file draws its head, summary and doors at once and the rest in place when the file lands, says in words
  when it is not on the device yet (Try again), and the regions index offers Keep every region on this device. The
  worker never precaches the reading: it serves `js/regions/` from its own cache, `codexregions-v1-` plus the installation
  folder (no `codex-` prefix, so a bump never reaps it), by exact address, dropping a file's older copy when a new stamp
  is stored and answering with the last copy when offline. The shell precache is about 8.3 MB over 99 ASSETS (10.2 MB
  with the single file). A writer who rewords a question's stem pins its old id in the fragment (`"id": "r-..."`), since
  the builder mints from the stem only when no id is given. `REGIONS.regions` holds one article per
  `ATLAS_V2` region at its index, named as the atlas names it: summary, terroir, grapes, wines, how it is made, the law,
  its places nested as the geography nests (a place the exam asks only from Premier Cru or Grand Cru carries `depth`),
  producers, exam lines, traps, respellings, cards and questions; `REGIONS.countries` one record per sheet key and
  map-less key; `REGIONS.join` the aliases, the terroir rows, the chapters (`cats`), the grapes and the country-only
  keys. Question ids are `r-` plus eight base36 of FNV-1a 64 over the slug (or key) and the stem, minted by the builder
  once and never re-minted. The layer opens an article from the atlas sheet, the Terroir row, the level's chapter and a
  house wine's card, each matched through the one resolver, `v39SlugFor`; deals the region and country cards as decks
  on codex32's card screen; drills the `r-` questions; runs The Village tasting: four wines, two white and two
  red, the written grid, 45 minutes, as the Court sets the Certified tasting (`docs/certified-exam-2026.md`): codex20's
  `gridStart(4)` re-dealt by `v39GridDeck` as two white GRAPES profiles of the level then two red, the whites first (a
  pool short of two of either colour keeps gridStart's four; never the regions' wines), shape `four-wines`, under a 45
  minute clock that reads a word when it is up, never stops the run and counts from a stored end time, so a render never
  resets it (leaving the grid holds what is left); Pour another flight deals the tasting again (codex20's `gridAgain`,
  wrapped behind codex21's Finals branch); check-regions, its item 9, and check-home hold the words, the deal, the clock,
  the again and the shape; says on the Quick quiz row what it deals (five from our list, three from
  the level, two from the regions; eight from the level and two from the regions with no house), wrapping codex32's
  `v32QuickLine`; keeps an article's or a country page's open sections across a door, noted against its address when
  codex32 saves the scroll and opened again before Back restores it (`V39_OPEN`, codex38's pattern); wraps `v27Redraw`
  (as codex38 does for its view) so the regions, a country page and an article are drawn again in place when the house
  lands, the open sections, the scroll and the focus kept, so a first visit on an article's address gains On our list;
  draws a wine's colour `rose` as rosé (`V39_WORDS.colour_rose`; the data keeps `rose`); and draws the
  service references (`js/data-service-ref.js`, `SERVICE_REF`: faults, glassware, bottles, temperatures, decanting,
  sparkling service, aperitifs, digestifs, spirits and cocktails, each a table with four columns, with their own cards
  and questions, per `.scripts/regions/service-ref-schema.json`). The references are dealt too: the deck `service`
  (Service references, its own group on the Flashcards root beside The regions, graded in the per-device slot
  `oot-codex-servicecards-v1`, never exported, as the region cards are in `oot-codex-regioncards-v1`), the drill Service
  references on Quizzes (`V25_GO.servicedrill`, every question through the core engine as `v39StartDrill` deals), and
  Flash these and Drill these on the references page. Every service question carries an `s-` id (eight base36 of
  FNV-1a 64 over `["service", stem]`, `mintServiceId` in build-regions.cjs), written into the data once and never
  re-minted; one without is never dealt. An `s-` key, like an `r-` key, is never level progress (`keyOwned`), never
  scheduled (`srsRecord`) and never an orphan to `qidAudit`. The builder closes each article's `asked` upwards (a
  region asked at Village is asked at Premier Cru and Grand Cru too), so the Quick quiz's region picks at a level hold
  every region a lower level asks. `v39SlugFor` is the mirror of
  `.scripts/regions/regions-join.cjs` step for step: fold, split on commas; find the string's country from the parts
  right to left (a country key, name or alias to one, or usa, us or united states; the four US sheets are one country);
  then MOST SPECIFIC FIRST, the parts left to right, an exact region name, alias or terroir row to an article of that
  country (another country's refused), then containment, then the country. So Elgin, Cape South Coast, South Africa is
  Elgin and Rioja Alta, La Rioja, Spain is Rioja. The index keeps a list of targets per folded key, and `join.aliases`
  holds one target or, for a key that names a place in each of two or more countries, a list (san rafael, central
  valley; la rioja is Spain's Rioja by alias and the Argentine La Rioja by name); the builder refuses two targets of one key in one country, and an alias whose key is another
  article's folded name in its own country. The two copies are proved equal by resolving every house string through
  both. The builder also deals the multiple choice answers round robin within each article and country
  (`bakeOptionOrder`, deterministic, ids untouched), since the engine never shuffles options. Gate: `node .scripts/check-regions.js [jsDir]
  [--pack <path>]`, which holds the index under 1,100,000 bytes and each reading file under 400,000, proves every file's
  stamp, part and voice, no stray file, every record's reading present and no field told twice, merges the two and holds
  the whole to check-fragment's rules (per cent and towards in prose, an accept list taking either), proves every join
  entry, every id (every service question an `s-` id, the one to pin named when it is missing), `asked` closed upwards,
  the even deal of the keyed positions within each article and country, codex39's merge of every file, the layer's own
  dealing in a sandbox (the service deck in its slot, the service drill of every `s-` question, neither scheduled nor
  level progress, both doors on the references page, the house landing drawing the region views again, rose as rosé),
  the shell, the worker's reading rule and the seven gate lists, and counts the house's wines through the resolver ("house wines: n of N resolve,
  a to an article, c to a country"), failing below 100 per cent. It runs on the wing's `codex/js` too and finds the
  site's pack beside it by default; the site's `tools/check-wings.mjs` runs it so. `check-home.js` loads
  `data-service-ref.js` in the chain and, when codex39 is there, holds the Quick quiz line to a real deal at every level
  and deals the service deck and drill through the real codex32 and core.
- `sw.js` — cache-first service worker, explicit precache list

## The four-level engine (codex7.js)

Levels switch by **rebinding data globals** — every earlier layer resolves
`QUESTIONS/GRAPES/PRIMERS/DRILL_GROUPS/MOCK_N/qKey` at call time, so no earlier layer needed
editing. `LEVELS = {intro, certified, advanced, master}`; active level in `localStorage.codexLevel`.

- **Stats namespacing**: `qKey` is reassigned to prefix non-certified levels (`intro|…`). Certified
  keys stay **unprefixed** so pre-existing progress survives. `ST.days/best/hist/ach/tast` are
  deliberately court-wide; `ST.court[level] = {best, passed}` drives the pin strip.
- **Known hazards handled** (don't undo these): codex3's `startMock` wrapper hard-codes 45/38min
  when `S._simN` is falsy — codex7 sets `S._simN` before calling through, and **replaces** `startSim`.
  codex3's `finish` sets `ST.best.passed` on any ≥45Q mock — codex7's outer `finish` snapshots and
  restores it for non-certified levels. `achCheck` is gated to certified only.
- **`applyLevel()` resets** timers, `S.mode/pool/idx/results/section/suddenDead/_simN`, the mt/sel
  caches, `S.fc` (must be **null**, not `{}`), `S.tt`, `S.cmp`, `MISS`, `document.onkeydown`.
- **Mocks**: Intro 70Q/45min · Certified 45Q/38min · Advanced 60Q/35min · Master = `startGauntlet()`,
  a 50-minute all-short-answer run flagged `S._oral`.
- **Primers**: Intro chapters are HTML-body (`p.body`); codex7 wraps `primerList`/`primerView` to
  branch. Advanced/Master use the native `{cat,lead,exam,facts,traps}` format.
- **New grape profiles** must ship all 8 fields (`g,c,st,fruit,other,tell,regions,confuse`) with
  `st` segments `·`-separated — `ttSplit`/`TT_COLORS` in codex6 parse them, and codex7's origin
  call reads the first phrase of `regions`.

## The study coach (codex8.js)

- **Grading**: `saCoverage()` scores the candidate's text against the model answer's distinctive
  vocabulary. Below `SA_UNSURE` (0.35) the grader keeps its ✗; above it the verdict becomes
  "the grader is unsure" and self-grade is promoted. `R`/`W` grade in one keystroke. Every
  override lands in `ST.grader` and surfaces in the Content Report — **these are the accept
  lists that need widening.** Only true short answer is touched (`saTrueSA` excludes mt/sel).
- **Study plan**: `ST.exam[level]` holds an ISO date; `studyPlan()` returns a prioritized
  prescription from SRS due count, weakest section, coverage and 7-day pace. Home shows the
  top action; `S.view='plan'` shows all of it plus the pace verdict.
- **Oral mode**: gauntlet only (`oralActive()` requires `S._oral`). `speechSynthesis` reads the
  prompt, the text field becomes a reveal button, space reveals, and the grade is mandatory
  before advancing. `ST.oralVoice` persists the toggle. All exits call `speakStop()`.
- **Content report**: `ST.bad` holds per-question error reports (flag lives in every reveal).
  `S.view='disputes'` shows grader disagreements and reported errors together — the surface
  to export when fixing content.
- **`mergeStats` is wrapped** so `grader`, `bad`, `exam`, `court`, `tast` and `paceDays` survive an
  export/import round trip; codex4's original merge predates all six.
- **Pace is per level** (`ST.paceDays[level][date]`, written by a `statRecord` wrapper and pruned
  at 30 days) because the plan's target is per level. `ST.days` stays court-wide — it drives the
  streak. Don't merge the two.
- **The Content Report is deliberately court-wide.** Content problems belong to the Codex, not to
  the level you happen to be studying, so `graderDisputes()`/`badReports()` resolve keys against
  every bank via `keyLevel()`/`findByKey()` and tag each entry with its level.

## Update discipline (deploying a change)

1. Edit files.
2. Bump `?v=N` on the changed files' URLs in `index.html` (any new number).
3. **Bump `CACHE` in `sw.js`** (currently `codex-v125`). This is the whole update
   mechanism — installed clients show a "new edition is pressed" toast, tap to refresh.
4. If you add a file, add it to `ASSETS` in `sw.js` AND a `<script>`/`<link>` tag.

## Dev gotchas (hard-won, shared with BartendersLedger)

- **Stale caches**: `?nosw` in the URL skips SW registration. The SW precaches with
  `cache:'reload'` requests so it never snapshots the browser's stale HTTP cache.
- **bfcache**: navigating to an already-visited URL can restore the old JS heap without
  re-executing scripts. When testing, use a unique query string (`?fresh=anything`).
- **Progress data**: localStorage key `codexStats` (`ST`): `q{c,w,s}`, `days`, `best`,
  `flags[]`, `srs{ef,iv,n,due}`, `ach[]`, `hist[]`, `notes{}`, `tast{n,c}`. Question identity
  is `missKey(q)` = the question's minted `id` (`c-`/`i-`/`a-`/`m-` + 8 base36 chars), falling
  back to the first 80 chars of the stem only for an object that predates minting. **Question
  text is therefore safe to edit.** Ids are frozen at mint time and never recomputed — mint new
  ones with the additive generator, never regenerate existing ones. All schema changes must be
  additive, and any new store must be registered in `ST_DEFAULTS` (codex8) or reset drops it.
- **Migrating from the old single file**: progress lives per-origin. Use the app's
  Progress Transfer view (export from the old file, import here) — imports merge.
- **Layer discipline**: new features go in a new layer, the next being `codex46.js`, that wraps
  `render`/`decorateHome` like its predecessors. Don't edit earlier layers except for bugs.
- **Adding a level or bank**: append questions to the level's data file, then mint ids for the
  new entries (the generator skips any object that already has one) and confirm in console that
  category names match the level's `groups`, or the drill/dashboard rows silently vanish. Run
  `qidAudit()` afterwards: it reports missing ids, duplicate ids, and stored keys that no longer
  resolve to a question.

## Fonts & icons

Self-hosted woff2 (Cinzel, Cinzel Decorative, EB Garamond; latin + latin-ext) in `fonts/`,
declared at the top of `css/codex.css`. The CSS base mentions Fraunces/Archivo but the
illuminated-theme overrides supersede them — Georgia fallback covers the rest; don't add fonts.

`icons/icon.svg` is the master. Regenerate PNGs with `@resvg/resvg-js`
(scratch script: render 512/192/180 + maskable at 80% on the dark felt).
Gotcha: gradients on zero-width strokes vanish in resvg — use filled rects for straight lines.

## House art direction, 27 September 2026

The owner requested the Outside Of Time artistic identity throughout the Codex.
`js/codex26.js`, after codex25 and before boot, adds a decorative wine-library masthead
around the existing title and navigation. It also exposes only the active flashcard
face to assistive technology and gives Pairing choices explicit selected/answer states.
The original flashcard controls appear above the card so long profiles remain easy to use on phones. Wine-editor fields receive accessible names from their existing captions.
No study records or grading rules change. Keep this layer and the three `css/house*.css`
files identical in the standalone and `OutsideOfTime/codex` copies.

The house styles use forest green, warm gold and parchment, with existing self-hosted
type. The versioned `assets/codex-library-v1.webp` is decorative and precached; actual
wine-map images keep their original on-demand cache. The screen rules are separated
from print. New house art is an intentional exception to the earlier ornament rule
below, following the owner's request. Controls still use words, and wine-colour
teaching swatches must not be recoloured as branding.

## Reviewed teaching atlas, 27 September 2026

The owner requested a deep review and uniform artistic treatment of every teaching map.
`js/data-atlas-v2.js`, `js/atlas-cache.js`, `js/codex31.js` and `css/house-maps.css`
replace the old JPG presentation with seventeen geographic SVG plates and readable guides.
Load the three scripts in that order after codex30 and before boot. Keep these new files,
`maps/atlas-v2/`, `atlas-sources.html`, and both `assets/codex-atlas-*-v2.webp` assets paired
with `codex/` in the current public site checkout. Do not copy whole divergent trees over one another.

Generate geography from `.scripts/atlas-v2/`; sources and limitations are documented in
`maps/README.md`. Outlines, rivers and lakes use Natural Earth; editorial locations are
approximate representative points, never legal appellation polygons. The decorative
atlas-room image and embedded footer vignette are generated art, not geographic evidence.
All 115 mapped study headings remain. Virginia and Texas remain under Beyond this map
on the New York reading page. Original JPGs are retained for rollback but no longer shown
as current lessons. Course-bank IDs, progress, notes, grading and storage schemas are unchanged.

The SVGs remain optional downloads, outside the shell precache. Their cache is
`codexmaps-v2-` plus the encoded installation directory. Saved-state checks use exact URLs;
removal affects only that installation, including its own exact JPG keys in the old shared
cache. A future map revision must change the versioned asset paths/cache contract, not just
overwrite saved atlas-v2 files. Rebuild the bibliography after metadata changes with
`node .scripts/build-atlas-sources.cjs`; it must match the exact sources in the data module.

Verification: `node .scripts/check-atlas-cache.js`, `node .scripts/check-atlas-data.js`,
`node .scripts/check-atlas-ui.js`, and the existing home/syntax gates. The new gates accept
the other installation's root as an argument. Also verify browser layout, focus/zoom and
offline saving. Integrate committed source changes with the current site's
`tools/sync-wing.mjs codex`, manually copy new runtime maps/art/bibliography that the sync
intentionally skips, bump the wing worker and run `tools/check-all.mjs` before a normal
public-repo push. Follow that site's CLAUDE.md. The old private workshop and its staging
script are retired and must not overwrite the current public site; never push its history.

## Shared day and night service

`js/oot-service.js` is copied exactly from the canonical
`WorldTable/static/service/oot-service.js`. Update the canonical controller
first. It shares the device preference `oot.service.v1`, applies
`html[data-service="day"|"night"]`, and exposes `OOT.service.get/set/subscribe`.
`css/service-day.css` supplies the Codex day palette, including controls,
reference accents, results and the atlas viewer. Its screen-only rules keep
art headers dark and leave the actual atlas/wine-colour teaching images alone.
Both files belong in the shell cache.

The atlas helper in codex31 also recognises codex32's unified grape run
through `v32RunCard()`. Its deck indexes are not indexes into `GRAPES`.
Map links appear only after revealing an exactly matched profile; the native
map viewer must leave the card, deck and marks untouched. The atlas UI gate
checks both the legacy and unified card shapes.

## Earlier interface rule: typography, not pictures

The UI carries **no pictorial icons** — no emoji, dingbats, fleurons or emblems. Hierarchy is
made with type, rule and space. This is deliberate; do not reintroduce them.

- Removed in Codex IX: all `.mode .ic` tile icons, `.medal .mic`, `.vplay` discs, service-ritual
  and compendium section icons, country-flag emoji, and every ornamental mark (✦ ⚜ ⚗ ⚑ ⚠ 📍 etc.).
- State that used a glyph now uses a word: bookmark reads **Bookmark / Bookmarked**, the voice
  toggle reads **Voice on / Voice off**, verdicts read **Correct / Incorrect** with no ✓/✗.
- The only non-ASCII marks that remain are typographic or data: `— – ' ' " " … ·`, `→` and `›`
  as directional affordances, `●○` as the grape structure meter, `☐☑` as select-all controls,
  `✓` as the service-checklist tick, and `≈ ≠ ₂ °` inside content.
- Data files still carry `ic`/`flag` fields (INTRO_ATLAS, INTRO_CLASS, INTRO_WINE, SERVICE…).
  They are simply **not rendered** — don't re-add them to the templates.
- Guard when editing: run the sweep that walks every view at every level and reports any
  codepoint above U+2000 outside the keep-set. It caught leftovers three times.

### The one exception: the world maps

`maps/*.jpg` and the World Map tab (codex23) are the only raster images the UI renders, and
they are **content, not chrome** — study material, the same as the question banks and the
producer records, and they replaced ninety eight hand-drawn SVG pins that were the worst thing
in the app to look at.

The rule above is unchanged everywhere else. It forbids pictures used as *ornament or as a
substitute for a word*: an icon standing in for a label, a flag standing in for a country name.
It does not forbid the subject matter itself. If you are reaching for an image to decorate a
control or to save typing a word, the answer is still no.

Practical consequences, all of which have a reason written down in `js/codex23.js`:
the maps are never precached; they live in a cache called `codexmaps-v1`, whose name
deliberately matches neither worker's reap prefix; and the tab hides itself completely when the
folder is empty, so the app ships correctly with no pictures at all.

## Contrast rule (learned the hard way)

Controls rendered **inside `.card`** sit on parchment; controls on a view body sit on the dark
page. The palette tokens are not interchangeable:

- On parchment use `--ink`, `--ink-soft`, `--claret`. On the dark page use `--parch`,
  `--gold-soft`, `--gold`.
- `--gold-soft` on parchment measures ~1.2:1 — invisible. `.notetoggle`, `.watchlink` and
  `.notesaved` shipped that way for several layers before a contrast sweep caught it.
- `.btn.ghost` defaults to the dark-page colours; `.card .btn.ghost` is the parchment variant.
- Verify with the compositing contrast sweep (walks every view, composites alpha layers and
  reads the first gradient stop). A naive `backgroundColor` walk gives ~100 false positives
  because the cards use gradients and the buttons use translucent fills.

## Oral mode gotcha

`S._oral` is intentionally **not** cleared by `finish()` — the results view reads it to frame the
Gauntlet tally. It therefore leaks past the run, so `oralActive()` also requires
`S.mode==='mock'`, and `home()` clears the flag. Without both, the next Master drill opens with
no typing field.

## List grading (codex9.js)

`matchSA` awards full marks on the first accept-hit, so "Name all nine grands crus of
Gevrey-Chambertin" scored 100% for typing "Clos de Bèze" — and under the Advanced clock the
score-optimal move became typing the shortest accepted token, the exact habit that loses marks
on the real paper. codex9 grades enumerations per item.

- **Detection is precision-first and data-derived**: the stem must state a count
  (`listParseNeed`) *and* the model answer must parse into at least that many discrete items
  (`listParseItems`). Anything else falls through to `matchSA` untouched. Currently 78 questions
  qualify (35 certified, 27 advanced, 16 master); Intro is all multiple choice so none.
- A question may declare the shape outright: `{list:1, items:[...], need:n}` — prefer this when
  authoring new enumerations rather than relying on the parser.
- **Grading splits the candidate's text on delimiters first.** `norm()` strips punctuation, so
  "Chambertin, Clos de Bèze" would otherwise read as the single cru Chambertin-Clos de Bèze.
  Two passes: exact matches claim their entry first, loose containment second, each typed entry
  spent only once.
- `spec` is cached on the question as a non-enumerable `_ls` so it never reaches the export.
- **Regression bar**: the author's own `ans` must score full marks on every detected question.
  The offline harness in the scratchpad checks this — it was 80/80. Re-run it after editing any
  `ans` field in a detected question.
- Rejected by design: compound asks ("name three X **and one** Y"), answers containing a colon
  (definitions), items over 40 chars or 6 words, and any stem whose count exceeds the item count
  (that combination is a content bug, not a list — it surfaced one, since fixed).
