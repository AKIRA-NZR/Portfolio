import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');

const routes = [
  { file: 'index.html', lang: 'en', page: 'inicio' },
  { file: 'sobre/index.html', lang: 'en', page: 'sobre' },
  { file: 'projetos/index.html', lang: 'en', page: 'projetos' },
  { file: 'contato/index.html', lang: 'en', page: 'contato' },
  { file: 'resumo/index.html', lang: 'en', page: 'resumo' },
  { file: 'pt/index.html', lang: 'pt-BR', page: 'inicio' },
  { file: 'pt/sobre/index.html', lang: 'pt-BR', page: 'sobre' },
  { file: 'pt/projetos/index.html', lang: 'pt-BR', page: 'projetos' },
  { file: 'pt/contato/index.html', lang: 'pt-BR', page: 'contato' },
  { file: 'pt/resumo/index.html', lang: 'pt-BR', page: 'resumo' },
];

const readDist = (relPath) => fs.readFileSync(path.join(distDir, relPath), 'utf8');

test('all 10 static EN (default) and PT routes exist in dist/', () => {
  for (const r of routes) {
    assert.ok(fs.existsSync(path.join(distDir, r.file)), `Missing built route: ${r.file}`);
  }
  assert.ok(!fs.existsSync(path.join(distDir, 'en', 'index.html')), 'Legacy /en/ directory must not be emitted');
});

test('every built page has correct lang, hreflang alternates (with x-default), dark color-scheme, single h1, and persistent audio player after </main>', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    assert.match(html, new RegExp(`<html[^>]*\\blang=["']?${r.lang}["'\\s>]`, 'i'), `${r.file}: missing lang=${r.lang}`);
    assert.match(html, /hreflang=["']?en["'\s>]/i, `${r.file}: missing hreflang en`);
    assert.match(html, /hreflang=["']?pt-BR["'\s>]/i, `${r.file}: missing hreflang pt-BR`);
    assert.match(html, /hreflang=["']?x-default["'\s>]/i, `${r.file}: missing hreflang x-default`);
    assert.match(html, /color-scheme:\s*dark/i, `${r.file}: missing dark color-scheme`);

    const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
    assert.equal(h1Matches.length, 1, `${r.file}: expected exactly 1 <h1>, got ${h1Matches.length}`);

    assert.match(html, /aria-label=["']?GitHub["'\s>]/i, `${r.file}: missing GitHub icon link`);

    const mainEnd = html.lastIndexOf('</main>');
    const playerIdx = html.indexOf('id=siteAudioPlayer') !== -1
      ? html.indexOf('id=siteAudioPlayer')
      : html.indexOf('id="siteAudioPlayer"');
    assert.ok(mainEnd !== -1 && playerIdx > mainEnd, `${r.file}: #siteAudioPlayer must appear after </main>`);
    assert.match(html, /data-astro-transition-persist=["']?site-audio-player["'\s>]/i, `${r.file}: missing transition:persist on player`);
    assert.match(html, /<audio[^>]*preload=["']?none["'\s>]/i, `${r.file}: <audio> must use preload=none`);
  }
});

test('header brand "Deyvid Alves" appears only on Home routes', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    const headerMatch = html.match(/<header[\s\S]*?<\/header>/i);
    assert.ok(headerMatch, `${r.file}: missing <header>`);
    const hasHeaderName = headerMatch[0].includes('Deyvid Alves');
    if (r.page === 'inicio') {
      assert.ok(hasHeaderName, `${r.file}: Home header should show "Deyvid Alves"`);
    } else {
      assert.ok(!hasHeaderName, `${r.file}: non-Home header must not show "Deyvid Alves"`);
    }
  }
});

test('Contato pages omit the removed opportunities subtitle', () => {
  const enContato = readDist('contato/index.html');
  const ptContato = readDist('pt/contato/index.html');
  assert.ok(!/OPEN TO NEW OPPORTUNITIES/i.test(enContato), 'EN /contato must not contain removed subtitle');
  assert.ok(!/ABERTO A NOVAS OPORTUNIDADES/i.test(ptContato), 'PT /pt/contato must not contain removed subtitle');
});

test('Sobre pages display updated Bastidores dates in EN (default) and PT', () => {
  const enSobre = readDist('sobre/index.html');
  const ptSobre = readDist('pt/sobre/index.html');
  for (const d of ['NOV / 2022', 'FEB / 2024', 'FEB / 2025', 'NOV / 2025', 'NOV / 2026', 'PRESENT']) {
    assert.ok(enSobre.includes(d), `EN /sobre missing date: ${d}`);
  }
  for (const d of ['NOV / 2022', 'FEV / 2024', 'FEV / 2025', 'NOV / 2025', 'NOV / 2026', 'ATUAL']) {
    assert.ok(ptSobre.includes(d), `PT /pt/sobre missing date: ${d}`);
  }
});

test('Home renders S1 filament spectrum and omits retired 24-bar container', () => {
  for (const file of ['index.html', 'pt/index.html']) {
    const html = readDist(file);
    assert.match(html, /id=["']?homeSpectrumFilament["'\s>]/, `${file}: missing #homeSpectrumFilament`);
    assert.ok(!html.includes('homeSpectrumBars'), `${file}: retired #homeSpectrumBars must be absent`);
  }
});

test('mobile drawer omits stale 2026 footer and Recruiter Mode arrow across all routes', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    const drawerMatch = html.match(/id=["']?mobileMenuDrawer["'\s>][\s\S]*?<\/nav>\s*<\/div>/i);
    assert.ok(drawerMatch, `${r.file}: missing #mobileMenuDrawer structure`);
    assert.ok(!drawerMatch[0].includes('<span>2026</span>'), `${r.file}: mobile drawer must not render stale 2026 footer`);
    assert.ok(!drawerMatch[0].includes('→'), `${r.file}: mobile drawer must not render arrow next to Recruiter Mode`);
  }
});

test('Projetos filter bar prevents wrapping onto multiple lines on mobile', () => {
  const html = readDist('projetos/index.html');
  assert.match(html, /\.projects-filter-bar[^{]*\{[^}]*flex-wrap:\s*nowrap/i, 'projects-filter-bar must use flex-wrap: nowrap');
  assert.match(html, /\.filter-chip-btn[^{]*\{[^}]*flex-shrink:\s*0/i, 'filter-chip-btn must use flex-shrink: 0');
});
