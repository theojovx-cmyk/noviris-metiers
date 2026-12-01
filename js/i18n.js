/* ==========================================================================
   Traduction français / anglais.
   Le français est écrit directement dans le HTML (la page marche sans JS).
   Au chargement, on garde une copie de chaque texte français, puis on
   remplace par l'anglais si besoin. Seul l'anglais est donc listé ici.
   ========================================================================== */

const EN = {
  'meta.title': 'noviris – homepage redesign | Student project',
  'meta.description': 'Unofficial student project: the noviris.com homepage rebuilt in plain HTML, CSS and JavaScript – accessible, responsive, in French and English.',
  'skip': 'Skip to content',
  'banner.title': 'Unofficial student project – educational redesign',
  'banner.text': 'The noviris.com homepage rebuilt by Theo Joly, BUT MMI student. Not affiliated with noviris.',
  'banner.link': 'See what was improved (in French)',
  'banner.label': 'Notice: student project',
  'brand.label': 'noviris, back to top',
  'nav.label': 'Main navigation',
  'nav.agency': 'The agency',
  'nav.services': 'Services',
  'nav.jobs': 'Careers',
  'cta.contact': 'Contact us',

  'mega.eyebrow': '8 areas of expertise',
  'mega.lead': 'From strategy to roll-out, one team across three territories.',
  'mega.all': 'See all services',
  'm1.name': 'Strategy',
  'm2.name': 'Brand',
  'm3.name': 'Social Media',
  'm4.name': 'Brand Content',
  'm5.name': 'Campaigns',
  'm6.name': 'SEO',
  'm7.name': 'Web',
  'm8.name': 'AI',
  'm1.short': 'Audit, positioning, action plan',
  'm2.short': 'Naming, logo, visual identity',
  'm3.short': 'Editorial line, design, video shoots',
  'm4.short': 'Storytelling, influence, video formats',
  'm5.short': 'Google Ads, Meta Ads, data-driven management',
  'm6.short': 'SEO audit, local SEO, visibility in AI tools',
  'm7.short': 'Copywriting, UX, development',
  'm8.short': 'Scoping, custom agents, automation',

  'hero.eyebrow': 'The art of <strong>communication</strong>',
  'hero.title': '20 years ago, we made <em class="hl-pink">a bet</em>: digital.',
  'hero.lead': 'A strong conviction, at a time when everything was still to be invented. Today, the art of communication means we <span class="hl-blue">keep going</span>…',
  'hero.text': '…thinking like a digital agency and acting like a global partner, able to follow an idea across every field and every territory (Martinique, Guadeloupe, French Guiana) without ever losing the strategic thread (or our sense of humour).',
  'hero.cta1': 'Discover our services',
  'stats.years': 'years of digital',
  'stats.places': 'territories',
  'stats.services': 'areas of expertise',
  'stats.team': 'talents',

  'showreel.title': 'Showreel',
  'showreel.cta': 'Watch the video on noviris.com',
  'showreel.note': 'Here, the video only loads when you click: the page stays light on mobile.',

  'services.eyebrow': 'Services',
  'services.title': 'Eight services, one team<span class="dot" aria-hidden="true">.</span>',
  'services.intro': 'Open a service to see what it covers in practice.',
  'tags.label': 'What it covers',
  'm1.label': 'Strategy',
  'm2.label': 'Brand',
  'm3.label': 'Social Media',
  'm4.label': 'Brand Content',
  'm5.label': 'Campaigns',
  'm6.label': 'SEO',
  'm7.label': 'Web',
  'm8.label': 'AI',
  'm1.desc': 'A well-defined strategy is the key to communication that makes sense.',
  'm2.desc': 'A strong brand rests on a clear, distinctive and memorable identity.',
  'm3.desc': 'An effective social media strategy aligns editorial, creative and performance.',
  'm4.desc': 'Useful content brings a brand to life and makes it last.',
  'm5.desc': 'A good campaign doesn’t spend more, it spends better.',
  'm6.desc': 'Being seen is good; being found by the right people pays off.',
  'm7.desc': 'An optimal web platform is designed for use, performance and growth.',
  'm8.desc': 'Integrating AI has become a priority: from strategy to roll-out.',
  'm1.t1': 'Audit',
  'm1.t2': 'Positioning',
  'm1.t3': 'Action plan',
  'm2.t1': 'Naming',
  'm2.t2': 'Logo',
  'm2.t3': 'Visual identity',
  'm3.t1': 'Editorial line',
  'm3.t2': 'Visual design',
  'm3.t3': 'Video shoots',
  'm4.t1': 'Storytelling',
  'm4.t2': 'Influence & UGC',
  'm4.t3': 'Video formats',
  'm5.t3': 'Data-driven management',
  'm6.t1': 'SEO audit',
  'm6.t2': 'Local SEO',
  'm6.t3': 'Visibility in AI tools',
  'm7.t2': 'UX & design',
  'm7.t3': 'Development',
  'm8.t1': 'Scoping',
  'm8.t2': 'Custom agents',
  'm8.t3': 'Automation',
  'm1.link': 'See the Strategy page',
  'm2.link': 'See the Brand page',
  'm3.link': 'See the Social Media page',
  'm4.link': 'See the Brand Content page',
  'm5.link': 'See the Campaigns page',
  'm6.link': 'See the SEO page',
  'm7.link': 'See the Web page',
  'm8.link': 'See the AI page',

  'team.eyebrow': 'The agency',
  'team.title': 'The team<span class="dot" aria-hidden="true">.</span>',
  'team.prev': 'Previous team members',
  'team.next': 'Next team members',
  'team.list': 'Team members, scroll horizontally',
  'role.ceo': 'CEO',
  'role.dirGp': 'Managing Director, noviris Guadeloupe',
  'role.dirMq': 'Managing Director, noviris Martinique',
  'role.daf': 'Administrative and Finance Director',
  'role.prod': 'Head of Production',
  'role.pmF': 'Project Manager',
  'team.tagline': '<span class="hl-blue">noviris</span> is a sharp, committed team that never runs out of ideas.',

  'clients.title': 'They trust us',
  'clients.stripe1': 'They bet on us!',
  'clients.stripe2': 'They made the right choice!',
  'clients.more': '… and many other brands across the French Caribbean and French Guiana.',

  'contact.line1': 'What can we do for <span class="hl-mint">you</span>?',
  'contact.line2': 'Let’s <span class="hl-grad">talk</span>!',
  'contact.whatsapp': 'Message us on WhatsApp',
  'contact.form': 'Contact form',

  'footer.follow': 'Follow noviris',
  'footer.legal': 'Legal notice',
  'footer.privacy': 'Privacy policy',
  'footer.official': 'Official website',
  'footer.study': 'Student project by <a href="https://theo-jolyportfolio.netlify.app/">Theo Joly</a>, BUT MMI year 2 – IUT de la Guadeloupe. Plain HTML, CSS and JavaScript. <a href="https://github.com/theojovx-cmyk/noviris-metiers">Source code</a> · <a href="rapport.html">Improvement report (in French)</a>',

  'a11y.open': 'Accessibility options',
  'a11y.title': 'Accessibility',
  'a11y.close': 'Close the options',
  'a11y.size': 'Text size',
  'a11y.size0': 'Normal size',
  'a11y.size1': 'Larger text',
  'a11y.size2': 'Largest text',
  'a11y.contrast': 'Higher contrast',
  'a11y.font': 'Highly readable font',
  'a11y.spacing': 'More text spacing',
  'a11y.links': 'Underline links',
  'a11y.motion': 'Stop animations',
  'a11y.reset': 'Reset everything',
  'a11y.note': 'The page stays accessible without these settings. They are there for reading comfort and are saved for your next visit.'
};

