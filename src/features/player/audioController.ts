import type { AudioTrack } from '../../shared/config/playlist';

interface PlayerPrefs {
  trackIndex: number;
  muted: boolean;
}

const PREFS_STORAGE_KEY = 'akira-audio-prefs-v2';
const BALANCED_VOLUME = 0.7;

function loadPrefs(maxTracks: number): PlayerPrefs {
  const defaults: PlayerPrefs = { trackIndex: 0, muted: false };
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PlayerPrefs>;
    const idx =
      typeof parsed.trackIndex === 'number' && parsed.trackIndex >= 0 && parsed.trackIndex < maxTracks
        ? parsed.trackIndex
        : 0;
    const muted = typeof parsed.muted === 'boolean' ? parsed.muted : false;
    return { trackIndex: idx, muted };
  } catch {
    return defaults;
  }
}

function savePrefs(prefs: PlayerPrefs): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage bloqueado ou modo privado estrito
  }
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function syncCoverSlot(container: HTMLElement | null, coverUrl: string | undefined, altTitle: string): void {
  if (!container) return;
  const img = container.querySelector<HTMLImageElement>('[data-cover-img]');
  const placeholder = container.querySelector<HTMLElement>('[data-cover-placeholder]');
  if (!img || !placeholder) return;

  if (coverUrl && coverUrl.trim().length > 0) {
    if (img.getAttribute('src') !== coverUrl) {
      img.src = coverUrl;
    }
    img.alt = altTitle;
    img.classList.remove('hidden');
    placeholder.classList.add('hidden');
  } else {
    img.removeAttribute('src');
    img.alt = '';
    img.classList.add('hidden');
    placeholder.classList.remove('hidden');
  }
}

