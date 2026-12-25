"""Shared machinery for the Rank I and II rewrite.

Category data lives in rewrite/categories/<name>.py as CAT, SLUG, SYLLABUS, BANK
and optionally ACCEPTED, SOURCE, PREFIX, RANK. The driver is rewrite/build.py;
verification is rewrite/check-similarity.py.

Everything here is deterministic: same input, same ids, same option order, so a
rebuild is a no-op diff and a stem edit touches only its own question.
"""

import io
import json
import os
import re
import unicodedata
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))

# A stem opener used more than this share of a bank reads as a template rut,
# regardless of any source. The pilot's finding was that independent authorship
# does not by itself produce varied constructions.
OPENER_SHARE_LIMIT = 0.15

# How far clear of the runner-up an option must be before its length is
# visible to a student reading a screen. Below this, "the longest option" is a
# fact about character counts rather than something anyone can see, so it is
# not a signal worth repairing. See the length metrics in structural().
DECISIVE_GAP = 10

# The key-rate among standouts is a ratio over however many standouts a category
# happens to have, and most have few. History & Figures - a category written
# correctly from the start - has seven, four of which are keys, which prints as
# 57% and means nothing at all. Below this count the rate is reported but must
# not be steered by; drive the standout COUNT down instead, which is the lever an
# editor actually controls and which cannot be chased into noise.
STANDOUT_MIN_N = 12

# core.js norm() strips these before matching, so an accept entry made only of
# them can never match anything.
ENGINE_STOPWORDS = {"the", "a", "an", "chateau", "domaine", "de", "du", "des", "la", "le"}


def Q(block, q, opts, a, exp):
    """Multiple choice."""
    return {"block": block, "q": q, "opts": opts, "a": a, "exp": exp}


def SA(block, q, ans, accept, exp, ex=False):
    """Short answer. `accept` is graded by core.js matchSA; see accept_problems.

    READ THIS BEFORE USING '~'. The tilde is NOT a strict match. core.js accepts
    a tilde entry when the input equals it OR CONTAINS IT AS A WHOLE WORD, so a
    single-word tilde entry matches that word anywhere in a wrong answer:

        accept ['~young']  grades "old wine first, young wine second"  -> CORRECT
        accept ['~port']   grades "tawny port"                          -> CORRECT
        accept ['~contrast'] grades "complement not contrast"           -> CORRECT

    Each of those is the opposite of the intended answer. For a one-word answer
    the real strict mode is ex=True, which makes EVERY accept entry exact-match
    only; then list the exact phrasings you will take, e.g.
        SA(..., "Contrast", ["contrast", "contrasting", "by contrast"], ..., ex=True)
    lib.loose_tilde_problems enforces this and the build fails on it.
    """
    e = {"block": block, "q": q, "sa": 1, "accept": list(accept), "ans": ans, "exp": exp}
    if ex:
        e["ex"] = 1
    # The displayed answer must always grade as correct. A student reads `ans`
    # on the review screen and types it back next time; if the accept list does
    # not cover it they are marked wrong for giving the answer the app showed
    # them. This is mechanical rather than editorial, so it is guaranteed here
    # instead of being left to whoever writes the list.
    if not match_sa(e, ans, exact_ans=False):
        e["accept"] = [ans.lower()] + e["accept"]
    return e


def is_mc(e):
    return "opts" in e


# ---------------------------------------------------------------- minting ---
def fnv1a64(s):
    h = 0xCBF29CE484222325
    for b in s.encode("utf-8"):
        h ^= b
        h = (h * 0x100000001B3) & 0xFFFFFFFFFFFFFFFF
    return h


def b36(n, width):
    digits = "0123456789abcdefghijklmnopqrstuvwxyz"
    out = ""
    while n:
        out = digits[n % 36] + out
        n //= 36
    return out.rjust(width, "0")[-width:]


