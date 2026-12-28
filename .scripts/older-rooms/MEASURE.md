# Older rooms: the measure (codex90)

Measured read only on 28 December 2026 by `node .scripts/older-rooms/measure.cjs`, the tree at codex90 before the
layer, at 390 by 844 with service workers blocked. The rule: a row's facts are its words of four letters or more (a
short stop list aside); a row repeats a newer room when the newer room's drawn text, or the newer record, holds at
least three quarters of them. A room folds only when every row repeats. A row under that line is read by hand and
named below. A table still read by live code stays loaded, whatever else is decided.

## What folds

### The Terroir Atlas (TERROIR in js/reference.js, 61 rows in 9 countries)

* Drawn at `#/v/terroir` by reference.js's `refView`, wrapped by codex39 (a Read in depth door on every row).
* Doors to it today: none on a main menu, the Atlas root, the Library or Home (the Library's registry row went with
  codex53 and codex55; core's first home, `#m-terroir`, draws only if codex25 never loads). One contextual door
  remains: the wine card's Terroir Atlas button (codex28), which stays, since the card draws the rows itself.
* Find does not find the room today.
* Its newer home: the Wine Atlas. Every one of the 61 rows has a region page (codex39, `ix.terroir`), and the map
  sheets' guides (codex31, through `mapRegions` and MAP_REGION_TERROIR) draw the row's own climate for 53 rows and
  its own note for 57, word for word.
* Overlap by count: 61 of 61 rows repeat. The lowest cover is 0.83 (Eden and Clare Valleys: "rocky" and
  "pioneers" are not drawn elsewhere as words; the region page has the slate, the Riesling and the screwcap
  closure); Mendoza and Uco Valley is 0.94 ("flecked"). Every other row is 1.0.
* Live readers of TERROIR: codex28 (a wine card's terroir lines), data-maps.js (`mapTerroirRow`, the sheets'
  climate and notes), codex22 and codex25 (counts), codex2 (the Encyclopedia's search), codex39 (the join). It
  stays loaded, whole.
* Decision: folds. The room keeps its address and opens whole, with the older room line at its top.

### The old Producer Codex (PRODUCERS in js/reference.js, 75 rows in 10 groups)

* Drawn by reference.js's own `prodView`, which codex16 rebound: `#/v/producers` has drawn codex16's corpus since,
  so the 75 rows have had no room of their own. They reach the reader only inside the Encyclopedia's search (codex2,
  "Producer Codex") and as legacy rows of the corpus where WINE_PRODUCERS lacks the name.
* Doors to it today: none. Its old address is the Producers room's now.
* Its newer home: The Producers (`#/v/producers`, 748 records). 75 of 75 rows are matched by name to a record in
  WINE_PRODUCERS (codex16's own rule), so the corpus pushes no legacy row (0 of 748).
* Overlap by count: 73 of 75 rows have three quarters or more of their words in the matched record. Read by hand:
  * Vega Sicilia (0.64): "Tempranillo", "aged", "years", "eternal" are missing as words; the record holds the
    grape under its Ribera name, Tinto Fino, and "held around a decade before release". The facts repeat.
  * Weingut Keller (0.63): "myth", "level", "scarcity" are missing; "myth-level scarcity" is a judgement, not a
    fact. The facts repeat.
* Live readers of PRODUCERS: codex16 (`prodCorpus`, the legacy rule), codex2 (the Encyclopedia's search). It stays
  loaded, whole.
* Decision: folds. Since it has no address of its own, it opens whole at `#/v/oldproducers`, drawn by reference.js's
  own `prodView` (codex16's `_v16ProdView`), unchanged.

## What stays, and why

### `#/practise`

* The address opens the Flashcards root, titled Practise (`S.view` flashcards); it is the same room as
  `#/flashcards`, reached from More's Practise row. It is not a second room.
* Of its 70 doors, 4 are also on another main room (the Atlas root, Grapes, Brennan's, CMS, the Library, Home, More,
  Quizzes) and 66 are nowhere else: every region deck, the service deck, the Court's 43 decks, the technique cards.
* Decision: stays where it is. It holds doors nowhere else.

### The map tables (js/data-maps.js)

| Table | Rows | Against the newer atlas | Live readers |
| --- | --- | --- | --- |
| MAP_OWN_REGIONS | 19 (Hungary 9, Greece 10) | 19 of 19 have a region page and a field map (FIELD_ATLAS, 146 maps) | `mapRegions`, the Hungary and Greece sheets |
| MAP_REGION_TERROIR | 52 names | the join that draws TERROIR's climate and notes on the sheets | `mapRegions`, codex28 |
| MAP_REGION_SEC | 21 names | the drill section a sheet's region offers | `mapRegions`, codex28 |
| MAP_ORPHANS | 2 | Virginia and Texas, said under New York | `mapRegions` |
| MAP_SHEETS, MAP_GROUPS | 17, 3 | the sheets themselves | codex23, codex31, codex39, codex55, atlas-cache.js |

`mapRegions` draws 117 region rows in the sheets' guides (codex31), the room that holds the owner's drawn maps,
which no other room shows. Every table is read by live code, so every one stays loaded and unchanged, and the
sheet room stays where it is: its pictures are held nowhere else. MAP_OWN_REGIONS repeats the atlas row for row,
but it is the only source of those 19 rows in the sheets' guides; it is kept.

## Founding facts against the published prints

FOUNDING (js/data-founding.js) holds 202 producers by join key, all 202 in CODEX_JOIN. A published print agrees when
it is the typed year alone, or the year and ", by" the typed founder; then the typed line replaces it. A print whose
first year is the typed year but which says more stays, beside the typed line. A print whose year differs, or whose
year the typed record leaves empty, stays, and the typed line is drawn without a year.

* The house producer page (codex38, 194 producers): 45 replaced; 57 print more and stay; 69 print nothing; 5 print
  no year; 1 disagrees; 17 print a year the typed record leaves empty.
* The flagship page (codex58, 82 joined): 50 replaced; 29 print nothing; 3 print a year the typed record leaves
  empty.

### The differences, for the owner

The year differs:

* Weinbach: the house prints "1612, when Capuchin friars walled the Clos des Capucins; the present family estate
  from 1898"; the typed year is 1898.

The print has a year and the typed record leaves it empty (left empty because records or sources differ, or the
year is not a founding):

* House page: Robert and Damien Martin ("1982, by Robert Martin"), Tempier ("Taken on ... in 1936"), Esclans
  ("Bought in 2006 ..."), Minuty ("Bought ... in 1936"), Jean-Paul and Benoît Droin ("since at least 1620"),
  Vincent Dauvissat ("1931 ... (one source says the 1920s)"), JM Sélèque ("1965 ... first bottles in 1969"),
  Jacques Selosse ("1949"), Veuve Fourny ("since 1856; Champagne since 1930"), Dom Pérignon ("First vintage 1921"),
  Salon ("First vintage 1905"), San Guido ("1940s; 1968 vintage"), Masseto ("First vintage 1986"), Opus One ("1979,
  the first vintage"), Pommery ("1858 ...; one source gives 1836"), Baumard ("1955"), Leflaive ("from 1717 ... from
  about 1920").
* Flagship page: Marcel Lapierre (1909), Weinlaubenhof Kracher (1959), Opus One (1979).

One house print carries a selling word ("Bought in 2006 to make great rosé", Esclans); it is the house pack's, made
in WorldTable, and is listed here rather than changed.
