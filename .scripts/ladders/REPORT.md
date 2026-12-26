# The ladders

Built by `.scripts/ladders/build-ladders.cjs` into `js/data-ladders.js` from `INTRO_CLASS`, `INTRO_CLASS_TRAPQ`, the list read on the pack's `readOn` date and the drills' answer file. `--check` exits 1 when the file is stale. Sources: `reference.json` here and in `../drills/`, read 2026-12-26. Current rows only.

## The ladders, and why

21 ladders: each is a pyramid or named system in `INTRO_CLASS` that the brief names, with France's origin tiers added.
1855 Médoc reds; 1855 Sauternes and Barsac; Saint-Émilion; Burgundy; Champagne; French origin; German Prädikat; VDP; Italy; Spain origin; Spain red ageing; Port ruby; Port tawny; Austria pyramid; DAC; Wachau; United States; Australia; South Africa; Argentina; Chile.

Left out: New Zealand (two rungs), Beaujolais, Chianti Classico tiers, Madeira, the German quality pyramid above Prädikat, Cru Bourgeois, Graves (one tier), Cava.

Rungs run top first. `basis` says what the order is by. An `aside` rung (Eiswein, Crusted) is shown but is not in the order card.

## Cards

21 order cards (`lad-o-`) and 1219 row cards (`lad-r-`). A row card's front is name, vintage and list page (`section`): all three are needed. A front that would sit on two rungs of one ladder is not dealt (none at present). On some pages the heading gives the rung away (Burgundy grand cru pages, Barolo).

## Rows per rung

| Ladder | Rungs, top first |
|---|---|
| 1855 Médoc | 71, 49, 31, 3, 24 |
| 1855 Sauternes and Barsac | 6, 3, 0 |
| Saint-Émilion | A 1, B 9, Grand Cru Classé 0, Grand Cru 1 |
| Burgundy | 292, 7, 254, 74 |
| Champagne | Grand Cru 36, Premier Cru 25 |
| French origin | AOC 0, IGP 0, Vin de France 7 |
| Prädikat | TBA 0, BA 0, Auslese 11, Spätlese 11, Kabinett 17 (Eiswein 0) |
| VDP | Grosse Lage 12, the rest 0 |
| Italy | DOCG 148, DOC 9, IGT 30, Vino 0 |
| Spain | DOCa 25, DO 42, VC 0, VdlT 0, Vino 0 |
| Spain ageing | Gran Reserva 10, Reserva 4, Crianza 1, Joven 0 |
| Port ruby | Vintage 4, LBV 2, Reserve 0, Ruby 0 (Crusted 0) |
| Port tawny | Colheita 2, the rest 0 |
| Austria | Prädikatswein 1, the rest 0 |
| DAC | Riedenwein 5, Ortswein 0, Gebietswein 0 |
| Wachau | Smaragd 4, Federspiel 1, Steinfeder 0 |
| United States | AVA 283 (no cards), County 0, American 0 |
| Australia, South Africa, Argentina, Chile | 0 |

## Why rungs have no rows

- AOC and IGP, Vino, VdlT, VC, Joven and the plain categories are rarely or never printed; absence of a term is not read as a rung.
- AVA rows are the Napa Valley pages, where the heading names the AVA. No card is dealt on them. Other American pages and the other New World countries are not settled: a heading or grape does not give the rung.
- Saint-Émilion: the four rows printing Grand Cru Classé (L'Arrosée, Tertre de la Mouleyre, Les Cadrans de Lassegue, Tertre Roteboeuf) are not on the 2022 roster of 71 and are left out. Cheval Blanc and Figeac rows are left out as in the drills (the list's rank disagrees with 2022).
- Burgundy premier cru: only where the name prints it (the drills' rule).
- Italy: vintages before the DOCG (before 1981 for Barolo, Barbaresco and Brunello; before 2010 for Amarone) are left out. San Gimignano Toscana Rosso rows may be DOC or IGT and are left out, as is Irpinia Campi Taurasini.
- Spain: Rioja before 1991 and Priorat before 2009 are not counted as DOCa. Castilla y León rows are left out. Toro rows do not print the DO.
- Port: a bare house and year (Dow's 1985, Graham's 1948 and the like), Quinta de Vargellas and Niepoort Garrafeira print no category.
- Austria: DAC rows are not put on the Qualitätswein rung, as no page read here states that rule plainly.

## Traps

Attached: 0 Champagne; 1 Saint-Émilion; 3 Burgundy; 4 the 1855; 10 Italy; 11 and 13 Spain ageing; 12 Spain; 15 tawny; 17 ruby; 19 Prädikat; 20 VDP; 21 Austria; 22 Wachau; 26 United States; 30 South Africa.

Unattached, listed under their country in `unattached`: France 2 (Pomerol), 5 (dosage); Italy 6, 7 (grapes), 8 (Gran Selezione), 9 (black rooster); Spain 14 (Cava); Portugal 16 (Madeira); Germany 18 (Grosslage); Austria 23; United States 24, 25; Australia 27, 28; South Africa 29; Chile 31, 32; Argentina 33.

`trap-keys.json` holds the question keys; the build stops if the questions change.

## `INTRO_CLASS` against the sources (nothing edited)

- Germany pyramid: Eiswein is written between BA and TBA. Wikipedia (German wine classification): Eiswein must reach at least the must weight of BA; it lists it after TBA. It is set aside here.
- Austria pyramid: the same placing. Wikipedia (Austrian wine) gives Eiswein the same minimum as BA.
- Spain systems: Vino de Pago "sits at the very top". The same entry's framework calls it separate, and Wikipedia (Spanish wine) lists it after DO.
- Saint-Émilion: "then B". The 2022 edition calls the second rank Premier Grand Cru Classé, without B.
- Port ruby: Crusted is written between LBV and Vintage. The IVDP's ascending list (Ruby, Reserve, LBV, Vintage) does not include it.
- Port tawny: the IVDP lists the four styles in the Codex's order but, unlike the ruby list, the page did not call it ascending. Treat that order card as the listed order, not a rank.
- Port ruby: the Vintage line's opening words use a word the house rules bar, so the rung quotes only the rest of the sentence.

## Sources to weigh

Several rung sources are Wikipedia. The pages for Champagne, the United States, Australia, South Africa, Argentina, Chile, French origin, DAC, Wachau DAC, Decanter and the two Spanish ageing pages were seen as search results, not opened in full.
