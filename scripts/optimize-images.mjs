// Generates lightweight WebP versions (several widths) of every image the site references,
// and a manifest the React code uses to serve the right size to each screen.
//
//   node scripts/optimize-images.mjs          -> only creates what is missing (fast)
//   node scripts/optimize-images.mjs --force  -> regenerates everything
//
// Originals are never modified. Output: public/opt/** + src/generated/imageManifest.json
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC, 'opt');
const MANIFEST = path.join(ROOT, 'src', 'generated', 'imageManifest.json');
const FORCE = process.argv.includes('--force');

const WIDTHS = [640, 1280, 1920, 2560];
const QUALITY = 84; // visually lossless for renders

// 1. Collect every image path referenced in the source code
const exts = /\.(png|jpe?g)$/i;
// quoted paths (names may contain spaces or parentheses) + CSS url(...)
const refRe = /["'`](\/[^"'`\n]+?\.(?:png|jpe?g))["'`]|url\((\/[^)\n]+?\.(?:png|jpe?g))\)/gi;
const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'remotion' && e.name !== 'generated') walk(p); }
    else if (/\.(tsx?|css)$/.test(e.name)) files.push(p);
  }
};
walk(path.join(ROOT, 'src'));
files.push(path.join(ROOT, 'index.html'));

const refs = new Set();
for (const f of files) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(refRe)) refs.add(m[1] || m[2]);
}

// 2. Generate variants
const slug = (s) => s.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9/_-]+/g, '_');
const manifest = {};
let created = 0, skipped = 0, missing = 0;

for (const ref of [...refs].sort()) {
  const src = path.join(PUBLIC, decodeURI(ref));
  if (!exts.test(ref) || !fs.existsSync(src)) { missing++; continue; }
  const meta = await sharp(src).metadata();
  const w0 = meta.width, h0 = meta.height;
  const widths = [...new Set([...WIDTHS.filter((w) => w < w0), Math.min(w0, WIDTHS.at(-1))])].sort((a, b) => a - b);
  const base = '/opt' + slug(ref);

  for (const w of widths) {
    const out = path.join(PUBLIC, `${base}-${w}.webp`);
    if (!FORCE && fs.existsSync(out)) { skipped++; continue; }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(src)
      .rotate()
      .resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' })
      .webp({ quality: QUALITY, effort: 5, smartSubsample: true })
      .toFile(out);
    created++;
  }
  manifest[ref] = { b: base, w: widths, r: +(h0 / w0).toFixed(4) };
}

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(manifest));

// 3. Report
const size = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).reduce((s, e) => s + (e.isDirectory() ? size(path.join(d, e.name)) : fs.statSync(path.join(d, e.name)).size), 0) : 0;
console.log(`[images] ${Object.keys(manifest).length} images, ${created} variants created, ${skipped} kept, ${missing} refs skipped (not found / not raster). public/opt = ${(size(OUT_DIR) / 1048576).toFixed(1)} MB`);
