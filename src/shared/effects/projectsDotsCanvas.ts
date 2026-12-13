/**
 * Motor leve de grade de pontos magnéticos em Canvas 2D para `/projetos` (`stage="1396090"`).
 * Reage suavemente ao movimento do ponteiro e encerra listeners/RAF ao sair da rota.
 */
export function initProjectsDotsCanvas(): void {
  const canvas = document.getElementById('projectsDotsCanvas') as HTMLCanvasElement | null;
  if (!canvas || canvas.dataset.dotsInit === 'true') return;
  canvas.dataset.dotsInit = 'true';

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  const pointer = {
    x: -9999,
    y: -9999,
    smoothX: -9999,
    smoothY: -9999,
    active: false,
    suppressed: false,
    intensity: 0,
  };

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function onPointerMove(e: PointerEvent): void {
    const target = e.target instanceof Element ? e.target : null;
    pointer.suppressed = Boolean(target?.closest('.projects-filter-bar, #siteAudioPlayer'));
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    if (!pointer.active) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
      pointer.active = true;
    }
  }

  function onPointerLeave(): void {
    pointer.active = false;
    pointer.suppressed = false;
  }

  resize();
  window.addEventListener('resize', resize);

  if (!reducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
  }

  let rafId = 0;

  function drawFrame(): void {
    const gap = 36;
    const radius = 185;

    ctx!.clearRect(0, 0, width, height);

    const k = pointer.intensity;

    if (!reducedMotion && k > 0.01) {
      const halo = ctx!.createRadialGradient(
        pointer.smoothX,
        pointer.smoothY,
        4,
        pointer.smoothX,
        pointer.smoothY,
        220
      );
      halo.addColorStop(0, `rgba(225, 29, 72, ${(0.14 * k).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(225, 29, 72, ${(0.045 * k).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx!.fillStyle = halo;
      ctx!.fillRect(pointer.smoothX - 220, pointer.smoothY - 220, 440, 440);
    }

    for (let x = gap * 0.5; x < width; x += gap) {
      for (let y = gap * 0.5; y < height; y += gap) {
        let px = x;
        let py = y;
        let alpha = 0.14;
        let size = 1.0;
        let isRuby = false;

        if (!reducedMotion && k > 0.01) {
          const dx = x - pointer.smoothX;
          const dy = y - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.01) {
            const force = (1 - dist / radius) * k;
            px += (dx / dist) * force * 11;
            py += (dy / dist) * force * 11;
            alpha = 0.14 + force * 0.86;
            size = 1.0 + force * 0.45;
            isRuby = force > 0.24;
          }
        }

        ctx!.fillStyle = isRuby
          ? `rgba(244, 63, 94, ${Math.min(1, alpha).toFixed(3)})`
          : `rgba(203, 213, 225, ${Math.min(0.75, alpha).toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(px, py, size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }
  }

  function render(): void {
    if (!document.body.contains(canvas)) {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      cancelAnimationFrame(rafId);
      return;
    }

    const targetIntensity = pointer.active && !pointer.suppressed ? 1 : 0;
    pointer.intensity += (targetIntensity - pointer.intensity) * 0.14;
    if (pointer.intensity < 0.004 && targetIntensity === 0) {
      pointer.intensity = 0;
    }

    if (pointer.active) {
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12;
    }

    drawFrame();
    rafId = requestAnimationFrame(render);
  }

  if (reducedMotion) {
    drawFrame();
    return;
  }

  rafId = requestAnimationFrame(render);
}
