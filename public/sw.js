const CACHE_NAME = 'portfolio-cache-v6';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Não interceptar requisições não-GET nem ambiente local de desenvolvimento
  if (
    event.request.method !== 'GET' ||
    url.hostname === 'localhost' ||
    url.hostname === '127.0.0.1'
  ) {
    return;
  }

  // Pass-through obrigatório para Range requests (206 Partial Content) e áudio streaming (Safari/iOS/seek)
  if (
    event.request.headers.has('range') ||
    url.pathname.includes('/audio/') ||
    /\.(mp3|ogg|m4a|opus|wav)$/i.test(url.pathname)
  ) {
    return;
  }

  // 1. Assets estáticos (Imagens, Fontes, Bundles Vite) -> Cache-First
  if (
    url.pathname.includes('/images/bastidores/') ||
    url.pathname.includes('/_astro/') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.avif') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.woff2')
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // 2. Documentos HTML -> Stale-While-Revalidate (troca instantânea + atualização em segundo plano)
  if (event.request.mode === 'navigate' || event.request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const networkFetch = fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                cache.put(event.request, networkResponse.clone());
              }
              return networkResponse;
            })
            .catch(() => cached);

          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // Fallback padrão de rede
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
