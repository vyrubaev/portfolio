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
  const skillsGrid = document.getElementById("skillsGrid");
  const timeline = document.getElementById("timeline");
  const achievementsGrid = document.getElementById("achievementsGrid");
  const remoteGrid = document.getElementById("remoteGrid");
  const contactLinks = document.getElementById("contactLinks");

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

  function renderHero() {
    const heroTitle = document.getElementById("hero-title");
    const heroSubtitle = document.querySelector(".hero-subtitle");
    const heroBadge = document.querySelector(".hero-badge");
    const heroCta = document.querySelector(".hero-cta");
    if (!heroTitle) return;

    const data = PORTFOLIO_DATA[currentLang].hero;
    heroTitle.textContent = data.title;
    if (heroSubtitle) heroSubtitle.textContent = data.subtitle;
    if (heroBadge) heroBadge.textContent = data.badge;
    if (heroCta) {
      const links = heroCta.querySelectorAll("a");
      links[0].textContent = data.ctaDownload;
      links[1].textContent = data.ctaContact;
      links[2].textContent = data.ctaLinkedIn;
      links[3].textContent = data.ctaUpwork;
    }
  }

  function renderExperience() {
    if (!timeline) return;
    const exp = PORTFOLIO_DATA[currentLang].experience;
    timeline.innerHTML = exp.items.map((item, index) => `
      <article class="timeline-item" style="--delay: ${index * 100}ms">
        <div class="timeline-marker"></div>
        <div class="timeline-content">
          <div class="timeline-header">
            <h3>${item.role}</h3>
            <span class="timeline-company">${item.company}</span>
          </div>
          <div class="timeline-meta">
            <span class="timeline-location">${item.location}</span>
            <span class="timeline-period">${item.period}</span>
          </div>
          <ul class="timeline-highlights">
            ${item.highlights.map(h => `<li>${h}</li>`).join("")}
          </ul>
        </div>
      </article>
    `).join("");
  }

  function renderAchievements() {
    if (!achievementsGrid) return;
    const achievements = PORTFOLIO_DATA[currentLang].achievements;
    achievementsGrid.innerHTML = achievements.items.map((item, index) => `
      <div class="achievement-card" style="--delay: ${index * 100}ms">
        <div class="achievement-value">${item.value}</div>
        <div class="achievement-label">${item.label}</div>
      </div>
    `).join("");
  }

  function renderRemote() {
    if (!remoteGrid) return;
    const remote = PORTFOLIO_DATA[currentLang].remote;
    remoteGrid.innerHTML = `
      <div class="remote-card">
        <h3>${remote.title}</h3>
        <p>${remote.timezone}</p>
        <p>${remote.tools}</p>
        <p>${remote.languages}</p>
        <p>${remote.availability}</p>
      </div>
    `;
  }

  function renderSkills() {
    if (!skillsGrid) return;
    const skills = PORTFOLIO_DATA[currentLang].skills;
    skillsGrid.innerHTML = skills.categories.map((cat, catIndex) => `
      <article class="skill-category" style="--delay: ${catIndex * 100}ms">
        <div class="skill-category-header">
          <span class="skill-category-icon">${cat.icon}</span>
          <h3>${cat.name}</h3>
        </div>
        <ul class="skill-tags">
          ${cat.items.map((item, itemIndex) => `
            <li style="--delay: ${itemIndex * 30}ms">${item}</li>
          `).join("")}
        </ul>
      </article>
    `).join("");
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const items = PORTFOLIO_DATA.projects.filter((p) => activeCategory === "all" || p.category === activeCategory);
    const view = t("projects.view");
    const source = t("projects.source");
    projectsGrid.innerHTML = items.map((p, index) => {
      const title = p.title[currentLang] || p.title.ru;
      const desc = p.desc[currentLang] || p.desc.ru;
      const tags = p.stack.map((s) => `<span>${s}</span>`).join("");
      const thumb = p.screenshot
        ? `<img class="project-thumb" src="${p.screenshot}" alt="${title}" loading="lazy" />`
        : `<div class="project-thumb" aria-label="${title}">${title}</div>`;
      return `
        <article class="project-card" style="--delay: ${index * 50}ms">
          ${thumb}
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

  function renderContact() {
    if (!contactLinks) return;
    const contact = PORTFOLIO_DATA[currentLang].contact;
    const ctaEl = document.querySelector(".contact-cta");
    if (ctaEl) ctaEl.textContent = contact.cta;

    contactLinks.innerHTML = `
      <a href="https://github.com/vyrubaev" target="_blank" rel="noopener" class="contact-item">
        <span class="contact-icon">🐙</span>
        <span>${contact.github}</span>
      </a>
      <a href="https://www.linkedin.com/in/vvyrupaev/" target="_blank" rel="noopener" class="contact-item">
        <span class="contact-icon">💼</span>
        <span>${contact.linkedin}</span>
      </a>
      <a href="mailto:victor.vyrupaev@gmail.com" class="contact-item">
        <span class="contact-icon">✉️</span>
        <span>${contact.email}</span>
      </a>
      <a href="https://t.me/Dnevalniy" target="_blank" rel="noopener" class="contact-item">
        <span class="contact-icon">📱</span>
        <span>${contact.telegram}</span>
      </a>
    `;

    const locationEl = document.querySelector(".contact-location");
    if (locationEl) locationEl.textContent = contact.location;
  }

  function renderAll() {
    translateElements();
    renderHero();
    renderExperience();
    renderAchievements();
    renderRemote();
    renderSkills();
    renderProjects();
    renderContact();
    updateFilterButtons();
    initAnimations();
  }

  function updateFilterButtons() {
    filterBtns.forEach((btn) => {
      const isActive = btn.getAttribute("data-category") === activeCategory;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive);
    });
  }

  function initAnimations() {
    const animatedElements = document.querySelectorAll(
      ".timeline-item, .achievement-card, .skill-category, .project-card, .remote-card, .about-card, .contact-item"
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    animatedElements.forEach((el) => observer.observe(el));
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