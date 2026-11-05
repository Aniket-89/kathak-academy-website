import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const cfg = yaml.load(read('.pages.yml'));

// Every key in a data file must be editable, otherwise the editor could drop it on save.
const missing = (data, fields, path = '') => {
  const out = [];
  const obj = Array.isArray(data) ? data[0] ?? {} : data;
  for (const [k, v] of Object.entries(obj)) {
    const f = fields.find((x) => x.name === k);
    if (!f) { out.push(path + k); continue; }
    if (f.type === 'object' && v && typeof v === 'object') out.push(...missing(v, f.fields, `${path}${k}.`));
  }
  return out;
};
for (const c of cfg.content.filter((c) => c.type === 'file')) {
  test(`editor covers every field in ${c.path}`, () => {
    assert.deepEqual(missing(JSON.parse(read(c.path)), c.fields), []);
  });
}