# A stem is the identity, so rewording one moves its id and orphans the progress filed under it.
# When a stem must change because it is wrong, the question may keep the id it already ships under:
# PINNED_IDS maps (category, the stem as it now reads) to that id, and mint() returns it. ship.py,
# build-preview.py, emit(), structural() and check-ids.py all mint through mint(), so a pin holds in
# each, and check-ids.py reads the old stem's mint and the pin as the same id. A later rewording of a
# pinned stem misses the table, mints afresh and is named by check-ids.py as a move; ship.py still
# refuses an id that two questions would share. Add a row only for a stem corrected in place, with the
# id the old stem minted (the records edition of 11 November 2026 added the first).
PINNED_IDS = {
    # Wave 6d fix: stems that said "a great" wine keep the ids they ship under.
    ("Austria",
     "One high-acid Austrian white borrows Riesling's name without sharing any of its parentage, and appears both as a light Styrian carafe wine and as a botrytis wine of rank in Burgenland. Which?"):
        "i-8ua35m3r",
    ("Sparkling/Fortified/Sweet",
     "One fungus can either destroy a crop or make a sweet wine of rank. What decides which?"):
        "i-f6789ljn",
    ("Australia",
     "Well into the 1980s, bottles of the Hunter's signature dry white carried a varietal name that belonged to an entirely different grape. What did the labels say?"):
        "c-yu0tfg7l",
    # Tokaji, the mainstay grape: the stem's thin skins went, the sources split on the skin
    # (.scripts/review/records/L3.json, L3-05).
    ("Dessert & Sweet Wines",
     "High acidity and a readiness to rot nobly make one variety the mainstay of the Tokaj vineyard. Which?"):
        "i-2zibe7e9",
    # Rows 30 and 31 of the Wave 6 review (codex77, 24 December 2026): stems reworded to say the fact rather
    # than a judging superlative, or a living person as the estate, keep the ids they ship under.
    ("Champagne",
     "Even in a year it declares a house may not turn its whole crop into vintage wine. How much of the harvest has to be held back?"):
        "c-pw3yylcr",
    ("Fortified Wines",
     "Casks from a promising harvest are tasted through the following winter, and a house that means to declare must give notice to the authorities inside a fixed window. When does that window fall?"):
        "c-1npxknbt",
    ("Spain",
     "One single harvest is set aside and aged in its own casks, never refreshed from a younger scale. What is a Sherry made that way called?"):
        "c-c79bpmjy",
    ("Australia",
     "A narrow cigar-shaped strip of red-brown topsoil lies over soft white limestone with the water table close beneath, and it grows Australia's most widely known Cabernet. What is that topsoil called?"):
        "i-0az3vy7w",
    ("Australia",
     "An island lying between forty-one and forty-three degrees south grows much of the fruit behind Australia's top-priced traditional-method sparkling wine. Which state?"):
        "i-ndlr56z5",
    ("Austria",
     "An outcrop of ancient desert sandstone above the village of Zobing carries some of the most widely known Riesling in the country. Name the site and its region."):
        "i-tbljuej9",
    ("Austria",
     "Spa towns and hot springs south of Vienna gave a wine region its name, and Gumpoldskirchen is its most widely known village. Which region?"):
        "i-7n8y0oxm",
    ("Burgundy",
     "Many Cote d'Or villages appended the name of their most widely known vineyard in the nineteenth century. Which is an example?"):
        "i-kui14xow",
    ("Burgundy",
     "Which soil type underlies the Grand Cru and Premier Cru vineyards of Chablis?"):
        "i-v4vmczqa",
    ("Burgundy",
     "On the Cote d'Or, the Grands Crus are generally found where on the slope?"):
        "i-s6m87ift",
    ("Champagne",
     "Not every prestige cuvee carries a year. Which is the most widely known example that does not?"):
        "i-tbj4w2o3",
    ("Dessert & Sweet Wines",
     "A Cape wine made from Muscat raisined on the vine was among the highest-priced bottles in Europe two centuries ago. Which wine?"):
        "i-usb1vs12",
    ("Geography & Maps",
     "A grower in Chile and a grower in Germany each point out the sunny side of the hill as their top ground. Which way does each of those slopes face?"):
        "i-d6u6con9",
    ("Germany",
     "The Mosel's most widely known individual site clings to the slate directly above one town and carries a physician's name from a legend about a cured archbishop. Which vineyard?"):
        "i-3srs0enr",
    ("Germany",
     "One Nahe vineyard was terraced early in the twentieth century on the spoil of a worked-out copper mine and is now among the region's most widely known. Which?"):
        "i-ih7d5p3w",
    ("Germany",
     "Shell limestone laid down in a shallow tropical sea underlies the top vineyards around Wurzburg. What is that rock called?"):
        "i-75afa7m3",
    ("History & Figures",
     "Records of which parcels ripened first and which gave the top wine accumulated in monastic hands over centuries and almost nowhere else. Which feature of those houses accounts for it?"):
        "i-t2k5p6mw",
    ("History & Figures",
     "Vineyards belonging to the French church were seized in the 1790s and auctioned to whoever could pay, which is how a great deal of the country's top land first reached private hands. Which upheaval put it on the market?"):
        "i-cslbhdmv",
    ("History & Figures",
     "Channels cut through the marshes north of Bordeaux in the seventeenth century drained the ground and uncovered the gravel banks that now carry its classed vineyards. Which people supplied the engineers?"):
        "i-t0zr7pwb",
    ("History & Figures",
     "A tiny French crop, cut back by a hard spring frost and then ripened through a hot dry summer, was picked in the year the war in Europe ended. Which vintage is still spoken of as one of the century's top years?"):
        "i-57q7957w",
    ("Loire",
     "Two small rivers south-east of Nantes lend their names to the largest of the Muscadet appellations. Which is it?"):
        "i-c8vk3cog",
    ("Loire",
     "A red grown on the limestone plateau immediately east of Saumur is the most widely known Cabernet Franc of Anjou-Saumur. Which appellation?"):
        "i-s2h630ou",
    ("Portugal",
     "Tiny berries, thick skins, a stingy crop and a scent of violets and bergamot describe Portugal's most widely known black grape. Which?"):
        "i-t43sg1kf",
    ("Producers & Icons",
     "Growers who bottle their own wine may use a distinctive heavyweight bottle for their top cuvee only after their peers have tasted it blind and approved it. Which association runs that scheme?"):
        "i-6uip179f",
    ("Producers & Icons",
     "A red label meant a Riserva and a white label the standard bottling, and the red appeared only in years the producer judged exceptional. Whose labels worked that way?"):
        "i-dk6wo6ia",
    ("Producers & Icons",
     "At Il Greppo outside Montalcino a Riserva is declared only in the years the estate judges exceptional, and old bottles are called back to the cellar to be topped up and recorked. Which estate?"):
        "i-2mf2g2jx",
    ("Producers & Icons",
     "Scharzhofberg, the most widely known vineyard of the Saar, is most closely associated with which family estate?"):
        "i-dd1frcxb",
    ("Producers & Icons",
     "A sundial cut into the slate above the village of Wehlen names one of the Mosel's most widely known sites, and one estate is inseparable from it. Which estate?"):
        "i-inuwbu1y",
    ("Sake & Spirits",
     "Which named rice variety is treated by brewers as the reference, grown chiefly in Hyogo prefecture?"):
        "i-kjzc2ctx",
    ("Soil & Terroir",
     "A grower calls his top parcel poor ground and plainly means it as praise. What is he saying about the soil?"):
        "i-ia113hci",
    ("South Africa",
     "Semi-desert country beyond the mountain passes grows Touriga Nacional and Tinta Barocca for the Cape's top fortified reds. Which town sits at the centre of that trade?"):
        "i-57yq46ja",
    ("South America",
     "Chalky, limestone-rich pockets and tense, high-acid Malbec have made one district of Tupungato the most widely known address in the Uco Valley. Which?"):
        "i-homrlvhm",
    ("South America",
     "Gravel terraces on the upper reaches of a river immediately south of Santiago produce Chile's most widely known Cabernet Sauvignon. Which valley?"):
        "i-6wjys84h",
    ("Sparkling/Fortified/Sweet",
     "Lombardy's most widely known bottle-fermented sparkler, built largely on Chardonnay and Pinot Noir, is sold as what?"):
        "i-s218awga",
    ("Sparkling/Fortified/Sweet",
     "Of the Douro's red varieties, which is generally rated the top grape for Port?"):
        "i-766pmk9l",
    ("Sparkling/Fortified/Sweet",
     "Bottled after about two years in wood and then left to mature for decades in glass, this style is declared only in some years. Which is it?"):
        "i-z2kwbmwl",
    ("Sparkling/Fortified/Sweet",
     "A brilliant white soil that crusts over and holds winter rain through a rainless summer underpins the top Sherry vineyards. What is it called?"):
        "i-rw5381bx",
    ("Sparkling/Fortified/Sweet",
     "Between the two ways of warming Madeira, which is reserved for the top wines?"):
        "i-xpsvja8t",
    ("Viticulture & Winemaking",
     "Which soil property generally counts first for quality viticulture?"):
        "i-mdq1umc7",
    ("Wine Law",
     "An estate makes one of its country's most expensive reds and sells it under the humblest geographical tier available. What does that reveal about the tiers?"):
        "i-4b21qofu",
    ("Austria",
     "One harvest rule binds every tier of the Wachau DAC, from regional wine up to the single Ried. What is it?"):
        "c-j8kyqbip",
    ("Austria",
     "Long the most widely known holdout, the Wachau eventually took a DAC of its own. Which vintage was the first entitled to the letters?"):
        "c-1158i8x4",
    ("Austria",
     "Decades before the state moved, growers along the Danube banded together to map, rank and defend their top Rieden. Name their association."):
        "c-8pzj5ruq",
    ("Bordeaux",
     "Rounded stones the size of a fist lie metres deep across the classed Medoc vineyards. How did they get there?"):
        "c-oon0affp",
    ("Burgundy",
     "Gevrey-Chambertin's highest-priced premier cru sits above the village on ground that turns to face east, and its promotion is argued for every few years. Name it."):
        "c-z8pyzcbs",
    ("Burgundy",
     "Directly above the most widely known monopole in Vosne lies a grand cru of well under a hectare, the smallest appellation in France. Name it."):
        "c-wi2gx68b",
    ("Burgundy",
     "Morgon's longest-lived bottlings come off a dome of crumbling schist at the centre of the cru. Name that site."):
        "c-941y2sx9",
    ("Business of the Sommelier",
     "Six bottles a year of an allocated Pinot arrive only because the distributor chooses the venue, and the buyer knows the price of staying chosen. What is the venue expected to do in return?"):
        "c-8stjtgtn",
    ("California",
     "Andre Tchelistcheff arrived at Beaulieu in 1938 and spent decades insisting that one stretch of valley floor grew Napa's top Cabernet. Which appellation did he champion?"):
        "c-ab1o3lmf",
    ("California",
     "Terraces cut into east-facing benches of the Santa Lucia range sit above the worst of the Salinas Valley wind and have become Monterey's most widely known Pinot Noir ground. Name that appellation."):
        "c-xq6wo1b0",
    ("California",
     "Amador County's most widely known Zinfandel appellation had to qualify its name because a far better-known valley on the other side of the country carries the same one. What is the Californian one called?"):
        "c-naibhkw2",
    ("Classifications & Labels",
     "A grower resigns from the association whose pyramid ranked his top parcel, and from the next vintage that ranking may not appear on his label. Which kind of classification behaves that way?"):
        "c-cp46sj3y",
    ("Classifications & Labels",
     "Officials of the Prussian state ranked every vineyard along the Mosel in 1868, from the highest-taxed slopes down to the poorest, and no wine merchant had asked them to. What was that survey drawn up to do?"):
        "c-9dyi5iiy",
    ("Classifications & Labels",
     "Somewhere with no delimited wine-growing area at all decides to rank its sites. What has to be settled before any ranking can mean anything?"):
        "c-lk9rs1ha",
    ("Germany",
     "A member estate wants to bottle Sauvignon Blanc off its top classified parcel and is told the top tier is closed to it. What rule stops the wine?"):
        "c-28idtqjw",
    ("Germany",
     "Above a single farmstead outside Wiltingen rises the slope most often named first among the Saar's vineyards. Name the vineyard."):
        "c-r4jj3ip7",
    ("Italy Central & South",
     "Flaky, friable marl that splits into plates underlies many of the top sites between Florence and Siena. What is that soil called locally?"):
        "c-rdllcoig",
    ("Italy Central & South",
     "Umbria's most widely known white grows on tufa beneath a cathedral town and was historically made off-dry. Name the wine."):
        "c-payb4fpw",
    ("Italy North",
     "Dark rock laid down by undersea eruptions underlies Soave's Classico hills and is credited for the wine's saline tension. Name that rock."):
        "c-bhrkwrus",
    ("Italy North",
     "Within Valdobbiadene a single steep hill of about a hundred hectares is the highest-priced site of the whole denomination. Name it."):
        "c-wgii29u8",
    ("Producers & Icons",
     "One Champagne prestige cuvee is assembled from several declared vintages rather than from a single one, on the argument that a blend of good years beats any one of them alone, and it therefore carries no date. Name that cuvee."):
        "c-3d2sajyy",
    ("Producers & Icons",
     "A Saint-Emilion estate known for its Cabernet Franc and a Mendoza estate share a Malbec-led red grown on stony Andean ground at around a thousand metres. Name that wine."):
        "c-ud8xt1sq",
    ("South America",
     "Thin soils over granite near Punta del Este, cooled by the open South Atlantic, have drawn ambitious new wineries and Uruguay's most widely known Albarino. Which department is this?"):
        "c-5imntaa0",
    ("Sweet Wines",
     "Rounded Pyrenean pebbles cemented into a hard conglomerate underlie Jurancon's top slopes, and the rock's French name is borrowed from an English dessert. Give the name."):
        "c-89zr2592",
    ("Sweet Wines",
     "Across the Bergerac sweet belt the highest-priced rows look north over the Dordogne, an aspect planted away from almost everywhere else in France. What does it deliver here?"):
        "c-z5nzy843",
    ("Terroir: Climate & Soil",
     "A Burgundian points at a bed of roughly equal parts limestone and clay and calls it the top ground he has. Which rock has he named?"):
        "c-gbagfwra",
}


