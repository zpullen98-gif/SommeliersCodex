/* A sandboxed device and the mutation runner, read by the gates from codex70 on (22 December 2026).

   device(browser, opts) opens a fresh browser context at 390 by 844 with service workers blocked, serves the Codex
   tree from disk (a scratch copy of a file, opts.over[rel], in place of the shipped one) and the shared folder beside
   it, waits for the Codex to boot with its house and returns { context, page }. opts: root, shared, over, hash,
   errors (an array the page's errors are pushed to), init (a function run in the page before any script).
   mutate(name, run, MUTATIONS, root, label) runs the shipped gate, prints each check, then each mutation (a scratch
   copy of one file breaking one rule) and whether a check of the named head caught it; exits 1 on any failure. */
'use strict';
const fs = require('node:fs'), path = require('node:path');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };

function loadPlaywright() {
  const tries = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'C:/Users/zpull/WorldTable/node_modules/playwright'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { } }
  throw new Error('no playwright: set PLAYWRIGHT_MODULE');
}

async function device(browser, opts) {
  const root = opts.root, shared = opts.shared, over = opts.over || {}, origin = 'http://codex.test';
  const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 }, timezoneId: 'America/New_York' });
  await context.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.fulfill({ status: 404, body: '' });
    const isShared = url.pathname.startsWith('/shared/'), dir = isShared ? shared : root, prefix = isShared ? '/shared/' : '/codex/';
    if (!url.pathname.startsWith(prefix)) return route.fulfill({ status: 404, body: '' });
    const rel = decodeURIComponent(url.pathname.slice(prefix.length)) || 'index.html';
    const file = path.resolve(dir, rel);
    if (!file.startsWith(dir + path.sep)) return route.fulfill({ status: 404, body: '' });
    let body;
    if (!isShared && Object.prototype.hasOwnProperty.call(over, rel)) body = Buffer.from(over[rel]);
    else if (fs.existsSync(file) && fs.statSync(file).isFile()) body = fs.readFileSync(file);
    else return route.fulfill({ status: 404, body: '' });
    if (!isShared && rel === 'index.html' && !body.toString().includes('../shared/oot-house.js')) body = Buffer.from(body.toString().replace('<script src="js/data-questions.js', '<script src="../shared/oot-house.js"></script><script src="../shared/oot-house-ui.js"></script>\n<script src="js/data-questions.js'));
    return route.fulfill({ contentType: mime[path.extname(file)] || 'application/octet-stream', body });
  });
  if (opts.init) await context.addInitScript(opts.init);
  const page = await context.newPage();
  page.on('pageerror', (e) => { if (opts.errors) opts.errors.push(e.message); });
  await page.goto(origin + '/codex/?nosw' + (opts.hash || '#/'));
  await page.waitForFunction(() => typeof V32 !== 'undefined' && V32.booted && typeof v32HasHouse === 'function' && v32HasHouse(), null, { timeout: 60000 });
  await page.evaluate(() => Promise.resolve(typeof V27_BOOT_PACK !== 'undefined' ? V27_BOOT_PACK : null).then(() => 1, () => 1));
  await page.waitForTimeout(250);
  return { context, page };
}

function voiceProblems(s) {
  const out = [];
  if (s.indexOf(String.fromCharCode(0x2014)) >= 0) out.push('a long dash');
  if (s.indexOf(String.fromCharCode(0x2013)) >= 0) out.push('an en dash');
  if (/\x20-{1,2}\x20/.test(s)) out.push('a spaced hyphen');
  if (/[^-]-{2}[^-\w(]/.test(s.replace(/var\(-{2}[\w-]+\)/g, ''))) out.push('a double hyphen');
  return out;
}

async function mutate(label, run, MUTATIONS, root, envName) {
  const shipped = await run({}, null, process.env.CODEX_SHOTS || '');
  let failed = 0;
  shipped.forEach((r) => { console.log((r.pass ? '  ok    ' : '  FAIL  ') + r.name + (r.pass ? '' : '  :: ' + r.detail)); if (!r.pass) failed++; });
  console.log('');
  console.log('the mutations (' + label + ')');
  let caught = 0;
  const only = process.env[envName] || '';
  const names = new Set(shipped.map((r) => r.name));
  const covered = new Set();
  for (const [what, rel, from, to, name, parts] of MUTATIONS) {
    if (only && !only.split('|').some((w) => what.indexOf(w) >= 0)) continue;
    const orig = fs.readFileSync(path.join(root, rel), 'utf8');
    if (orig.indexOf(from) < 0) { console.log('  FAIL  ' + what + ': its text is not in ' + rel); failed++; continue; }
    let res;
    try { res = await run({ [rel]: orig.split(from).join(to) }, parts, ''); }
    catch (e) { res = [{ name: 'the run', pass: false, detail: e.message }]; }
    const hit = res.filter((r) => !r.pass && r.name.indexOf(name) === 0);
    if (hit.length) { caught++; covered.add(name); console.log('  ok    ' + what + ': caught by "' + hit[0].name.slice(0, 90) + '"'); }
    else { failed++; console.log('  FAIL  ' + what + ': not caught by a check named "' + name + '"' + (res.length === 1 && res[0].name === 'the run' ? ' (' + res[0].detail.split('\n')[0] + ')' : '') + ' ' + res.filter((r) => !r.pass).map((r) => r.name.slice(0, 40)).join('; ')); }
  }
  if (!only) {
    const bare = [...names].filter((n) => ![...covered].some((c) => n.indexOf(c) === 0));
    if (bare.length) { failed++; console.log('  FAIL  a check no mutation catches: ' + bare.join(' | ')); }
  }
  console.log('');
  console.log(label + ': ' + shipped.filter((r) => r.pass).length + ' of ' + shipped.length + ' checks, ' + caught + ' of ' + MUTATIONS.length + ' mutations caught by name' + (failed ? ', ' + failed + ' FAILED' : ''));
  process.exit(failed ? 1 : 0);
}

module.exports = { loadPlaywright, device, voiceProblems, mutate };