// Textes écrits par les scripts (boutons qui changent d'état)
const UI = {
  fr: {
    expandAll: 'Tout déplier',
    collapseAll: 'Tout replier',
    pause: "Mettre l'animation en pause",
    play: "Relancer l'animation",
    toLight: 'Passer au thème clair',
    toDark: 'Passer au thème sombre',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu'
  },
  en: {
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    pause: 'Pause the animation',
    play: 'Play the animation',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu'
  }
};

(function () {
  const root = document.documentElement;
  const originals = new WeakMap();
  const listeners = [];
  const locked = root.hasAttribute('data-lang-lock');
  let lang = !locked && root.lang === 'en' ? 'en' : 'fr';

  // On mémorise le français d'origine de chaque élément traduisible
  function remember(el) {
    if (originals.has(el)) return;
    const saved = {
      text: el.hasAttribute('data-i18n') ? el.textContent : null,
      html: el.hasAttribute('data-i18n-html') ? el.innerHTML : null,
      attrs: {}
    };
    const attrList = el.getAttribute('data-i18n-attr');
    if (attrList) {
      attrList.split(';').forEach((pair) => {
        const [attr] = pair.split(':');
        saved.attrs[attr.trim()] = el.getAttribute(attr.trim());
      });
    }
    originals.set(el, saved);
  }

  function apply(nextLang) {
    lang = !locked && nextLang === 'en' ? 'en' : 'fr';
    root.lang = lang;

    document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-attr]').forEach((el) => {
      remember(el);
      const saved = originals.get(el);

      const textKey = el.getAttribute('data-i18n');
      if (textKey) el.textContent = lang === 'en' && EN[textKey] ? EN[textKey] : saved.text;

      const htmlKey = el.getAttribute('data-i18n-html');
      if (htmlKey) el.innerHTML = lang === 'en' && EN[htmlKey] ? EN[htmlKey] : saved.html;

      const attrList = el.getAttribute('data-i18n-attr');
      if (attrList) {
        attrList.split(';').forEach((pair) => {
          const [attr, key] = pair.split(':').map((s) => s.trim());
          const value = lang === 'en' && EN[key] ? EN[key] : saved.attrs[attr];
          if (value !== null) el.setAttribute(attr, value);
        });
      }
    });

    // Le bouton propose toujours l'AUTRE langue, annoncée dans cette langue
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      const other = lang === 'fr' ? 'en' : 'fr';
      btn.textContent = other.toUpperCase();
      btn.setAttribute('lang', other);
      // Le nom accessible reprend le texte visible (critère WCAG 2.5.3)
      btn.setAttribute('aria-label', other === 'en' ? 'EN – Switch to English' : 'FR – Passer en français');
    });

    listeners.forEach((fn) => fn(lang));
  }

  window.nvI18n = {
    get lang() {
      return lang;
    },
    t(key) {
      return UI[lang][key] || UI.fr[key] || key;
    },
    onChange(fn) {
      listeners.push(fn);
    }
  };

  apply(lang);

  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = lang === 'fr' ? 'en' : 'fr';
      apply(next);
      if (window.nvPrefs) window.nvPrefs.set('lang', next);
      // On retire ?lang= de l'adresse pour que le choix du bouton reste le bon
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    });
  });
})();
