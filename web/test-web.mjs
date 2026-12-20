import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('./app.css', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('./manifest.webmanifest', import.meta.url), 'utf8'));

const expected = ['home','games','apps','themes','updates','downloads','files','search','settings'];
for (const tab of expected) {
  assert.ok(html.includes(`data-tab="${tab}"`), `Missing navigation tab: ${tab}`);
  assert.ok(js.includes(`${tab}:`), `Missing page renderer: ${tab}`);
}
assert.match(html, /lang="ar" dir="rtl"/);
assert.match(html, /TEaG3/);
assert.equal(manifest.lang, 'ar');
assert.equal(manifest.dir, 'rtl');
assert.match(js, /teag3-web-queue/);
assert.match(js, /teag3-web-favorites/);
assert.match(js, /navigator\.serviceWorker\.register/);
assert.match(js, /getGamepads/);
assert.match(css, /--app-bg/);
assert.match(css, /@media/);
assert.ok(!js.includes('https://'), 'Demo catalog must not contain hard-coded external download sources');

console.log('PASS: Arabic RTL shell, nine tabs, local state, themes, PWA hooks and controller input.');
