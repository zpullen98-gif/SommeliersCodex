/* The Sommelier's Codex — service worker.
   Bump CACHE on every deploy; that string is the whole update mechanism. */
const CACHE = 'codex-v173';
importScripts('./js/data-teaching-images.js?v=4', './js/teaching-cache.js?v=1');

/* Both the reviewed SVG atlas and original JPG maps stay out of ASSETS.

   That list is installed in one atomic addAll: one missing or slow image and
   the worker never installs, and the reader keeps a stale app or none at all.
   The maps are also large, and everything in ASSETS is re-downloaded in full
   on every CACHE bump.

   The reviewed maps use an installation-specific cache filled only on request.
   Both map cache names avoid the codex-/oot-codex- shell prefixes, so shell
   updates retain saved maps. Original JPGs remain readable from the legacy
   shared cache; atlas-cache.js removes only this installation's exact keys. */
const MAP_ROOT = new URL('./maps/', self.location.href);
const MAPS = 'codexmaps-v3-' + encodeURIComponent(new URL('./', self.location.href).pathname);
const PREVIOUS_MAPS = 'codexmaps-v2-' + encodeURIComponent(new URL('./', self.location.href).pathname);
const LEGACY_MAPS = 'codexmaps-v1';
const FIELD_ROOT = new URL('./maps/regions-v1/', self.location.href);
const FIELD_CACHE = 'codexfields-v1-' + new URL('./', self.location.href).pathname.replace(/[^a-z0-9]/gi, '_');

/* The house's whole bottle list (shared/packs/<pack id>.winelist.v1.json,
   read by codex29's The full list) lives in a cache of its own for the same
   reason as the maps: a codex-vN bump re-fetches only ASSETS and reaps the
   old CACHE, and a list kept there would go stale or go missing after a
   deploy. It is served NETWORK FIRST, so a new edition of the list is read as
   soon as the network answers, and the copy kept here answers offline after
   one visit. Again no hyphen after "codex", so activate never reaps it. */
const LIST = 'codexlist-v1';
const LIST_RE = /\/shared\/packs\/[a-z0-9-]+\.winelist\.v\d+\.json$/;

/* The regions' reading (js/regions/<sheet>.json, one file per atlas sheet
   and one for the map-less countries, written by build-regions.cjs) stays
   out of ASSETS: together near 2 MB, it would be downloaded in full at every
   install and every bump. js/data-regions.js, the index, is in ASSETS and
   carries each file's stamp; codex39 asks for js/regions/<sheet>.json?v=<stamp>
   the first time a page of that sheet opens. The file is kept here, matched
   by its exact address, so a new stamp is a new fetch and the older copy of
   that file is dropped once the new one is stored; with no network the last
   copy kept answers. No hyphen after "codex", so activate never reaps it. */
const REGIONS_ROOT = new URL('./js/regions/', self.location.href);
const REGIONS_CACHE = 'codexregions-v1-' + encodeURIComponent(new URL('./', self.location.href).pathname);

