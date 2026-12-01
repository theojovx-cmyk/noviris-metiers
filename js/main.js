/* ==========================================================================
   noviris – interactions de la page (JavaScript natif, aucune dépendance)
   1. Thème clair / sombre
   2. Navigation : bouton menu (mobile) et menu Métiers
   3. Accordéon des métiers (modèle WAI-ARIA "Accordion")
   4. Carrousel de l'équipe
   5. Bandeaux qui défilent (avec bouton pause)
   6. Apparition des blocs au défilement
   ========================================================================== */

const root = document.documentElement;
const i18n = window.nvI18n || { t: (k) => k, onChange() {} };
const prefs = window.nvPrefs || { get() {}, set() {} };
const desktopNav = window.matchMedia('(min-width: 64em)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function smooth() {
  return reducedMotion.matches || root.classList.contains('a11y-motion') ? 'auto' : 'smooth';
}

/* ---------- 1. Thème ---------- */
(function theme() {
  const btn = document.querySelector('[data-theme-toggle]');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!btn) return;

  function label() {
    const isDark = root.getAttribute('data-theme') !== 'light';
    btn.setAttribute('aria-label', i18n.t(isDark ? 'toLight' : 'toDark'));
    if (meta) meta.setAttribute('content', isDark ? '#0b0e1d' : '#f5f4ef');
  }

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    prefs.set('theme', next);
    label();
  });

  i18n.onChange(label);
  label();
})();

/* ---------- 2. Navigation ---------- */
(function navigation() {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const burger = document.querySelector('[data-burger]');
  const megaItem = document.querySelector('.main-nav__item--mega');
  const megaBtn = document.querySelector('[data-mega-trigger]');
  if (!nav || !burger) return;

  // -- Bouton menu (mobile et tablette) --
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', i18n.t(open ? 'closeMenu' : 'openMenu'));
    // Le panneau commence juste sous l'en-tête, même si le bandeau est encore visible
    nav.style.setProperty('--nav-top', `${Math.round(header.getBoundingClientRect().bottom)}px`);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.querySelector('a, button').focus();
  }

  burger.addEventListener('click', () => {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });

  // -- Menu Métiers --
  let closeTimer;

  function setMega(open, focusTrigger = false) {
    if (!megaItem) return;
    clearTimeout(closeTimer);
    megaItem.classList.toggle('is-open', open);
    megaBtn.setAttribute('aria-expanded', String(open));
    if (!open && focusTrigger) megaBtn.focus();
  }

  let hoverOpenedAt = 0;

  if (megaBtn) {
    megaBtn.addEventListener('click', () => {
      const isOpenNow = megaBtn.getAttribute('aria-expanded') === 'true';
      // Le survol vient d'ouvrir le menu : le clic qui suit ne doit pas le refermer
      if (isOpenNow && Date.now() - hoverOpenedAt < 600) return;
      setMega(!isOpenNow);
    });

    // À la souris sur grand écran : ouverture au survol, avec un petit délai à la sortie
    megaItem.addEventListener('mouseenter', () => {
      if (!desktopNav.matches || !window.matchMedia('(hover: hover)').matches) return;
      if (!megaItem.classList.contains('is-open')) hoverOpenedAt = Date.now();
      setMega(true);
    });
    megaItem.addEventListener('mouseleave', () => {
      if (!desktopNav.matches) return;
      closeTimer = setTimeout(() => setMega(false), 220);
    });

    // Au clavier : le menu se ferme quand le focus en sort
    megaItem.addEventListener('focusout', (event) => {
      if (desktopNav.matches && !megaItem.contains(event.relatedTarget)) setMega(false);
    });
  }

  // Échap ferme ce qui est ouvert, dans l'ordre logique
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (megaItem && megaItem.classList.contains('is-open')) {
      setMega(false, true);
    } else if (nav.classList.contains('is-open')) {
      setMenu(false);
      burger.focus();
    }
  });

  // Clic en dehors du menu Métiers
  document.addEventListener('click', (event) => {
    if (megaItem && megaItem.classList.contains('is-open') && !megaItem.contains(event.target)) setMega(false);
  });

  // Un lien cliqué dans la navigation ferme les menus
  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    setMega(false);
    if (nav.classList.contains('is-open')) setMenu(false);
  });

  // Passage en grand écran : on referme le panneau mobile
  desktopNav.addEventListener('change', () => {
    if (desktopNav.matches) setMenu(false);
    setMega(false);
  });

  i18n.onChange(() => {
    burger.setAttribute('aria-label', i18n.t(nav.classList.contains('is-open') ? 'closeMenu' : 'openMenu'));
  });
  burger.setAttribute('aria-label', i18n.t('openMenu'));
})();

