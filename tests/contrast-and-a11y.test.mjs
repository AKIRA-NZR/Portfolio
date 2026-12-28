import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseStageTokens(css, stage) {
  const rx = new RegExp(`data-theme-stage="${stage}"\\]\\s*\\{([\\s\\S]*?)\\}`);
  const match = css.match(rx);
  assert.ok(match, `Missing theme block for stage "${stage}"`);
  const tokens = {};
  for (const m of match[1].matchAll(/(--theme-[a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    tokens[m[1]] = m[2].toLowerCase();
  }
  return tokens;
}

test('all 4 theme stages satisfy WCAG 2.1 contrast thresholds and match U5 (/sobre) + U3 (/contato)', () => {
  const themesCss = fs.readFileSync(path.join(root, 'src', 'styles', 'themes.css'), 'utf8');
  const stages = ['video', '902085', '1396090', '607758'];

  for (const stage of stages) {
    const t = parseStageTokens(themesCss, stage);
    const bg = t['--theme-background'];
    const onBg = t['--theme-on-background'];
    const surf = t['--theme-surface'];
    const onSurf = t['--theme-on-surface'];
    const onVar = t['--theme-on-surface-variant'];
    const accent = t['--theme-accent-stage'];

    assert.ok(bg && onBg && surf && onSurf && onVar && accent, `Stage ${stage}: missing required hex tokens`);
    assert.ok(contrastRatio(onBg, bg) >= 7.0, `Stage ${stage}: on-background/background < 7.0`);
    assert.ok(contrastRatio(onSurf, surf) >= 7.0, `Stage ${stage}: on-surface/surface < 7.0`);
    assert.ok(contrastRatio(onVar, bg) >= 4.5, `Stage ${stage}: on-surface-variant/background < 4.5`);
    assert.ok(contrastRatio(accent, bg) >= 4.5, `Stage ${stage}: accent-stage/background < 4.5`);
  }

  assert.equal(parseStageTokens(themesCss, '902085')['--theme-background'], '#0e0e10', '/sobre must use U5 #0e0e10');
  assert.equal(parseStageTokens(themesCss, '607758')['--theme-background'], '#0c0c0d', '/contato must use U3 #0c0c0d');
});

test('global.css enforces overflow-x clip, reduced-motion guard, and non-clipping keyframes', () => {
  const globalCss = fs.readFileSync(path.join(root, 'src', 'styles', 'global.css'), 'utf8');
  assert.match(globalCss, /overflow-x:\s*clip/);
  assert.match(globalCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(globalCss, /transform:\s*none;/);
  assert.match(globalCss, /filter:\s*none;/);
});
