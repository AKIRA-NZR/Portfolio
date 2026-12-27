import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');
const astroAssetsDir = path.join(distDir, '_astro');

function walkFiles(dir, extFilter = null) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full, extFilter));
    else if (!extFilter || extFilter(entry.name)) results.push(full);
  }
  return results;
}

test('dist/_astro contains exactly 3 self-hosted woff2 fonts within 120 KB budget', () => {
  const fonts = fs.readdirSync(astroAssetsDir).filter((f) => f.endsWith('.woff2')).sort();
  assert.equal(fonts.length, 3, `Expected 3 woff2 fonts, found ${fonts.length}: ${fonts.join(', ')}`);

  const expectedPrefixes = ['jetbrains-mono-latin', 'plus-jakarta-sans-latin', 'syne-latin'];
  for (const prefix of expectedPrefixes) {
    assert.ok(fonts.some((f) => f.startsWith(prefix)), `Missing expected font: ${prefix}`);
  }
  assert.ok(!fonts.some((f) => /cinzel|shippori/i.test(f)), 'Removed font leaked into dist/_astro/');

  const totalBytes = fonts.reduce((sum, f) => sum + fs.statSync(path.join(astroAssetsDir, f)).size, 0);
  assert.ok(totalBytes <= 120 * 1024, `Total woff2 budget exceeded: ${totalBytes} bytes`);
});

test('dist/_astro total JS bundle stays within 45 KB budget', () => {
  const jsFiles = fs.readdirSync(astroAssetsDir).filter((f) => f.endsWith('.js'));
  assert.ok(jsFiles.length > 0, 'Expected compiled JS chunks in dist/_astro/');
  const totalBytes = jsFiles.reduce((sum, f) => sum + fs.statSync(path.join(astroAssetsDir, f)).size, 0);
  assert.ok(totalBytes <= 45 * 1024, `Total JS budget exceeded: ${totalBytes} bytes`);
});

test('built HTML never references external Google Fonts CDNs', () => {
  const htmlFiles = walkFiles(distDir, (n) => n.endsWith('.html'));
  assert.equal(htmlFiles.length, 10, 'Expected 10 HTML files in dist/');
  for (const file of htmlFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(!/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(content), `External Google Fonts found in ${file}`);
  }
});

test('fonts.css declares font-display: swap on all 3 @font-face rules', () => {
  const fontsCss = fs.readFileSync(path.join(srcDir, 'styles', 'fonts.css'), 'utf8');
  const fontFaceCount = (fontsCss.match(/@font-face\s*\{/g) ?? []).length;
  const swapCount = (fontsCss.match(/font-display:\s*swap/g) ?? []).length;
  assert.equal(fontFaceCount, 4, 'Expected 3 local @font-face rules + 1 Geist Fallback');
  assert.equal(swapCount, 3, 'Expected font-display: swap on all 3 local fonts');
});

test('src/ contains zero residual references to removed fonts, utilities, or dead scripts', () => {
  const sourceFiles = walkFiles(srcDir, (n) => /\.(astro|ts|tsx|js|css|md)$/.test(n));
  for (const file of sourceFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(root, file);
    assert.ok(!/cinzel/i.test(content), `Residual Cinzel reference in ${rel}`);
    assert.ok(!/font-brand/i.test(content), `Residual font-brand reference in ${rel}`);
    assert.ok(!/starfieldCanvas/i.test(content), `Residual starfieldCanvas reference in ${rel}`);
    assert.ok(!/homeSpectrumBars/i.test(content), `Residual homeSpectrumBars reference in ${rel}`);
    // Allow CSS descriptor `font-display: swap`, forbid Tailwind utility class `font-display`
    assert.ok(!/\bfont-display\b(?!\s*:)/.test(content), `Residual Tailwind font-display class in ${rel}`);
  }
});

test('package.json removes unused motion/ffmpeg deps and musicPlayer.css matches U5/U3 tokens safely', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.ok(!pkg.dependencies?.motion, 'Unused dependency "motion" must be removed');
  assert.ok(!pkg.devDependencies?.['@ffmpeg-installer/ffmpeg'], 'Unused devDependency "@ffmpeg-installer/ffmpeg" must be removed');

  const css = fs.readFileSync(path.join(srcDir, 'features', 'player', 'musicPlayer.css'), 'utf8');
  assert.ok(!css.includes('155, 52, 82'), 'Stale wine-plum tint must be removed from musicPlayer.css');
  assert.ok(!css.includes('140, 172, 200'), 'Stale slate-blue tint must be removed from musicPlayer.css');
  assert.match(css, /\.player-popover\.is-open\s*\{[\s\S]*?backdrop-filter:\s*blur/, 'Mobile backdrop-filter must only apply when .player-popover.is-open');
});
