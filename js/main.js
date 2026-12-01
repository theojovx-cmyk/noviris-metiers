/* ==========================================================================
   Accordéon "Métiers" – JavaScript natif, aucune dépendance.
   Modèle suivi : WAI-ARIA Authoring Practices, "Accordion".
   ========================================================================== */

const accordion = document.querySelector('[data-accordion]');
const toggleAll = document.querySelector('[data-toggle-all]');

if (accordion) {
  const items = [...accordion.querySelectorAll('.accordion__item')];
  const triggers = items.map((item) => item.querySelector('.accordion__trigger'));

  // Ouvre ou ferme un métier, et garde aria-expanded synchronisé avec l'affichage
  function setOpen(item, open) {
    const trigger = item.querySelector('.accordion__trigger');
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  function isOpen(item) {
    return item.classList.contains('is-open');
  }

  // Le bouton "Tout déplier" change de texte selon l'état réel de la liste
  function updateToggleAll() {
    if (!toggleAll) return;
    const allOpen = items.every(isOpen);
    toggleAll.textContent = allOpen ? 'Tout replier' : 'Tout déplier';
    toggleAll.setAttribute('aria-expanded', String(allOpen));
  }

  // L'URL garde le métier ouvert (#web, #ia…) : on peut partager un lien direct
  function updateHash(item) {
    const url = isOpen(item)
      ? `#${item.id}`
      : window.location.pathname + window.location.search;
    history.replaceState(null, '', url);
  }

  function openFromHash() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = items.find((item) => item.id === id);
    if (!target) return;
    setOpen(target, true);
    target.scrollIntoView({ block: 'start' });
    updateToggleAll();
  }

  // État de départ : tout fermé (le HTML est ouvert par défaut pour le cas sans JS)
  items.forEach((item) => setOpen(item, false));
  openFromHash();
  updateToggleAll();

  // Clic (souris, tactile, Entrée et Espace : c'est un vrai <button>)
  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      const item = items[index];
      setOpen(item, !isOpen(item));
      updateHash(item);
      updateToggleAll();
    });
  });

  // Flèches haut/bas, Début et Fin pour passer d'un métier à l'autre
  accordion.addEventListener('keydown', (event) => {
    const current = triggers.indexOf(document.activeElement);
    if (current === -1) return;

    const last = triggers.length - 1;
    let next = null;

    switch (event.key) {
      case 'ArrowDown':
        next = current === last ? 0 : current + 1;
        break;
      case 'ArrowUp':
        next = current === 0 ? last : current - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    triggers[next].focus();
  });

  if (toggleAll) {
    toggleAll.addEventListener('click', () => {
      const openThemAll = !items.every(isOpen);
      items.forEach((item) => setOpen(item, openThemAll));
      history.replaceState(null, '', window.location.pathname + window.location.search);
      updateToggleAll();
    });
  }

  window.addEventListener('hashchange', openFromHash);
}
