/* The four Champagne districts (codex87): built by .scripts/champagne-districts/build-districts.cjs from districts.json, never edited by hand.
   houses are keys of CHAMPAGNE_HOUSES; rows and elsewhere count the current rows of the wine list read on 2026-11-28,
   by village where it is settled, else under elsewhere. */
var CHAMPAGNE_DISTRICTS = {
 "readOn": "2026-11-28",
 "districts": [
  {
   "id": "chd-montagne-de-reims",
   "key": "montagne-de-reims",
   "name": "Montagne de Reims",
   "villages": [
    {
     "name": "Reims",
     "grandCru": false
    },
    {
     "name": "Verzenay",
     "grandCru": true
    },
    {
     "name": "Verzy",
     "grandCru": true
    },
    {
     "name": "Bouzy",
     "grandCru": true
    },
    {
     "name": "Ambonnay",
     "grandCru": true
    },
    {
     "name": "Mailly-Champagne",
     "grandCru": true
    },
    {
     "name": "Sillery",
     "grandCru": true
    },
    {
     "name": "Beaumont-sur-Vesle",
     "grandCru": true
    },
    {
     "name": "Puisieulx",
     "grandCru": true
    },
    {
     "name": "Louvois",
     "grandCru": true
    },
    {
     "name": "Chigny-les-Roses",
     "grandCru": false
    },
    {
     "name": "Rilly-la-Montagne",
     "grandCru": false
    }
   ],
   "soils": "Chalk matters here as across much of Champagne: it drains and stores water, and under Reims it holds the crayères cellars.",
   "slope": "A wooded plateau south of Reims, with vines on flanks that face north, east and south.",
   "grape": {
    "name": "Pinot Noir",
    "text": "Pinot Noir leads, for the structure and body of a blend, on north facing Verzenay as on south facing Bouzy."
   },
   "style": "Pinot Noir here brings body, red fruit and structure to the glass.",
   "houses": [
    {
     "key": "henriot",
     "house": "Henriot",
     "village": "Reims"
    },
    {
     "key": "krug",
     "house": "Krug",
     "village": "Reims"
    },
    {
     "key": "louis-roederer",
     "house": "Louis Roederer",
     "village": "Reims"
    },
    {
     "key": "piper-heidsieck",
     "house": "Piper-Heidsieck",
     "village": "Reims"
    },
    {
     "key": "ruinart",
     "house": "Ruinart",
     "village": "Reims"
    },
    {
     "key": "taittinger",
     "house": "Taittinger",
     "village": "Reims"
    },
    {
     "key": "veuve-clicquot",
     "house": "Veuve Clicquot",
     "village": "Reims"
    },
    {
     "key": "charles-heidsieck",
     "house": "Charles Heidsieck",
     "village": "Reims"
    },
    {
     "key": "rare",
     "house": "Rare",
     "village": "Reims"
    },
    {
     "key": "armand-de-brignac",
     "house": "Armand de Brignac",
     "village": "Chigny-les-Roses"
    },
    {
     "key": "benoit-lahaye",
     "house": "Benoît Lahaye",
     "village": "Bouzy"
    }
   ],
   "rows": [
    {
     "village": "Reims",
     "producers": [
      {
       "key": "charles-heidsieck",
       "name": "Charles Heidsieck",
       "rows": 15
      },
      {
       "key": "rare-champagne",
       "name": "Rare Champagne",
       "rows": 13
      },
      {
       "key": "henriot",
       "name": "Henriot",
       "rows": 12
      },
      {
       "key": "krug",
       "name": "Krug",
       "rows": 9
      },
      {
       "key": "piper-heidsieck",
       "name": "Piper-Heidsieck",
       "rows": 9
      },
      {
       "key": "taittinger",
       "name": "Taittinger",
       "rows": 9
      },
      {
       "key": "louis-roederer",
       "name": "Louis Roederer",
       "rows": 6
      },
      {
       "key": "veuve-clicquot",
       "name": "Veuve Clicquot",
       "rows": 5
      },
      {
       "key": "ruinart",
       "name": "Ruinart",
       "rows": 4
      }
     ]
    },
    {
     "village": "Bouzy",
     "producers": [
      {
       "key": "benoit-lahaye",
       "name": "Benoît Lahaye",
       "rows": 9
      },
      {
       "key": "paul-bara",
       "name": "Paul Bara",
       "rows": 3
      },
      {
       "key": "pierre-paillard",
       "name": "Pierre Paillard",
       "rows": 2
      },
      {
       "key": "barnaut",
       "name": "Barnaut",
       "rows": 1
      }
     ]
    },
    {
     "village": "Ambonnay",
     "producers": [
      {
       "key": "egly-ouriet",
       "name": "Egly-Ouriet",
       "rows": 6
      },
      {
       "key": "eric-rodez",
       "name": "Eric Rodez",
       "rows": 2
      },
      {
       "key": "marie-noelle-ledru",
       "name": "Marie-Noëlle Ledru",
       "rows": 1
      }
     ]
    },
    {
     "village": "Louvois",
     "producers": [
      {
       "key": "guy-mea",
       "name": "Guy Méa",
       "rows": 1
      }
     ]
    },
    {
     "village": "Chigny-les-Roses",
     "producers": [
      {
       "key": "j-dumangin",
       "name": "J. Dumangin & Fils",
       "rows": 2
      },
      {
       "key": "j-lassalle",
       "name": "J. Lassalle",
       "rows": 2
      },
      {
       "key": "armand-de-brignac",
       "name": "Armand de Brignac",
       "rows": 1
      }
     ]
    }
   ],
   "elsewhere": [
    {
     "key": "david-leclapart",
     "name": "David Leclapart",
     "rows": 2
    },
    {
     "key": "aubry",
     "name": "Aubry",
     "rows": 1
    },
    {
     "key": "hure-freres",
     "name": "Huré Frères",
     "rows": 1
    },
    {
     "key": "lelarge-pugeot",
     "name": "Lelarge-Pugeot",
     "rows": 1
    },
    {
     "key": "ployez-jacquemart",
     "name": "Ployez-Jacquemart",
     "rows": 1
    }
   ],
   "total": 118
  },
  {
   "id": "chd-vallee-de-la-marne",
   "key": "vallee-de-la-marne",
   "name": "Vallée de la Marne",
   "villages": [
    {
     "name": "Épernay",
     "grandCru": false
    },
    {
     "name": "Aÿ",
     "grandCru": true
    },
    {
     "name": "Mareuil-sur-Aÿ",
     "grandCru": false
    },
    {
     "name": "Tours-sur-Marne",
     "grandCru": true
    },
    {
     "name": "Hautvillers",
     "grandCru": false
    },
    {
     "name": "Dizy",
     "grandCru": false
    },
    {
     "name": "Cumières",
     "grandCru": false
    },
    {
     "name": "Tauxières",
     "grandCru": false
    },
    {
     "name": "Pierry",
     "grandCru": false
    },
    {
     "name": "Romery",
     "grandCru": false
    }
   ],
   "soils": "Clay, marl and sandy ground.",
   "slope": "A river valley west of Épernay, with vines on both banks of the Marne; the river tempers the frost prone slopes.",
   "grape": {
    "name": "Meunier",
    "text": "Meunier, which buds late and helps in frost prone sites, is prominent in the west; the eastern valley around Aÿ is strongly associated with Pinot Noir."
   },
   "style": "Meunier often adds fruit and roundness; around Aÿ, Pinot Noir adds body and structure.",
   "houses": [
    {
     "key": "ayala",
     "house": "Ayala",
     "village": "Aÿ"
    },
    {
     "key": "bollinger",
     "house": "Bollinger",
     "village": "Aÿ"
    },
    {
     "key": "deutz",
     "house": "Deutz",
     "village": "Aÿ"
    },
    {
     "key": "billecart-salmon",
     "house": "Billecart-Salmon",
     "village": "Mareuil-sur-Aÿ"
    },
    {
     "key": "philipponnat",
     "house": "Philipponnat",
     "village": "Mareuil-sur-Aÿ"
    },
    {
     "key": "gosset",
     "house": "Gosset",
     "village": "Épernay"
    },
    {
     "key": "moet-chandon",
     "house": "Moët & Chandon",
     "village": "Épernay"
    },
    {
     "key": "perrier-jouet",
     "house": "Perrier-Jouët",
     "village": "Épernay"
    },
    {
     "key": "pol-roger",
     "house": "Pol Roger",
     "village": "Épernay"
    },
    {
     "key": "laurent-perrier",
     "house": "Laurent-Perrier",
     "village": "Tours-sur-Marne"
    }
   ],
   "rows": [
    {
     "village": "Épernay",
     "producers": [
      {
       "key": "gosset",
       "name": "Gosset",
       "rows": 8
      },
      {
       "key": "perrier-jouet",
       "name": "Perrier-Jouët",
       "rows": 5
      },
      {
       "key": "leclerc-briant",
       "name": "Leclerc Briant",
       "rows": 4
      },
      {
       "key": "pol-roger",
       "name": "Pol Roger",
       "rows": 4
      },
      {
       "key": "moet-chandon",
       "name": "Moët & Chandon",
       "rows": 3
      },
      {
       "key": "charles-mignon",
       "name": "Charles Mignon",
       "rows": 2
      },
      {
       "key": "dom-perignon",
       "name": "Dom Pérignon",
       "rows": 2
      }
     ]
    },
    {
     "village": "Aÿ",
     "producers": [
      {
       "key": "bollinger",
       "name": "Bollinger",
       "rows": 23
      },
      {
       "key": "henri-giraud",
       "name": "Henri Giraud",
       "rows": 4
      },
      {
       "key": "lallier",
       "name": "Lallier",
       "rows": 2
      },
      {
       "key": "ayala",
       "name": "Ayala",
       "rows": 1
      },
      {
       "key": "deutz",
       "name": "Deutz",
       "rows": 1
      }
     ]
    },
    {
     "village": "Mareuil-sur-Aÿ",
     "producers": [
      {
       "key": "billecart-salmon",
       "name": "Billecart-Salmon",
       "rows": 21
      },
      {
       "key": "philipponnat",
       "name": "Philipponnat",
       "rows": 6
      },
      {
       "key": "marc-hebrart",
       "name": "Marc Hébrart",
       "rows": 3
      }
     ]
    },
    {
     "village": "Tours-sur-Marne",
     "producers": [
      {
       "key": "laurent-perrier",
       "name": "Laurent-Perrier",
       "rows": 8
      }
     ]
    },
    {
     "village": "Dizy",
     "producers": [
      {
       "key": "gaston-chiquet",
       "name": "Gaston Chiquet",
       "rows": 2
      }
     ]
    },
    {
     "village": "Pierry",
     "producers": [
      {
       "key": "jm-seleque",
       "name": "JM Sélèque",
       "rows": 2
      }
     ]
    },
    {
     "village": "Romery",
     "producers": [
      {
       "key": "tribaut-schloesser",
       "name": "Tribaut-Schloesser",
       "rows": 1
      }
     ]
    }
   ],
   "elsewhere": [
    {
     "key": "caillez-lemaire",
     "name": "Caillez Lemaire",
     "rows": 3
    },
    {
     "key": "francoise-bedel",
     "name": "Françoise Bedel",
     "rows": 3
    },
    {
     "key": "rene-geoffroy",
     "name": "René Geoffroy",
     "rows": 3
    },
    {
     "key": "gamet",
     "name": "Gamet",
     "rows": 2
    },
    {
     "key": "goutorbe-bouillot",
     "name": "Goutorbe-Bouillot",
     "rows": 2
    },
    {
     "key": "famille-mousse",
     "name": "Famille Moussé",
     "rows": 1
    }
   ],
   "total": 116
  },
  {
   "id": "chd-cote-des-blancs",
   "key": "cote-des-blancs",
   "name": "Côte des Blancs",
   "villages": [
    {
     "name": "Chouilly",
     "grandCru": true
    },
    {
     "name": "Cramant",
     "grandCru": true
    },
    {
     "name": "Avize",
     "grandCru": true
    },
    {
     "name": "Oger",
     "grandCru": true
    },
    {
     "name": "Oiry",
     "grandCru": true
    },
    {
     "name": "Le Mesnil-sur-Oger",
     "grandCru": true
    },
    {
     "name": "Vertus",
     "grandCru": false
    }
   ],
   "soils": "Chalk, porous enough both to drain and to store water.",
   "slope": "A single chalk escarpment south of Épernay that faces east.",
   "grape": {
    "name": "Chardonnay",
    "text": "Chardonnay, the grape the district is strongly associated with, and Blanc de Blancs with it."
   },
   "style": "Chardonnay often brings freshness, citrus and floral notes.",
   "houses": [
    {
     "key": "delamotte",
     "house": "Delamotte",
     "village": "Le Mesnil-sur-Oger"
    },
    {
     "key": "salon",
     "house": "Salon",
     "village": "Le Mesnil-sur-Oger"
    },
    {
     "key": "duval-leroy",
     "house": "Duval-Leroy",
     "village": "Vertus"
    },
    {
     "key": "nicolas-feuillatte",
     "house": "Nicolas Feuillatte",
     "village": "Chouilly"
    }
   ],
   "rows": [
    {
     "village": "Chouilly",
     "producers": [
      {
       "key": "nicolas-feuillatte",
       "name": "Nicolas Feuillatte",
       "rows": 5
      },
      {
       "key": "legras-haas",
       "name": "Legras & Haas",
       "rows": 4
      },
      {
       "key": "roland-champion",
       "name": "Roland Champion",
       "rows": 2
      }
     ]
    },
    {
     "village": "Cramant",
     "producers": [
      {
       "key": "diebolt-vallois",
       "name": "Diebolt-Vallois",
       "rows": 2
      }
     ]
    },
    {
     "village": "Avize",
     "producers": [
      {
       "key": "jacques-selosse",
       "name": "Jacques Selosse",
       "rows": 2
      },
      {
       "key": "agrapart",
       "name": "Agrapart",
       "rows": 1
      },
      {
       "key": "brigitte-fallon",
       "name": "Brigitte Fallon (Michel Fallon)",
       "rows": 1
      },
      {
       "key": "guillaume-selosse",
       "name": "Guillaume Selosse",
       "rows": 1
      },
      {
       "key": "varnier-fanniere",
       "name": "Varnier-Fannière",
       "rows": 1
      }
     ]
    },
    {
     "village": "Le Mesnil-sur-Oger",
     "producers": [
      {
       "key": "delamotte",
       "name": "Delamotte",
       "rows": 11
      },
      {
       "key": "salon",
       "name": "Salon",
       "rows": 9
      },
      {
       "key": "philippe-gonet",
       "name": "Philippe Gonet",
       "rows": 3
      },
      {
       "key": "pierre-peters",
       "name": "Pierre Péters",
       "rows": 2
      },
      {
       "key": "jl-vergnon",
       "name": "JL Vergnon",
       "rows": 1
      },
      {
       "key": "pierre-cellier",
       "name": "Pierre Cellier",
       "rows": 1
      }
     ]
    },
    {
     "village": "Vertus",
     "producers": [
      {
       "key": "veuve-fourny",
       "name": "Veuve Fourny & Fils",
       "rows": 7
      },
      {
       "key": "larmandier-bernier",
       "name": "Larmandier-Bernier",
       "rows": 2
      },
      {
       "key": "doyard",
       "name": "Doyard",
       "rows": 1
      },
      {
       "key": "duval-leroy",
       "name": "Duval-Leroy",
       "rows": 1
      }
     ]
    }
   ],
   "elsewhere": [
    {
     "key": "dhondt-grellet",
     "name": "Dhondt-Grellet",
     "rows": 6
    },
    {
     "key": "stephane-coquillette",
     "name": "Stéphane Coquillette",
     "rows": 2
    },
    {
     "key": "waris-larmandier",
     "name": "Waris-Larmandier",
     "rows": 2
    }
   ],
   "total": 67
  },
  {
   "id": "chd-cote-des-bar",
   "key": "cote-des-bar",
   "name": "Côte des Bar",
   "villages": [
    {
     "name": "Urville",
     "grandCru": false
    },
    {
     "name": "Les Riceys",
     "grandCru": false
    },
    {
     "name": "Bar-sur-Aube",
     "grandCru": false
    },
    {
     "name": "Bar-sur-Seine",
     "grandCru": false
    },
    {
     "name": "Celles-sur-Ource",
     "grandCru": false
    },
    {
     "name": "Montgueux",
     "grandCru": false
    }
   ],
   "soils": "Kimmeridgian marl, with Jurassic limestone, near Chablis.",
   "slope": "The vineyard of the Aube, about 100 kilometres south east of Reims, marked by the Aube and the Seine.",
   "grape": {
    "name": "Pinot Noir",
    "text": "Pinot Noir country; Montgueux, a lone hill west of Troyes, is the Chardonnay exception."
   },
   "style": "Pinot Noir here brings body, red fruit and structure to the glass.",
   "houses": [
    {
     "key": "drappier",
     "house": "Drappier",
     "village": "Urville"
    }
   ],
   "rows": [
    {
     "village": "Urville",
     "producers": [
      {
       "key": "drappier",
       "name": "Drappier",
       "rows": 5
      }
     ]
    }
   ],
   "elsewhere": [
    {
     "key": "jean-laurent",
     "name": "Jean Laurent",
     "rows": 3
    },
    {
     "key": "clandestin",
     "name": "Clandestin",
     "rows": 2
    },
    {
     "key": "brocard-pierre",
     "name": "Pierre Brocard",
     "rows": 1
    }
   ],
   "total": 11
  }
 ]
};
