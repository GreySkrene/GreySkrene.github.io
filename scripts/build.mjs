import { build } from 'vite';
import { readFile, readdir, mkdir, copyFile, writeFile, unlink } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

// Keep GitHub Pages publishing main/root. Only the generated portfolio is replaced.
const root = resolve(import.meta.dirname, '..');
await build({ configFile: resolve(root, 'vite.config.js') });
const output = resolve(root, '.build/portfolio');
const destination = resolve(root, 'portfolio');
const manifest = resolve(destination, 'forma-build.json');
const collect = async (dir, prefix = '') => {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await collect(resolve(dir, entry.name), path + '/'));
    else files.push(path);
  }
  return files;
};
const next = await collect(output);
let previous = [];
try { previous = JSON.parse(await readFile(manifest, 'utf8')); }
catch (e) { if (e.code !== 'ENOENT') throw e; }
const safeAsset = path => /^assets\/forma\/[A-Za-z0-9_.-]+$/.test(path);
if (!Array.isArray(previous) || [...previous, ...next].some(path => path !== 'index.html' && !safeAsset(path))) {
  throw new Error('Unexpected generated file path; refusing to change portfolio files.');
}
for (const file of next) {
  const target = resolve(destination, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve(output, file), target);
}
// Delete only explicitly recorded obsolete generated assets, never existing images or site files.
for (const file of previous.filter(path => safeAsset(path) && !next.includes(path))) {
  await unlink(resolve(destination, file)).catch(e => { if (e.code !== 'ENOENT') throw e; });
}
await writeFile(manifest, JSON.stringify(next, null, 2) + '\n');
// Stable self-hosted font URLs for the independent landing and 404 pages.
await mkdir(resolve(root, 'assets/fonts'), { recursive: true });
for (const font of ['manrope', 'cormorant-garamond']) {
  await copyFile(resolve(root, `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`), resolve(root, `assets/fonts/${font}.woff2`));
}
console.log(`Prepared ${next.length} production files in portfolio/. Domain configuration unchanged.`);
