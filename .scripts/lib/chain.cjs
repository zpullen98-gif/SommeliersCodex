/* The script chain index.html loads, read once for every gate (codex63, 6 December 2026).

   A gate that proves the order of its own layers used to hold the whole tail of the chain as a literal, so every
   new layer touched every such gate. Each now names only its own head, the layers it owns and proves, and reads
   the rest from index.html through this helper; a new layer then touches index.html and sw.js, not fifteen gates.

   files(root) the classic scripts index.html loads from js/, in order, by name, the shared service controller and
     the rewrite preview left out (as cms/chain.cjs leaves them). root is the Codex root or its js folder.
   after(root, head) the head the gate holds, then every script index.html loads after the head's last name, up to
     and including boot.js. When the head's last name or boot.js is missing, or boot.js stands before it, the head
     and boot.js alone, so the gate's own comparison fails and names what it found.
   tail(root, from) every script from the name given up to and including boot.js, or [] when either is missing. */
'use strict';
const fs = require('fs');
const path = require('path');

const SKIP = ['oot-service.js', 'rewrite-preview.js'];

function indexOf(root) {
  const r = path.resolve(root);
  const a = path.join(r, 'index.html');
  if (fs.existsSync(a)) return a;
  const b = path.join(r, '..', 'index.html');
  if (fs.existsSync(b)) return b;
  throw new Error('no index.html at or above ' + r);
}
function files(root) {
  const html = fs.readFileSync(indexOf(root), 'utf8');
  return [...html.matchAll(/<script\b[^>]*\bsrc=["']js\/([^"'?#]+)(?:[?#][^"']*)?["'][^>]*>\s*<\/script>/g)].map((m) => m[1]).filter((f) => SKIP.indexOf(f) < 0);
}
function after(root, head) {
  const all = files(root);
  const last = head[head.length - 1];
  const i = all.indexOf(last), b = all.indexOf('boot.js');
  if (i < 0 || b < 0 || b < i) return head.concat(['boot.js']);
  return head.concat(all.slice(i + 1, b + 1));
}
function tail(root, from) {
  const all = files(root);
  const i = all.indexOf(from), b = all.indexOf('boot.js');
  if (i < 0 || b < 0 || b < i) return [];
  return all.slice(i, b + 1);
}
module.exports = { files, after, tail };
