import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { whatsappLink } from '../src/lib/whatsapp.ts';

export const ROUTES = ['/', '/classes/', '/timings/', '/fees/', '/gallery/', '/about/', '/testimonials/', '/blog/', '/register/'];
export const page = (route) => readFileSync(new URL(`../dist${route}index.html`, import.meta.url), 'utf8');

for (const route of ROUTES) {
  test(`page ${route} exists with title, description and WhatsApp link`, () => {
    assert.ok(existsSync(new URL(`../dist${route}index.html`, import.meta.url)), `missing ${route}`);
    const html = page(route);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /href="https:\/\/wa\.me\/\d+\?text=/);
  });
}

test('whatsappLink strips +, spaces and dashes and encodes the message', () => {
  assert.equal(whatsappLink('+91 98765-43210', 'Hi there'), 'https://wa.me/919876543210?text=Hi%20there');
});