export function initAudioPlayer(): void {
  const root = document.getElementById('akiraAudioPlayer');
  const audio = document.getElementById('akiraAudioElement') as HTMLAudioElement | null;
  if (!root || !audio) return;

  // Evita reinicializar a mesma instância persistida pelo <ClientRouter />
  if (root.dataset.playerInitialized === 'true') return;
  root.dataset.playerInitialized = 'true';

  let tracks: AudioTrack[] = [];
  try {
    tracks = JSON.parse(root.dataset.playlist || '[]') as AudioTrack[];
  } catch {
    tracks = [];
  }
  if (!tracks.length) return;

  const prefs = loadPrefs(tracks.length);
  let trackIndex = prefs.trackIndex;
  let isPlaying = false;
  let isPopoverOpen = false;
  let hasError = false;
  // Em memória: persiste entre rotas (<ClientRouter />) e reinicia ao entrar/recarregar a página
  let autoPlayDone = false;
  let vinylAngle = 0;
  let vinylLastTick = 0;
  let vinylRafId = 0;
  const VINYL_DEG_PER_MS = 360 / 9000;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stepVinylSpin(now: number): void {
    if (!isPlaying || audio.muted || reducedMotionQuery.matches) {
      vinylRafId = 0;
      vinylLastTick = 0;
      return;
    }
    if (vinylLastTick > 0) {
      const dt = Math.min(now - vinylLastTick, 120);
      vinylAngle = (vinylAngle + dt * VINYL_DEG_PER_MS) % 360;
      root.style.setProperty('--vinyl-angle', `${vinylAngle.toFixed(2)}deg`);
    }
    vinylLastTick = now;
    vinylRafId = requestAnimationFrame(stepVinylSpin);
  }

  function syncVinylLoop(active: boolean): void {
    if (active && !reducedMotionQuery.matches) {
      if (!vinylRafId) {
        vinylLastTick = performance.now();
        vinylRafId = requestAnimationFrame(stepVinylSpin);
      }
    } else if (vinylRafId) {
      cancelAnimationFrame(vinylRafId);
      vinylRafId = 0;
      vinylLastTick = 0;
    }
  }

  const popover = document.getElementById('akiraPlayerPopover');
  const expandBtn = root.querySelector<HTMLButtonElement>('[data-player-expand]');
  const toggleButtons = root.querySelectorAll<HTMLButtonElement>('[data-player-toggle]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-player-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-player-next]');
  const muteBtn = root.querySelector<HTMLButtonElement>('[data-player-mute]');
  const seekInput = root.querySelector<HTMLInputElement>('[data-player-seek]');

  const compactLabel = root.querySelector<HTMLElement>('[data-player-compact-label]');
  const compactArtist = root.querySelector<HTMLElement>('[data-player-compact-artist]');
  const compactCoverSlot = root.querySelector<HTMLElement>('[data-player-compact-cover]');
  const popoverCoverSlot = root.querySelector<HTMLElement>('[data-player-popover-cover]');
  const titleEl = root.querySelector<HTMLElement>('[data-player-title]');
  const artistEl = root.querySelector<HTMLElement>('[data-player-artist]');
  const currentTimeEls = root.querySelectorAll<HTMLElement>('[data-player-current]');
  const durationEl = root.querySelector<HTMLElement>('[data-player-duration]');
  const capsuleProgressEl = root.querySelector<HTMLElement>('[data-player-capsule-progress]');
  const ringProgressEl = root.querySelector<SVGCircleElement>('[data-player-ring-progress]');
  const queueThumbShape = root.dataset.queueThumbShape === 'full' ? 'rounded-full' : 'rounded-sm';
  const playlistContainer = root.querySelector<HTMLElement>('[data-player-playlist]');
  const liveAnnouncer = root.querySelector<HTMLElement>('[data-player-live]');

  // Volume equilibrado fixo em 70%, com controle simples de mudo
  audio.volume = BALANCED_VOLUME;
  audio.muted = prefs.muted;

  function syncMediaSession(): void {
    if (!('mediaSession' in navigator)) return;
    const track = tracks[trackIndex];
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        artwork: track.cover ? [{ src: track.cover }] : [],
      });
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch {
      // Navegadores antigos podem não suportar MediaMetadata completo
    }
  }

  function renderPlaylist(): void {
    if (!playlistContainer) return;
    playlistContainer.innerHTML = '';

    tracks.forEach((track, idx) => {
      const isCurrent = idx === trackIndex;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.trackIndex = String(idx);
      btn.className = [
        'player-track-item w-full flex items-center justify-between gap-2.5 px-2 py-1.5 text-left font-mono text-[10px] tracking-wider transition-colors cursor-pointer rounded-lg border',
        isCurrent ? 'is-active text-on-surface font-semibold' : 'text-on-surface/80',
      ].join(' ');

      const leftGroup = document.createElement('span');
      leftGroup.className = 'flex items-center gap-2.5 min-w-0 flex-1';

      // Miniatura da capa na fila
      const thumb = document.createElement('span');
      thumb.className = `player-well w-6 h-6 ${queueThumbShape} shrink-0 overflow-hidden inline-flex items-center justify-center border`;

      if (track.cover) {
        const img = document.createElement('img');
        img.src = track.cover;
        img.alt = '';
        img.className = 'w-full h-full object-cover';
        thumb.appendChild(img);
      } else {
        thumb.innerHTML =
          '<svg class="w-3.5 h-3.5 opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
      }

      const textCol = document.createElement('span');
      textCol.className = 'min-w-0 flex-1 flex flex-col';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'truncate leading-tight';
      nameSpan.textContent = track.title;

      const artistSpan = document.createElement('span');
      artistSpan.className = 'truncate text-[9px] opacity-75 leading-tight mt-0.5';
      artistSpan.textContent = track.artist;

      textCol.append(nameSpan, artistSpan);
      leftGroup.append(thumb, textCol);

      btn.append(leftGroup);
      playlistContainer.appendChild(btn);
    });
  }

  function renderUI(): void {
    const track = tracks[trackIndex];
    const activePlayback = isPlaying && !audio.muted;

    root.classList.toggle('is-playing', activePlayback);
    syncVinylLoop(activePlayback);

    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute('aria-label', isPlaying ? 'PAUSAR MÚSICA' : 'TOCAR MÚSICA');
      const playSvg = btn.querySelector<HTMLElement>('[data-icon-play]');
      const pauseSvg = btn.querySelector<HTMLElement>('[data-icon-pause]');
      if (playSvg && pauseSvg) {
        playSvg.classList.toggle('hidden', isPlaying);
        pauseSvg.classList.toggle('hidden', !isPlaying);
      }
    });

    if (compactLabel) compactLabel.textContent = track.title;
    if (compactArtist) compactArtist.textContent = hasError ? 'ÁUDIO INDISPONÍVEL' : track.artist;
    if (titleEl) titleEl.textContent = track.title;
    if (artistEl) artistEl.textContent = hasError ? 'ÁUDIO INDISPONÍVEL' : track.artist;

    syncCoverSlot(compactCoverSlot, track.cover, track.title);
    syncCoverSlot(popoverCoverSlot, track.cover, track.title);

    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(audio.muted));
      muteBtn.setAttribute('aria-label', audio.muted ? 'ATIVAR SOM' : 'SILENCIAR SOM');
      const volOn = muteBtn.querySelector<HTMLElement>('[data-mute-icon-on]');
      const volOff = muteBtn.querySelector<HTMLElement>('[data-mute-icon-off]');
      if (volOn && volOff) {
        volOn.classList.toggle('hidden', audio.muted);
        volOff.classList.toggle('hidden', !audio.muted);
      }
    }

    currentTimeEls.forEach((el) => {
      el.textContent = formatTime(audio.currentTime);
    });
    if (durationEl) {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      durationEl.textContent = dur > 0 ? formatTime(dur) : track.durationHint || '00:00';
    }

    if (seekInput || capsuleProgressEl || ringProgressEl) {
      const pct =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? (audio.currentTime / audio.duration) * 100
          : 0;
      if (seekInput) seekInput.value = String(Math.round(pct));
      if (capsuleProgressEl) capsuleProgressEl.style.width = `${pct.toFixed(2)}%`;
      if (ringProgressEl) {
        const circumference = Number(ringProgressEl.dataset.circumference || '78.54');
        ringProgressEl.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(2));
      }
    }

    if (popover && expandBtn) {
      popover.classList.toggle('is-open', isPopoverOpen);
      popover.setAttribute('aria-hidden', String(!isPopoverOpen));
      if (isPopoverOpen) {
        popover.removeAttribute('inert');
      } else {
        popover.setAttribute('inert', '');
      }
      expandBtn.setAttribute('aria-expanded', String(isPopoverOpen));
    }

    renderPlaylist();
    syncMediaSession();
  }

  function consumeFirstVisitAutoPlay(): void {
    if (autoPlayDone) return;
    autoPlayDone = true;
    document.removeEventListener('click', handleFirstSiteClick, true);
  }

  function loadTrack(index: number, shouldPlay: boolean): void {
    if (shouldPlay) consumeFirstVisitAutoPlay();
    trackIndex = (index + tracks.length) % tracks.length;
    hasError = false;
    const track = tracks[trackIndex];

    if (audio.getAttribute('src') !== track.src) {
      audio.src = track.src;
      audio.load();
    }

    savePrefs({ trackIndex, muted: audio.muted });

    if (liveAnnouncer) {
      liveAnnouncer.textContent = `FAIXA: ${track.title}`;
    }

    if (shouldPlay) {
      audio
        .play()
        .then(() => {
          isPlaying = true;
          renderUI();
        })
        .catch(() => {
          isPlaying = false;
          renderUI();
        });
    } else {
      isPlaying = false;
      renderUI();
    }
  }

  function togglePlay(): void {
    consumeFirstVisitAutoPlay();
    const track = tracks[trackIndex];
    if (!audio.getAttribute('src')) {
      audio.src = track.src;
    }

    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      renderUI();
      return;
    }

    hasError = false;
    audio
      .play()
      .then(() => {
        isPlaying = true;
        renderUI();
      })
      .catch(() => {
        isPlaying = false;
        renderUI();
      });
  }

  function setPopover(open: boolean): void {
    isPopoverOpen = open;
    renderUI();
  }

  // Inicializa fonte sem baixar áudio (preload="none" mantido no elemento)
  audio.setAttribute('src', tracks[trackIndex].src);
  renderUI();

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });
  });

  expandBtn?.addEventListener('click', () => {
    setPopover(!isPopoverOpen);
  });

  prevBtn?.addEventListener('click', () => {
    loadTrack(trackIndex - 1, isPlaying);
  });

  nextBtn?.addEventListener('click', () => {
    loadTrack(trackIndex + 1, isPlaying);
  });

  muteBtn?.addEventListener('click', () => {
    audio.muted = !audio.muted;
    savePrefs({ trackIndex, muted: audio.muted });
    renderUI();
  });

  seekInput?.addEventListener('input', () => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const pct = Number(seekInput.value);
    audio.currentTime = (pct / 100) * audio.duration;
    currentTimeEls.forEach((el) => {
      el.textContent = formatTime(audio.currentTime);
    });
    if (capsuleProgressEl) capsuleProgressEl.style.width = `${pct.toFixed(2)}%`;
    if (ringProgressEl) {
      const circumference = Number(ringProgressEl.dataset.circumference || '78.54');
      ringProgressEl.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(2));
    }
  });

  playlistContainer?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-track-index]');
    if (!target) return;
    const idx = Number(target.dataset.trackIndex);
    if (Number.isInteger(idx)) {
      loadTrack(idx, true);
    }
  });

  audio.addEventListener('timeupdate', () => {
    currentTimeEls.forEach((el) => {
      el.textContent = formatTime(audio.currentTime);
    });
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const pct = (audio.currentTime / audio.duration) * 100;
      if (seekInput) seekInput.value = String(Math.round(pct));
      if (capsuleProgressEl) capsuleProgressEl.style.width = `${pct.toFixed(2)}%`;
      if (ringProgressEl) {
        const circumference = Number(ringProgressEl.dataset.circumference || '78.54');
        ringProgressEl.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(2));
      }
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    renderUI();
  });

  audio.addEventListener('ended', () => {
    loadTrack(trackIndex + 1, true);
  });

  audio.addEventListener('pause', () => {
    if (isPlaying && !audio.ended) {
      isPlaying = false;
      renderUI();
    }
  });

  audio.addEventListener('play', () => {
    if (!isPlaying) {
      isPlaying = true;
      renderUI();
    }
  });

  audio.addEventListener('error', () => {
    hasError = true;
    isPlaying = false;
    renderUI();
  });

  function handleFirstSiteClick(e: MouseEvent): void {
    if (autoPlayDone) {
      document.removeEventListener('click', handleFirstSiteClick, true);
      return;
    }

    const target = e.target as Node | null;
    if (target && root.contains(target)) {
      // Clique direto nos controles do player já define a intenção do usuário
      consumeFirstVisitAutoPlay();
      return;
    }

    consumeFirstVisitAutoPlay();
    if (!isPlaying) {
      togglePlay();
    }
  }

  if (!autoPlayDone) {
    document.addEventListener('click', handleFirstSiteClick, true);
  }

  document.addEventListener('click', (e) => {
    if (!isPopoverOpen) return;
    const target = e.target as Element | null;
    if (!target || root.contains(target)) return;
    // Mantém o popover aberto ao navegar entre páginas pelos links do site
    if (target.closest('a[href]')) return;
    setPopover(false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPopoverOpen) {
      setPopover(false);
      expandBtn?.focus();
    }
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (!isPlaying) togglePlay();
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (isPlaying) togglePlay();
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        loadTrack(trackIndex - 1, isPlaying);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        loadTrack(trackIndex + 1, isPlaying);
      });
    } catch {
      // Handlers opcionais não suportados em alguns browsers
    }
  }
}
