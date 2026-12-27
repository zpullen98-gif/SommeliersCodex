# Twin facts: what was left out

`facts.json` holds 50 facts confirmed by reading both questions. `candidates.cjs` prints the
guest seeds and 150 similarity pairs. A pair outside `facts.json` is not held back.

## The tw prefix

The only other use of `tw-` under js/ is the producer slug `tw-wines` (data-join.js,
data-flagships.js). No fact takes that id.

## Read and refused: not the same fact

- gq-h58n672t and e-vpv4dr5h: the seam Sancerre shares with Chablis, against the soil behind the name terres blanches.
- gq-6n4brhyw and e-o09dhftj: the origin of the name Nebbiolo, against the local word for fog.
- gq-ol6ssijp's second twin, e-fawgcpjn: the grape of Vouvray Moelleux, not the label word.
- gq-6ecb5ot5 and e-5d1isaa8: the first grape of Rueda, against the second.
- gq-j675l9pb and e-mrbupze4: the name Eszencia, against its minimum sugar.
- gq-iitw2j3r and e-lb7d0k3x: Dolce on Lambrusco, against Dolce on Marsala.
- i-7yb4h1v3 (nigori): asks the filtration, not what the guest sees.
- The share laws (75, 85 and 100 per cent): each country or state is its own fact.
- The Court's climate categories and soils per region: same answer, different regions.
- Pinot Noir for rosé Crémant, red Burgundy, Oregon, New Zealand and Champagne: different facts.
- i-yr0z1h1y and a-m2eyvmf2: Les Clos as most structured, against Les Clos as largest.
- i-o043zimp and c-lib50odg: Quarts de Chaume against Chaume.
- i-xu5rcg8m and the Rioja Reserva pair: Gran Reserva, not Reserva.
- r-phm2m3t0 and e-ri0u67ll: Vino de Pago and DO Pago wording differs; left unsettled.
- Bolgheri, Franciacorta, Txakoli, Santorini and Federspiel neighbours that ask a different detail of the same subject.

## Same fact, left for a later batch (the set is held at 50)

- Guest and CMS twins: decanting young Bordeaux (e-erod1ba4), Provence rosé and bouillabaisse, Barbera d'Asti,
  Lambrusco Dolce, Rías Baixas mussels, Verdejo (guest side only), Priorat lamb, Txakoli prickle, trout and Trocken,
  asparagus and Grüner, Wachau Federspiel, mango salsa, Willamette squash, icewine foie gras, sweet wine pour,
  Madeira once opened, weizen glass, yamahai, mezcal Blanco, the toast for 80, Taurasi decanting.
- Cross bank pairs: Hanepoot, Strohwein, Rutherglen Rare, Vin Santo, Pedro Ximénez, solera, Sherry towns,
  Brettanomyces, loess, Sauternes Sémillon, Barsac, Oechsle, Paul Sauer, Eroica, Hill of Grace, L'Ermita,
  Puget Sound, Maldonado, Sassicaia, Bikavér, Vidal icewine, Autolysis, Corton villages, the pipe,
  Santorini kouloura, Alicante Bouschet, Cérons, Lemberger, and the rest of the printed pairs.

## Method limit

The similarity pass only meets two questions whose answers share words, so a fact asked
forwards in one bank and backwards in another is found only if a guest seed names it.
