export interface AudioVisualizer {
  ensureAnalyser: () => void;
  syncLoop: (active: boolean) => void;
}

/** Drives vinyl rotation and the Home S1 filament spectrum via Web Audio API. */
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
  let energy = 0;
  let shiftPhase = 0;
  let bassAvg = 0;
  let decayRafId = 0;
  let decayLastTick = 0;
  let attackEnvelope = 0;
  const ATTACK_DURATION_MS = 380;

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
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.62;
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

  function applyFilament(): void {
    const filament = document.getElementById('homeSpectrumFilament');
    if (!filament) return;
    const scale = Math.min(1, 0.2 + currentBeat * 0.62 + energy * 0.18);
    const alpha = Math.min(1, 0.28 + currentBeat * 0.7 + energy * 0.14);
    const shift = energy > 0.02 ? Math.sin(shiftPhase) * 16 : 0;
    const glow = Math.min(1, currentBeat * 0.95);
    filament.style.setProperty('--s1-scale', scale.toFixed(3));
    filament.style.setProperty('--s1-alpha', alpha.toFixed(3));
    filament.style.setProperty('--s1-shift', `${shift.toFixed(1)}%`);
    filament.style.setProperty('--s1-glow', glow.toFixed(3));
  }

  function resetMusicVisuals(): void {
    cancelPulseDecay();
    currentBeat = 0;
    energy = 0;
    shiftPhase = 0;
    bassAvg = 0;
    attackEnvelope = 0;
    applyFilament();
  }

  function stepPulseDecay(now: number): void {
    const dt = decayLastTick > 0 ? Math.min(now - decayLastTick, 100) : 16;
    decayLastTick = now;

    const decay = Math.pow(0.005, dt / 1000);
    currentBeat *= decay;
    energy *= decay;
    bassAvg *= decay;
    attackEnvelope *= decay;

    applyFilament();

    if (currentBeat < 0.01 && energy < 0.008) {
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
    if (!decayRafId) {
      decayLastTick = performance.now();
      decayRafId = requestAnimationFrame(stepPulseDecay);
    }
  }

  function stepMusicPulse(dt: number): void {
    if (!analyser || !freqBins) return;

    if (attackEnvelope < 1) {
      attackEnvelope = Math.min(1, attackEnvelope + dt / ATTACK_DURATION_MS);
    }
    const easedEnvelope = 1 - Math.pow(1 - attackEnvelope, 3);

    analyser.getByteFrequencyData(freqBins);

    const bass = (freqBins[0] + freqBins[1] + freqBins[2] + freqBins[3]) / (4 * 255);
    bassAvg = bassAvg === 0 ? bass : bassAvg + (bass - bassAvg) * 0.08;
    const kickTransient = Math.max(0, bass - bassAvg * 0.86) * 3.2;
    const punch = Math.min(1, Math.pow(bass, 2.0) * 0.6 + kickTransient) * easedEnvelope;

    currentBeat += (punch - currentBeat) * (punch > currentBeat ? 0.54 : 0.16);

    let midSum = 0;
    const endBin = Math.min(18, freqBins.length - 1);
    const binCount = Math.max(1, endBin - 4 + 1);
    for (let i = 4; i <= endBin; i++) {
      midSum += freqBins[i];
    }
    const midEnergy = Math.min(1, (midSum / (binCount * 255)) * 1.35 * easedEnvelope);
    energy += (midEnergy - energy) * (midEnergy > energy ? 0.42 : 0.12);
    shiftPhase += dt * 0.0011;

    applyFilament();
  }

  function stepVinylSpin(now: number): void {
    if (!isAudioActive() || audio.muted || reducedMotionQuery.matches) {
      vinylRafId = 0;
      vinylLastTick = 0;
      return;
    }
    const dt = vinylLastTick > 0 ? Math.min(now - vinylLastTick, 120) : 16;
    if (vinylLastTick > 0) {
      vinylAngle = (vinylAngle + dt * VINYL_DEG_PER_MS) % 360;
      root.style.setProperty('--vinyl-angle', `${vinylAngle.toFixed(2)}deg`);
    }
    stepMusicPulse(dt);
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

  document.addEventListener('astro:page-load', applyFilament);

  reducedMotionQuery.addEventListener?.('change', () => {
    if (reducedMotionQuery.matches) {
      if (vinylRafId) {
        cancelAnimationFrame(vinylRafId);
        vinylRafId = 0;
        vinylLastTick = 0;
      }
      resetMusicVisuals();
    }
  });

  return { ensureAnalyser, syncLoop };
}
