import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const readSrc = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('WebGL backdrops render at 0.5x, respect reduced-motion, and lose context only on astro:after-swap', () => {
  for (const file of [
    'src/shared/effects/homeFluidWebgl.ts',
    'src/shared/effects/aboutAuroraWebgl.ts',
  ]) {
    const code = readSrc(file);
    assert.match(code, /Math\.min\(0\.5,/, `${file}: expected 0.5x max resolution scaling`);
    assert.match(code, /FRAME_INTERVAL_MS\s*=\s*1000\s*\/\s*30/, `${file}: expected 30fps throttle`);
    assert.match(code, /any-pointer:\s*fine/, `${file}: expected any-pointer: fine check to offload pure-touch iPad/mobile`);
    assert.match(code, /GL_FRAGMENT_PRECISION_HIGH/, `${file}: expected highp float precision guard for long-running shader stability`);
    assert.match(code, /const compile\s*=/, `${file}: expected shader compile helper`);
    assert.match(code, /WEBGL_lose_context/, `${file}: must explicitly release WebGL context`);
    assert.match(code, /pagehide/, `${file}: must release WebGL context on pagehide to survive repeated F5 reloads`);
    assert.match(code, /Date\.now\(\)/, `${file}: must use continuous wall-clock time across reloads`);
    assert.match(code, /astro:after-swap/, `${file}: must clean up on astro:after-swap`);
    assert.ok(!code.includes('astro:before-swap'), `${file}: must not tear down WebGL on astro:before-swap`);
    assert.match(code, /prefers-reduced-motion:\s*reduce/, `${file}: must honor prefers-reduced-motion`);
  }

  const fluid = readSrc('src/shared/effects/homeFluidWebgl.ts');
  assert.ok(!fluid.includes('43758.5453'), 'homeFluidWebgl.ts must use sin-free polynomial hash');

  const aurora = readSrc('src/shared/effects/aboutAuroraWebgl.ts');
  assert.ok(!aurora.includes('vec3 wine'), 'aboutAuroraWebgl.ts must use monochrome U5 palette, not wine');
  assert.ok(!aurora.includes('0.42, 0.14, 0.22'), 'wine-plum RGB must be removed from aboutAuroraWebgl.ts');
});

test('CorporateBackdrop has no transition:persist on canvases and uses U5 (/sobre) + U3 (/contato)', () => {
  const backdrop = readSrc('src/shared/effects/CorporateBackdrop.astro');
  assert.ok(!backdrop.includes('transition:persist'), 'Backdrop must not use transition:persist');
  assert.ok(!backdrop.includes('155, 52, 82'), 'Old wine-plum tint must be removed from /sobre CSS fallback');
  assert.ok(!backdrop.includes('140, 172, 200'), 'Old slate-blue tint must be removed from /contato CSS');
  assert.match(backdrop, /216,\s*208,\s*198/, 'Expected U3 platinum tone on /contato');
});

test('projectsDotsCanvas cleans up on astro:after-swap and honors prefers-reduced-motion', () => {
  const dots = readSrc('src/shared/effects/projectsDotsCanvas.ts');
  assert.match(dots, /astro:after-swap/);
  assert.match(dots, /prefers-reduced-motion:\s*reduce/);
  assert.match(dots, /cancelAnimationFrame/);
});

test('HomeView CTA uses bg-background/35 without backdrop-blur or transition-all (anti-flicker)', () => {
  const home = readSrc('src/views/HomeView.astro');
  assert.match(home, /bg-background\/35/);
  assert.ok(!home.includes('backdrop-blur'), 'HomeView must not use backdrop-blur on CTA');
  assert.ok(!home.includes('transition-all'), 'HomeView must not use transition-all on CTA');
});

test('ProjetosView keeps hidden icon sprite outside cards and all 6 projects have valid metadata', () => {
  const projetos = readSrc('src/views/ProjetosView.astro');
  const spriteIdx = projetos.indexOf('uniqueIcons.map');
  const firstCardIdx = projetos.indexOf('data-project-card');
  assert.ok(spriteIdx !== -1 && firstCardIdx !== -1 && spriteIdx < firstCardIdx, 'Hidden icon sprite must appear before filterable cards');

  const projDir = path.join(root, 'src', 'content', 'projects');
  const files = fs.readdirSync(projDir).filter((f) => f.endsWith('.md')).sort();
  assert.equal(files.length, 6, `Expected 6 project markdown files, found ${files.length}`);

  let foundPeriphelion = false;
  for (const f of files) {
    const raw = fs.readFileSync(path.join(projDir, f), 'utf8');
    for (const key of ['title:', 'summary:', 'type:', 'technologies:']) {
      assert.ok(raw.includes(key), `${f}: missing frontmatter field ${key}`);
    }
    if (f.includes('02-void')) {
      assert.match(raw, /Periphelion/i, `${f}: expected Periphelion rename`);
      assert.ok(!/title:[\s\S]{0,60}VOID BUSINESS/i.test(raw), `${f}: title must not revert to VOID BUSINESS`);
      foundPeriphelion = true;
    }
  }
  assert.ok(foundPeriphelion, 'Expected 02-void project file renamed to Periphelion');
});

test('public assets referenced by careerTrack and Resumo exist within size limits and use withBase()', () => {
  const career = readSrc('src/shared/config/careerTrack.ts');
  const imgPaths = [...career.matchAll(/src:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  assert.ok(imgPaths.length >= 9, `Expected >= 9 Bastidores photos, found ${imgPaths.length}`);

  for (const p of imgPaths) {
    const clean = p.split('?')[0].replace(/^\//, '');
    const full = path.join(root, 'public', clean);
    assert.ok(fs.existsSync(full), `Missing Bastidores photo: public/${clean}`);
    const size = fs.statSync(full).size;
    assert.ok(size > 0 && size <= 250 * 1024, `Bastidores photo out of budget (${size}B): public/${clean}`);
  }

  const cvPath = path.join(root, 'public', 'cv', 'deyvid-alves-curriculo.pdf');
  assert.ok(fs.existsSync(cvPath) && fs.statSync(cvPath).size > 0, 'Missing CV PDF in public/cv/');

  for (const file of [
    'src/shared/ui/CareerTimeline.astro',
    'src/views/ResumoView.astro',
    'src/layouts/SiteLayout.astro',
  ]) {
    assert.match(readSrc(file), /withBase\(/, `${file}: must route public assets through withBase()`);
  }
});
