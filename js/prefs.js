/* ==========================================================================
   Préférences mémorisées (thème, langue, accessibilité).
   Ce petit script est lu AVANT l'affichage : la page apparaît directement
   dans le bon thème, sans flash. Tout le reste est chargé en "defer".
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var KEY = 'nv-prefs';
  var prefs = {};

  root.classList.add('js');

  // localStorage peut être bloqué (navigation privée, réglages) : on ne casse rien
  try {
    prefs = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    prefs = {};
  }

  // ?lang=en dans l'adresse a priorité : pratique pour envoyer la version anglaise
  var urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'fr') prefs.lang = urlLang;

  // Une page en français uniquement (le rapport) garde son lang, quel que soit le choix mémorisé
  if (prefs.lang === 'en' && !root.hasAttribute('data-lang-lock')) root.lang = 'en';
  if (prefs.theme === 'light' || prefs.theme === 'dark') root.setAttribute('data-theme', prefs.theme);
  if (prefs.size === 1 || prefs.size === 2) root.classList.add('a11y-size-' + prefs.size);

  ['contrast', 'font', 'spacing', 'links', 'motion'].forEach(function (name) {
    if (prefs[name]) root.classList.add('a11y-' + name);
  });

  // Petit outil partagé par les autres scripts
  window.nvPrefs = {
    get: function (name) {
      return prefs[name];
    },
    set: function (name, value) {
      prefs[name] = value;
      try {
        localStorage.setItem(KEY, JSON.stringify(prefs));
      } catch (e) {
        /* pas de mémorisation possible, la page marche quand même */
      }
    }
  };
})();
