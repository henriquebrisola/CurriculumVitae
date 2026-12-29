(function () {
  const SUPPORTED_LANGS = ["pt", "en", "es", "de"];
  const EMAIL_ADDRESS = "henriquebrisola@gmail.com";

  const NAV_LABELS = {
    pt: {
      cv: "Currículo",
      projects: "Projetos",
      about: "Além do Código",
      themeToLight: "Modo claro",
      themeToDark: "Modo escuro",
      footerLocation: "Henrique Brisola Almeida Fogaça · Indaiatuba, SP",
      pdfHref: "assets/Henrique-Brisola-CV-PT.pdf",
      pdfFilename: "Henrique-Brisola-CV-PT.pdf",
      htmlLang: "pt-BR",
    },
    en: {
      cv: "Resume",
      projects: "Projects",
      about: "Beyond Code",
      themeToLight: "Light mode",
      themeToDark: "Dark mode",
      footerLocation: "Henrique Brisola Almeida Fogaça · Indaiatuba, Brazil",
      pdfHref: "assets/Henrique-Brisola-CV-EN.pdf",
      pdfFilename: "Henrique-Brisola-CV-EN.pdf",
      htmlLang: "en",
    },
    es: {
      cv: "Currículum",
      projects: "Proyectos",
      about: "Más allá del Código",
      themeToLight: "Modo claro",
      themeToDark: "Modo oscuro",
      footerLocation: "Henrique Brisola Almeida Fogaça · Indaiatuba, Brasil",
      pdfHref: "assets/Henrique-Brisola-CV-ES.pdf",
      pdfFilename: "Henrique-Brisola-CV-ES.pdf",
      htmlLang: "es",
    },
    de: {
      cv: "Lebenslauf",
      projects: "Projekte",
      about: "Mehr als Code",
      themeToLight: "Heller Modus",
      themeToDark: "Dunkler Modus",
      footerLocation: "Henrique Brisola Almeida Fogaça · Indaiatuba, Brasilien",
      pdfHref: "assets/Henrique-Brisola-CV-DE.pdf",
      pdfFilename: "Henrique-Brisola-CV-DE.pdf",
      htmlLang: "de",
    },
  };

  const SUN_ICON = `<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const MOON_ICON = `<svg class="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  const EXT_LINK_ICON = `<svg class="cert-ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

  let currentLang = "en";
  let currentTheme = "dark";
  let onLangRender = null;

  function detectBrowserLang() {
    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || ""];

    for (const locale of candidates) {
      if (!locale) continue;
      const base = String(locale).toLowerCase().split("-")[0];
      if (SUPPORTED_LANGS.includes(base)) return base;
    }
    return "en";
  }

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED_LANGS.includes(q)) return q;
    try {
      const saved = localStorage.getItem("cv-lang");
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) {}
    return detectBrowserLang();
  }

  function getInitialTheme() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("theme") || "").toLowerCase();
    if (q === "light" || q === "dark") return q;
    try {
      const saved = localStorage.getItem("cv-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function syncLangToUrl(lang) {
    try {
      if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
  }

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const nav = NAV_LABELS[currentLang] || NAV_LABELS.en;
    if (currentTheme === "dark") {
      btn.innerHTML = `${SUN_ICON}<span>${nav.themeToLight}</span>`;
      btn.setAttribute("aria-label", nav.themeToLight);
    } else {
      btn.innerHTML = `${MOON_ICON}<span>${nav.themeToDark}</span>`;
      btn.setAttribute("aria-label", nav.themeToDark);
    }
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("cv-theme", theme);
    } catch (_) {}
    updateThemeButton();
  }

  function updateSharedChrome(lang) {
    const nav = NAV_LABELS[lang] || NAV_LABELS.en;
    document.documentElement.lang = nav.htmlLang;

    const navMap = {
      "nav-cv": { label: nav.cv, base: "index.html" },
      "nav-projects": { label: nav.projects, base: "projects.html" },
      "nav-about": { label: nav.about, base: "about.html" },
    };

    Object.entries(navMap).forEach(([id, cfg]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = cfg.label;
      el.setAttribute("href", `${cfg.base}?lang=${lang}`);
    });

    const footerLoc = document.getElementById("footer-location");
    if (footerLoc) footerLoc.textContent = nav.footerLocation;

    const footerPdf = document.getElementById("footer-pdf");
    if (footerPdf) {
      footerPdf.href = nav.pdfHref;
      footerPdf.setAttribute("download", nav.pdfFilename);
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateThemeButton();
  }

  function setLang(lang, options = {}) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    if (options.persist) {
      try {
        localStorage.setItem("cv-lang", lang);
      } catch (_) {}
    }
    if (options.syncUrl) {
      syncLangToUrl(lang);
    }
    updateSharedChrome(lang);
    if (typeof onLangRender === "function") {
      onLangRender(lang);
    }
  }

  function init(renderCallback) {
    onLangRender = renderCallback;
    document.addEventListener("DOMContentLoaded", () => {
      applyTheme(getInitialTheme());
      setLang(getInitialLang(), { persist: false, syncUrl: false });

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          setLang(btn.dataset.lang, { persist: true, syncUrl: true });
        });
      });

      const themeBtn = document.getElementById("theme-toggle");
      if (themeBtn) {
        themeBtn.addEventListener("click", () => {
          applyTheme(currentTheme === "dark" ? "light" : "dark");
        });
      }
    });
  }

  window.SiteCore = {
    SUPPORTED_LANGS,
    EMAIL_ADDRESS,
    EXT_LINK_ICON,
    getLang: () => currentLang,
    getTheme: () => currentTheme,
    setLang,
    applyTheme,
    init,
  };
})();
