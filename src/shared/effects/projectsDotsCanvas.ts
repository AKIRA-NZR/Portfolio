/** Projetos C1 magnetic dot mesh (Canvas 2D) with static batching and desktop idle sleep. */
export function initProjectsDotsCanvas(): void {
  const canvas = document.getElementById('projectsDotsCanvas') as HTMLCanvasElement | null;
  if (!canvas || !canvas.isConnected || canvas.dataset.dotsInit === 'true') return;
  canvas.dataset.dotsInit = 'true';

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointerMq = window.matchMedia('(hover: none), (pointer: coarse)');
  let isTouchMode = coarsePointerMq.matches || window.innerWidth < 768;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;
  let rafId = 0;
  let stopped = false;

  const pointer = {
    x: -9999,
    y: -9999,
    smoothX: -9999,
    smoothY: -9999,
    active: false,
    touchActive: false,
    suppressed: false,
    intensity: 0,
  };

  function wakeLoop(): void {
    if (stopped || reducedMotion || rafId) return;
    if (!canvas!.isConnected) {
      cleanup();
      return;
    }
    rafId = requestAnimationFrame(render);
  }

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    isTouchMode = coarsePointerMq.matches || width < 768;
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame();
    if (isTouchMode && !reducedMotion) {
      wakeLoop();
    }
  }

  function onPointerMove(e: PointerEvent): void {
    if (e.pointerType === 'touch') return;
    const target = e.target instanceof Element ? e.target : null;
    pointer.suppressed = Boolean(target?.closest('.projects-filter-bar, #siteAudioPlayer'));
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    if (!pointer.active || (rafId === 0 && pointer.intensity < 0.05)) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
      pointer.active = true;
    }
    wakeLoop();
  }

  function onPointerLeave(): void {
    pointer.active = false;
    pointer.suppressed = false;
    wakeLoop();
  }

  function onTouchMove(e: TouchEvent): void {
    const touch = e.touches[0];
    if (!touch) return;
    pointer.touchActive = true;
    pointer.x = touch.clientX;
    pointer.y = touch.clientY;
    if (pointer.smoothX < -1000) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
    }
    wakeLoop();
  }

  function onTouchEnd(): void {
    pointer.touchActive = false;
  }

  function onAfterSwap(): void {
    if (!canvas!.isConnected) {
      cleanup();
    }
  }

  function cleanup(): void {
    if (stopped) return;
    stopped = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('touchstart', onTouchMove);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    document.removeEventListener('astro:after-swap', onAfterSwap);
  }

  function drawFrame(): void {
    const gap = 38;
    const radius = 175;
    const radiusSq = radius * radius;
    const k = pointer.intensity;
    const isInteractive = !reducedMotion && k > 0.01;

    ctx!.clearRect(0, 0, width, height);

    const hotDots: Array<{ x: number; y: number; e: number }> = [];
    ctx!.beginPath();

    for (let x = gap * 0.5; x < width; x += gap) {
      for (let y = gap * 0.5; y < height; y += gap) {
        if (isInteractive) {
          const dx = x - pointer.smoothX;
          const dy = y - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const f = 1 - dist / radius;
            const ease = f * f * (3 - 2 * f) * k;
            const invDist = 1 / dist;
            const nx = dx * invDist;
            const ny = dy * invDist;
            hotDots.push({
              x: x + nx * ease * 15 - ny * ease * 3,
              y: y + ny * ease * 15 + nx * ease * 3,
              e: ease,
            });
            continue;
          }
        }
        ctx!.moveTo(x + 1.05, y);
        ctx!.arc(x, y, 1.05, 0, Math.PI * 2);
      }
    }

    ctx!.fillStyle = 'rgba(116, 116, 122, 0.22)';
    ctx!.fill();

    if (hotDots.length > 1) {
      const linkDist = 64;
      const linkDistSq = linkDist * linkDist;
      ctx!.lineWidth = 0.65;
      for (let i = 0; i < hotDots.length; i++) {
        const a = hotDots[i];
        for (let j = i + 1; j < hotDots.length; j++) {
          const b = hotDots[j];
          const lx = a.x - b.x;
          const ly = a.y - b.y;
          const dSq = lx * lx + ly * ly;
          if (dSq < linkDistSq) {
            const dd = Math.sqrt(dSq);
            const alpha = (1 - dd / linkDist) * Math.min(a.e, b.e) * 0.45;
            if (alpha > 0.015) {
              ctx!.strokeStyle = `rgba(235, 235, 242, ${alpha.toFixed(3)})`;
              ctx!.beginPath();
              ctx!.moveTo(a.x, a.y);
              ctx!.lineTo(b.x, b.y);
              ctx!.stroke();
            }
          }
        }
      }
    }

    for (let i = 0; i < hotDots.length; i++) {
      const dot = hotDots[i];
      const v = Math.round(118 + 132 * dot.e);
      const alpha = Math.min(1, 0.32 + dot.e * 0.68);
      ctx!.fillStyle = `rgba(${v}, ${v}, ${v}, ${alpha.toFixed(3)})`;
      ctx!.beginPath();
      ctx!.arc(dot.x, dot.y, 1.1 + dot.e * 1.55, 0, Math.PI * 2);
      ctx!.fill();
    }
  }

  function render(now: number): void {
    if (stopped || !canvas!.isConnected) {
      cleanup();
      return;
    }

    const mobileAmbient = isTouchMode && !pointer.active;

    if (mobileAmbient) {
      if (!pointer.touchActive) {
        const t = now * 0.00045;
        const targetX = width * (0.5 + 0.34 * Math.sin(t));
        const targetY = height * (0.48 + 0.28 * Math.sin(t * 1.45 + 0.8));
        if (pointer.smoothX < -1000) {
          pointer.smoothX = targetX;
          pointer.smoothY = targetY;
        } else {
          pointer.smoothX += (targetX - pointer.smoothX) * 0.08;
          pointer.smoothY += (targetY - pointer.smoothY) * 0.08;
        }
      } else {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.45;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.45;
      }

      const targetIntensity = pointer.touchActive ? 1 : 0.78;
      pointer.intensity += (targetIntensity - pointer.intensity) * 0.14;
      drawFrame();
      rafId = requestAnimationFrame(render);
      return;
    }

    const targetIntensity = pointer.active && !pointer.suppressed ? 1 : 0;
    const intensityLerp = targetIntensity > pointer.intensity ? 0.48 : 0.18;
    pointer.intensity += (targetIntensity - pointer.intensity) * intensityLerp;
    if (pointer.intensity < 0.005 && targetIntensity === 0) {
      pointer.intensity = 0;
    }

    let stillMoving = false;
    if (pointer.active) {
      const dx = pointer.x - pointer.smoothX;
      const dy = pointer.y - pointer.smoothY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.35) {
        const follow = dist > 120 ? 0.72 : 0.55;
        pointer.smoothX += dx * follow;
        pointer.smoothY += dy * follow;
        stillMoving = true;
      } else {
        pointer.smoothX = pointer.x;
        pointer.smoothY = pointer.y;
      }
    }

    drawFrame();

    const intensitySettled = Math.abs(targetIntensity - pointer.intensity) < 0.005;
    if (!stillMoving && intensitySettled) {
      rafId = 0;
      return;
    }

    rafId = requestAnimationFrame(render);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('astro:after-swap', onAfterSwap);

  if (!reducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    if (isTouchMode) {
      wakeLoop();
    }
  }
}
