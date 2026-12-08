import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { youtubeId } from '../src/lib/youtube.ts';
import { telHref } from '../src/lib/whatsapp.ts';
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('menu is a native <details>, so it opens without JS', () => {
  assert.match(read('../dist/index.html'), /<details class="menu"[^>]*>\s*<summary[\s\S]*?<nav/);
});
test('youtubeId accepts a bare ID or any common YouTube link', () => {
  for (const s of ['abcDEF12345', 'https://www.youtube.com/watch?v=abcDEF12345&t=3', 'https://youtu.be/abcDEF12345?si=x', 'https://youtube.com/shorts/abcDEF12345', ' https://www.youtube.com/embed/abcDEF12345 '])
    assert.equal(youtubeId(s), 'abcDEF12345', s);
  for (const s of ['', null, undefined, 'not a video']) assert.equal(youtubeId(s), null, String(s));
});
test('adult batch is found by its flag, not its file name', () => {
  const classes = read('../dist/classes/index.html');
  assert.match(classes, /id="adults"/);
  assert.ok(!/<h3[^>]*>Adults<\/h3>/.test(read('../dist/index.html')), 'adult batch should not be on the kids list');
});
test('telHref survives an empty or missing phone number', () => {
  assert.equal(telHref('+91 98765-43210'), 'tel:+919876543210');
  assert.equal(telHref(null), null);
  assert.equal(telHref(''), null);
});
