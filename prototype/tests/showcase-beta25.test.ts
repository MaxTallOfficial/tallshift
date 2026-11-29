import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogDefaults, readyNow, splitShowcase } from '../src/product/catalog-model.ts';
import { materials } from '../src/product/catalog-data.ts';
import { materialDisplayName } from '../src/product/material-presentation.ts';

// BETA-25: the showcase shows what can be used today; planned items only as a compact text list, never as image cards.
const cache = await mkdtemp(resolve(tmpdir(), 'tallshift-showcase-ssr-'));
const server = await createServer({ root: fileURLToPath(new URL('..', import.meta.url)), configFile: false, cacheDir: cache, logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false } });
after(async () => { await server.close(); await rm(cache, { recursive: true, force: true }); });
const { CatalogPage } = await server.ssrLoadModule('/src/product/CatalogPage.tsx');
const { HomePage } = await server.ssrLoadModule('/src/product/HomePage.tsx');
const noop = () => undefined;
const planned = materials.filter(material => !readyNow(material));

test('the default showcase splits ready cards from the planned list without overlap', () => {
  const { ready, soon } = splitShowcase(catalogDefaults, [], 'ru');
  assert.deepEqual(ready.map(material => material.id), ['A001', 'C001', 'C002', 'E001', 'S003', 'S001', 'S002', 'A003', 'A006']);
  assert.equal(soon.length, planned.length);
  assert.ok(soon.every(material => !readyNow(material)) && ready.every(readyNow));
  // Old links with ?availability=planned no longer put planned items into the card grid.
  assert.deepEqual(splitShowcase({ ...catalogDefaults, availability: 'planned' }, [], 'en').ready.map(material => material.id), ready.map(material => material.id));
});

for (const locale of ['ru', 'en', 'vi'] as const) {
  test(`catalogue renders only ready cards and a plain coming-soon list (${locale})`, () => {
    const html = renderToStaticMarkup(createElement(CatalogPage, { locale, search: '', onSearchChange: noop, onNavigate: noop, favorites: [], onToggleFavorite: noop }));
    const [grid, soon = ''] = html.split('class="pc-soon"');
    assert.equal((grid.match(/class="pc-material-preview"/g) ?? []).length, 9);
    for (const material of planned) assert.ok(!grid.includes(`>${materialDisplayName(material, locale)}<`), `${material.id} must not be a card`);
    assert.equal((soon.match(/<li>/g) ?? []).length, planned.length);
    assert.doesNotMatch(soon, /pc-material-preview|<img|<svg|<canvas|href=/);
    assert.doesNotMatch(html, /availability/);
  });
  test(`home page features only ready examples (${locale})`, () => {
    const html = renderToStaticMarkup(createElement(HomePage, { locale, favorites: [], onToggleFavorite: noop }));
    const collection = html.slice(html.indexOf('id="home-collection"'));
    for (const material of planned) assert.ok(!collection.includes(`>${materialDisplayName(material, locale)}<`), `${material.id} must not be featured`);
    assert.match(collection, new RegExp(String(planned.length)));
    assert.doesNotMatch(html, /\/checkout/);
  });
}
