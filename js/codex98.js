/* One rehearsal shared by the three menus. Preserve the original card data,
   all unique material and the previous layers' routes and grading. */
(function () {
  if (typeof render !== 'function' || typeof document === 'undefined') return;
  const prior = render;
  function streamline(root) {
    const table = root.querySelector('#v54-table'), strip = root.querySelector('#v64-strip');
    if (!table || !strip || table.dataset.linesJoined) return;
    table.dataset.linesJoined = 'true';
    // Remove only exact duplicates of the live strip. A custom line stays.
    const plain = node => node.textContent.trim().replace(/\s+/g,' ');
    for (const [from,to] of [['.v54-ten','#v64-ten'],['.v54-twenty','#v64-twenty'],['.v54-fortyfive','#v64-fortyfive'],['.v28-sayit','#v64-say']]) {
      const old = table.querySelector(from), shown = root.querySelector(to);
      if (!old || !shown) continue;
      const copy = shown.cloneNode(true);
      if (to === '#v64-say') copy.querySelector('.v64-label')?.remove();
      if (plain(old) !== plain(copy)) continue;
      const label = old.previousElementSibling;
      if (label?.matches('.v28-eyebrow')) label.remove();
      old.remove();
    }
    const expand = strip.querySelector('[data-v64="longer"]');
    if (expand) {
      expand.textContent = [strip.querySelector('#v64-twenty') && '20',strip.querySelector('#v64-fortyfive') && '45'].filter(Boolean).join(' & ') + ' second descriptions';
      const more = strip.querySelector('#v64-longer');
      if (more) expand.after(more);
    }
    const jump = root.querySelector('#v64-jumps [data-to="v54-table"]');
    if (jump) jump.dataset.to = strip.id;
    if (!table.querySelector('p')) { table.hidden = true; return; }
    if (table.firstElementChild?.nextElementSibling?.matches('hr')) table.querySelector('hr').remove();
    const heading = table.querySelector('#v54-table-h');
    if (table.querySelector('.v54-sale') && heading && table.querySelectorAll('p').length === 2) {
      heading.textContent = 'How to recommend it';
      table.querySelector('.v54-sale-h')?.remove();
    }
  }
  render = function () {
    const out = prior.apply(this,arguments);
    const root = document.getElementById && document.getElementById('view');
    if (!root || root.nodeType !== 1 || !root.querySelector || typeof S === 'undefined') return out;
    if (S.view === 'cellar') streamline(root);
    if (S.view === 'houserehearsal' && typeof window !== 'undefined' && window.OOTShift) {
      const nav = root.querySelector('.v48-flow .v48-nav');
      const h = v73House();
      if (nav && h && h.id === 'h-g02pdomw' && !root.querySelector('[data-service-round]')) {
        const el = document.createElement('div');
        el.dataset.serviceRound = '';
        nav.after(el);
        window.OOTShift.mount(el,h);
        const lead = root.querySelector('.v48-lead');
        if (lead) lead.textContent = 'For wine alone, choose a guest case, a list drill or the service practical.';
      }
    }
    return out;
  };
})();
