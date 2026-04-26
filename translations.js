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
      location: "Clement Faillet Turon",
      home: "Accueil",
      formation: "Formation",
      projects: "Projets",
      experience: "Experience",
      brand: "Portfolio"
    },
    hero: {
      since: "(Portfolio digital)",
      titleLine1: "Marketing",
      titleLine2: "Digital",
      subtitle: "J'aide les marques a accelerer leur croissance avec une strategie claire, des contenus solides et des campagnes performantes."
    },
    about: {
      label: "a propos",
      text: "Je construis des dispositifs marketing qui relient branding, acquisition et conversion. Mon objectif: creer des experiences utiles et mesurables qui font progresser les projets." 
    },
    exhibitions: {
      label: "competences cles",
      card1: "Strategie de<br/>marque",
      card2: "Acquisition<br/>digitale",
      card3: "SEO, contenu et<br/>editorial",
      card4: "No-code et<br/>automatisation",
      cta: "Me contacter"
    },
    ticker: {
      item1: "Positionnement et storytelling",
      item2: "Performance marketing",
      item3: "UX et conversion",
      item4: "Pilotage par la data"
    },
    collections: {
      label: "projets en avant",
      text: "De la strategie a l'execution, chaque projet est pense pour produire des resultats concrets, durables et lisibles.",
      item1: "Lancement de marque",
      item2: "Refonte tunnel de vente",
      item3: "Campagne social ads",
      item4: "Systeme CRM automatise"
    },
    formation: {
      meta: "Parcours academique",
      titleLine1: "Formation",
      titleLine2: "et certifications",
      subtitle: "Un parcours construit autour du marketing digital, de la strategie de marque et de la creation de campagnes performantes.",
      introLabel: "vision",
      introText: "Je me forme en continu pour combiner approche strategique, creativite et maitrise des outils no-code, SEO et acquisition.",
      trackLabel: "parcours",
      trackText: "Les formations et certifications qui structurent mon profil et mes methodes de travail.",
      item1: "Bachelor Marketing Digital",
      item1Year: "2022",
      item2: "Certification Google Analytics",
      item2Year: "2023",
      item3: "SEO et strategie de contenu",
      item3Year: "2024",
      item4: "No-code et automatisation",
      item4Year: "2025"
    },
    projects: {
      meta: "Realisation",
      titleLine1: "Projets",
      titleLine2: "selectionnes",
      subtitle: "Une selection de projets marketing digital, branding et acquisition menes avec une approche orientee resultat.",
      gridLabel: "cas recents",
      ticker1: "Brand strategy",
      ticker2: "Paid social",
      ticker3: "SEO content",
      ticker4: "Landing pages",
      card1: "Audit de marque et repositionnement",
      card2: "Tunnel d'acquisition full-funnel",
      card3: "Refonte UX et page de conversion",
      card4: "Automatisation CRM et nurturing",
      impactLabel: "impact",
      impactText: "Chaque projet est pense pour aligner identite de marque, performance et experience utilisateur.",
      item1: "+72% leads qualifies",
      item2: "ROAS x3,1 sur 90 jours",
      item3: "Pilotage data en temps reel",
      item4: "Ligne editoriale optimisee SEO"
    },
    experience: {
      meta: "Parcours professionnel",
      titleLine1: "Experience",
      titleLine2: "terrain",
      subtitle: "Des missions en startup, en agence et en environnement entrepreneurial pour piloter des strategies digitales de bout en bout.",
      timelineLabel: "timeline",
      job1Title: "Charge de marketing digital",
      job1Meta: "2025 - Aujourd'hui <span>Freelance</span>",
      job2Title: "Assistant communication et social media",
      job2Meta: "2024 - 2025 <span>Agence digitale</span>",
      job3Title: "Alternant growth marketing",
      job3Meta: "2023 - 2024 <span>Startup B2B</span>",
      tagline: "Strategie, execution, mesure: une approche complete pour faire progresser les marques.",
      cta: "Discuter d'un projet",
      ticker1: "Acquisition digitale",
      ticker2: "Content strategy",
      ticker3: "Email marketing",
      ticker4: "Reporting KPI"
    },
    footer: {
      home: "Accueil",
      formation: "Formation",
      projects: "Projets",
      experience: "Experience",
      location: "France",
      hours: "Disponible pour alternance, stage et missions freelance",
      copy: "© 2026 Clement Faillet Turon · Tous droits reserves"
    }
  },
  en: {
    ux: {
      skipToContent: "Skip to content"
    },
    nav: {
      location: "Clement Faillet Turon",
      home: "Home",
      formation: "Education",
      projects: "Projects",
      experience: "Experience",
      brand: "Portfolio"
    },
    hero: {
      since: "(Digital portfolio)",
      titleLine1: "Digital",
      titleLine2: "Marketing",
      subtitle: "I help brands grow with clear strategy, sharp content and high-performing campaigns."
    },
    about: {
      label: "about",
      text: "I design marketing systems that connect branding, acquisition and conversion. My focus is to build useful and measurable experiences that move projects forward."
    },
    exhibitions: {
      label: "core skills",
      card1: "Brand<br/>strategy",
      card2: "Digital<br/>acquisition",
      card3: "SEO, content and<br/>editorial",
      card4: "No-code and<br/>automation",
      cta: "Contact me"
    },
    ticker: {
      item1: "Positioning and storytelling",
      item2: "Performance marketing",
      item3: "UX and conversion",
      item4: "Data-driven execution"
    },
    collections: {
      label: "featured projects",
      text: "From strategy to execution, each project is designed to generate clear and sustainable results.",
      item1: "Brand launch",
      item2: "Sales funnel redesign",
      item3: "Social ads campaign",
      item4: "Automated CRM system"
    },
    formation: {
      meta: "Academic journey",
      titleLine1: "Education",
      titleLine2: "and certifications",
      subtitle: "A path built around digital marketing, brand strategy and performance campaign design.",
      introLabel: "vision",
      introText: "I keep learning to combine strategic thinking, creativity and mastery of no-code, SEO and acquisition tools.",
      trackLabel: "journey",
      trackText: "The programs and certifications that structure my profile and working methods.",
      item1: "Bachelor in Digital Marketing",
      item1Year: "2022",
      item2: "Google Analytics Certification",
      item2Year: "2023",
      item3: "SEO and content strategy",
      item3Year: "2024",
      item4: "No-code and automation",
      item4Year: "2025"
    },
    projects: {
      meta: "Work",
      titleLine1: "Selected",
      titleLine2: "projects",
      subtitle: "A selection of digital marketing, branding and acquisition projects delivered with a results-first approach.",
      gridLabel: "recent cases",
      ticker1: "Brand strategy",
      ticker2: "Paid social",
      ticker3: "SEO content",
      ticker4: "Landing pages",
      card1: "Brand audit and repositioning",
      card2: "Full-funnel acquisition system",
      card3: "UX redesign and conversion page",
      card4: "CRM automation and nurturing",
      impactLabel: "impact",
      impactText: "Each project is designed to align brand identity, performance and user experience.",
      item1: "+72% qualified leads",
      item2: "3.1x ROAS in 90 days",
      item3: "Real-time data steering",
      item4: "SEO-optimized editorial line"
    },
    experience: {
      meta: "Career path",
      titleLine1: "Field",
      titleLine2: "experience",
      subtitle: "Assignments in startups, agencies and entrepreneurial settings to deliver end-to-end digital strategies.",
      timelineLabel: "timeline",
      job1Title: "Digital marketing consultant",
      job1Meta: "2025 - Present <span>Freelance</span>",
      job2Title: "Communication and social media assistant",
      job2Meta: "2024 - 2025 <span>Digital agency</span>",
      job3Title: "Growth marketing apprentice",
      job3Meta: "2023 - 2024 <span>B2B startup</span>",
      tagline: "Strategy, execution, measurement: a complete approach to help brands progress.",
      cta: "Let's talk",
      ticker1: "Digital acquisition",
      ticker2: "Content strategy",
      ticker3: "Email marketing",
      ticker4: "KPI reporting"
    },
    footer: {
      home: "Home",
      formation: "Education",
      projects: "Projects",
      experience: "Experience",
      location: "France",
      hours: "Available for apprenticeship, internship and freelance work",
      copy: "© 2026 Clement Faillet Turon · All rights reserved"
    }
  }
};