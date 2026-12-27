import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('public/sw.js and dist/sw.js match and enforce HTTP 206 Range / audio pass-through', () => {
  const pubSw = fs.readFileSync(path.join(root, 'public', 'sw.js'), 'utf8');
  const distSw = fs.readFileSync(path.join(root, 'dist', 'sw.js'), 'utf8');
  assert.equal(distSw, pubSw, 'dist/sw.js should match public/sw.js');

  assert.match(pubSw, /localhost/);
  assert.match(pubSw, /127\.0\.0\.1/);
  assert.match(pubSw, /headers\.has\(['"]range['"]\)/);
  assert.match(pubSw, /includes\(['"]\/audio\/['"]\)/);
  assert.match(pubSw, /mp3\|ogg\|m4a\|opus\|wav/);
});

test('playlist.ts starts with SHOW ME HOW (INSTRUMENTAL) and all referenced audio/cover files exist in public/', () => {
  const playlistSrc = fs.readFileSync(path.join(root, 'src', 'shared', 'config', 'playlist.ts'), 'utf8');
  const srcMatches = [...playlistSrc.matchAll(/src:\s*withBase\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]);
  const coverMatches = [...playlistSrc.matchAll(/cover:\s*withBase\(['"]([^'"]+)['"]\)/g)].map((m) => m[1]);

  assert.ok(srcMatches.length >= 10, `Expected >= 10 tracks, found ${srcMatches.length}`);
  assert.equal(srcMatches.length, coverMatches.length, 'Every track must have a matching cover');
  assert.match(playlistSrc, /title:\s*['"]SHOW ME HOW \(INSTRUMENTAL\)['"]/i, 'Opening track SHOW ME HOW (INSTRUMENTAL) must be present');

  const firstTitle = playlistSrc.match(/title:\s*['"]([^'"]+)['"]/);
  assert.equal(firstTitle?.[1], 'SHOW ME HOW (INSTRUMENTAL)', 'First track in playlist must be SHOW ME HOW (INSTRUMENTAL)');

  for (const rel of [...srcMatches, ...coverMatches]) {
    const cleanRel = rel.split('?')[0].replace(/^\//, '');
    const fullPath = path.join(root, 'public', cleanRel);
    assert.ok(fs.existsSync(fullPath), `Missing playlist asset: public/${cleanRel}`);
    assert.ok(fs.statSync(fullPath).size > 0, `Empty playlist asset: public/${cleanRel}`);
  }
});

test('audioVisualizer.ts drives #homeSpectrumFilament and respects prefers-reduced-motion', () => {
  const vis = fs.readFileSync(path.join(root, 'src', 'features', 'player', 'audioVisualizer.ts'), 'utf8');
  assert.match(vis, /getElementById\(['"]homeSpectrumFilament['"]\)/);
  assert.match(vis, /prefers-reduced-motion:\s*reduce/);
  assert.match(vis, /cancelAnimationFrame/);
  assert.ok(!vis.includes('homeSpectrumBars'), 'Visualizer must not reference retired #homeSpectrumBars');
});
