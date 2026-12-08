/**
 * Developer Mobile Apps Catalog - Minimal Interaction Logic
 * Developer: Muhammad Hassan
 */

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isVisible = navLinks.style.display === "flex";
      mobileToggle.setAttribute("aria-expanded", String(!isVisible));
      navLinks.style.display = isVisible ? "none" : "flex";
      if (!isVisible) {
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "64px";
        navLinks.style.left = "0";
        navLinks.style.right = "0";
        navLinks.style.background = "var(--bg)";
        navLinks.style.padding = "16px 24px";
        navLinks.style.borderBottom = "1px solid var(--border)";
      }
    });
  }

  // Check if on Home page
  const appsGrid = document.getElementById("appsGrid");
  if (appsGrid && typeof APPS_DATA !== "undefined") {
    initLanding();
    initAppsExplorer();
  }

  // Check if on Privacy page
  const privacyAppSelect = document.getElementById("privacyAppSelect");
  if (privacyAppSelect && typeof APPS_DATA !== "undefined") {
    initPrivacyDropdown();
  }

  // FAQ Accordion
  initFaqAccordion();

  // Support Form Handler
  initSupportForm();
});

/**
 * Initialize Apps Showcase Grid, Search, & Filters
 */
function initAppsExplorer() {
  const appsGrid = document.getElementById("appsGrid");
  const searchInput = document.getElementById("appSearchInput");
  const categoryTabs = document.querySelectorAll(".category-tab");
  const segBtns = document.querySelectorAll(".seg-btn");

  const ALL_ITEMS = [...(typeof WEB_PRODUCTS !== "undefined" ? WEB_PRODUCTS : []), ...APPS_DATA];
  const resultCount = document.getElementById("resultCount");

  let currentCategory = "all";
  let currentPlatform = "all";
  let searchQuery = "";

  function render() {
    const filtered = ALL_ITEMS.filter((app) => {
      // Platform filter
      if (currentPlatform === "ios" && !app.platforms.includes("ios")) return false;
      if (currentPlatform === "android" && !app.platforms.includes("android")) return false;
      if (currentPlatform === "web" && !app.platforms.includes("web")) return false;

      // Category filter
      if (currentCategory !== "all" && app.category.toLowerCase() !== currentCategory.toLowerCase()) {
        return false;
      }

      // Search query
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = app.title.toLowerCase().includes(query);
        const matchDesc = app.shortDesc.toLowerCase().includes(query);
        const matchCategory = app.category.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchCategory) {
          return false;
        }
      }

      return true;
    });

    if (resultCount) resultCount.textContent = filtered.length;

    if (filtered.length === 0) {
      appsGrid.innerHTML = `
        <div class="empty-state">
          <p>No applications match your current search criteria.</p>
        </div>
      `;
      return;
    }

    appsGrid.innerHTML = filtered.map((app) => createAppCardHtml(app)).join("");
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      render();
    });
  }

  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      categoryTabs.forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-pressed", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-pressed", "true");
      currentCategory = tab.getAttribute("data-category");
      render();
    });
  });

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      segBtns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentPlatform = btn.getAttribute("data-platform");
      render();
    });
  });

  render();
}

/**
 * Generate Minimal App Card HTML
 */
function createAppCardHtml(app) {
  let storeButtonsHtml = "";

  if (app.iosUrl) {
    storeButtonsHtml += `
      <a href="${app.iosUrl}" target="_blank" rel="noopener noreferrer" class="store-link-btn" title="View on App Store">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.9.04-2.02.6-2.66 1.34-.56.64-1.06 1.7-0.93 2.73 1.02.08 2.05-.48 2.67-1.2z"/></svg> App Store
      </a>
    `;
  }

  if (app.androidUrl) {
    storeButtonsHtml += `
      <a href="${app.androidUrl}" target="_blank" rel="noopener noreferrer" class="store-link-btn" title="View on Google Play">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.793 12 3.61 22.186a2.37 2.37 0 0 1-.22-.303V2.117c.07-.107.143-.209.219-.303zm11.3 9.072l2.677-2.677-11.77-6.73a1.94 1.94 0 0 1 .494-.07c.458 0 .914.153 1.284.364l7.315 4.179 0 0 0 0 .000 0zm0 2.228l-7.315 4.18c-.37.21-.826.363-1.284.363a1.94 1.94 0 0 1-.494-.07l11.77-6.73-2.677-2.677 0 0 0 0 0 0zm1.127-1.128l3.435-1.963a1.996 1.996 0 0 0 0-3.468l-3.435-1.963-2.164 2.164 0 0 2.164 2.164z"/></svg> Google Play
      </a>
    `;
  }

  if (app.webUrl) {
    storeButtonsHtml += `
      <a href="${app.webUrl}" target="_blank" rel="noopener noreferrer" class="store-link-btn" title="Open website">
        <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 010 18M12 3a15 15 0 000 18M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Website
      </a>
    `;
  }

  const quickLinksHtml = app.webUrl ? "" : `
        <div class="quick-links">
          <a href="/support?app=${encodeURIComponent(app.id)}" class="action-icon-btn" title="Support" aria-label="Support for ${app.title}">
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </a>
          <a href="/privacy?app=${encodeURIComponent(app.id)}" class="action-icon-btn" title="Privacy Policy" aria-label="Privacy policy for ${app.title}">
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
          </a>
        </div>`;

  return `
    <div class="app-card">
      <div class="app-card-header">
        <div class="app-icon-container">
          <img class="app-icon-image" src="${app.iconUrl}" alt="" width="52" height="52" loading="lazy" decoding="async">
        </div>
        <div class="app-card-info">
          <h3 class="app-card-title">${app.title}</h3>
          <span class="app-card-category">${app.category}</span>
        </div>
      </div>
      
      <p class="app-card-desc">${app.shortDesc}</p>
      
      <div class="app-card-footer">
        <div class="store-links">
          ${storeButtonsHtml}
        </div>
        ${quickLinksHtml}
      </div>
    </div>
  `;
}

