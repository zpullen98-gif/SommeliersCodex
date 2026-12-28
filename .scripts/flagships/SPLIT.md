# The split of js/data-flagships.js (codex89, Weight)

Measured on 28 December 2026 from master at 223bd40: every published reader of FLAGSHIPS
(js/ and .scripts/), and the fields each touches with no flagship page open.

| Reader | Where it draws | Fields |
|---|---|---|
| codex58 v58Groups, v58Roster, v58Rec | every view, the counts | id, group |
| codex58 v58HouseRow, v58WineLine (root, rows) | the tab's root list | id, producer, wine.name, wine.appellation |
| codex58 v58FiveHtml | the region page (Five producers) | producer |
| codex58 v58ProfileDoor, v58OfProducer | the library producer page | id, producerId, wine.name |
| codex58 v58HouseWines, v58IsHouse | a house page, codex64's door index | producer, producerId |
| codex58 v58CardBook, v58DueCards | decks, the due counts (codex62, codex73), the study rows | cards, producer, group, id |
| codex58 v58QBook, v58QById | drills, qidAudit, findByKey, srsRecord (the engine, any screen) | questions, group, id |
| codex58 views accept, name, parent | the address, the title, Back | id, producer, group |
| codex59 v59Flagship, V58_SECS.champagne | the Champagne room and its door | id, key |
| codex67 v67Lines | Also in the Codex, the Producers index | producer, wine.name |
| codex69 v69 join rows | the producer join | producer, producerId |
| codex76 v76Poured | the served cards of a house | id, producer |
| .scripts/build-join.cjs | js/data-join.js | producer, producerId, region, place |
| .scripts/build-find-facets.cjs | js/data-find-facets.js | none: it reads the list, not FLAGSHIPS |

Kept at boot, so: id, key, group, region, producer, producerId, place, wine.name,
wine.appellation, cards, questions. Cards and questions are long, but the due counts,
the decks, the drills and the engine's question reads take them at once, outside any
flagship page, so they stay (about 880 KB of the boot file). Region is small and read by
the join; place by the join and the page's heading.

Long, in js/flagships/<group>.js: say, founded, wine (classification, colour, grapes,
sites, making, glass, ageing, serve, label), table, story, others, traps, sources. They are
drawn only by v58PageHtml (a house's page) and v58GroupHtml (a group's page, which shows
the table line and the year), and codex89 asks for the group before either is drawn.

Bytes: the whole file 4,001,446; the boot file 1,122,118; the 137 group files 2,969,598.
