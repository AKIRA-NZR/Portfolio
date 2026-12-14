/**
 * Motor leve de campo estrelado Canvas 2D para a Home (estágio `video`).
 * Lê `--theme-background` do CSS e encerra seu RAF automaticamente quando o
 * elemento sai do DOM ao navegar para outra página.
 */
export function initStarfieldCanvas(): void {
  const canvas = document.getElementById('cosmicStarfieldCanvas') as HTMLCanvasElement | null;
  if (!canvas || canvas.dataset.starfieldInit === 'true') return;
  canvas.dataset.starfieldInit = 'true';

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  interface Star {
    x: number;
    y: number;
    r: number;
    baseAlpha: number;
    phase: number;
    speed: number;
    color: string;
  }

  const palette = ['#ededed', '#cfcfcf', '#9a9a9a'];
  const stars: Star[] = [];
  let cachedBgColor = '#0e0e10';

  function readBgColor(): string {
    return (
      getComputedStyle(document.documentElement).getPropertyValue('--theme-background').trim() ||
      '#0e0e10'
    );
  }

  function seedStars(): void {
    stars.length = 0;
    const count = Math.min(220, Math.max(90, Math.floor((width * height) / 7200)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.14 ? 1.5 : 0.9,
        baseAlpha: 0.18 + Math.random() * 0.62,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0007 + Math.random() * 0.0018,
        color: palette[i % palette.length],
      });
    }
  }

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    cachedBgColor = readBgColor();
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedStars();
  }

  resize();
  window.addEventListener('resize', resize);

  let rafId = 0;
  function render(now: number): void {
    if (!document.body.contains(canvas)) {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
      return;
    }

    ctx!.fillStyle = cachedBgColor;
    ctx!.fillRect(0, 0, width, height);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const alpha = reducedMotion
        ? s.baseAlpha
        : s.baseAlpha * (0.55 + 0.45 * Math.sin(now * s.speed + s.phase));
      ctx!.globalAlpha = alpha;
      ctx!.fillStyle = s.color;
      ctx!.beginPath();
      ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx!.fill();
    }
    ctx!.globalAlpha = 1;

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  }

  rafId = requestAnimationFrame(render);
}
