// After a build, shrink oversized photos in dist/images. Originals in the repo are untouched.
// Re-saving also removes hidden photo data, such as where a picture of a child was taken.
// A photo we can't clean is left off the site rather than published with that data.
import { readdir, readFile, writeFile, stat, rm } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const MAX_SIDE = 1920, MAX_BYTES = 400 * 1024;
const encode = { '.jpg': (s) => s.jpeg({ quality: 80, mozjpeg: true }), '.jpeg': (s) => s.jpeg({ quality: 80, mozjpeg: true }), '.png': (s) => s.png({ palette: true, quality: 85 }), '.webp': (s) => s.webp({ quality: 80 }) };

export async function shrink(dir) {
  let count = 0;
  for (const name of await readdir(dir, { recursive: true })) {
    const file = join(dir, name), ext = extname(name).toLowerCase();
    if (!(await stat(file)).isFile() || ext === '.svg') continue;
    if (!encode[ext]) { await rm(file); console.warn(`[images] ${name}: left off the site. Please upload it as a JPG.`); continue; }
    try {
      const input = await readFile(file);
      const m = await sharp(input).metadata();
      const hidden = m.exif || m.xmp || m.iptc;
      const big = Math.max(m.width, m.height) > MAX_SIDE;
      if (!big && input.length <= MAX_BYTES && !hidden) continue;
      const out = await encode[ext](sharp(input).rotate().resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })).toBuffer();
      if (!big && !hidden && out.length >= input.length) continue;
      await writeFile(file, out);
      count++;
    } catch (e) { await rm(file); console.warn(`[images] ${name}: left off the site, it could not be read (${e.message})`); }
  }
  return count;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(`[images] ${await shrink('dist/images')} photo(s) made smaller`);