/* ---------- 3. Accordéon des métiers ---------- */
(function accordion() {
  const list = document.querySelector('[data-accordion]');
  const toggleAll = document.querySelector('[data-toggle-all]');
  if (!list) return;

  const items = [...list.querySelectorAll('.accordion__item')];
  const triggers = items.map((item) => item.querySelector('.accordion__trigger'));

  function isOpen(item) {
    return item.classList.contains('is-open');
  }

  // Ouvre ou ferme un métier, et garde aria-expanded synchronisé avec l'affichage
  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.accordion__trigger').setAttribute('aria-expanded', String(open));
  }

  function updateToggleAll() {
    if (!toggleAll) return;
    const allOpen = items.every(isOpen);
    toggleAll.textContent = i18n.t(allOpen ? 'collapseAll' : 'expandAll');
    toggleAll.setAttribute('aria-expanded', String(allOpen));
  }

  // L'adresse garde le métier ouvert (#web, #ia…) : on peut partager un lien direct
  function updateHash(item) {
    const url = isOpen(item) ? `#${item.id}` : window.location.pathname + window.location.search;
    history.replaceState(null, '', url);
  }

  function openById(id, scroll = true) {
    const target = items.find((item) => item.id === id);
    if (!target) return false;
    setOpen(target, true);
    updateToggleAll();
    if (scroll) target.scrollIntoView({ behavior: smooth(), block: 'start' });
    return true;
  }

  // Départ : tout fermé (le HTML est ouvert par défaut pour le cas sans JS)
  items.forEach((item) => setOpen(item, false));
  openById(decodeURIComponent(window.location.hash.slice(1)));
  updateToggleAll();

  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      const item = items[index];
      setOpen(item, !isOpen(item));
      updateHash(item);
      updateToggleAll();
    });
  });

  // Flèches haut/bas, Début et Fin pour passer d'un métier à l'autre
  list.addEventListener('keydown', (event) => {
    const current = triggers.indexOf(document.activeElement);
    if (current === -1) return;
    const last = triggers.length - 1;
    const moves = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      Home: 0,
      End: last
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    triggers[moves[event.key]].focus();
  });

  if (toggleAll) {
    toggleAll.addEventListener('click', () => {
      const openThemAll = !items.every(isOpen);
      items.forEach((item) => setOpen(item, openThemAll));
      history.replaceState(null, '', window.location.pathname + window.location.search);
      updateToggleAll();
    });
  }

  // Liens vers un métier (menu Métiers) : on ouvre le bon panneau, même si l'adresse ne change pas
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (items.some((item) => item.id === id)) {
      event.preventDefault();
      openById(id);
      history.replaceState(null, '', `#${id}`);
      items.find((item) => item.id === id).querySelector('.accordion__trigger').focus({ preventScroll: true });
    }
  });

  window.addEventListener('hashchange', () => openById(decodeURIComponent(window.location.hash.slice(1))));
  i18n.onChange(updateToggleAll);
})();

/* ---------- 4. Carrousel de l'équipe ---------- */
(function carousel() {
  const track = document.querySelector('[data-carousel-track]');
  const prev = document.querySelector('[data-carousel-prev]');
  const next = document.querySelector('[data-carousel-next]');
  if (!track || !prev || !next) return;

  function step() {
    const card = track.querySelector('.member');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    const perView = Math.max(1, Math.floor(track.clientWidth / (card.offsetWidth + gap)) - 1);
    return (card.offsetWidth + gap) * perView;
  }

  // Les boutons se grisent au début et à la fin de la liste
  function updateButtons() {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.setAttribute('aria-disabled', String(track.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= max));
  }

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth() }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth() }));
  track.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();
})();

/* ---------- 5. Bandeaux qui défilent ---------- */
(function marquee() {
  const stripes = document.querySelector('[data-marquee]');
  const btn = document.querySelector('[data-marquee-toggle]');
  if (!stripes || !btn) return;

  function setPaused(paused) {
    stripes.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-pressed', String(paused));
    btn.textContent = i18n.t(paused ? 'play' : 'pause');
  }

  btn.addEventListener('click', () => setPaused(!stripes.classList.contains('is-paused')));

  // Animation réduite demandée par le système ou dans le panneau : pause d'office
  document.addEventListener('nv:a11y', (event) => {
    if (event.detail.name === 'motion') setPaused(event.detail.on);
  });

  i18n.onChange(() => setPaused(stripes.classList.contains('is-paused')));
  setPaused(reducedMotion.matches || root.classList.contains('a11y-motion'));
})();

/* ---------- 6. Apparition au défilement ---------- */
(function reveal() {
  if (!('IntersectionObserver' in window)) return;
  const groups = [
    '.stats li', '.showreel__poster', '.section-head', '.accordion__item',
    '.member', '.team__tagline', '.clients__list', '.contact__title', '.contact__actions', '.footer__grid > *'
  ];
  const targets = [];
  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--i', String(index % 6));
      targets.push(el);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  targets.forEach((el) => observer.observe(el));

  // Un lien vers un métier (#web) doit afficher le bloc tout de suite
  window.addEventListener('hashchange', () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  });
})();
