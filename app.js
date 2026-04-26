// Main interactions and UX improvements for the portfolio.
(() => {
  const translations = window.SITE_TRANSLATIONS || {};
  const supportedLangs = Object.keys(translations);
  const fallbackLang = supportedLangs.includes("fr") ? "fr" : supportedLangs[0];

  function getNestedValue(source, keyPath) {
    return keyPath.split(".").reduce((acc, segment) => {
      if (!acc || typeof acc !== "object") return undefined;
      return acc[segment];
    }, source);
  }

  function setLanguage(lang) {
    const selected = translations[lang] ? lang : fallbackLang;
    const dict = translations[selected] || {};

    document.documentElement.lang = selected;
    localStorage.setItem("site-lang", selected);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getNestedValue(dict, key);
      if (typeof value === "string") {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      const isActive = btn.dataset.lang === selected;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    syncMarqueeClones();
  }

  function ensureMarqueeCoverage(track) {
    const wrapper = track.parentElement;
    if (!wrapper || !wrapper.classList.contains("marquee")) return;

    track.querySelectorAll('[data-marquee-fill="true"]').forEach((el) => el.remove());

    const seedItems = Array.from(track.children);
    if (!seedItems.length) return;

    let guard = 0;
    while (track.scrollWidth < wrapper.clientWidth * 1.15 && guard < 8) {
      seedItems.forEach((item) => {
        const duplicate = item.cloneNode(true);
        duplicate.setAttribute("data-marquee-fill", "true");
        track.appendChild(duplicate);
      });
      guard += 1;
    }
  }

  function syncMarqueeClones() {
    document.querySelectorAll("[data-marquee]").forEach((original) => {
      // After setupInfiniteMarquees, the clone is the next sibling inside the .marquee wrapper
      const wrapper = original.parentElement;
      if (!wrapper || !wrapper.classList.contains("marquee")) return;

      ensureMarqueeCoverage(original);

      const clone = original.nextElementSibling;
      if (clone && clone.getAttribute("aria-hidden") === "true") {
        clone.innerHTML = original.innerHTML;
      }
    });
  }

  function setupLanguageSwitcher() {
    const browserLang = (navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en";
    const savedLang = localStorage.getItem("site-lang");
    setLanguage(savedLang || browserLang || fallbackLang);

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });
  }

  function setupReveal() {
    const revealEls = document.querySelectorAll(".reveal-item");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function setupSectionCinema() {
    const sections = document.querySelectorAll(".reveal-section");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setupNavBehavior() {
    const nav = document.getElementById("nav");
    if (!nav) return;

    const sections = document.querySelectorAll("section[id]");
    const navLinks = Array.from(document.querySelectorAll(".nav__link"));
    const hashLinks = navLinks.filter((link) => (link.getAttribute("href") || "").startsWith("#"));
    let lastY = 0;

    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y > 80) {
          nav.classList.toggle("nav--hidden", y > lastY);
          nav.classList.add("nav--scrolled");
        } else {
          nav.classList.remove("nav--scrolled", "nav--hidden");
        }
        lastY = y;
      },
      { passive: true }
    );

    function updateActiveLink() {
      if (!sections.length || !hashLinks.length) return;

      const marker = window.scrollY + window.innerHeight * 0.3;
      let currentId = "";

      sections.forEach((section) => {
        if (marker >= section.offsetTop) {
          currentId = section.id;
        }
      });

      hashLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("is-active", isActive);
      });
    }

    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    navLinks.forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href.startsWith("#")) return;

      const linkPage = href.split("#")[0] || "index.html";
      const isCurrent = linkPage === currentPage;
      link.classList.toggle("is-active", isCurrent);
    });

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
  }

  function setupHeroParallax() {
    const heroBg = document.querySelector(".hero__img");
    if (!heroBg) return;

    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY < window.innerHeight) {
          heroBg.style.transform = `translateY(${window.scrollY * 0.28}px) scale(1.03)`;
        }
      },
      { passive: true }
    );
  }

  function setupExhibitionTilt() {
    document.querySelectorAll(".exh-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
        card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function setupInfiniteMarquees() {
    document.querySelectorAll("[data-marquee]").forEach((track) => {
      if (track.dataset.ready === "true") return;

      const kind = track.dataset.marquee;

      const clone = track.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("[data-i18n]").forEach((el) => el.removeAttribute("data-i18n"));

      // Create an inner wrapper that will animate — the parent keeps overflow:hidden
      const wrapper = document.createElement("div");
      wrapper.className = "marquee";
      wrapper.style.setProperty("--marquee-duration", kind === "logos" ? "24s" : "30s");

      // Insert wrapper in place of track, then move track + clone inside
      track.parentElement.insertBefore(wrapper, track);
      wrapper.appendChild(track);
      wrapper.appendChild(clone);

      track.classList.add("marquee__half");
      clone.classList.add("marquee__half");

      ensureMarqueeCoverage(track);
      clone.innerHTML = track.innerHTML;

      track.dataset.ready = "true";
    });
  }

  function setupMarqueeResizeSync() {
    let rafId = null;

    window.addEventListener(
      "resize",
      () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          syncMarqueeClones();
        });
      },
      { passive: true }
    );
  }

  function setupBackToTop() {
    const button = document.querySelector(".back-to-top");
    if (!button) return;

    window.addEventListener(
      "scroll",
      () => {
        button.classList.toggle("is-visible", window.scrollY > 520);
      },
      { passive: true }
    );

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function setupMarqueeHoverPause() {
    document.querySelectorAll(".marquee").forEach((wrap) => {
      wrap.addEventListener("mouseenter", () => {
        wrap.classList.add("is-paused");
      });
      wrap.addEventListener("mouseleave", () => {
        wrap.classList.remove("is-paused");
      });
    });
  }

  setupLanguageSwitcher();
  setupInfiniteMarquees();
  syncMarqueeClones();
  setupReveal();
  setupSectionCinema();
  setupNavBehavior();
  setupHeroParallax();
  setupExhibitionTilt();
  setupBackToTop();
  setupMarqueeHoverPause();
  setupMarqueeResizeSync();
})();