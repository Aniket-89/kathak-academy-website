import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../dist/register/index.html', import.meta.url), 'utf8');

test('form posts to Web3Forms without needing JS', () => {
  assert.match(html, /<form[^>]*method="POST"[^>]*action="https:\/\/api\.web3forms\.com\/submit"/);
  assert.match(html, /<input type="hidden" name="access_key" value="[^"]+"/);
  assert.match(html, /name="botcheck"/);
});
test('required fields are present', () => {
  for (const n of ['parent_name', 'child_name', 'child_age', 'phone'])
    assert.match(html, new RegExp(`name="${n}"[^>]*required|required[^>]*name="${n}"`), n);
  assert.match(html, /<textarea[^>]*name="message"/);
});
test('batch select has one option per class', () => {
  const select = html.match(/<select[^>]*name="batch"[\s\S]*?<\/select>/)[0];
  for (const n of ['Little Feet', 'Juniors', 'Seniors', 'Adults']) assert.ok(select.includes(n), n);
});
test('WhatsApp fallback is offered', () => {
  const main = html.split('<main')[1].split('</main>')[0];
  assert.match(main, /href="https:\/\/wa\.me\//);
});
