/**
 * Motor global leve do SiteLayout: menu mobile, spotlight óptico,
 * troca contínua de idioma (`is-lang-switching`) e registro do Service Worker.
 */
function closeMobileMenu(): void {
  const menuDrawer = document.getElementById('mobileMenuDrawer');
  const menuToggle = document.getElementById('mobileMenuToggle');
  if (!menuDrawer || !menuToggle) return;
  menuDrawer.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
  menuDrawer.classList.add('opacity-0', 'pointer-events-none', '-translate-y-2');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('overflow-hidden');
}

function openMobileMenu(): void {
  const menuDrawer = document.getElementById('mobileMenuDrawer');
  const menuToggle = document.getElementById('mobileMenuToggle');
  if (!menuDrawer || !menuToggle) return;
  menuDrawer.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-2');
  menuDrawer.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('overflow-hidden');
}

function initSiteLayout(): void {
  const brandEl = document.querySelector<HTMLElement>('.brand-signature');
  if (brandEl) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        brandEl.classList.add('is-sheen-ready');
      }, 80);
    });
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.refined-card').forEach((card) => {
      if (card.dataset.spotlightBound === 'true') return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  const menuToggle = document.getElementById('mobileMenuToggle');
  const menuClose = document.getElementById('mobileMenuClose');
  const menuDrawer = document.getElementById('mobileMenuDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuToggle && menuClose && menuDrawer && menuToggle.dataset.bound !== 'true') {
    menuToggle.dataset.bound = 'true';
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    menuClose.addEventListener('click', closeMobileMenu);
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }
}

export function initLayoutRuntime(): void {
  const globalWin = window as Window & { __akiraLayoutGlobalBound?: boolean };
  if (!globalWin.__akiraLayoutGlobalBound) {
    globalWin.__akiraLayoutGlobalBound = true;

    document.addEventListener('astro:page-load', () => {
      initSiteLayout();
      if (document.documentElement.classList.contains('is-lang-switching')) {
        requestAnimationFrame(() => {
          document.documentElement.classList.remove('is-lang-switching');
        });
      }
    });
    document.addEventListener('astro:before-preparation', closeMobileMenu);
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target as Element | null;
        if (target?.closest('a[data-lang-switch]')) {
          document.documentElement.classList.add('is-lang-switching');
        }
      },
      true,
    );

    window.addEventListener('keydown', (e) => {
      const menuToggle = document.getElementById('mobileMenuToggle');
      if (e.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
        closeMobileMenu();
      }
    });

    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      window.addEventListener('load', () => {
        const swUrl = document.documentElement.getAttribute('data-sw-url') || './sw.js';
        navigator.serviceWorker.register(swUrl).catch(() => {});
      });
    }
  }

  initSiteLayout();
}
