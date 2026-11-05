import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const u = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(u(p), 'utf8');

test('published posts get pages and the list is newest first', () => {
  const list = read('../dist/blog/index.html');
  const dates = [...list.matchAll(/<time datetime="([^"]+)"/g)].map((m) => Date.parse(m[1]));
  assert.ok(dates.length >= 3);
  assert.deepEqual([...dates].sort((a, b) => b - a), dates);
  assert.ok(existsSync(u('../dist/blog/first-day-what-to-bring/index.html')));
});
test('draft posts are not listed and get no page', () => {
  assert.ok(!existsSync(u('../dist/blog/draft-annual-day-recap/index.html')));
  assert.ok(!read('../dist/blog/index.html').includes('draft-annual-day-recap'));
});
test('a post with no cover still renders', () => {
  const html = read('../dist/blog/what-is-an-arangetram/index.html');
  assert.match(html, /<h1[^>]*>What is an arangetram/);
});
test('gallery page has items and a lightbox dialog', () => {
  const html = read('../dist/gallery/index.html');
  assert.ok((html.match(/<li/g) || []).length >= 8);
  assert.match(html, /<dialog class="lb/);
});
test('testimonials and about pages show content', () => {
  assert.ok((read('../dist/testimonials/index.html').match(/<blockquote/g) || []).length >= 4);
  const about = JSON.parse(read('../src/data/about.json'));
  assert.ok(read('../dist/about/index.html').includes(about.guruTitle));
});
test('every list component has an empty state', () => {
  for (const f of ['ClassCards', 'Quotes', 'PostCards', 'GalleryGrid'])
    assert.match(read(`../src/components/${f}.astro`), /length === 0[\s\S]*data-empty/, f);
});
