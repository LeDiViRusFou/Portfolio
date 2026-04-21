/*
  ============================================================================
  TRADUCTIONS DU SITE (Edition facile)
  ============================================================================

  Ce fichier contient TOUT le texte du site, organise par sections.
  Objectif: permettre a une personne non developpeuse de changer les textes
  sans toucher au HTML/CSS.

  Comment modifier un texte:
  1) Choisir la langue: "fr" ou "en"
  2) Trouver la section (ex: nav, hero, footer)
  3) Changer seulement la phrase entre guillemets

  Important:
  - Garder les memes cles (ex: nav.about, hero.subtitle, etc.)
  - Pour un retour a la ligne dans un texte, utiliser <br/>

  Ce fichier expose "window.SITE_TRANSLATIONS" pour app.js.
*/

window.SITE_TRANSLATIONS = {
  fr: {
    ux: {
      skipToContent: "Aller au contenu"
    },
    nav: {
      location: "Clément Faillet Turon",
      about: "A propos",
      exhibitions: "Mes comptetences",
      collections: "Mes projets",
      brand: "Langue"
    },
    hero: {
      since: "(Depuis 2018)",
      titleLine1: "Marketing",
      titleLine2: "Digital",
      subtitle: "citation ici"
    },
    about: {
      label: "a propos",
      text: "ICI TU MET un texte sur toi"
    },
    exhibitions: {
      label: "Expositions de la galerie",
      card1: "Tresors du monde<br/>antique",
      card2: "Maitres<br/>modernes",
      card3: "Nature et science<br/>Merveilles",
      card4: "Pulse et<br/>pause",
      cta: "Reserver des billets"
    },
    ticker: {
      item1: "Tresors du monde antique",
      item2: "Maitres modernes",
      item3: "Merveilles de la nature et de la science",
      item4: "Pulse et pause"
    },
    collections: {
      label: "collections",
      text: "Des artefacts antiques aux chefs-d'oeuvre contemporains, nos collections traversent des siecles de creativite et d'innovation humaine. Chaque galerie vous invite a explorer l'histoire, la culture et l'art a travers des objets qui ont faconne le monde.",
      item1: "Visions en couleur",
      item2: "Magnolia",
      item3: "Murmures sur toile",
      item4: "Coups de pinceau intemporels"
    },
    testimonials: {
      label: "Temoignages",
      quote1: "\"Une direction artistique remarquable. Chaque visite est une experience memorisable.\"",
      author1: "Camille R. <span>Collectionneuse</span>",
      quote2: "\"Un portfolio institutionnel elegant, clair et ultra professionnel.\"",
      author2: "Noah P. <span>Directeur Creatif</span>",
      quote3: "\"L'UX est fluide, rapide et inspire confiance des les premieres secondes.\"",
      author3: "Lea D. <span>Curatrice</span>"
    },
    footer: {
      about: "A propos",
      exhibitions: "Expositions",
      collections: "Collections",
      testimonials: "Temoignages",
      location: "LA, Californie",
      hours: "Horaires de bureau | Lundi - Vendredi 11h - 14h",
      copy: "© 2024 Modo Museum · Tous droits reserves"
    }
  },
  en: {
    ux: {
      skipToContent: "Skip to content"
    },
    nav: {
      location: "LA, California",
      about: "About",
      exhibitions: "Exhibitions",
      collections: "Collections",
      testimonials: "Testimonials",
      brand: "Modo Museum"
    },
    hero: {
      since: "(Since 2018)",
      titleLine1: "Modo",
      titleLine2: "Museum",
      subtitle: "Step into a world of timeless stories,<br/>rare collections, and unforgettable experiences."
    },
    about: {
      label: "about",
      text: "Founded to preserve and celebrate art, history, and culture, our museum brings together treasures from across centuries and continents. Whether you're passionate about ancient civilizations, fascinated by modern art, or looking for an inspiring day out, our galleries and experiences offer something for everyone."
    },
    exhibitions: {
      label: "Gallery exhibitions",
      card1: "Treasures of the<br/>Ancient World",
      card2: "Modern<br/>Masters",
      card3: "Nature &amp; Science<br/>Wonders",
      card4: "Pulse &amp;<br/>Pause",
      cta: "Get tickets"
    },
    ticker: {
      item1: "Treasures of the Ancient World",
      item2: "Modern Masters",
      item3: "Nature &amp; Science Wonders",
      item4: "Pulse &amp; Pause"
    },
    collections: {
      label: "collections",
      text: "From ancient artifacts to contemporary masterpieces, our collections span centuries of human creativity and innovation. Each gallery invites you to explore history, culture, and art through objects that have shaped the world.",
      item1: "Visions in Color",
      item2: "Magnolia",
      item3: "Whispers on Canvas",
      item4: "Timeless Brushstrokes"
    },
    testimonials: {
      label: "Testimonials",
      quote1: "\"Remarkable artistic direction. Every visit becomes a memorable experience.\"",
      author1: "Camille R. <span>Collector</span>",
      quote2: "\"An elegant, clear and genuinely high-end institutional portfolio.\"",
      author2: "Noah P. <span>Creative Director</span>",
      quote3: "\"The UX is fluid, fast, and inspires trust from the very first seconds.\"",
      author3: "Lea D. <span>Curator</span>"
    },
    footer: {
      about: "About",
      exhibitions: "Exhibitions",
      collections: "Collections",
      testimonials: "Testimonials",
      location: "LA, California",
      hours: "Office hours | Monday - Friday 11 AM - 2 PM",
      copy: "© 2024 Modo Museum · All rights reserved"
    }
  }
};