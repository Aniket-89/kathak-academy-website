import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const u = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(u(p), 'utf8');
const credits = JSON.parse(read('../src/data/credits.json'));

// Walk dist/ and collect every stock image any page uses.
const htmlFiles = (dir) => readdirSync(u(dir), { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? htmlFiles(`${dir}${d.name}/`) : d.name.endsWith('.html') ? [`${dir}${d.name}`] : []);
const used = new Set(htmlFiles('../dist/').flatMap((f) => [...read(f).matchAll(/\/images\/stock\/[\w-]+\.webp/g)].map((m) => m[0])));

test('every stock photo used on the site has a licence credit', () => {
  assert.ok(used.size >= 5, 'expected stock photos in use');
  const credited = new Set(credits.map((c) => c.image));
  assert.deepEqual([...used].filter((i) => !credited.has(i)), []);
});
test('credits name author, licence and source for each photo', () => {
  for (const c of credits) {
    assert.ok(existsSync(u(`../public${c.image}`)), c.image);
    assert.ok(c.license && c.source.startsWith('https://commons.wikimedia.org/'), c.title);
    if (c.license !== 'CC0') assert.ok(c.author, `${c.title} needs an author`);
  }
  assert.match(read('../dist/index.html'), /href="\/credits\/"/);
});
test('the site talks about Kathak, not Bharatanatyam', () => {
  for (const f of htmlFiles('../dist/')) assert.ok(!/Bharatanatyam/i.test(read(f)), f);
  assert.match(read('../dist/index.html'), /Kathak/);
});
test('homepage hero is a full-bleed photo with the quote band', () => {
  const html = read('../dist/index.html');
  assert.match(html, /class="hero__media"[\s\S]*?<img src="\/images\/stock\/chakkar-varanasi\.webp"/);
  assert.ok(html.includes('कथा कहे सो कथक कहावे'));
});
