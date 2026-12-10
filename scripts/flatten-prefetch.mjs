// Next.js 16 static export saves link-prefetch data in nested folders
// (projects/__next.projects/__PAGE__.txt), but the browser requests a flat
// name (projects/__next.projects.__PAGE__.txt). Without the flat copy every
// link hover logs a 404 on GitHub Pages. Runs after `next build`.
import { readdirSync, statSync, copyFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const out = 'out';
let n = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name === '_next') continue;
    if (name.startsWith('__next.')) flatten(dir, p);
    else walk(p);
  }
}

function flatten(parent, segDir) {
  const files = [];
  const collect = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    statSync(p).isDirectory() ? collect(p) : files.push(p);
  });
  collect(segDir);
  for (const f of files) {
    const flat = join(parent, relative(parent, f).split(sep).join('.'));
    copyFileSync(f, flat);
    n++;
  }
}

walk(out);
console.log(`flatten-prefetch: ${n} file(s)`);
