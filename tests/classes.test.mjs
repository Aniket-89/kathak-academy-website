import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const timings = JSON.parse(read('../src/data/timings.json'));
const fees = JSON.parse(read('../src/data/fees.json'));

test('/classes/ lists the four batches in order', () => {
  const html = read('../dist/classes/index.html');
  const names = ['Little Feet', 'Juniors', 'Seniors', 'Adults'];
  const idx = names.map((n) => html.indexOf(`<h3`) >= 0 && html.indexOf(n));
  idx.forEach((i, k) => assert.ok(i > 0, `missing ${names[k]}`));
  assert.deepEqual([...idx].sort((a, b) => a - b), idx, 'not in order');
  assert.match(html, /id="adults"/);
});
test('/timings/ has a row per batch', () => {
  const html = read('../dist/timings/index.html');
  assert.equal((html.match(/<tr data-row/g) || []).length, timings.batches.length);
  for (const b of timings.batches) assert.ok(html.includes(b.time), b.time);
});
test('/fees/ shows each monthly fee in rupees', () => {
  const html = read('../dist/fees/index.html');
  for (const p of fees.plans) assert.ok(html.includes(`₹${p.monthly.toLocaleString('en-IN')}`), `₹${p.monthly}`);
  assert.ok(html.includes(`₹${fees.admissionFee.toLocaleString('en-IN')}`));
});