def mint(cat, q, prefix="i"):
    """Same scheme as .scripts/mint-ids.py, so these are the real minter's ids,
    save a stem corrected in place, which keeps its pinned id (PINNED_IDS)."""
    pinned = PINNED_IDS.get((cat, q))
    if pinned is not None:
        if not pinned.startswith(prefix + "-"):
            raise ValueError("pinned id %s does not carry the prefix %s" % (pinned, prefix))
        return pinned
    return prefix + "-" + b36(fnv1a64(json.dumps([cat, q])), 8)


def shuffle(opts, a, q):
    """Bake in the option order, seeded by the stem.

    Written correct-answer-first is natural and gives a spread a student can
    game without knowing anything. Ids are minted from [cat, q] and never from
    options, so shuffling cannot move an id.
    """
    h = fnv1a64("shuffle:" + q)
    idx = list(range(len(opts)))
    for i in range(len(idx) - 1, 0, -1):
        h = (h * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        j = (h >> 33) % (i + 1)
        idx[i], idx[j] = idx[j], idx[i]
    return [opts[k] for k in idx], idx.index(a)


def _det_shuffle(seq, seed):
    """Fisher-Yates driven by a fixed LCG, so the result is reproducible."""
    h = fnv1a64(seed)
    out = list(seq)
    for i in range(len(out) - 1, 0, -1):
        h = (h * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        j = (h >> 33) % (i + 1)
        out[i], out[j] = out[j], out[i]
    return out


def bake_option_order(bank, cat):
    """Deal correct-answer positions evenly across the bank, then permute.

    A per-question shuffle is independently random, which clusters at small MC
    counts: 13 questions put seven answers at position C, which a student can
    game without knowing anything. An exam bank should be balanced by
    construction, so positions are dealt round-robin, the deal itself is
    shuffled, and the distractors are ordered from the stem. The spread then
    differs by at most one at any n.

    Ids are minted from [cat, q] and never from options, so none of this can
    move an id.
    """
    mc = [e for e in bank if is_mc(e)]
    targets = _det_shuffle([i % 4 for i in range(len(mc))], "deal:" + cat)
    for e, target in zip(mc, targets):
        correct = e["opts"][e["a"]]
        rest = _det_shuffle([o for k, o in enumerate(e["opts"]) if k != e["a"]],
                            "distractors:" + e["q"])
        rest.insert(target, correct)
        e["opts"], e["a"] = rest, target


def norm(s):
    return re.sub(r"[^a-z0-9 ]+", " ", s.lower()).split()


def engine_norm(s):
    """Port of core.js norm(), so accept lists can be checked the way the app
    will actually grade them: lowercase, accents stripped, punctuation to space,
    a fixed stopword list removed, whitespace collapsed."""
    s = (s or "").lower()
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"[^a-z0-9%$ ]", " ", s)
    s = " ".join(w for w in s.split() if w not in ENGINE_STOPWORDS)
    return s.strip()


# ----------------------------------------------------------------- checks ---
def accept_problems(e):
    """Validate one short-answer entry against how core.js will grade it."""
    out = []
    stem = e["q"][:55]
    acc = e.get("accept") or []
    if not acc:
        return ["no accept list: %s" % stem]
    if not e.get("ans"):
        out.append("no ans (display answer): %s" % stem)

    seen = set()
    for a in acc:
        raw = a[1:] if a.startswith("~") else a
        if raw != raw.lower():
            out.append("accept not lowercase %r: %s" % (a, stem))
        n = engine_norm(raw)
        if not n:
            out.append("accept %r normalises to nothing, can never match: %s" % (a, stem))
            continue
        if n in seen:
            out.append("accept %r duplicates another entry once normalised: %s" % (a, stem))
        seen.add(n)
        # Below four characters matchSA falls through to exact-match only. That is
        # worth surfacing normally, but under ex=True exact matching is the whole
        # point of the entry, so it would be pure noise.
        # A short entry only matches exactly, which is worth surfacing unless it
        # is a deliberate shorthand sitting alongside a fuller form in the same
        # list ("six" beside "six half turns"), or the question is ex=True where
        # exact matching is the whole point.
        covered = any(other is not a and n in engine_norm(other.lstrip("~")).split()
                      for other in acc)
        # A purely numeric entry ("80%", "6") is meant to be exact: matchSA has a
        # dedicated numeric branch for it, and no spelled-out variant covers it
        # because engine_norm keeps the percent sign.
        numeric = re.match(r"^[\d.,%$]+$", n) is not None
        if len(n) < 4 and not a.startswith("~") and not e.get("ex") and not covered and not numeric:
            out.append("accept %r is short, so only an exact match will grade it: %s" % (a, stem))
    return out


def structural(bank, syllabus, cat, prefix="i"):
    """Shape, coverage, accept-list and answer-spread checks."""
    problems = []

    counts = Counter(e["block"] for e in bank)
    for block, target in syllabus:
        if counts[block] != target:
            problems.append("block %r: %d written, %d targeted" % (block, counts[block], target))
    for block in counts:
        if block not in {b for b, _ in syllabus}:
            problems.append("block %r is not in the syllabus" % block)

    seen_q, seen_id = set(), {}
    for e in bank:
        stem = e["q"][:55]
        if is_mc(e):
            if len(e["opts"]) != 4:
                problems.append("not 4 options: %s" % stem)
            if not (0 <= e["a"] < len(e["opts"])):
                problems.append("answer index out of range: %s" % stem)
            if len(set(e["opts"])) != len(e["opts"]):
                problems.append("duplicate option text: %s" % stem)
        else:
            problems += accept_problems(e)
        if not e.get("exp"):
            problems.append("no explanation: %s" % stem)
        if e["q"] in seen_q:
            problems.append("duplicate stem: %s" % stem)
        seen_q.add(e["q"])
        i = mint(cat, e["q"], prefix)
        if i in seen_id:
            problems.append("id collision %s" % i)
        seen_id[i] = e["q"]

    mc = [e for e in bank if is_mc(e)]
    spread = Counter(e["a"] for e in mc)
    for pos, n in spread.items():
        if mc and n > len(mc) * 0.5:
            problems.append("answer position %d holds %d of %d MC" % (pos, n, len(mc)))

    # Can a student beat chance from option LENGTH alone? Position is dealt
    # evenly by bake_option_order, but nothing ever looked at length, and a
    # correct option is naturally longer because it carries the qualification
    # that makes it true.
    #
    # MEASURE THE RANK, NOT "IS IT THE LONGEST". The first version of this
    # counted keys that were the longest option, and a repair pass aimed at that
    # number pushed exactly one distractor two characters past the key in 24
    # questions. The count fell from 76% to 31% and the category got no harder:
    # "pick the second-longest" now scored 55%. Ranking the four options and
    # recording where the key lands cannot be gamed that way, because moving the
    # key between ranks just moves the peak.
    #
    # With no signal the key is uniform across the four ranks at 25% each, so
    # the worst rank share IS what a knowledge-free student scores. Reported
    # rather than blocked, because when this was added eighteen categories were
    # over 45% and the repair is editorial, not mechanical. That backlog is now
    # closed - the corpus reads 28.1% and no category is over 45% - so a future
    # category that trips this is a new defect, not the old one.
    #
    # THE RANK METRIC HAS ITS OWN BLIND SPOT, found the same way the first one
    # was — by measuring a strategy it does not measure. A repair pass that
    # hits a flat 25/25/25/25 by pushing keys to the length EXTREMES scores
    # perfectly here while leaving the key easy to spot as the odd one out.
    # Wave 1 of the option-length repair did exactly that: it took six
    # categories from 64-79% down to 27-31% on len_guess, and the outlier
    # strategy came out at 34.7% against 22.3% for the categories written
    # correctly from the start. The repair was real — "pick the longest" fell
    # to chance — but it left a signal the headline number could not see.
    #
    # So two more strategies are reported beside it:
    #   len_outlier   pick the option whose length is furthest from the mean of
    #                 the other three. Chance is 25%.
    #   len_points    what a visible standout is actually WORTH, in points.
    #
    # len_points is the one to steer by, and it exists because a bound in one
    # direction gets driven straight through. Wave 2A of the repair was briefed
    # to keep "key is the visibly longest option" under 10%. It came back at a
    # perfect 0.0% - and 0% is a signal too. A student who notices that the
    # conspicuously long option is never right eliminates it and guesses from
    # three, scoring 33% instead of 25%. So the target was never "low"; it is
    # "indistinguishable from chance", and only a metric that punishes BOTH
    # directions can say that. Given a standout exists, the student uses
    # whichever rule pays:
    #
    #     best   = max(key_rate, (100 - key_rate) / 3)      chance = 25
    #     points = how often a standout exists  x  (best - 25)
    #
    # Measured over the corpus: categories written correctly from the start buy
    # +0.7 points, the unrepaired backlog +15.6, wave 1 (rank metric only) +6.5,
    # wave 2A (overshot to 0%) +1.7. Under +1.5 is the floor worth chasing.
    #
    # Aim for the key to sit INSIDE the pack, not at either extreme.
    len_rank = [0, 0, 0, 0]
    n_outlier = 0
    n_standout = 0
    n_standout_key = 0
    for e in mc:
        lens = [len(o) for o in e["opts"]]
        order = sorted(range(len(lens)), key=lambda k: -lens[k])
        len_rank[order.index(e["a"])] += 1

        others = float(len(lens) - 1)
        dev = [abs(lens[i] - (sum(lens) - lens[i]) / others) for i in range(len(lens))]
        if dev.index(max(dev)) == e["a"]:
            n_outlier += 1

        ranked = sorted(lens, reverse=True)
        if ranked[0] - ranked[1] >= DECISIVE_GAP:
            n_standout += 1
            if order[0] == e["a"]:
                n_standout_key += 1

    pct = (lambda n: (100.0 * n / len(mc)) if mc else 0.0)
    key_rate = (100.0 * n_standout_key / n_standout) if n_standout else 25.0
    best = max(key_rate, (100.0 - key_rate) / 3.0)
    freq = (float(n_standout) / len(mc)) if mc else 0.0
    return problems, {
        "spread": dict(sorted(spread.items())),
        "ids": len(seen_id),
        "mc": len(mc),
        "sa": len(bank) - len(mc),
        "len_rank": len_rank,
        "len_guess": (100.0 * max(len_rank) / len(mc)) if mc else 0.0,
        "len_outlier": pct(n_outlier),
        "len_standout": pct(n_standout),
        "len_standout_n": n_standout,
        "len_key_rate": key_rate,
        "len_points": freq * (best - 25.0),
        "len_rule": ("pick" if key_rate >= (100.0 - key_rate) / 3.0 else "eliminate"),
        "len_points_solid": n_standout >= STANDOUT_MIN_N,
    }


NEG_WORDS = {"not", "no", "never", "without", "lack", "lacks", "lacking",
             "absence", "opposite", "rather", "wrong", "incorrect", "dont"}

# Exclusion frames carrying no NEG_WORDS token: "anything but moromi" contains
# no negation word, so the token guard never fired and the containment branch
# graded it correct on every non-ex short answer probed. Bigrams rather than a
# bare "but" in NEG_WORDS, because bare "but" would block correct elaborations
# like "moromi but unpressed".
# "don't" normalises to 'don t', which no token can see, so it rides in
# NEG_PHRASES; the verb bigrams block reversals like 'stop buying the rest
# of the book' that carry no negation word. Bigrams rather than bare
# stop/avoid/refuse tokens, because correct answers legitimately contain
# those verbs ('avoid oxidation') and would be wrongly blocked.
NEG_PHRASES = ("anything but", "everything but", "all but", "don t",
               "stop buying", "stops buying", "stopped buying",
               "refuse to", "refuses to", "refused to",
               "avoid buying", "avoids buying",
               "cease buying", "ceases buying",
               "decline to", "declines to", "declined to")


def _negated_against(input_norm, accept_norm):
    """Mirror of core.js negatedAgainst. A containment match cannot see a "not",
    so the guard fires when the INPUT carries a negation the accepted phrase does
    not. Exact matches are returned before this is consulted, so an answer that
    legitimately contains a negation still grades."""
    toks = set(input_norm.split())
    if not ((toks & NEG_WORDS) or any(p in input_norm for p in NEG_PHRASES)):
        return False
    return not (set(accept_norm.split()) & NEG_WORDS)


def match_sa(entry, text, exact_ans=True):
    """Port of core.js matchSA, so an accept list can be tested the way the app
    will actually grade it, including the ~strict, numeric and containment
    branches.

    `exact_ans` mirrors core.js's short-circuit: the displayed answer always
    grades. Only SA() passes False, and it has to. SA() prepends `ans` to the
    accept list precisely WHEN the answer does not otherwise grade, so if it
    asked the short-circuiting matcher it would always be told the answer is
    fine and would never prepend anything. That would quietly narrow every
    generated accept list in Rank I and II — the entries also serve the
    containment branch, so a student typing a superset of the model answer
    would stop grading. Keeping SA() on the strict matcher leaves both shipped
    banks byte-identical.
    """
    a = engine_norm(text)
    if not a:
        return False
    if exact_ans:
        ans = entry.get("ans")
        if isinstance(ans, str) and ans and a == engine_norm(ans):
            return True
    input_nums = re.findall(r"\d+(?:\.\d+)?", a)

    def norm_num(x):
        x = re.sub(r"[,$%\s]", "", str(x).lower())
        x = re.sub(r"\.0+$", "", x)
        return re.sub(r"dollars?", "", x).strip()

    for acc in entry.get("accept") or []:
        if acc.startswith("~"):
            nc = engine_norm(acc[1:])
            if nc and (a == nc or (len(nc) >= 4 and not _negated_against(a, nc) and
                                   re.search(r"(^| )%s( |$)" % re.escape(nc), a))):
                return True
            continue
        na = engine_norm(acc)
        if not na:
            continue
        if a == na:
            return True
        if entry.get("ex"):
            continue
        if re.match(r"^\$?\d+(\.\d+)?%?$", acc.strip()):
            if not _negated_against(a, na) and any(norm_num(n) == norm_num(acc) for n in input_nums):
                return True
            continue
        if len(na) >= 4 and not _negated_against(a, na) and            re.search(r"(^| )%s( |$)" % re.escape(na), a):
            return True
        aw, nw = len(a.split()), len(na.split())
        import math
        if len(a) >= 5 and not _negated_against(a, na) and aw >= max(1, math.ceil(nw * 0.6)) and            re.search(r"(^| )%s( |$)" % re.escape(a), na):
            return True
        if len(na) >= 5 and not _negated_against(a, na) and re.search(r"[a-z]", na) and            (na in a or (a in na and len(a) >= 5 and aw >= max(1, math.ceil(nw * 0.6)))):
            return True
    return False


def self_grading_problems(bank):
    """Every short answer must grade its OWN displayed answer as correct.

    The most consequential accept-list bug there is: a student reads `ans` on
    the review screen, types exactly that next time, and is marked wrong.
    Nothing else catches it.
    """
    out = []
    for e in bank:
        if is_mc(e):
            continue
        if not match_sa(e, e.get("ans", "")):
            out.append("its own ans would grade WRONG: %r (ans %r)"
                       % (e["q"][:44], e.get("ans", "")[:50]))
    return out


def loose_tilde_problems(bank):
    """Flag single-word '~' accepts, which match that word anywhere in the input.

    Found by an adversarial fact-check, not by any check written here: '~young'
    on a question about serving young wine before old grades "old wine first,
    young wine second" as correct, confirming a student in the exact reverse of
    the rule. The tilde was documented as a strict match and is not one.

    A multi-word tilde entry is far safer, since a whole phrase appearing inside
    a wrong answer is unlikely. The single-word case is the trap, and ex=True is
    the genuine strict mode.

    Flagging EVERY single-word tilde produces mostly noise: '~coravin' is
    harmless because no wrong answer to that question contains "coravin". The
    discriminator is whether the word RECURS ELSEWHERE IN THE CATEGORY. If it
    turns up in other stems, answers or explanations, it is live vocabulary in
    this subject and a wrong answer plausibly contains it, which is exactly how
    '~young' came to grade "old wine first, young wine second" as correct.
    """
    corpus = " ".join(
        engine_norm(" ".join([e.get("q", ""), e.get("ans", ""), e.get("exp", "")] +
                             list(e.get("opts") or [])))
        for e in bank
    ).split()
    from collections import Counter
    freq = Counter(corpus)

    out = []
    for e in bank:
        # Deliberately NOT skipping ex=True. In core.js the '~' branch returns or
        # continues before the ex check is ever reached, so ex=True does not make
        # a tilde entry strict. Skipping those questions here left the riskiest
        # combination unchecked.
        if is_mc(e):
            continue
        own = set(engine_norm(" ".join([e.get("q", ""), e.get("ans", ""), e.get("exp", "")])).split())
        for a in e.get("accept") or []:
            if not a.startswith("~"):
                continue
            n = engine_norm(a[1:])
            if not n or len(n.split()) != 1:
                continue
            # Occurrences beyond this question's own stem/answer/explanation.
            elsewhere = freq[n] - (1 if n in own else 0)
            if elsewhere >= 2:
                out.append("accept %r is one word and %r appears %d more times in this "
                           "category, so a wrong answer can contain it; use ex=True with "
                           "exact phrasings: %r" % (a, n, elsewhere, e["q"][:44]))
    return out


# A token set rather than a regex: an escaped word-boundary in this file was
# once written as a literal backspace byte, so the pattern silently matched
# nothing and the check reported clean. Tokens cannot be mangled that way.
COMPOUND_WORDS = {"two", "three", "both", "pair", "each"}


def compound_answer_problems(bank):
    """Flag a question demanding several items whose accept list takes one word.

    The tilde-recurrence check misses this: '~fino' on "Which TWO Sherry styles
    are served cold?" grades "fino and amontillado" correct, because the entry
    only ever verifies half the answer. Amontillado is oxidatively aged and is
    the opposite of what the question tests. Found by adversarial fact-check.
    """
    out = []
    for e in bank:
        if is_mc(e) or not (set(engine_norm(e.get("q", "")).split()) & COMPOUND_WORDS):
            continue
        for a in e.get("accept") or []:
            n = engine_norm(a[1:] if a.startswith("~") else a)
            if n and len(n.split()) == 1:
                out.append("stem asks for several items but accept %r is one word, so it "
                           "grades a half-right answer as correct: %r" % (a, e["q"][:44]))
    return out


NEGATION_FRAMES = [
    "not %s", "no %s", "lack of %s", "absence of %s", "without %s",
    "%s is wrong", "rather than %s", "opposite of %s", "never %s",
]


def negation_probe_problems(bank):
    """Probe every short answer with negated forms of its own answer.

    This is the general form of a bug two adversarial reviewers found and the
    earlier heuristics only approximated. Any accept entry that core.js matches
    by CONTAINMENT will also match a wrong answer that contains it inside a
    negation, because containment cannot see the "not":

        accept ['~vibration'] grades "absence of vibration"        -> CORRECT
        accept ['~oxidation'] grades "reduction rather than oxidation" -> CORRECT
        accept ['fifo']       grades "not fifo, lifo"              -> CORRECT

    Rather than guessing which words are risky, construct the negations from the
    question's own answer and accept list and check the grader rejects them. If
    the student can be marked right for saying the opposite, the entry is unsafe
    whatever it looks like.
    """
    out = []
    for e in bank:
        if is_mc(e):
            continue
        seeds = [e.get("ans", "")] + [a[1:] if a.startswith("~") else a
                                      for a in (e.get("accept") or [])]
        seen = set()
        for seed in seeds:
            n = engine_norm(seed)
            if not n or n in seen:
                continue
            seen.add(n)
            for frame in NEGATION_FRAMES:
                probe = frame % n
                if match_sa(e, probe):
                    out.append("grades the NEGATION %r as correct, so a student can be "
                               "marked right for saying the opposite: %r"
                               % (probe, e["q"][:44]))
                    break
            else:
                continue
            break
    return out


# A threshold answer can be inverted without any negation word at all. These
# frames flip a minimum into a maximum and back; the grader cannot see the
# difference because "less", "over" and "maximum" are not negations, so
# negation_probe_problems never fires on them.
# Only frames that are wrong in BOTH directions. "two years minimum" restates a
# minimum and is a correct phrasing of it, so framing it as an inversion just
# produces a false positive on every floor question; the same goes for "up to"
# and "at most" against a ceiling. A strict comparative is wrong either way,
# because the answer is the threshold itself and not a range excluding it.
COMPARATIVE_FRAMES = [
    "less than %s", "fewer than %s", "under %s", "below %s",
    "more than %s", "over %s", "above %s", "exceeding %s", "greater than %s",
]

# Only worth probing where the answer is a threshold: a number, or a spelled
# number. Probing "less than Chardonnay" is noise, and an over-firing check
# gets ignored, which is how two earlier checks died.
NUMBERISH = re.compile(
    r"\d|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|"
    r"thirteen|fourteen|fifteen|sixteen|eighteen|twenty|thirty|forty|fifty|"
    r"sixty|seventy|eighty|ninety|hundred|thousand)\b", re.I)


def comparative_probe_problems(bank):
    """Probe threshold answers with inversions of their own magnitude.

    negation_probe_problems catches "not X". It cannot catch "less than X",
    because there is no negation in it. Found in Spirits & Cocktails: a question
    asking the MINIMUM bottling strength of cachaca graded "less than 38 per
    cent", "up to 38 per cent" and "38 per cent maximum" as correct, and a
    question asking the MAXIMUM cask size graded "more than 700 litres".

    Which direction is wrong depends on whether the stem asks for a floor or a
    ceiling, and no string test can read that. So this does not try: it flags
    ANY threshold answer whose accept list grades an inversion in EITHER
    direction, and leaves a human to decide. The repair is ex=True with the
    phrasings actually taken, which is what the docstring on SA() already
    recommends for this shape of answer.
    """
    out = []
    for e in bank:
        if is_mc(e):
            continue
        ans = e.get("ans", "")
        if not NUMBERISH.search(ans):
            continue
        n = engine_norm(ans)
        if not n:
            continue
        listed = {engine_norm(a[1:] if a.startswith("~") else a)
                  for a in (e.get("accept") or [])}
        for frame in COMPARATIVE_FRAMES:
            probe = frame % n
            if engine_norm(probe) == n:
                continue                      # frame vanished under norm
            if engine_norm(probe) in listed:
                continue                      # the author took this one deliberately
            if match_sa(e, probe):
                out.append("grades the INVERSION %r as correct, so a threshold "
                           "reads the same in both directions: %r"
                           % (probe, e["q"][:44]))
                break
    return out


# THE CROSS-QUESTION GIVEAWAY, and why there is no check for it.
#
# One question's stem or explanation can hand over another's answer, making the
# second free to anyone who met the first. Verifiers found four in one wave: a
# New Zealand stem naming "Marlborough clay ... Pinot Noir" while another asked
# which grape fills Marlborough's clay side valleys, and a South Africa
# explanation naming Constantia as the governor's own farm and the oldest ward,
# which is precisely the next question's answer.
#
# Mechanising it was tried and the numbers are recorded here so it is not tried
# again the same way. Flagging any answer of two words or more appearing in
# another question's stem or explanation fires on 319 of 1,824 questions, 17%,
# almost all of it a topical bank naming its own subject. Restricting to stems
# only gives 137, still 7.5%. Restricting further to answers of three words or
# more gives 25, a usable 1.4% — but it MISSES BOTH REAL CASES, because "Pinot
# Noir" is two words and "Constantia" is one.
#
# So the precise variants cannot see the defect and the variants that can see it
# are noise. The signal is semantic: a stem supplying the other question's
# defining context, not merely its answer string. That is the third class this
# project has failed to mechanise, after the label-word probe and the first
# tilde heuristic, and like them it stays a human-review item rather than
# shipping as a check that would be switched off within a week.


def cross_accept_problems(bank):
    """Catch an accept list broad enough to grade a DIFFERENT question's answer
    correct. A loose entry like 'acid' is the classic way a bank starts marking
    wrong answers right, and it cannot be seen by looking at one question."""
    out = []
    sa = [e for e in bank if not is_mc(e)]
    for e in sa:
        mine = engine_norm(e.get("ans", ""))
        if not mine:
            continue
        for other in sa:
            if other is e:
                continue
            # Under ex=True the other question's accepts match EXACTLY, so they
            # cannot swallow this question's answer by containment and the
            # analysis below does not apply to them.
            if other.get("ex"):
                continue
            for a in other.get("accept") or []:
                if a.startswith("~"):
                    continue
                na = engine_norm(a[1:] if a.startswith("~") else a)
                # An entry that simply IS its own question's answer is legitimate
                # even when another question shares that answer: "acidity" on a
                # question answered "Acidity" is not too broad. The real target
                # is a generic fragment like "serve it".
                if na == engine_norm(other.get("ans", "")):
                    continue
                if len(na) >= 4 and re.search(r"(^| )%s( |$)" % re.escape(na), mine):
                    out.append("accept %r on %r would also grade the answer to %r"
                               % (a, other["q"][:40], e["q"][:40]))
    return out


def duplicate_answers(bank, limit=0.85, min_words=5):
    """Flag two questions in one bank whose correct answers are near-identical.

    Neither of the other checks sees this: cross_accept_problems only looks at
    short answers, and the similarity check only compares against the source.
    Two questions testing the same fact is a quality problem in its own right —
    a student meets what reads as the same question twice.

    min_words is what makes it usable. Short answers coincide harmlessly: two
    Bordeaux questions can both answer "Cabernet Sauvignon" while testing
    completely different things. A long answer repeated is redundancy, because
    the odds of independently writing the same nine-word sentence twice are not
    coincidence.
    """
    from difflib import SequenceMatcher
    def answer(e):
        return e["opts"][e["a"]] if is_mc(e) else e.get("ans", "")
    out = []
    for i, a in enumerate(bank):
        na = engine_norm(answer(a))
        if len(na.split()) < min_words:
            continue
        for b in bank[i + 1:]:
            nb = engine_norm(answer(b))
            if len(nb.split()) < min_words:
                continue
            r = SequenceMatcher(None, na, nb).ratio()
            if r >= limit:
                out.append("answers %.0f%% alike, likely redundant: %r / %r"
                           % (r * 100, a["q"][:44], b["q"][:44]))
    return out


# Stem constructions that have actually produced a collision with the imported
# bank. Each earned its place by being flagged at least once — the point is that
# documenting "vary your templates" in the README did not stop them being
# reached for again, so the rule is enforced here instead of trusted.
BANNED_TEMPLATES = [
    ("is best described as", "flagged in Viticulture twice and Burgundy once"),
    ("are there", "Burgundy: 'How many Beaujolais crus are there?'"),
    ("made by which method", "Burgundy: collided with a Prosecco question"),
    ("which is the largest", "Burgundy: collided with a Northern Rhone question"),
    ("what share of", "Burgundy: collided with the same Grand Cru share question"),
    ("defined as", "Tasting & Service: collided with a Vinification question"),
]


def banned_template_problems(bank):
    """Flag stem constructions with a collision history.

    These are not forbidden English; they are constructions that two authors
    independently reach for when asking the same kind of question, which is
    exactly how a stem ends up matching a source it was never read from.
    """
    out = []
    for e in bank:
        stem = " ".join(norm(e["q"]))
        for phrase, why in BANNED_TEMPLATES:
            if phrase in stem:
                out.append("stem uses %r, which has collided before (%s): %r"
                           % (phrase, why, e["q"][:60]))
    return out


# An explanation may not point at an option by POSITION. bake_option_order
# deals the correct answer round-robin and orders the distractors from the
# stem, so "the second option" names whatever landed there at build time,
# which is never reliably what the author meant. In Austria all three
# instances were wrong once dealt, and one of them told the student that the
# option they had just got right was Germany's VDP pyramid.
OPTION_POSITION = re.compile(
    r"\b(?:first|second|third|fourth|last|final)\s+(?:option|answer|choice|distractor)\b"
    r"|\bthe\s+(?:other\s+)?(?:two|three)\s+(?:options|answers|choices)\s+above\b",
    re.I)

# The lettered form has to stay case-sensitive. Lower-cased it matches ordinary
# prose: "being an option a country weighs up" flagged a Wine Law explanation
# that names no option at all. Anyone actually pointing at an option writes the
# label the way the app would print it.
OPTION_LETTER = re.compile(r"\b(?:[Oo]ption|[Aa]nswer|[Cc]hoice)\s+[ABCD]\b")


def option_reference_problems(bank):
    """Flag an explanation or stem that identifies an option by its position."""
    out = []
    for e in bank:
        for field in ("q", "exp"):
            text = e.get(field) or ""
            m = OPTION_POSITION.search(text) or OPTION_LETTER.search(text)
            if m:
                out.append(
                    "%s refers to an option by position (%r); bake_option_order "
                    "re-deals positions, so name the option instead: %r"
                    % ("stem" if field == "q" else "explanation",
                       m.group(0), e["q"][:60]))
    return out


def template_variety(bank):
    """Flag stem-template ruts, the pilot's finding.

    Independent authorship removed content dependence but not construction
    dependence. Looks at the bank on its own terms, with no reference to source.
    """
    openers = Counter(" ".join(norm(e["q"])[:3]) for e in bank)
    limit = max(2, int(len(bank) * OPENER_SHARE_LIMIT))
    problems = [
        "stem opener %r used %d times (limit %d)" % (op, n, limit)
        for op, n in openers.most_common() if n > limit
    ]
    return problems, openers


# ------------------------------------------------------------------- emit ---
def emit(bank, cat, slug, prefix="i", rank="Rank I", varname=None):
    varname = varname or ("REWRITE_" + re.sub(r"[^A-Z0-9]+", "_", slug.upper()))
    out = io.StringIO()
    out.write("/* ============ %s rewrite: %s ============\n" % (rank, cat))
    out.write("   Written independently from the syllabus in rewrite/categories/, NOT from\n")
    out.write("   the imported bank it replaces. Generated file - edit the category module,\n")
    out.write("   not this. Ids use the same FNV-1a scheme as .scripts/mint-ids.py.\n")
    out.write("   ============ */\n")
    out.write("var %s=[\n" % varname)
    rows = []
    for e in bank:
        row = {"id": mint(cat, e["q"], prefix), "cat": cat, "q": e["q"]}
        if is_mc(e):
            row["opts"] = e["opts"]
            row["a"] = e["a"]
        else:
            row["sa"] = 1
            row["accept"] = e["accept"]
            row["ans"] = e["ans"]
            if e.get("ex"):
                row["ex"] = 1
        row["exp"] = e["exp"]
        rows.append(json.dumps(row, ensure_ascii=False))
    out.write(",\n".join(rows))
    out.write("\n];\n")
    text = out.getvalue()
    dest = os.path.join(HERE, "pilot-%s.js" % slug)
    io.open(dest, "w", encoding="utf-8", newline="\n").write(text)
    return dest, len(text)
