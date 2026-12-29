/* Reviewed visual-study connections. Exact IDs from the Brennan’s pack;
   guide links teach transferable skills and do not diagnose individual wines. */
var CODEX_VISUAL_STUDIES = {
  "groups": [
    {
      "id": "bottle",
      "title": "Before service",
      "ids": [
        "service-bottle-check",
        "bottle-shapes",
        "bottle-ullage",
        "bottle-heat-damage"
      ]
    },
    {
      "id": "service",
      "title": "At the table",
      "ids": [
        "service-still-opening",
        "service-sparkling-control",
        "service-decanting",
        "glass-crystals-sediment-cork"
      ]
    },
    {
      "id": "tasting",
      "title": "Tasting and grapes",
      "ids": [
        "grid-colour-rim",
        "pinot-noir"
      ]
    },
    {
      "id": "culinary",
      "title": "The culinary companion",
      "ids": [
        "culinary-fruit-references",
        "culinary-savoury-references",
        "culinary-sauce-comparison",
        "culinary-hussarde-components"
      ]
    }
  ],
  "purposes": {
    "service-bottle-check": "Confirm the order before opening.",
    "bottle-shapes": "Notice the shape, then confirm the label.",
    "bottle-ullage": "Describe fill level without diagnosing condition.",
    "bottle-heat-damage": "Notice a condition clue and know when to pause.",
    "service-still-opening": "Rehearse a calm still-wine opening.",
    "service-sparkling-control": "Keep control of bottle, cork and cage.",
    "service-decanting": "Choose a purpose and watch the shoulder.",
    "glass-crystals-sediment-cork": "Distinguish deposits from cork taint.",
    "grid-colour-rim": "Describe appearance before inferring identity.",
    "pinot-noir": "Connect the grape profile with the vine.",
    "culinary-fruit-references": "Name the fruit and its condition, then assess sweetness separately.",
    "culinary-savoury-references": "Separate an aroma observation from a claim about its cause.",
    "culinary-sauce-comparison": "Read sauce ingredients and texture before proposing a wine.",
    "culinary-hussarde-components": "Remember the two sauces and explain the complete bite."
  },
  "recall": {
    "bottle-shapes": {
      "question": "What must you check after recognising a familiar bottle outline?",
      "answer": "Read the actual producer, wine or cuvée, origin, vintage and size against the order. Shape is a packaging clue, not proof of identity or quality.",
      "practise": "Compare two actual labels, then describe the difference in one sentence."
    },
    "bottle-ullage": {
      "question": "What does a lower fill tell you, and what does it leave unanswered?",
      "answer": "It tells you where the wine surface sits. Consider bottle shape, age, closure and storage; fill alone cannot tell you whether the wine is sound. Ask the sommelier to assess a questionable bottle.",
      "practise": "Name the visible level on a Bordeaux-shaped bottle. For a sloping shoulder, describe the measured gap instead."
    },
    "bottle-heat-damage": {
      "question": "Can seepage or a raised cork prove heat damage?",
      "answer": "No. They are reasons to pause and assess the closure, storage context, aroma and flavour with the sommelier. A clean-looking bottle is not guaranteed sound either.",
      "practise": "Describe the clue without diagnosing it, then rehearse how you would ask for help."
    },
    "glass-crystals-sediment-cork": {
      "question": "Does a piece of cork in the glass mean the wine is corked?",
      "answer": "No. A fragment is a physical piece; TCA cork taint is assessed through aroma and flavour. An unfamiliar deposit still deserves a careful house assessment.",
      "practise": "Explain the difference between crystals, sediment and a cork fragment in plain guest-friendly language."
    },
    "grid-colour-rim": {
      "question": "Can this colour establish the wine’s age or grape?",
      "answer": "No. Describe hue, depth and rim against white under neutral light, then consider them alongside aroma, flavour and structure. These examples are not a calibrated chart.",
      "practise": "Compare a real glass against white paper. Say what you see before naming a possible origin."
    },
    "pinot-noir": {
      "question": "Is one illustrated leaf enough to identify Pinot Noir?",
      "answer": "No. Clones and growing conditions vary. Use multiple documented vine features and a reliable botanical reference. The wine in this image is one possible appearance.",
      "practise": "Connect one feature of this portrait with the written grape profile, and name one limitation of the illustration."
    },
    "service-bottle-check": {
      "question": "Which details could stop you opening the bottle?",
      "answer": "A different producer or cuvée, origin, vintage, format or agreed price can mean the wrong order. Pause and clarify any mismatch before opening; inspect the closure and condition too.",
      "practise": "With the list and an unopened bottle, present the identity aloud and wait for confirmation. Use the current list and actual label."
    },
    "service-still-opening": {
      "question": "What comes after the host’s taste and before serving the other guests?",
      "answer": "Wait for approval and confirm that service may proceed. Follow the agreed service order and house measure, with room for the guest’s wishes.",
      "practise": "Rehearse the movements with a clean practice bottle and water, then have a trainer check your grip, tool use and sequence."
    },
    "service-sparkling-control": {
      "question": "What stays under your hand’s control as you turn the bottle?",
      "answer": "The cork and loosened cage stay together under continuous control. Rotate the supported bottle while retaining the cork; direct it away from people and release the pressure gently.",
      "practise": "Ask a trainer to check the continuous grip and direction before rehearsing with a pressurised bottle. Confirm the house method and equipment."
    },
    "service-decanting": {
      "question": "Why are you decanting this bottle, and what is the sediment stopping cue?",
      "answer": "Distinguish sediment removal from aeration. For sediment, watch the illuminated shoulder and stop when the deposit reaches it. Age alone does not decide whether to decant.",
      "practise": "Explain the purpose and check the wine, guest preference and house guidance. Practise the steady motion with water before handling a valuable bottle."
    },
    "culinary-fruit-references": {
      "question": "If a wine smells like cherry compote, must it taste sweet?",
      "answer": "No. That describes an aroma resemblance. Assess sweetness separately on the palate; the aroma alone also cannot establish age or climate.",
      "practise": "Compare fresh, dried and cooked cherry references separately. Describe one difference in plain words."
    },
    "culinary-savoury-references": {
      "question": "Does a buttery aroma prove new-oak ageing?",
      "answer": "No. Butter-like aroma can relate to malolactic conversion. Oak and malolactic conversion are separate choices; assess the wine and check producer information.",
      "practise": "Describe two real aroma references, then name one production question each would prompt."
    },
    "culinary-sauce-comparison": {
      "question": "Does a red-wine sauce require a red wine at the table?",
      "answer": "No. Consider the complete dish, the actual sauce and wine, and the guest’s taste. A recommendation needs a reason and a trade-off, not a colour-matching rule.",
      "practise": "Compare a pale butter sauce and a savoury brown sauce. Describe what you would taste before suggesting two wine styles."
    },
    "culinary-hussarde-components": {
      "question": "Which two sauces belong in your explanation of Eggs Hussarde?",
      "answer": "Hollandaise and marchand de vin. Consider their richness and savoury character alongside the egg, coffee-cured Canadian bacon and muffin.",
      "practise": "Explain the five components in one guest-friendly sentence, then ask whether the guest prefers bubbles or still wine."
    }
  },
  "wineGuides": {
    "w-dbz9e960": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-rygz99uh": [
      "service-bottle-check",
      "service-sparkling-control",
      "pinot-noir"
    ],
    "w-t1pktzym": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-3yaps1gt": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-nb66m5o8": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-5luyxb98": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-naty4r19": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-2zij5duw": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-uw1bb9ax": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork"
    ],
    "w-iuzjmgz4": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork"
    ],
    "w-w23cntcx": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork"
    ],
    "w-fesbm1v5": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-y0ihoyc7": [
      "service-bottle-check",
      "service-still-opening",
      "pinot-noir",
      "glass-crystals-sediment-cork"
    ],
    "w-q71pquzd": [
      "service-bottle-check",
      "service-still-opening",
      "pinot-noir",
      "glass-crystals-sediment-cork"
    ],
    "w-j69emzt9": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-u49o02ii": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-qwrup3j0": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-rr3vq91n": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-4qmphesw": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork",
      "bottle-ullage",
      "service-decanting"
    ],
    "w-p30or70w": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-lkox3rl4": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-69pqytkm": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-u0ey048y": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-1u815f2m": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-fksreaic": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-x9xoz0tf": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-zhjzzikm": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-r238y26n": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-5mat1jha": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-757tk8s7": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-xnonxjdf": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-a7np8xs9": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-brba6z3f": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-7do8sjzc": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-jocgwxht": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-40apaxsq": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-c12rqa6r": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-bhlh412d": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-in6wnlqj": [
      "service-bottle-check"
    ],
    "w-lx0lfo3w": [
      "service-bottle-check"
    ],
    "w-iawg2ni8": [
      "service-bottle-check"
    ],
    "w-zowerxpq": [
      "service-bottle-check"
    ],
    "w-kspquur7": [
      "service-bottle-check"
    ],
    "w-568xl8n8": [
      "service-bottle-check"
    ],
    "w-s3ih8iz8": [
      "service-bottle-check"
    ],
    "w-cwd97m10": [
      "service-bottle-check"
    ],
    "w-52frrp7w": [
      "service-bottle-check"
    ],
    "w-zlepo7bf": [
      "service-bottle-check"
    ],
    "w-ok86r5na": [
      "service-bottle-check"
    ],
    "w-t9fmw7g4": [
      "service-bottle-check"
    ],
    "w-8t8kp5ey": [
      "service-bottle-check"
    ],
    "w-56slu7c1": [
      "service-bottle-check"
    ],
    "w-2yvmmtl2": [
      "service-bottle-check"
    ],
    "w-w6m1inh5": [
      "service-bottle-check"
    ],
    "w-kx8pfl72": [
      "service-bottle-check"
    ],
    "w-cp0e7p4g": [
      "service-bottle-check"
    ],
    "w-2ujm9hay": [
      "service-bottle-check"
    ],
    "w-433zkw3p": [
      "service-bottle-check"
    ],
    "w-o7d3th9g": [
      "service-bottle-check"
    ],
    "w-dp948xn6": [
      "service-bottle-check"
    ],
    "w-b3lm4k76": [
      "service-bottle-check"
    ],
    "w-sven7j3q": [
      "service-bottle-check"
    ],
    "w-gcoxn5b8": [
      "service-bottle-check"
    ],
    "w-itryoukh": [
      "service-bottle-check"
    ],
    "w-v8xtsq21": [
      "service-bottle-check"
    ],
    "w-5622vopw": [
      "service-bottle-check"
    ],
    "w-xwm6zzia": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-z09feiw2": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-mgnwvxmr": [
      "service-bottle-check"
    ],
    "w-kkyqlh3y": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-29h9ciun": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-u1x47wmo": [
      "service-bottle-check"
    ],
    "w-3wkj2yfj": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-984woomc": [
      "service-bottle-check"
    ],
    "w-ev1wdpea": [
      "service-bottle-check"
    ],
    "w-selhncvi": [
      "service-bottle-check"
    ],
    "w-f53clius": [
      "service-bottle-check"
    ],
    "w-ticb6kgc": [
      "service-bottle-check"
    ],
    "w-ryatol7k": [
      "service-bottle-check"
    ],
    "w-ceiobq2z": [
      "service-bottle-check"
    ],
    "w-3cacxqdn": [
      "service-bottle-check"
    ],
    "w-31o8mfmw": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-sore7fcc": [
      "service-bottle-check"
    ],
    "w-ytf0l182": [
      "service-bottle-check"
    ],
    "w-6fihmc7q": [
      "service-bottle-check"
    ],
    "w-aqp3w3g7": [
      "service-bottle-check"
    ],
    "w-c5m9qx3y": [
      "service-bottle-check"
    ],
    "w-kn6eo364": [
      "service-bottle-check"
    ],
    "w-cvdn1iip": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-i42v0cdg": [
      "service-bottle-check"
    ],
    "w-xakh7w3y": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-tmm38vzi": [
      "service-bottle-check"
    ],
    "w-dx8217nz": [
      "service-bottle-check"
    ],
    "w-8ht6rqnn": [
      "service-bottle-check"
    ],
    "w-ohgxn0df": [
      "service-bottle-check"
    ],
    "w-yyjn4yrr": [
      "service-bottle-check"
    ],
    "w-zxu9f2du": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-uwkowe16": [
      "service-bottle-check"
    ],
    "w-remgp2fk": [
      "service-bottle-check"
    ],
    "w-5txzjnqt": [
      "service-bottle-check"
    ],
    "w-gk3enjif": [
      "service-bottle-check"
    ],
    "w-9fxnmc52": [
      "service-bottle-check"
    ],
    "w-47jj37gy": [
      "service-bottle-check"
    ],
    "w-chvibn43": [
      "service-bottle-check"
    ],
    "w-qma74007": [
      "service-bottle-check"
    ],
    "w-1n1xbilu": [
      "service-bottle-check"
    ],
    "w-5liij0w3": [
      "service-bottle-check"
    ],
    "w-8j6qflst": [
      "service-bottle-check"
    ],
    "w-q8m4sesk": [
      "service-bottle-check"
    ],
    "w-iegw2pmn": [
      "service-bottle-check"
    ],
    "w-26r927go": [
      "service-bottle-check"
    ],
    "w-exwncua8": [
      "service-bottle-check"
    ],
    "w-pv3la1bh": [
      "service-bottle-check"
    ],
    "w-0acksn59": [
      "service-bottle-check"
    ],
    "w-o5v4lzkc": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-4ubmmj4a": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-ekfo9ytb": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-7s3464mp": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-rxpw0uhb": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-3dewjxlz": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-o0rowlb6": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-tfl1dbss": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-q7545nl6": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-cqs2xuxp": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-8x1ir43l": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-bzjmxb60": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-0o7zf915": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-6rihiuuf": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-lm7mggqk": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-0jfgq158": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-9symaqy3": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-dya23hns": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-2e9l0yek": [
      "service-bottle-check"
    ],
    "w-atwx0lgo": [
      "service-bottle-check"
    ],
    "w-du80kehr": [
      "service-bottle-check"
    ],
    "w-dv66g929": [
      "service-bottle-check"
    ],
    "w-8nal3e6x": [
      "service-bottle-check"
    ],
    "w-85j58cq6": [
      "service-bottle-check"
    ],
    "w-mcovz280": [
      "service-bottle-check"
    ],
    "w-rorbor4s": [
      "service-bottle-check"
    ],
    "w-lf80okbz": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-ev3v8m4g": [
      "service-bottle-check"
    ],
    "w-hyeiikih": [
      "service-bottle-check"
    ],
    "w-yqw6v9mb": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-2du7ckrz": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-pwiuqnhi": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-uwpmn81x": [
      "service-bottle-check"
    ],
    "w-p5wqkz9i": [
      "service-bottle-check"
    ],
    "w-y3ku8i1t": [
      "service-bottle-check"
    ],
    "w-3pcqa2ty": [
      "service-bottle-check"
    ],
    "w-sepx0tir": [
      "service-bottle-check"
    ],
    "w-81yad5pp": [
      "service-bottle-check"
    ],
    "w-cw8fjt2q": [
      "service-bottle-check"
    ],
    "w-xq7na8ac": [
      "service-bottle-check"
    ],
    "w-x0lkwehr": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-q84u09p0": [
      "service-bottle-check"
    ],
    "w-wmyu1uii": [
      "service-bottle-check"
    ],
    "w-sy1snm73": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-3ml16kkz": [
      "service-bottle-check"
    ],
    "w-oi5pybb3": [
      "service-bottle-check"
    ],
    "w-lu2zb67t": [
      "service-bottle-check"
    ],
    "w-s9wsu1v5": [
      "service-bottle-check"
    ],
    "w-7g6cp24m": [
      "service-bottle-check"
    ],
    "w-q4gc7twe": [
      "service-bottle-check"
    ],
    "w-tc7erq13": [
      "service-bottle-check"
    ],
    "w-zisvd8al": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-hzb9h1a4": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-vg32nwfm": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-g8r9sffh": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-jixeyrd6": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-cs4huhpa": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-64x4h6hs": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-c1zkvrly": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-3mrvqhqq": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-oyajc1so": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-bv44j8jo": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-0obhzlmb": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-1mkmk9j0": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-aip7138a": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-kn4fuubp": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-au9xfxhe": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-qv76ehtx": [
      "service-bottle-check"
    ],
    "w-gesqzqf1": [
      "service-bottle-check"
    ],
    "w-ypkxmw07": [
      "service-bottle-check"
    ],
    "w-p4vku3eb": [
      "service-bottle-check"
    ],
    "w-97e9jb74": [
      "service-bottle-check"
    ],
    "w-keh5glpa": [
      "service-bottle-check"
    ],
    "w-vl6upukh": [
      "service-bottle-check"
    ],
    "w-7o6juia9": [
      "service-bottle-check"
    ],
    "w-cswruazp": [
      "service-bottle-check"
    ],
    "w-bsi7oel3": [
      "service-bottle-check"
    ],
    "w-2oueak6f": [
      "service-bottle-check"
    ],
    "w-ypxq3tia": [
      "service-bottle-check"
    ],
    "w-d32b1nsu": [
      "service-bottle-check"
    ],
    "w-7g999mkn": [
      "service-bottle-check"
    ],
    "w-4capyhmx": [
      "service-bottle-check"
    ],
    "w-y5xlc2xu": [
      "service-bottle-check",
      "glass-crystals-sediment-cork",
      "bottle-ullage",
      "service-decanting"
    ],
    "w-ifeuldxp": [
      "service-bottle-check",
      "glass-crystals-sediment-cork",
      "bottle-ullage",
      "service-decanting"
    ],
    "w-h4dmq6ms": [
      "service-bottle-check",
      "glass-crystals-sediment-cork",
      "bottle-ullage",
      "service-decanting"
    ],
    "w-ahurh184": [
      "service-bottle-check",
      "glass-crystals-sediment-cork",
      "bottle-ullage",
      "service-decanting"
    ],
    "w-f7747ywz": [
      "service-bottle-check"
    ],
    "w-eidr9hph": [
      "service-bottle-check"
    ],
    "w-x6tr21xj": [
      "service-bottle-check"
    ],
    "w-wltf5551": [
      "service-bottle-check"
    ],
    "w-qzla8l47": [
      "service-bottle-check"
    ],
    "w-u1c2oiey": [
      "service-bottle-check"
    ],
    "w-cgr8tm7k": [
      "service-bottle-check"
    ],
    "w-5bdp9pur": [
      "service-bottle-check"
    ],
    "w-g9wc8l9a": [
      "service-bottle-check"
    ],
    "w-lyikt99y": [
      "service-bottle-check"
    ],
    "w-fxc7le8l": [
      "service-bottle-check"
    ],
    "w-r1nhi2j3": [
      "service-bottle-check"
    ],
    "w-v9cdsc5q": [
      "service-bottle-check"
    ],
    "w-bgxsfruk": [
      "service-bottle-check"
    ],
    "w-28px2dxy": [
      "service-bottle-check"
    ],
    "w-m9howetq": [
      "service-bottle-check"
    ],
    "w-r1ognjpd": [
      "service-bottle-check"
    ],
    "w-aiz3p8xw": [
      "service-bottle-check"
    ],
    "w-t2fuz2wj": [
      "service-bottle-check"
    ],
    "w-l9hl5iy2": [
      "service-bottle-check"
    ],
    "w-u4kjy2u3": [
      "service-bottle-check"
    ],
    "w-1pzt64c2": [
      "service-bottle-check"
    ],
    "w-cn6yo3te": [
      "service-bottle-check"
    ],
    "w-ek07frjn": [
      "service-bottle-check"
    ],
    "w-oaxlotfl": [
      "service-bottle-check"
    ],
    "w-dvmmkycl": [
      "service-bottle-check"
    ],
    "w-qwxby6pq": [
      "service-bottle-check"
    ],
    "w-e0ueblrl": [
      "service-bottle-check"
    ],
    "w-y1kpx6u9": [
      "service-bottle-check"
    ],
    "w-s0vc3yz6": [
      "service-bottle-check"
    ],
    "w-ft23mm20": [
      "service-bottle-check"
    ],
    "w-bksfriq3": [
      "service-bottle-check"
    ],
    "w-flen2blh": [
      "service-bottle-check"
    ],
    "w-hcewiwtc": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-peragxkw": [
      "service-bottle-check"
    ],
    "w-615b5d35": [
      "service-bottle-check"
    ],
    "w-59fn16w9": [
      "service-bottle-check"
    ],
    "w-nhg7xn40": [
      "service-bottle-check"
    ],
    "w-dozzew00": [
      "service-bottle-check"
    ],
    "w-u9lf40wo": [
      "service-bottle-check"
    ],
    "w-v4b3ntfe": [
      "service-bottle-check"
    ],
    "w-z0t0ykac": [
      "service-bottle-check"
    ],
    "w-quuqkb1d": [
      "service-bottle-check"
    ],
    "w-b3giqesx": [
      "service-bottle-check"
    ],
    "w-6osv9e9t": [
      "service-bottle-check"
    ],
    "w-tqbjr0q6": [
      "service-bottle-check"
    ],
    "w-cj4ys25v": [
      "service-bottle-check"
    ],
    "w-gith6jcg": [
      "service-bottle-check"
    ],
    "w-r50uqo93": [
      "service-bottle-check"
    ],
    "w-rnruxvgd": [
      "service-bottle-check"
    ],
    "w-k6xp0yv4": [
      "service-bottle-check"
    ],
    "w-6ya91igy": [
      "service-bottle-check"
    ],
    "w-owg1ibls": [
      "service-bottle-check"
    ],
    "w-affs1m68": [
      "service-bottle-check"
    ],
    "w-3d60gfn3": [
      "service-bottle-check"
    ],
    "w-1j9ri89c": [
      "service-bottle-check"
    ],
    "w-7x3etqia": [
      "service-bottle-check"
    ],
    "w-mx7t35t8": [
      "service-bottle-check"
    ],
    "w-w9xyj78j": [
      "service-bottle-check"
    ],
    "w-lqxrjopr": [
      "service-bottle-check"
    ],
    "w-unp09mcu": [
      "service-bottle-check"
    ],
    "w-62yqx152": [
      "service-bottle-check"
    ],
    "w-ikybf7bx": [
      "service-bottle-check"
    ],
    "w-tqumtsdf": [
      "service-bottle-check"
    ],
    "w-87r15pcc": [
      "service-bottle-check"
    ],
    "w-sdqxd93y": [
      "service-bottle-check"
    ],
    "w-emjo4lpj": [
      "service-bottle-check"
    ],
    "w-4npjd8x1": [
      "service-bottle-check"
    ],
    "w-t6a77aq1": [
      "service-bottle-check"
    ],
    "w-05dipbdp": [
      "service-bottle-check"
    ],
    "w-9ihim5bg": [
      "service-bottle-check"
    ],
    "w-o6n4n781": [
      "service-bottle-check"
    ],
    "w-tq5twu85": [
      "service-bottle-check"
    ],
    "w-9thh96ff": [
      "service-bottle-check"
    ],
    "w-kkpd0jqz": [
      "service-bottle-check"
    ],
    "w-5vy0r3gj": [
      "service-bottle-check"
    ],
    "w-ay6nux07": [
      "service-bottle-check"
    ],
    "w-zj0plbpg": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-05q45ggp": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-7tnd9eza": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-zefr77re": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-i42p5mtu": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "w-4cjw44md": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-u1gmkouj": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-ct0xf33z": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-juqk4273": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork",
      "bottle-ullage"
    ],
    "w-vd2rxnay": [
      "service-bottle-check",
      "service-still-opening",
      "glass-crystals-sediment-cork",
      "bottle-ullage"
    ],
    "w-haxbm89b": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-3yc5tjh0": [
      "service-bottle-check",
      "service-still-opening",
      "pinot-noir",
      "glass-crystals-sediment-cork",
      "bottle-ullage"
    ],
    "w-af3v92ea": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "w-alt43yex": [
      "service-bottle-check"
    ],
    "w-gnj2jh83": [
      "service-bottle-check"
    ],
    "w-xxoa9z7b": [
      "service-bottle-check"
    ],
    "w-0nsk1g4a": [
      "service-bottle-check"
    ],
    "w-ahjozfd1": [
      "service-bottle-check"
    ],
    "w-7d8ok78c": [
      "service-bottle-check"
    ],
    "w-ht606i8l": [
      "service-bottle-check"
    ],
    "w-vy50ws53": [
      "service-bottle-check",
      "glass-crystals-sediment-cork"
    ],
    "w-saldkh5f": [
      "service-bottle-check"
    ],
    "w-9vcq7far": [
      "service-bottle-check"
    ],
    "w-vea2csvj": [
      "service-bottle-check"
    ],
    "w-4ecs4p1h": [
      "service-bottle-check"
    ],
    "w-ni8zorwr": [
      "service-bottle-check"
    ],
    "w-qpuu2m6z": [
      "service-bottle-check"
    ],
    "w-4m9i8mgh": [
      "service-bottle-check"
    ],
    "w-ssxlfz3w": [
      "service-bottle-check"
    ]
  },
  "componentGuides": {
    "c-xn3cmmpq": [
      "pinot-noir",
      "grid-colour-rim"
    ],
    "c-afejqija": [
      "bottle-shapes",
      "grid-colour-rim"
    ],
    "c-x5enc0ws": [
      "bottle-shapes",
      "grid-colour-rim"
    ],
    "c-xzy0b0mu": [
      "service-decanting",
      "glass-crystals-sediment-cork"
    ],
    "c-w7jl1lzx": [
      "bottle-ullage",
      "service-decanting"
    ],
    "c-y83ezq4s": [
      "service-bottle-check",
      "service-still-opening"
    ],
    "c-43vfxvoo": [
      "glass-crystals-sediment-cork"
    ],
    "c-drxj48h7": [
      "service-bottle-check"
    ],
    "c-pnbaa8xh": [
      "service-sparkling-control"
    ],
    "c-7mc7oxbe": [
      "service-sparkling-control"
    ],
    "c-40qkllih": [
      "service-bottle-check",
      "service-sparkling-control"
    ],
    "c-rhdgq1i4": [
      "service-bottle-check",
      "service-sparkling-control"
    ]
  },
  "grapeGuides": {
    "Pinot Noir": [
      "pinot-noir",
      "grid-colour-rim"
    ],
    "Chardonnay": [
      "bottle-shapes",
      "grid-colour-rim"
    ],
    "Riesling": [
      "bottle-shapes",
      "grid-colour-rim"
    ],
    "Cabernet Sauvignon": [
      "bottle-shapes",
      "grid-colour-rim"
    ],
    "Syrah / Shiraz": [
      "grid-colour-rim"
    ],
    "Syrah": [
      "grid-colour-rim"
    ],
    "Grenache / Garnacha": [
      "grid-colour-rim"
    ],
    "Grenache": [
      "grid-colour-rim"
    ]
  },
  "primerGuides": {
    "Wine Fundamentals": [
      "grid-colour-rim",
      "bottle-shapes"
    ],
    "Classifications & Labels": [
      "service-bottle-check",
      "bottle-shapes"
    ],
    "Service & Hospitality": [
      "service-bottle-check",
      "service-still-opening",
      "service-sparkling-control",
      "service-decanting"
    ],
    "Wine Trade & Aging": [
      "bottle-ullage",
      "service-decanting",
      "glass-crystals-sediment-cork"
    ],
    "Viticulture & Winemaking": [
      "bottle-shapes",
      "glass-crystals-sediment-cork"
    ],
    "Champagne": [
      "service-sparkling-control"
    ],
    "Sparkling Wine World": [
      "service-sparkling-control"
    ],
    "Burgundy": [
      "pinot-noir",
      "bottle-shapes"
    ],
    "Bordeaux": [
      "bottle-shapes"
    ],
    "vin": [
      "bottle-shapes",
      "glass-crystals-sediment-cork"
    ],
    "vit": [
      "pinot-noir"
    ],
    "champagne": [
      "service-sparkling-control"
    ],
    "sparkling": [
      "service-sparkling-control"
    ],
    "burgundy": [
      "pinot-noir",
      "bottle-shapes"
    ],
    "bordeaux": [
      "bottle-shapes"
    ]
  }
};
