# List drills: the answer file

Built by `.scripts/drills/build-list-drills.cjs` into `js/data-list-drills.js` from the list read on the pack's `readOn` date. Current rows only. `--check` exits 1 when the file is stale.

## Cards

| Deck | Cards | Of which |
|---|---|---|
| burgundy | 627 | grand cru 292, village 254, regional 74, premier cru 7 |
| bordeaux | 209 | classified rows on the 1855 red, 1855 Sauternes and Barsac, Saint-Émilion 2022 premiers and Graves 1959 rosters |
| germany | 66 | a Prädikat, a dry term, or both |

## Left out

Burgundy, 472 of the rows on Burgundy pages:

- 376 sit on a premier cru page and do not print the rank in the name. The brief counts a premier cru only where the name prints it. If the page heading is to count, set `PAGE_PRINTS_PREMIER = true` in the build and run it again. This is the one decision to take.
- 46 on a page of several villages, 9 on the Mâconnais page, 27 Beaujolais.
- 8 Côte de Nuits-Villages on the Bourgogne page, 2 Petit Chablis, 1 Clos des Ormes (may be a premier cru, not settled).
- 3 more on village pages: Hubert Lamy "Derriere Chez Edouard" (a Saint-Aubin premier cru), Dubreuil-Fontaine "Clos Berthet" (a Pernand-Vergelesses premier cru), Kalin "Les Pierre Blanches" (may be Côte de Beaune, not Beaune).
- Not counted above: up to 24 rows on half-bottle, large format and glass pages name a Burgundy wine, but the page gives no village.

Bordeaux:

- 84 on none of the rosters used (second wines, Pomerol, Cru Bourgeois, Saint-Émilion Grand Cru Classé, which was not in scope, and others). This does not say they are unclassified in every sense.
- Haut-Brion and Pape Clément white are among them: the cited Graves rosters give both for red only.
- 22 mismatches, below.

Germany: 16 print no Prädikat or dry term, 2 print Feinherb only. Austrian rows are outside the deck.

## Mismatches (not drilled)

- Cantenac-Brown 2004, 2018, 2022: the list prints 4ème Cru Classé; both sources give third growth.
- Cheval Blanc, 11 rows (1990 to 2020): the list prints Premier Grand Cru Classé A; the 2022 edition does not list it.
- Le Petit Cheval Blanc 2012: prints the same rank; it is not on the roster.
- Figeac, 7 rows: the list prints B; the 2022 edition gives A.
- Palmer "Historical XIX Century Wine" 2020: a named wine, not settled as the classified one.

## Unknown forms

None. Every rank and style form on the Burgundy, Bordeaux and German rows is in `corrections.json`.

## Village cards with a named climat

These are drilled as village. On 26 December 2026 they were compared with the premier cru and village climat lists on the French Wikipedia appellation pages (for Pernand-Vergelesses, with the list of its eight premiers crus from a web search). None was found among the premiers crus; several are in neither list, and Chablis and Pernand-Vergelesses rest on the absence of the name from the premier cru list.
- Alice et Olivier DeMoor "Bel Air et Clardy" (Chablis)
- Alice et Olivier de Moor "L'Humeur du Temps" (Chablis)
- Château de Béru "Clos de Beru Monopole" (Chablis)
- Château de Béru "Montserre" (Chablis)
- Patrick Piuze "La Butte 'O'" (Chablis)
- Domaine du Château de Chorey "Les Combottes" (Pernand-Vergelesses)
- Delarche "Les Combettes" (Pernand-Vergelesses)
- Jean Jacques Girard "Les Belles Filles" (Pernand-Vergelesses)
- Domaine Henri Gilles Buisson "La Perriere" (Saint-Romain)
- Domaine Vincent Girardin "Sous le Château" (Saint-Romain)
- Bernard Bonin "Clos du Cromin" (Meursault)
- Bernard Bonin "La Rencontre" (Meursault)
- Bernard Bonin "Les Tillets" (Meursault)
- Bitouzet-Prieur "Les Corbins" (Meursault)
- Domaine des Comtes Lafon "Clos de la Baronne" (Meursault)
- Domaine Coche-Dury "Les Rougeots" (Meursault)
- Domaine Génot-Boulanger "Clos du Cromin" (Meursault)
- Domaine Roulot "Les Luchets" (Meursault)
- Jean- Marie Bouzereau "Les Narvaux" (Meursault)
- Raymond Dupont-Fahn "Les Tillets" (Meursault)
- Xavier Monnot "Le Limozin" (Meursault)
- Domaine Hubert Lamy "La Princée" (Saint-Aubin)
- Domaine Marc Colin "Les Enseignères" (Puligny-Montrachet)
- François Carillon "Les Enseignères" (Puligny-Montrachet)
- Domaine Morey-Coffinet "Les Houillères" (Chassagne-Montrachet)
- Domaine Paul Pillot "Les Mazures" (Chassagne-Montrachet)
- Camille Giroud "Les Longeroies" (Marsannay)
- Charles Audoin "Les Favières" (Marsannay)
- Domaine Collotte "Les Champsalomon" (Marsannay)
- Albert Bichot "Les Murots" (Gevrey-Chambertin)
- Domaine Denis Mortet "Mes Cinq Terroirs" (Gevrey-Chambertin)
- Gerard Raphet "Champs Chenys" (Gevrey-Chambertin)
- Jerome Galeyrand "En Billard" (Gevrey-Chambertin)
- Frederic Magnien "Les Herbuottes" (Morey-Saint-Denis)
- Hubert Lignier "Trilogie" (Morey-Saint-Denis)
- Gérard Raphet "Les Bussières" (Chambolle-Musigny)
- Bruno Clavelier "Combe Brûlée" (Vosne-Romanée)
- Bruno Clavelier "Les Hautes Maizières" (Vosne-Romanée)
- Bruno Clavelier "Les Hautes Maizieres" (Vosne-Romanée)
- Domaine Mugneret-Gibourg "La Colombière" (Vosne-Romanée)
- Domaine Daniel Rion & Fils "Les Lavières" (Nuits-Saint-Georges)
- Domaine Faiveley "Les Montroziers" (Nuits-Saint-Georges)
- Domaine Jean Grivot "Les Charmois" (Nuits-Saint-Georges)
- Domaine Mongeard-Mugneret "Les Plateaux" (Nuits-Saint-Georges)
- Domaine Ramonet "Les Belles Filles" (Pernand-Vergelesses)
- Domaine du Pavillon "Les Grands Picotins" (Savigny-lès-Beaune)
- Albert Bichot "Clos de l'Ermitage" (Beaune)
- Kalin "Les Pierre Blanches" (Beaune)
- Domaine de Courcel "Les Vaumuriens" (Pommard)
- Dugat-Py "La Levrière" Très Vieilles Vignes (Pommard)
- Dugat-Py "Les Vaumuriens Hauts" Très Vieilles Vignes (Pommard)
- Lequin-Colin "Les Noizons" (Pommard)
- Albert Ponnelle "Les Grands Poisots" (Volnay)
- Domaine Roblet-Monnot "Saint-Francois" (Volnay)
- Jean Noël Gagnard "L'Estimée" (Chassagne-Montrachet)
- Domaine Hubert Lamy "Clos des Hates" (Santenay)
- A. et P. de Villaine "Les Montots" (Mercurey)
- Domaine Faiveley "Domaine de la Framboisere" (Mercurey)