const ASSETS = [
  './',
  './index.html',
  './js/oot-service.js',
  './css/service-day.css',
  './manifest.webmanifest',
  './css/codex.css',
  './css/house.css',
  './css/house-surfaces.css',
  './css/house-study.css',
  './css/house-list.css',
  './css/house-fulllist.css',
  './css/house-maps.css',
  './css/house-teaching.css',
  './css/house-visual-studies.css',
  './css/house-culinary-studies.css',
  './css/house-cellar-compass.css',
  './css/house-learning.css',
  './css/house-library-search.css',
  './css/house-field-atlas.css',
  './css/house-workshop.css',
  './css/house-atlas-nav.css',
  './css/house-learning-flow.css',
  './css/house-answer-learning.css',
  './css/house-training-assessment.css',
  './css/house-training-recovery.css',
  './css/house-atlas-context.css',
  './css/seminar.css',
  './css/floor.css',
  './assets/codex-library-v1.webp',
  './assets/scene-courtyard-v1.webp',
  './assets/scene-tasting-v1.webp',
  './assets/scene-grapes-v1.webp',
  './assets/scene-atlas-v1.webp',
  './assets/scene-study-v1.webp',
  './assets/scene-library-v1.webp',
  './assets/scene-observatory-v1.webp',
  './assets/codex-atlas-room-v2.webp',
  './atlas-sources.html',
  './js/data-questions.js',
  './js/reference.js',
  './js/core.js',
  './js/codex2.js',
  './js/codex3.js',
  './js/codex4.js',
  './js/codex5.js',
  './js/data-primers.js',
  './js/codex6.js',
  './js/data-intro.js',
  './js/data-primers-intro.js',
  './js/data-grapes-plus.js',
  './js/data-tasting.js',
  './js/data-floor.js',
  './js/data-pairing.js',
  './js/data-maps.js',
  './js/data-advanced.js',
  './js/data-primers-advanced.js',
  './js/data-master.js',
  './js/data-primers-master.js',
  './js/codex7.js',
  './js/codex8.js',
  './js/codex9.js',
  './js/codex10.js',
  './js/codex11.js',
  './js/codex12.js',
  './js/codex13.js',
  './js/codex14.js',
  './js/codex15.js',
  './js/data-producers.js',
  './js/menu-desk.js',
  './js/wine-rows.js',
  './js/codex16.js',
  './js/codex17.js',
  './js/codex18.js',
  './js/codex19.js',
  './js/codex20.js',
  './js/codex21.js',
  './js/codex22.js',
  './js/codex23.js',
  './js/codex24.js',
  './js/codex25.js',
  './js/rewrite-preview.js',
  './js/codex26.js',
  './js/codex27.js',
  './js/codex28.js',
  './js/codex29.js',
  './js/codex30.js',
  './js/data-atlas-v2.js',
  './js/atlas-cache.js',
  './js/codex31.js',
  './js/codex32.js',
  './js/data-teaching-images.js',
  './js/teaching-cache.js',
  './js/codex33.js',
  './js/codex34.js',
  './js/codex35.js',
  './js/data-visual-studies.js',
  './js/codex36.js',
  './js/data-culinary-studies.js',
  './js/codex37.js',
  './js/codex38.js',
  './js/data-regions.js',
  './js/data-service-ref.js',
  './js/codex39.js',
  './js/data-cellar-compass.js',
  './js/codex40.js',
  './js/codex41.js',
  './js/codex42.js',
  './js/codex43.js',
  './js/codex44.js',
  './js/data-field-atlas.js',
  './js/codex45.js',
  './js/codex46.js',
  './js/codex47.js',
  './js/house-learning-flow.js',
  './js/codex48.js',
  './js/codex49.js',
  './js/codex50.js',
  './js/codex51.js',
  './js/atlas-context.js',
  './js/codex52.js',
  './js/data-cms.js',
  './js/data-grid.js',
  './js/codex53.js',
  './js/codex54.js',
  './js/codex55.js',
  './js/codex56.js',
  './js/data-grapes-table.js',
  './js/codex57.js',
  './js/data-flagships.js',
  './js/flagships/champagne.js',
  './js/flagships/burgundy-chablis.js',
  './js/flagships/burgundy-nuits.js',
  './js/flagships/burgundy-beaune.js',
  './js/flagships/bordeaux-left.js',
  './js/flagships/bordeaux-right.js',
  './js/flagships/bordeaux-sauternes.js',
  './js/flagships/rhone-north.js',
  './js/flagships/rhone-south.js',
  './js/flagships/loire.js',
  './js/flagships/alsace.js',
  './js/flagships/beaujolais.js',
  './js/flagships/piedmont.js',
  './js/flagships/tuscany-chianti.js',
  './js/flagships/tuscany-montalcino.js',
  './js/flagships/tuscany-bolgheri.js',
  './js/flagships/veneto.js',
  './js/flagships/friuli.js',
  './js/flagships/trentino-alto-adige.js',
  './js/flagships/campania.js',
  './js/flagships/sicily.js',
  './js/flagships/rioja.js',
  './js/flagships/ribera-del-duero.js',
  './js/flagships/priorat.js',
  './js/flagships/jerez.js',
  './js/flagships/rias-baixas.js',
  './js/flagships/douro.js',
  './js/flagships/madeira.js',
  './js/flagships/mosel.js',
  './js/flagships/rheingau.js',
  './js/flagships/pfalz.js',
  './js/flagships/wachau.js',
  './js/flagships/burgenland.js',
  './js/flagships/tokaj.js',
  './js/flagships/santorini.js',
  './js/flagships/napa.js',
  './js/flagships/sonoma.js',
  './js/flagships/central-coast.js',
  './js/flagships/willamette.js',
  './js/flagships/columbia.js',
  './js/flagships/barossa.js',
  './js/flagships/margaret-river.js',
  './js/flagships/hunter.js',
  './js/flagships/coonawarra.js',
  './js/flagships/marlborough.js',
  './js/flagships/central-otago.js',
  './js/flagships/stellenbosch.js',
  './js/flagships/swartland.js',
  './js/flagships/mendoza.js',
  './js/flagships/maipo.js',
  './js/flagships/colchagua.js',
  './js/flagships/provence.js',
  './js/flagships/languedoc-roussillon.js',
  './js/flagships/jura.js',
  './js/flagships/savoie.js',
  './js/flagships/south-west-france.js',
  './js/flagships/corsica.js',
  './js/flagships/lombardy.js',
  './js/flagships/umbria.js',
  './js/flagships/abruzzo.js',
  './js/flagships/puglia.js',
  './js/flagships/sardinia.js',
  './js/flagships/emilia-romagna.js',
  './js/flagships/marche.js',
  './js/flagships/liguria-valle-d-aosta.js',
  './js/flagships/lazio.js',
  './js/flagships/calabria-basilicata.js',
  './js/flagships/bierzo.js',
  './js/flagships/rueda-toro.js',
  './js/flagships/navarra.js',
  './js/flagships/penedes.js',
  './js/flagships/la-mancha.js',
  './js/flagships/jumilla-yecla.js',
  './js/flagships/canary-islands.js',
  './js/flagships/txakoli.js',
  './js/flagships/ribeiro-ribeira-sacra.js',
  './js/flagships/vinho-verde.js',
  './js/flagships/dao.js',
  './js/flagships/bairrada.js',
  './js/flagships/lisboa.js',
  './js/flagships/tejo.js',
  './js/flagships/setubal.js',
  './js/flagships/alentejo.js',
  './js/flagships/ahr.js',
  './js/flagships/nahe.js',
  './js/flagships/rheinhessen.js',
  './js/flagships/franken.js',
  './js/flagships/wurttemberg.js',
  './js/flagships/baden.js',
  './js/flagships/mittelrhein.js',
  './js/flagships/wien.js',
  './js/flagships/weinviertel.js',
  './js/flagships/steiermark.js',
  './js/flagships/eger.js',
  './js/flagships/matra.js',
  './js/flagships/sopron.js',
  './js/flagships/badacsony.js',
  './js/flagships/somlo.js',
  './js/flagships/szekszard.js',
  './js/flagships/villany.js',
  './js/flagships/kunsag.js',
  './js/flagships/naoussa.js',
  './js/flagships/amyndeon.js',
  './js/flagships/goumenissa.js',
  './js/flagships/rapsani.js',
  './js/flagships/nemea.js',
  './js/flagships/mantinia.js',
  './js/flagships/crete.js',
  './js/flagships/kefalonia.js',
  './js/flagships/samos.js',
  './js/flagships/finger-lakes.js',
  './js/flagships/long-island.js',
  './js/flagships/virginia.js',
  './js/flagships/salta.js',
  './js/flagships/la-rioja.js',
  './js/flagships/san-juan.js',
  './js/flagships/patagonia.js',
  './js/flagships/elqui-limari.js',
  './js/flagships/aconcagua-casablanca.js',
  './js/flagships/curico-maule.js',
  './js/flagships/itata-bio-bio.js',
  './js/flagships/clare-valley.js',
  './js/flagships/mclaren-vale.js',
  './js/flagships/yarra-valley.js',
  './js/flagships/rutherglen.js',
  './js/flagships/tasmania.js',
  './js/flagships/gisborne.js',
  './js/flagships/hawkes-bay.js',
  './js/flagships/martinborough.js',
  './js/flagships/nelson.js',
  './js/flagships/canterbury-waipara.js',
  './js/flagships/paarl.js',
  './js/flagships/franschhoek.js',
  './js/flagships/constantia.js',
  './js/flagships/elgin.js',
  './js/flagships/walker-bay.js',
  './js/flagships/robertson.js',
  './js/codex58.js',
  './js/data-champagne.js',
  './js/codex59.js',
  './js/codex60.js',
  './js/codex61.js',
  './js/codex62.js',
  './js/codex63.js',
  './js/codex64.js',
  './js/codex65.js',
  './js/data-find-facets.js',
  './js/codex66.js',
  './js/data-join.js',
  './js/codex67.js',
  './js/codex68.js',
  './js/codex69.js',
  './js/data-syllabus.js',
  './js/codex70.js',
  './js/codex71.js',
  './js/data-court-cocktails.js',
  './js/codex72.js',
  './js/codex73.js',
  './js/codex74.js',
  './js/data-requests.js',
  './js/codex75.js',
  './js/codex76.js',
  './js/data-vintages.js',
  './js/codex78.js',
  './js/data-verticals.js',
  './js/codex79.js',
  './js/data-list-drills.js',
  './js/codex80.js',
  './js/data-ladders.js',
  './js/codex81.js',
  './js/codex82.js',
  './js/data-grape-tiers.js',
  './js/codex83.js',
  './js/data-guest-court.js',
  './js/codex84.js',
  './js/data-compare-pairs.js',
  './js/data-twins.js',
  './js/codex85.js',
  './js/data-rules-moved.js',
  './js/codex86.js',
  './js/data-champagne-districts.js',
  './js/codex87.js',
  './js/data-class-courses.js',
  './js/codex88.js',
  './js/codex89.js',
  './js/data-founding.js',
  './js/codex90.js',
  './js/codex91.js',
  './js/codex92.js',
  './js/codex93.js',
  './js/codex94.js',
  './js/codex95.js',
  './js/codex96.js',
  './js/codex97.js',
  './js/oot-shift.js',
  './js/codex98.js',
  './js/boot.js',
  './fonts/cinzel-normal-400-900-latin.woff2',
  './fonts/cinzel-normal-400-900-latin-ext.woff2',
  './fonts/cinzeldecorative-normal-700-latin.woff2',
  './fonts/cinzeldecorative-normal-700-latin-ext.woff2',
  './fonts/cinzeldecorative-normal-900-latin.woff2',
  './fonts/cinzeldecorative-normal-900-latin-ext.woff2',
  './fonts/ebgaramond-normal-400-800-latin.woff2',
  './fonts/ebgaramond-normal-400-800-latin-ext.woff2',
  './fonts/ebgaramond-italic-400-800-latin.woff2',
  './fonts/ebgaramond-italic-400-800-latin-ext.woff2',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

/* The install (codex89). ASSETS are fetched with cache:'no-cache', so the HTTP cache may answer only what the
   server confirms is current, in batches of BATCH, never more requests than that at once, so a slow phone on a
   poor line is never asked for three hundred files together. Nothing is written until every answer is in and ok:
   one failed or not ok answer rejects waitUntil, the install fails, the old worker and its CACHE stay, and no
   half cache is kept (should a write itself fail, what this install wrote is taken out again). The old CACHE is
   reaped only on activate, after a complete install, as before. */
const BATCH = 6;
function fetchAll(urls) {
  const got = [];
  let at = 0;
  const next = () => {
    if (at >= urls.length) return Promise.resolve(got);
    const part = urls.slice(at, at + BATCH);
    at += part.length;
    return Promise.all(part.map(u => {
      const req = new Request(u, { cache: 'no-cache' });
      return fetch(req).then(res => {
        if (!res || !res.ok) throw new Error('install: ' + u + ' answered ' + (res ? res.status : 'nothing'));
        /* each body is read inside its batch, so no unread answer holds a connection open */
        return res.blob().then(body => { got.push([req, new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers })]); });
      });
    })).then(next);
  };
  return next();
}
self.addEventListener('install', e => {
  e.waitUntil(fetchAll(ASSETS).then(pairs => caches.open(CACHE).then(c =>
    Promise.all(pairs.map(p => c.put(p[0], p[1]))).catch(err =>
      Promise.all(pairs.map(p => c.delete(p[0]))).then(() => { throw err; }, () => { throw err; })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      /* Cache Storage is per-ORIGIN, not per-scope. On zpullen98-gif.github.io every
         project page can see every other project's caches, so deleting everything
         that is not ours would wipe the offline shells of The Bartender's Ledger,
         First Light and Calendar For Life. Only ever reap our own prefix. */
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('codex-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  /* The list is answered before every other rule, so no broader one (the
     cache-first catch-all below, or the network-first rule for every house
     pack that the site's copy of this worker adds) can ever store it in
     CACHE, which each bump reaps. Kept first on purpose, ahead of the lines
     the site's copy edits, so a three-way merge lands it above that copy's
     own rules without a conflict. */
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin && LIST_RE.test(new URL(e.request.url).pathname)) {
    e.respondWith(caches.open(LIST).then(c =>
      fetch(e.request).then(res => {
        if (res.ok) c.put(e.request, res.clone());
        return res;
      }).catch(() => c.match(e.request, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        throw new Error('the list is not on this device yet');
      }))));
    return;
  }
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  /* These namespaces must precede both the broad maps rule and shell fallback.
     Only exact reviewed manifest files are cached, within their own bounds.
     Empty or missing art never blocks installation or a written lesson. */
  if (CodexTeachingCache.owns(url.href, self.location.href)) {
    e.respondWith(CodexTeachingCache.respond(e.request, self.location.href));
    return;
  }

  if (url.pathname.startsWith(REGIONS_ROOT.pathname)) {
    e.respondWith(caches.open(REGIONS_CACHE).then(c =>
      c.match(e.request).then(hit => hit || fetch(e.request).then(res => {
        if (!res.ok) return res;
        const copy = res.clone();
        return c.keys()
          .then(keys => Promise.all(keys.filter(k => new URL(k.url).pathname === url.pathname && k.url !== e.request.url).map(k => c.delete(k))))
          .then(() => c.put(e.request, copy))
          .then(() => res, () => res);
      }).catch(err => c.match(e.request, { ignoreSearch: true }).then(old => {
        if (old) return old;
        throw err;
      })))));
    return;
  }

  /* Served out of the maps cache, never out of CACHE, so a deploy cannot
     throw away what the reader chose to keep. Falling through to the network
     covers a map that is present on the server and not yet stored. */
  if (url.pathname.startsWith(FIELD_ROOT.pathname)) {
    e.respondWith(caches.open(FIELD_CACHE).then(c =>
      c.match(e.request).then(hit => hit || fetch(e.request))));
    return;
  }
  if (url.pathname.startsWith(MAP_ROOT.pathname)) {
    // The original JPGs remain an archive. Exact legacy keys still work;
    // new SVGs use the current installation's own persistent map collection.
    const mapCache = /\.jpg$/i.test(url.pathname) ? LEGACY_MAPS :
      url.pathname.startsWith(MAP_ROOT.pathname + 'atlas-v2/') ? PREVIOUS_MAPS : MAPS;
    e.respondWith(caches.open(mapCache).then(c =>
      c.match(e.request).then(hit => hit || fetch(e.request))));
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit =>
      hit || fetch(e.request).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
    ).catch(err => {
      /* offline fallback only makes sense for page navigations — returning
         HTML for a failed font/script request would corrupt the cache story */
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      throw err;
    })
  );
});
