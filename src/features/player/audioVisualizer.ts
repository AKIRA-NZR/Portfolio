export interface AudioVisualizer {
  ensureAnalyser: () => void;
  syncLoop: (active: boolean) => void;
}

/**
 * Motor Web Audio + RAF responsável por:
 * - Rotação contínua do disco (`--vinyl-angle`) sem reset entre páginas
 * - Espectro simétrico R4 nas 32 barras da Home (`--bar-scale`)
 * - Pulso suavizado dos graves (`--music-beat`) e decaimento orgânico ao pausar
 */
export function createAudioVisualizer(
  audio: HTMLAudioElement,
  root: HTMLElement,
  isAudioActive: () => boolean,
): AudioVisualizer {
  let vinylAngle = 0;
  let vinylLastTick = 0;
  let vinylRafId = 0;
  const VINYL_DEG_PER_MS = 360 / 9000;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let audioCtx: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;
  let freqBins: Uint8Array | null = null;
  let sourceConnected = false;

  let currentBeat = 0;
  let currentBarScales: number[] = [];
  let decayRafId = 0;
  let decayLastTick = 0;

  function ensureAnalyser(): void {
    try {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioCtxCtor();
      }
      if (!sourceConnected && audioCtx) {
        const source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.78;
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        freqBins = new Uint8Array(analyser.frequencyBinCount);
        sourceConnected = true;
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    } catch {
      // Silencioso caso o browser restrinja Web Audio API
    }
  }

  function cancelPulseDecay(): void {
    if (decayRafId) {
      cancelAnimationFrame(decayRafId);
      decayRafId = 0;
      decayLastTick = 0;
    }
  }

  function resetMusicVisuals(): void {
    cancelPulseDecay();
    currentBeat = 0;
    currentBarScales = currentBarScales.map(() => 1);
    document.documentElement.style.setProperty('--music-beat', '0');
    document.querySelectorAll<HTMLElement>('[data-spectrum-bar]').forEach((bar) => {
      bar.style.setProperty('--bar-scale', '1');
    });
  }

  function stepPulseDecay(now: number): void {
    const dt = decayLastTick > 0 ? Math.min(now - decayLastTick, 100) : 16;
    decayLastTick = now;

    // Decaimento exponencial independente de FPS (~400ms para assentar em repouso)
    const decay = Math.pow(0.0018, dt / 1000);
    currentBeat *= decay;

    let maxDelta = currentBeat;
    const bars = document.querySelectorAll<HTMLElement>('[data-spectrum-bar]');
    bars.forEach((bar, idx) => {
      const prev = currentBarScales[idx] ?? 1;
      const next = 1 + (prev - 1) * decay;
      currentBarScales[idx] = next;
      if (next - 1 > maxDelta) maxDelta = next - 1;
      bar.style.setProperty('--bar-scale', next.toFixed(2));
    });

    document.documentElement.style.setProperty('--music-beat', currentBeat.toFixed(3));

    if (maxDelta < 0.015) {
      resetMusicVisuals();
      return;
    }

    decayRafId = requestAnimationFrame(stepPulseDecay);
  }

  function startPulseDecay(): void {
    if (reducedMotionQuery.matches) {
      resetMusicVisuals();
      return;
    }
    if (currentBeat < 0.01 && currentBarScales.every((s) => s <= 1.02)) {
      resetMusicVisuals();
      return;
    }
    if (!decayRafId) {
      decayLastTick = performance.now();
      decayRafId = requestAnimationFrame(stepPulseDecay);
    }
  }

  function stepMusicPulse(): void {
    if (!analyser || !freqBins) return;

    analyser.getByteFrequencyData(freqBins);
    const bass = (freqBins[0] + freqBins[1] + freqBins[2]) / (3 * 255);
    const shapedBass = Math.min(1, Math.pow(bass, 1.25) * 1.25);
    const beatLerp = shapedBass > currentBeat ? 0.38 : 0.16;
    currentBeat += (shapedBass - currentBeat) * beatLerp;
    document.documentElement.style.setProperty('--music-beat', currentBeat.toFixed(3));

    const bars = document.querySelectorAll<HTMLElement>('[data-spectrum-bar]');
    if (!bars.length) return;

    const total = bars.length;
    const half = total / 2;
    const maxBin = Math.min(freqBins.length - 1, 18);

    bars.forEach((bar, idx) => {
      const distFromCenter = Math.abs(idx - (half - 0.5)) / half;
      const binIdx = Math.min(maxBin, Math.floor(distFromCenter * maxBin));
      const energy = freqBins![binIdx] / 255;
      const scale = 1 + Math.pow(energy, 1.15) * 5.5;
      currentBarScales[idx] = scale;
      bar.style.setProperty('--bar-scale', scale.toFixed(2));
    });
  }

  function stepVinylSpin(now: number): void {
    if (!isAudioActive() || audio.muted || reducedMotionQuery.matches) {
      vinylRafId = 0;
      vinylLastTick = 0;
      return;
    }
    if (vinylLastTick > 0) {
      const dt = Math.min(now - vinylLastTick, 120);
      vinylAngle = (vinylAngle + dt * VINYL_DEG_PER_MS) % 360;
      root.style.setProperty('--vinyl-angle', `${vinylAngle.toFixed(2)}deg`);
    }
    stepMusicPulse();
    vinylLastTick = now;
    vinylRafId = requestAnimationFrame(stepVinylSpin);
  }

  function syncLoop(active: boolean): void {
    if (active && !reducedMotionQuery.matches) {
      cancelPulseDecay();
      if (!vinylRafId) {
        vinylLastTick = performance.now();
        vinylRafId = requestAnimationFrame(stepVinylSpin);
      }
    } else {
      if (vinylRafId) {
        cancelAnimationFrame(vinylRafId);
        vinylRafId = 0;
        vinylLastTick = 0;
      }
      startPulseDecay();
    }
  }

  return { ensureAnalyser, syncLoop };
}
