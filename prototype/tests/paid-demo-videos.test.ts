import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { subscriptionPreviewIds } from '../src/product/available-examples.ts';
import { paidDemoVideos } from '../src/product/paid-demo-videos.ts';

const root = new URL('../', import.meta.url);
const videos = new URL('public/demo-videos/', root);
const locales = ['en', 'ru', 'vi'] as const;

const variants = ['', '-m'] as const; // desktop and phone recordings

test('every paid example shows a recorded demo in WebM and MP4 with a poster for each locale, on desktop and phones', () => {
  for (const id of subscriptionPreviewIds) for (const locale of locales) for (const variant of variants) {
    const base = `${id.toLowerCase()}-${locale}${variant}`;
    const size = paidDemoVideos[base];
    assert.ok(size && size.width > 0 && size.height > 0 && size.height % 2 === 0, `${base} has even video dimensions`);
    for (const extension of ['webm', 'mp4', 'jpg']) {
      const file = new URL(`${base}.${extension}`, videos);
      assert.ok(existsSync(file), `${base}.${extension} exists`);
      // Short silent clips: keep each file small enough for the free static asset limit and a quick first load.
      assert.ok(statSync(file).size < 2_000_000, `${base}.${extension} stays under 2 MB`);
    }
  }
  const expected = new Set(subscriptionPreviewIds.flatMap(id => locales.flatMap(locale => variants.flatMap(variant => ['webm', 'mp4', 'jpg'].map(extension => `${id.toLowerCase()}-${locale}${variant}.${extension}`)))));
  assert.deepEqual(readdirSync(videos).filter(name => !name.startsWith('.')).sort(), [...expected].sort(), 'no stray files in the demo video folder');
});

test('the public site ships recordings, not the paid demo: no iframe, demo origin or paid source', () => {
  const page = readFileSync(new URL('src/product/MaterialPage.tsx', root), 'utf8');
  const player = readFileSync(new URL('src/product/PaidDemoVideo.tsx', root), 'utf8');
  const proxy = readFileSync(new URL('proxy.ts', root), 'utf8');
  assert.doesNotMatch(page + player, /<iframe|PaidDemoFrame|paidPreviewOrigin/);
  assert.doesNotMatch(proxy, /PAID_PREVIEW/);
  assert.match(player, /muted/);
  assert.match(player, /loop/);
  assert.match(player, /playsInline/);
  assert.match(player, /prefers-reduced-motion: reduce/);
  assert.match(player, /PAID_DEMO_NARROW_QUERY/, 'phones get their own recording');
  assert.ok(!existsSync(new URL('src/product/PaidDemoFrame.tsx', root)));
});
