import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { NextRequest } from 'next/server.js';
import { blockingRobotsTxt, noindexHeader, searchIndexingOff } from '../src/platform/search-indexing.ts';

// proxy.ts and the route import Next modules without file extensions, so they load through Vite like other SSR tests.
const cache = await mkdtemp(resolve(tmpdir(), 'tallshift-indexing-'));
const server = await createServer({ root: fileURLToPath(new URL('..', import.meta.url)), configFile: false, cacheDir: cache, logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, ws: false } });
after(async () => { await server.close(); await rm(cache, { recursive: true, force: true }); });
const { GET } = await server.ssrLoadModule('/app/robots.txt/route.ts');
const { proxy } = await server.ssrLoadModule('/proxy.ts');

const withIndexing = async (value: string | undefined, run: () => Promise<void> | void) => {
  const previous = process.env.SEARCH_INDEXING;
  if (value === undefined) delete process.env.SEARCH_INDEXING; else process.env.SEARCH_INDEXING = value;
  try { await run(); } finally { if (previous === undefined) delete process.env.SEARCH_INDEXING; else process.env.SEARCH_INDEXING = previous; }
};

test('only an explicit "off" closes indexing, so a missing variable never hides production', () => {
  assert.equal(searchIndexingOff('off'), true);
  for (const value of [undefined, '', 'on', 'OFF', 'false', '0']) assert.equal(searchIndexingOff(value), false, String(value));
  assert.equal(blockingRobotsTxt('off'), 'User-agent: *\nDisallow: /\n');
  assert.equal(blockingRobotsTxt(undefined), null);
});

test('robots.txt forbids crawling on staging and keeps the previous 404 on production', async () => {
  await withIndexing('off', async () => {
    const response = GET();
    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'User-agent: *\nDisallow: /\n');
  });
  await withIndexing(undefined, () => { assert.equal(GET().status, 404); });
});

test('pages carry X-Robots-Tag only when the config turns indexing off', async () => {
  await withIndexing('off', () => {
    const response = proxy(new NextRequest('https://preview.tallshift.com/ru/library'));
    assert.equal(response.headers.get('X-Robots-Tag'), noindexHeader);
    assert.match(response.headers.get('Content-Security-Policy') ?? '', /frame-ancestors 'none'/);
  });
  await withIndexing(undefined, () => {
    const response = proxy(new NextRequest('https://tallshift.com/ru/library'));
    assert.equal(response.headers.get('X-Robots-Tag'), null);
  });
});