/**
 * Privacy Policy dropdown & URL query parameter handler
 */
function initPrivacyDropdown() {
  const select = document.getElementById("privacyAppSelect");
  const specificNotice = document.getElementById("specificAppNotice");
  const specificName = document.getElementById("specificAppName");

  APPS_DATA.forEach((app) => {
    const opt = document.createElement("option");
    opt.value = app.id;
    opt.textContent = `${app.title} (${app.category})`;
    select.appendChild(opt);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const appParam = urlParams.get("app");
  if (appParam) {
    const found = APPS_DATA.find((a) => a.id === appParam || a.title.toLowerCase() === appParam.toLowerCase());
    if (found) {
      select.value = found.id;
      if (specificNotice && specificName) {
        specificName.textContent = found.title;
        specificNotice.style.display = "block";
      }
    }
  }

  select.addEventListener("change", (e) => {
    const selectedId = e.target.value;
    if (selectedId === "general") {
      if (specificNotice) specificNotice.style.display = "none";
      window.history.replaceState({}, document.title, window.location.pathname);
    } else {
      const app = APPS_DATA.find((a) => a.id === selectedId);
      if (app) {
        if (specificNotice && specificName) {
          specificName.textContent = app.title;
          specificNotice.style.display = "block";
        }
        window.history.replaceState({}, document.title, `${window.location.pathname}?app=${encodeURIComponent(app.id)}`);
      }
    }
  });
}

/**
 * FAQ Accordion Handler
 */
function initFaqAccordion() {
  const items = document.querySelectorAll(".accordion-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    if (trigger) {
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        items.forEach((i) => i.classList.remove("open"));
        if (!isOpen) {
          item.classList.add("open");
        }
      });
    }
  });
}

/**
 * Support Form Handler
 */
function initSupportForm() {
  const form = document.getElementById("supportForm");
  const appSelect = document.getElementById("supportAppSelect");

  if (appSelect && typeof APPS_DATA !== "undefined") {
    APPS_DATA.forEach((app) => {
      const opt = document.createElement("option");
      opt.value = app.title;
      opt.textContent = `${app.title} (${app.category})`;
      appSelect.appendChild(opt);
    });

    const urlParams = new URLSearchParams(window.location.search);
    const appParam = urlParams.get("app");
    if (appParam) {
      const found = APPS_DATA.find((a) => a.id === appParam || a.title.toLowerCase() === appParam.toLowerCase());
      if (found) {
        appSelect.value = found.title;
      }
    }
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("nameInput") ? document.getElementById("nameInput").value : "";
      const email = document.getElementById("emailInput") ? document.getElementById("emailInput").value : "";
      const appName = appSelect ? appSelect.value : "General Inquiry";
      const subject = document.getElementById("subjectInput") ? document.getElementById("subjectInput").value : "Support";
      const message = document.getElementById("messageInput") ? document.getElementById("messageInput").value : "";

      const mailtoSubject = encodeURIComponent(`[App Support: ${appName}] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nApp: ${appName}\n\nMessage:\n${message}\n\n---\nSent from Support Portal`
      );

      window.location.href = `mailto:muhammadhassan.dev@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
  }
}

/**
 * Landing page: stats computed from the catalog + featured work cards
 */
function initLanding() {
  const web = typeof WEB_PRODUCTS !== "undefined" ? WEB_PRODUCTS : [];
  const stats = {
    total: APPS_DATA.length,
    ios: APPS_DATA.filter((a) => a.platforms.includes("ios")).length,
    android: APPS_DATA.filter((a) => a.platforms.includes("android")).length,
    web: web.length,
    farm: APPS_DATA.filter((a) => a.category === "Agriculture").length
  };
  document.querySelectorAll("[data-stat]").forEach((el) => {
    const v = stats[el.getAttribute("data-stat")];
    if (typeof v === "number") el.textContent = v;
  });

  const grid = document.getElementById("featuredGrid");
  if (!grid || typeof FEATURED === "undefined") return;
  const all = [...web, ...APPS_DATA];
  grid.innerHTML = FEATURED.map((f) => {
    const app = all.find((a) => a.id === f.id);
    if (!app) return "";
    const links = [];
    if (app.webUrl) links.push(`<a href="${app.webUrl}" target="_blank" rel="noopener noreferrer">Visit site</a>`);
    if (app.iosUrl) links.push(`<a href="${app.iosUrl}" target="_blank" rel="noopener noreferrer">App Store</a>`);
    if (app.androidUrl) links.push(`<a href="${app.androidUrl}" target="_blank" rel="noopener noreferrer">Google Play</a>`);
    const platforms = app.platforms.map((p) => ({ ios: "iOS", android: "Android", web: "Web" }[p])).join(" · ");
    return `
      <article class="featured-card">
        <div class="featured-top">
          <img class="featured-icon" src="${app.iconUrl}" alt="" width="56" height="56" loading="lazy" decoding="async">
          <div>
            <h3>${app.title}</h3>
            <span class="featured-meta">${platforms}</span>
          </div>
        </div>
        <p>${f.why}</p>
        <div class="featured-links">${links.join("")}</div>
      </article>`;
  }).join("");
}
