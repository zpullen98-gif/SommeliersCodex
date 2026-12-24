#!/usr/bin/env node
/* Builds js/data-requests.js from requests.json, holding every road to the house pack.
   node .scripts/requests/build-requests.cjs [--check]   (OOT_SHARED names the pack's folder) */
'use strict';
const fs = require('fs'), path = require('path');
const shared = process.env.OOT_SHARED || '/home/user/wt-menus/static/shared';
const pack = JSON.parse(fs.readFileSync(path.join(shared, 'packs/brennans-new-orleans.v1.oothouse.json'), 'utf8'));
const wines = new Map(pack.house.wines.map((w) => [w.id, w]));
const src = JSON.parse(fs.readFileSync(path.join(__dirname, 'requests.json'), 'utf8'));
const out = path.join(__dirname, '../../js/data-requests.js');
const bad = [], words = (s) => s.split(/\s+/).filter(Boolean).length;
const DASH = /[\u2012-\u2015\u2212]|--| - |&[mn]dash;/;
if (src.asks.length !== 20) bad.push('20 asks, not ' + src.asks.length);
const seen = new Set();
for (const a of src.asks) {
  if (seen.has(a.id)) bad.push(a.id + ': id used twice');
  seen.add(a.id);
  if (!a.ask || !/\?$/.test(a.question)) bad.push(a.id + ': an ask and one question');
  if (a.roads.length < 2 || a.roads.length > 3) bad.push(a.id + ': two or three roads');
  if (DASH.test(JSON.stringify(a))) bad.push(a.id + ': a dash');
  for (const r of a.roads) {
    const at = a.id + ' ' + r.wineId + ': ', w = wines.get(r.wineId);
    if (!w) bad.push(at + 'not a wine of the pack');
    else if (/^Past/.test(w.section)) bad.push(at + 'a past wine');
    if (!r.title || !r.reason || !r.short) bad.push(at + 'title, short name and reason');
    const n = words(r.line);
    if (n < 40 || n > 60) bad.push(at + 'line of ' + n + ' words, 40 to 60');
    if (r.line.split(/(?<=[.?!])\s+/).some((s) => words(s) > 25)) bad.push(at + 'a sentence over 25 words');
    if (!/\?$/.test(r.line)) bad.push(at + 'no close');
    if (/[$\d]|degrees|Coravin|sommelier|years old/i.test(r.line)) bad.push(at + 'a figure, price, age or banned word in the line');
  }
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const data = { version: src.version, asks: src.asks.map((a) => ({ id: a.id, ask: a.ask, question: a.question,
  roads: a.roads.map((r) => ({ title: r.title, wineId: r.wineId, wine: wines.get(r.wineId).name, reason: r.reason, line: r.line })) })) };
const text = '/* Built by .scripts/requests/build-requests.cjs from requests.json. Do not edit here. */\nvar CODEX_REQUESTS = ' + JSON.stringify(data, null, 2) + ';\n';
if (process.argv.includes('--check')) {
  if (!fs.existsSync(out) || fs.readFileSync(out, 'utf8') !== text) { console.error('js/data-requests.js differs from the build'); process.exit(1); }
  console.log('build-requests --check: sound');
} else { fs.writeFileSync(out, text); console.log('wrote js/data-requests.js, ' + data.asks.length + ' asks'); }
