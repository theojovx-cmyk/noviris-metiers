/* ==========================================================================
   Panneau d'accessibilité (le petit bonhomme en bas à gauche).
   Chaque option ajoute une classe sur <html> ; le CSS fait le reste.
   Les choix sont gardés pour la prochaine visite.
   ========================================================================== */
(function () {
  const root = document.documentElement;
  const widget = document.querySelector('[data-a11y]');
  if (!widget) return;

  const toggle = widget.querySelector('[data-a11y-toggle]');
  const panel = widget.querySelector('[data-a11y-panel]');
  const closeBtn = widget.querySelector('[data-a11y-close]');
  const sizeButtons = [...widget.querySelectorAll('[data-a11y-size]')];
  const optionButtons = [...widget.querySelectorAll('[data-a11y-opt]')];
  const resetBtn = widget.querySelector('[data-a11y-reset]');
  const prefs = window.nvPrefs || { get() {}, set() {} };

  // ---- Ouverture / fermeture du panneau ----
  function openPanel() {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    panel.querySelector('button').focus();
  }

  function closePanel(returnFocus = true) {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (panel.hidden) openPanel();
    else closePanel();
  });

  closeBtn.addEventListener('click', () => closePanel());

  // Échap ferme, un clic ailleurs aussi
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanel();
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !widget.contains(event.target)) closePanel(false);
  });

  // ---- Taille du texte ----
  function setSize(level) {
    root.classList.remove('a11y-size-1', 'a11y-size-2');
    if (level > 0) root.classList.add(`a11y-size-${level}`);
    sizeButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(Number(btn.dataset.a11ySize) === level));
    });
    prefs.set('size', level);
  }

  sizeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setSize(Number(btn.dataset.a11ySize)));
  });

  // ---- Interrupteurs (contraste, police, espacement, liens, animations) ----
  function setOption(name, on) {
    root.classList.toggle(`a11y-${name}`, on);
    const btn = optionButtons.find((b) => b.dataset.a11yOpt === name);
    if (btn) btn.setAttribute('aria-pressed', String(on));
    prefs.set(name, on);
    // Les autres scripts (bandeaux qui défilent) écoutent ce changement
    document.dispatchEvent(new CustomEvent('nv:a11y', { detail: { name, on } }));
  }

  optionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setOption(btn.dataset.a11yOpt, btn.getAttribute('aria-pressed') !== 'true');
    });
  });

  resetBtn.addEventListener('click', () => {
    setSize(0);
    optionButtons.forEach((btn) => setOption(btn.dataset.a11yOpt, false));
  });

  // ---- État de départ : on reflète ce que prefs.js a déjà appliqué ----
  const savedSize = Number(prefs.get('size')) || 0;
  sizeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.a11ySize) === savedSize));
  });
  optionButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(root.classList.contains(`a11y-${btn.dataset.a11yOpt}`)));
  });
})();
