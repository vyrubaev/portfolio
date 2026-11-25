(() => {
  const STORAGE_LANG = "portfolio-lang";
  const STORAGE_THEME = "portfolio-theme";
  const DEFAULT_LANG = "ru";
  const DEFAULT_THEME = "light";

  const langToggle = document.getElementById("langToggle");
  const footerLang = document.getElementById("footerLang");
  const themeToggle = document.getElementById("themeToggle");
  const footerTheme = document.getElementById("footerTheme");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectsGrid = document.getElementById("projectsGrid");
  const skillsList = document.getElementById("skillsList");

  let currentLang = DEFAULT_LANG;
  let currentTheme = DEFAULT_THEME;
  let activeCategory = "all";

  function getStored(key, def) {
    try {
      const v = localStorage.getItem(key);
      return v ? v : def;
    } catch (e) {
      return def;
    }
  }

  function setStored(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const icon = theme === "dark" ? "☀️" : "🌙";
    if (themeToggle) themeToggle.textContent = icon;
    if (footerTheme) footerTheme.textContent = icon;
    setStored(STORAGE_THEME, theme);
  }

  function toggleTheme() {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    if (langToggle) langToggle.textContent = lang === "ru" ? "RU" : "EN";
    if (footerLang) footerLang.textContent = lang === "ru" ? "RU" : "EN";
    setStored(STORAGE_LANG, lang);
    renderAll();
  }

  function toggleLang() {
    applyLang(currentLang === "ru" ? "en" : "ru");
  }

  function t(key) {
    const data = PORTFOLIO_DATA[currentLang];
    const parts = key.split(".");
    let val = data;
    for (const p of parts) {
      if (val == null || val[p] == null) return key;
      val = val[p];
    }
    return val;
  }

  function translateElements() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      const [attr, key] = spec.split(":");
      const val = t(key);
      if (val !== key) el.setAttribute(attr, val);
    });
  }

  function renderSkills() {
    if (!skillsList) return;
    const skills = PORTFOLIO_DATA[currentLang].skills;
    const keys = ["web", "embedded", "iot", "av"];
    skillsList.innerHTML = keys.map((k) => {
      const s = skills[k];
      const items = s.items.map((it) => `<li>${it}</li>`).join("");
      return `
        <article class="skill-card">
          <h3>${s.name}</h3>
          <ul>${items}</ul>
        </article>
      `;
    }).join("");
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const items = PORTFOLIO_DATA.projects.filter((p) => activeCategory === "all" || p.category === activeCategory);
    const view = t("projects.view");
    const source = t("projects.source");
    projectsGrid.innerHTML = items.map((p) => {
      const title = p.title[currentLang] || p.title.ru;
      const desc = p.desc[currentLang] || p.desc.ru;
      const tags = p.stack.map((s) => `<span>${s}</span>`).join("");
      return `
        <article class="project-card">
          <div class="project-thumb" aria-label="${title}">${title}</div>
          <div class="project-body">
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="project-tags">${tags}</div>
            <div class="project-actions">
              <a href="${p.demo}" target="_blank" rel="noopener">${view}</a>
              <a href="${p.source}" target="_blank" rel="noopener">${source}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderAll() {
    translateElements();
    renderSkills();
    renderProjects();
    updateFilterButtons();
  }

  function updateFilterButtons() {
    filterBtns.forEach((btn) => {
      const isActive = btn.getAttribute("data-category") === activeCategory;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive);
    });
  }

  function init() {
    const savedLang = getStored(STORAGE_LANG, DEFAULT_LANG);
    const savedTheme = getStored(STORAGE_THEME, DEFAULT_THEME);
    applyLang(savedLang);
    applyTheme(savedTheme);

    if (langToggle) langToggle.addEventListener("click", toggleLang);
    if (footerLang) footerLang.addEventListener("click", toggleLang);
    if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
    if (footerTheme) footerTheme.addEventListener("click", toggleTheme);

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderProjects();
        updateFilterButtons();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
