export interface PlayerPrefs {
  trackIndex: number;
  muted: boolean;
}

export const PREFS_STORAGE_KEY = 'portfolio-audio-prefs-v2';
export const BALANCED_VOLUME = 0.7;

export function loadPrefs(maxTracks: number): PlayerPrefs {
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

export function savePrefs(prefs: PlayerPrefs): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage bloqueado ou modo privado estrito
  }
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function attachCoverRetry(img: HTMLImageElement): void {
  if (img.dataset.retryBound === 'true') return;
  img.dataset.retryBound = 'true';
  img.addEventListener('error', () => {
    const rawSrc = img.dataset.originalSrc || img.getAttribute('src') || '';
    if (!rawSrc || img.dataset.retried === 'true') return;
    img.dataset.retried = 'true';
    img.dataset.originalSrc = rawSrc;
    window.setTimeout(() => {
      const sep = rawSrc.includes('?') ? '&' : '?';
      img.src = `${rawSrc}${sep}retry=${Date.now()}`;
    }, 1200);
  });
}

const loadedCoverCache = new Set<string>();

export function syncCoverSlot(
  container: HTMLElement | null,
  coverUrl: string | undefined,
  altTitle: string,
): void {
  if (!container) return;
  const img = container.querySelector<HTMLImageElement>('[data-cover-img]');
  const placeholder = container.querySelector<HTMLElement>('[data-cover-placeholder]');
  if (!img || !placeholder) return;

  attachCoverRetry(img);

  if (coverUrl && coverUrl.trim().length > 0) {
    const broken = img.complete && img.naturalWidth === 0 && img.getAttribute('src');
    if (img.dataset.originalSrc !== coverUrl || broken) {
      img.dataset.retried = '';
      img.dataset.originalSrc = coverUrl;

      // Se a nova capa ainda não está em cache local, pré-carrega antes de trocar o src
      // mantendo a capa anterior visível até o swap instantâneo (zero flash/piscado).
      if (loadedCoverCache.has(coverUrl) || !img.getAttribute('src')) {
        img.src = coverUrl;
        loadedCoverCache.add(coverUrl);
      } else {
        const preloader = new Image();
        preloader.decoding = 'async';
        preloader.onload = () => {
          loadedCoverCache.add(coverUrl);
          if (img.dataset.originalSrc === coverUrl) {
            img.src = coverUrl;
          }
        };
        preloader.onerror = () => {
          if (img.dataset.originalSrc === coverUrl) {
            img.src = coverUrl;
          }
        };
        preloader.src = coverUrl;
      }
    }
    img.alt = altTitle;
    img.classList.remove('hidden');
    placeholder.classList.add('hidden');
  } else {
    img.dataset.originalSrc = '';
    img.removeAttribute('src');
    img.alt = '';
    img.classList.add('hidden');
    placeholder.classList.remove('hidden');
  }
}
