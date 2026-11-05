import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const settings = JSON.parse(readFileSync(new URL('../src/data/settings.json', import.meta.url), 'utf8'));
const pages = JSON.parse(readFileSync(new URL('../src/data/pages.json', import.meta.url), 'utf8'));
const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/'/g, '&#39;');

test('homepage shows school name and hero title', () => {
  assert.ok(html.includes(settings.schoolName));
  assert.ok(html.includes(esc(pages.home.heroTitle)) || html.includes(pages.home.heroTitle));
});
test('homepage links to register and classes', () => {
  assert.match(html, /href="\/register\/"/);
  assert.match(html, /href="\/classes\/"/);
});
test('homepage has the why-learn points and final CTA', () => {
  for (const p of pages.home.whyPoints) assert.ok(html.includes(esc(p.title)) || html.includes(p.title), p.title);
  assert.ok(html.includes(pages.home.ctaTitle));
});
