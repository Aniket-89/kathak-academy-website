import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

test('choreography page lists every service and has a working enquiry form', () => {
  const html = read('../dist/choreography/index.html');
  for (const s of JSON.parse(read('../src/data/choreography.json')).services) assert.ok(html.includes(s.title), s.title);
  assert.match(html, /<form[^>]*method="POST"[^>]*action="https:\/\/api\.web3forms\.com\/submit"/);
  for (const n of ['name', 'phone']) assert.match(html, new RegExp(`name="${n}"[^>]*required`), n);
  // Browsers compile the rule with the v flag, and silently ignore it if it doesn't compile.
  for (const p of [html, read('../dist/register/index.html')]) {
    const rule = new RegExp(`^(?:${p.match(/pattern="([^"]+)"/)[1]})$`, 'v');
    assert.ok(rule.test('+91 98765-43210') && rule.test('9876543210') && !rule.test('hello there') && !rule.test('123'));
  }
});
test('choreography is linked from the homepage', () => {
  assert.match(read('../dist/index.html'), /href="\/choreography\/"/);
});
test('questions page shows each answer and valid data for Google', () => {
  const html = read('../dist/questions/index.html');
  const { items } = JSON.parse(read('../src/data/questions.json'));
  assert.equal((html.match(/<details(?! class="menu)/g) || []).length, items.length);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.mainEntity.length, items.length);
});
