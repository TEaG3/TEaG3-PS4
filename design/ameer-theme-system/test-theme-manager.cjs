#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const rootDir = __dirname;
const managerPath = path.join(rootDir, "theme-manager.js");
const cssPath = path.join(rootDir, "theme-system.css");
const previewPath = path.join(rootDir, "preview.html");
const storage = new Map();
const root = {
  localStorage: {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, String(value)); }
  },
  document: {
    readyState: "complete",
    documentElement: {
      dataset: {},
      style: {
        setProperty(key, value) { this[key] = value; },
        removeProperty(key) { delete this[key]; }
      }
    }
  },
  CustomEvent: function CustomEvent(type, init) {
    this.type = type;
    this.detail = init.detail;
  },
  dispatchEvent(event) { this.lastEvent = event; }
};

vm.runInNewContext(fs.readFileSync(managerPath, "utf8"), { window: root });
const api = root.AmeerTheme;
assert.ok(api, "Theme manager must expose window.AmeerTheme");

const expectedThemes = [
  "ameer", "cyberpunk", "red-dead", "last-of-us",
  "horizon", "ghost-of-tsushima", "assassin-mirage"
];
assert.deepEqual(Array.from(api.themes), expectedThemes);
assert.equal(api.get().theme, "ameer");

for (const theme of expectedThemes) {
  assert.equal(api.set(theme), theme);
  assert.equal(root.document.documentElement.dataset.theme, theme);
  assert.equal(api.get().theme, theme);
}

assert.equal(api.setColor("--theme-accent", "#123ABC"), true);
assert.equal(api.get().overrides["--theme-accent"], "#123ABC");
assert.equal(root.document.documentElement.style["--theme-accent"], "#123ABC");
assert.equal(api.setColor("--theme-accent", "red"), false);
assert.equal(api.setColor("--not-allowed", "#123456"), false);
assert.equal(api.setColor("--theme-accent", null), false);

storage.set("teag3-ameer-theme-v1", JSON.stringify({
  theme: "horizon",
  overrides: {
    "--theme-accent": "not-a-color",
    "--theme-accent-2": "#ABCDEF",
    "--unexpected-property": "#000000"
  }
}));
assert.deepEqual(JSON.parse(JSON.stringify(api.get())), {
  theme: "horizon",
  overrides: { "--theme-accent-2": "#ABCDEF" }
});
api.init();
assert.equal(root.document.documentElement.style["--theme-accent"], undefined);
assert.equal(root.document.documentElement.style["--theme-accent-2"], "#ABCDEF");
assert.equal(root.lastEvent.type, "ameer-theme-change");

storage.set("teag3-ameer-theme-v1", "[]");
assert.equal(api.get().theme, "ameer");
storage.set("teag3-ameer-theme-v1", "{broken");
assert.equal(api.get().theme, "ameer");

assert.equal(api.reset(), "ameer");
assert.equal(api.get().theme, "ameer");
assert.deepEqual(JSON.parse(JSON.stringify(api.get().overrides)), {});

const css = fs.readFileSync(cssPath, "utf8");
for (const theme of expectedThemes.slice(1)) {
  assert.ok(css.includes(`:root[data-theme="${theme}"]`), `Missing CSS palette: ${theme}`);
}
for (const color of ["#080B10", "#111923", "#76FF03", "#00C8FF", "#F5B942"]) {
  assert.ok(css.includes(color), `Missing approved Ameer brand color: ${color}`);
}

const html = fs.readFileSync(previewPath, "utf8");
assert.match(html, /<html lang="ar" dir="rtl">/);
assert.match(html, /<title>TEaG3 \| تخصيص المظهر<\/title>/);
assert.equal((html.match(/data-theme="/g) || []).length, 7);
assert.match(html, /navigator\.getGamepads/);
assert.match(html, /ArrowLeft/);
const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(inlineScripts.length, 1, "Expected one inline preview controller script");
new vm.Script(inlineScripts[0][1]);

console.log("PASS: theme manager behavior, input validation, storage recovery, seven CSS palettes, and preview structure.");
