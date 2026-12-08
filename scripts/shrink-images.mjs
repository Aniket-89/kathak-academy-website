// After a build, shrink oversized photos in dist/images. Originals in the repo are untouched.
// Re-saving also removes hidden photo data, such as where a picture of a child was taken.
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const MAX_SIDE = 1920, MAX_BYTES = 400 * 1024;
const encode = { '.jpg': (s) => s.jpeg({ quality: 80, mozjpeg: true }), '.jpeg': (s) => s.jpeg({ quality: 80, mozjpeg: true }), '.png': (s) => s.png({ palette: true, quality: 85 }), '.webp': (s) => s.webp({ quality: 80 }) };

export async function shrink(dir) {
  let count = 0;
  for (const name of await readdir(dir, { recursive: true })) {
    const file = join(dir, name), ext = extname(name).toLowerCase();
    if (['.heic', '.heif'].includes(ext)) console.warn(`[images] ${name}: browsers can't show HEIC photos. Please upload it as a JPG.`);
    if (!encode[ext] || !(await stat(file)).isFile()) continue;
    try {
      const input = await readFile(file);
      const m = await sharp(input).metadata();
      const big = Math.max(m.width, m.height) > MAX_SIDE;
      if (!big && input.length <= MAX_BYTES && !m.exif) continue;
      const out = await encode[ext](sharp(input).rotate().resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })).toBuffer();
      if (!big && !m.exif && out.length >= input.length) continue;
      await writeFile(file, out);
      count++;
    } catch (e) { console.warn(`[images] ${name}: left as it is (${e.message})`); }
  }
  return count;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(`[images] ${await shrink('dist/images')} photo(s) made smaller`);
