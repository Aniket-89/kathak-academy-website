import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { shrink } from '../scripts/shrink-images.mjs';
const u = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(u(p), 'utf8');

test('link previews use a JPG that exists', () => {
  assert.match(read('../dist/index.html'), /property="og:image" content="https?:\/\/[^"]+\/og\.jpg"/);
  assert.ok(existsSync(u('../dist/og.jpg')) && existsSync(u('../dist/apple-touch-icon.png')));
});
test('without SITE_URL the site stays out of search results', { skip: !!process.env.SITE_URL }, () => {
  assert.match(read('../dist/index.html'), /name="robots" content="noindex"/);
});
test('not-found and privacy pages exist, and both forms link to privacy', () => {
  assert.match(read('../dist/404.html'), /Page not found/);
  assert.ok(existsSync(u('../dist/privacy/index.html')));
  for (const p of ['register', 'choreography']) assert.match(read(`../dist/${p}/index.html`).split('<form')[1].split('</form>')[0], /href="\/privacy\/"/);
});
test('every page in the sitemap exists', () => {
  const locs = [...read('../dist/sitemap.xml').matchAll(/<loc>([^<]+)</g)].map((m) => new URL(m[1]).pathname);
  assert.ok(locs.includes('/') && locs.includes('/blog/') && locs.includes('/blog/first-day-what-to-bring/'));
  for (const l of locs) assert.ok(existsSync(u(`../dist${l}index.html`)), l);
});
test('homepage business details are valid data', () => {
  const ld = JSON.parse(read('../dist/index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.name, JSON.parse(read('../src/data/settings.json')).schoolFullName);
});
test('large uploads are shrunk, turned upright and stripped of hidden data; anything we cannot clean is left off the site', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'img-'));
  await sharp({ create: { width: 4000, height: 3000, channels: 3, background: '#a43', noise: { type: 'gaussian', mean: 120, sigma: 40 } } }).jpeg({ quality: 95 }).withExif({ IFD0: { Copyright: 'x' } }).withMetadata({ orientation: 6 }).toFile(join(dir, 'Big.JPG'));
  writeFileSync(join(dir, 'broken.png'), 'not a picture');
  writeFileSync(join(dir, 'phone.HEIC'), 'x');
  writeFileSync(join(dir, 'art.svg'), '<svg/>');
  await sharp({ create: { width: 50, height: 50, channels: 3, background: '#a43' } }).jpeg().withXmp('<x:xmpmeta xmlns:x="adobe:ns:meta/"/>').toFile(join(dir, 'small.jpg'));
  assert.ok((await sharp(readFileSync(join(dir, 'small.jpg'))).metadata()).xmp);
  assert.equal(await shrink(dir), 2);
  assert.equal((await sharp(readFileSync(join(dir, 'small.jpg'))).metadata()).xmp, undefined);
  const m = await sharp(readFileSync(join(dir, 'Big.JPG'))).metadata();
  assert.equal(m.height, 1920); assert.equal(m.width, 1440); assert.equal(m.exif, undefined);
  for (const f of ['broken.png', 'phone.HEIC']) assert.ok(!existsSync(join(dir, f)), f);
  assert.ok(existsSync(join(dir, 'art.svg')));
});
