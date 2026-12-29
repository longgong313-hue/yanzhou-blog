// YanZhou Blog · Main interactive script

(function () {
  "use strict";

  const STORAGE_KEYS = {
    // Cached copy of the signed-in user (the real session lives in an HttpOnly cookie on the server)
    USER: "yanzhou_current_user",
    POSTS: "yanzhou_custom_posts",
    FAVS: "yanzhou_favorites",
    LIKES: "yanzhou_likes",
    COMMENTS: "yanzhou_comments"
  };

  // Auth API lives on the same origin (served by server.js)
  const AUTH_API = "api/auth";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const CATEGORY_ICONS = {
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    paw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4.5" r="2"/><circle cx="18" cy="8.5" r="2"/><circle cx="5.5" cy="8.5" r="2"/><path d="M9 14a4 4 0 0 1 6 0l1.6 2.1a3.2 3.2 0 0 1-2.5 5.1c-1 0-1.6-.4-2.1-.4s-1.1.4-2.1.4a3.2 3.2 0 0 1-2.5-5.1L9 14z"/></svg>`,
    smile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2"/><line x1="9" y1="9.5" x2="9.01" y2="9.5"/><line x1="15" y1="9.5" x2="15.01" y2="9.5"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14 14 7.8 16.2 10 10 16.2 7.8"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/></svg>`
  };

  const PAGE_CATEGORY = document.body.dataset.pageCategory || null;
  const IS_SUBPAGE = Boolean(PAGE_CATEGORY);
  // Dedicated series page (series.html?series=<id>&ep=<n>) for multi-part videos
  const PAGE_SERIES = document.body.dataset.pageSeries === "true";
  const SERIES_PAGE = "series.html";

  const LOCK_ICON = `<span class="lock-badge" title="Sign in to open" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>`;

  // App state
  const state = {
    posts: [],
    activeCategory: PAGE_CATEGORY || "all",
    searchQuery: "",
    sortBy: "latest",
    favoritesOnly: false,
    drawerOpen: false,
    currentUser: null,
    authMode: "login",
    authStep: "credentials",
    authChallenge: null,
    authBusy: false,
    resendTimer: null,
    pendingRedirect: null,
    favorites: [],
    likes: [],
    commentsMap: {},
    activePostId: null,
    playerTimer: null,
    playerPlaying: false,
    playerProgressSec: 0,
    playerDurationSec: 225
  };

  // DOM cache
  const el = {};

  function cacheElements() {
    const ids = [
      "siteHeader",
      "menuToggle",
      "brandHome",
      "headerCatBadge",
      "categoryDrawer",
      "drawerCategoryList",
      "drawerCloseBtn",
      "drawerBackdrop",
      "searchWrap",
      "searchToggle",
      "searchForm",
      "searchInput",
      "searchClear",
      "authTrigger",
      "userMenuWrap",
      "userPill",
      "userAvatar",
      "userName",
      "userDropdown",
      "udName",
      "udEmail",
      "openPublishBtn",
      "filterFavoritesBtn",
      "favCountBadge",
      "logoutBtn",
      "memberGate",
      "gateTitle",
      "gateDesc",
      "gateAuthBtn",
      "subpageHero",
      "heroSection",
      "sectionHeading",
      "resultMeta",
      "clearFilterBtn",
      "quickPills",
      "sortSelect",
      "activeSearchBar",
      "searchKeywordDisplay",
      "resetSearchBtn",
      "activeFavBar",
      "exitFavBtn",
      "videoGrid",
      "emptyState",
      "emptyTitle",
      "emptyDesc",
      "emptyResetBtn",
      "footerCategoryLinks",
      "videoModal",
      "videoModalClose",
      "playerShell",
      "modalCover",
      "playerVideo",
      "playerCenterPlay",
      "playerStatusPill",
      "pcPlayBtn",
      "pcCurrentTime",
      "pcProgress",
      "pcDuration",
      "pcMuteBtn",
      "modalCategory",
      "modalDate",
      "modalViews",
      "modalTitle",
      "modalAuthor",
      "modalSeriesNav",
      "modalLikeBtn",
      "modalLikeCount",
      "modalFavBtn",
      "modalFavText",
      "modalShareBtn",
      "modalArticle",
      "modalTags",
      "commentCountBadge",
      "commentForm",
      "commentInput",
      "commentTip",
      "commentList",
      "authModal",
      "authModalClose",
      "authModalTitle",
      "authNotice",
      "tabLogin",
      "tabRegister",
      "authForm",
      "nicknameGroup",
      "authNickname",
      "authEmail",
      "authPassword",
      "authHint",
      "authError",
      "authSubmitBtn",
      "authStepCredentials",
      "authStepCode",
      "authCodeEmail",
      "authCode",
      "authCodeError",
      "authVerifyBtn",
      "resendCodeBtn",
      "codeTimer",
      "changeEmailBtn",
      "publishModal",
      "publishModalClose",
      "publishForm",
      "pubTitle",
      "pubCategory",
      "pubDuration",
      "pubSummary",
      "pubTags",
      "statementModal",
      "statementModalClose",
      "statementEyebrow",
      "statementTitle",
      "statementSubtitle",
      "statementBody",
      "statementOkBtn",
      "toastContainer"
    ];
    ids.forEach((id) => {
      el[id] = document.getElementById(id);
    });
  }

  // LocalStorage helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  function initData() {
    const customPosts = loadJSON(STORAGE_KEYS.POSTS, []);
    state.posts = [...customPosts, ...INITIAL_POSTS];
    // Cached identity for instant UI; refreshSession() confirms it with the server.
    state.currentUser = loadJSON(STORAGE_KEYS.USER, null);
    // Remove the old demo account list (it stored plain-text passwords in the browser).
    try {
      localStorage.removeItem("yanzhou_users");
    } catch {
      // ignore
    }
    state.favorites = loadJSON(STORAGE_KEYS.FAVS, []);
    state.likes = loadJSON(STORAGE_KEYS.LIKES, []);
    state.commentsMap = loadJSON(STORAGE_KEYS.COMMENTS, {});
  }

  // Utility helpers
  function getCategory(catId) {
    return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
  }

  // ===========================
  // Multi-part (series) helpers
  // ===========================
  function getSeriesEpisodes(seriesId) {
    if (!seriesId) return [];
    return state.posts
      .filter((p) => p.series === seriesId)
      .sort((a, b) => (a.episode || 1) - (b.episode || 1));
  }

  // Listings (home + category pages) show single videos and only episode 1 of each series
  function getListingPosts() {
    return state.posts.filter((p) => !p.series || (p.episode || 1) === 1);
  }

  function getSeriesPageUrl(seriesId, ep) {
    const base = `${SERIES_PAGE}?series=${encodeURIComponent(seriesId)}`;
    return ep ? `${base}&ep=${encodeURIComponent(ep)}` : base;
  }

  function getSeriesIdFromUrl() {
    return new URLSearchParams(window.location.search).get("series") || "";
  }

  function getEpisodeParamFromUrl() {
    const raw = new URLSearchParams(window.location.search).get("ep");
    if (raw === null || raw === "") return null;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : null;
  }

  function formatViews(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return String(num);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseDurationToSec(dur) {
    const parts = String(dur || "03:45").split(":").map(Number);
    if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
      return parts[0] * 60 + parts[1];
    }
    return 225;
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function getPostComments(post) {
    const base = Array.isArray(post.comments) ? post.comments : [];
    const added = Array.isArray(state.commentsMap[post.id]) ? state.commentsMap[post.id] : [];
    return [...added, ...base];
  }

  function getPostLikeCount(post) {
    const liked = state.likes.includes(post.id);
    return post.likes + (liked ? 1 : 0);
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  // ===========================
  // Slide-down category drawer
  // ===========================
  function openDrawer() {
    state.drawerOpen = true;
    el.menuToggle.setAttribute("aria-expanded", "true");
    el.categoryDrawer.classList.add("open");
    el.categoryDrawer.setAttribute("aria-hidden", "false");
    el.drawerBackdrop.hidden = false;
    closeUserDropdown();
  }

  function closeDrawer() {
    state.drawerOpen = false;
    el.menuToggle.setAttribute("aria-expanded", "false");
    el.categoryDrawer.classList.remove("open");
    el.categoryDrawer.setAttribute("aria-hidden", "true");
    el.drawerBackdrop.hidden = true;
  }

  function toggleDrawer() {
    if (state.drawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  function countPostsInCategory(catId) {
    const listing = getListingPosts();
    if (catId === "all") return listing.length;
    return listing.filter((p) => p.category === catId).length;
  }

  function renderCategoryDrawer() {
    const locked = !state.currentUser;
    el.drawerCategoryList.innerHTML = CATEGORIES.filter((cat) => cat.id !== "all").map((cat, idx) => {
      const count = countPostsInCategory(cat.id);
      const isActive = IS_SUBPAGE && !state.favoritesOnly && state.activeCategory === cat.id;
      const delay = idx * 35;
      return `
        <li class="drawer-item" style="transition-delay: ${delay}ms">
          <button type="button" class="drawer-cat-btn ${isActive ? "active" : ""}" data-cat="${cat.id}" title="${locked ? "Sign up or log in to open " + escapeHTML(cat.name) : "Open " + escapeHTML(cat.name) + " page"}">
            <span class="cat-icon-box" aria-hidden="true">${CATEGORY_ICONS[cat.icon]}</span>
            <div class="cat-meta">
              <div class="cat-name-row">
                <span class="cat-name">${escapeHTML(cat.name)}</span>
                <span class="drawer-cat-count-group">
                  ${locked ? LOCK_ICON : ""}
                  <span class="cat-count">${count}</span>
                </span>
              </div>
              <p class="cat-desc">${escapeHTML(cat.description)}</p>
            </div>
          </button>
        </li>
      `;
    }).join("");

    el.drawerCategoryList.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateToCategory(btn.dataset.cat);
      });
    });
  }

  function renderQuickPills() {
    const locked = !state.currentUser;
    el.quickPills.innerHTML = CATEGORIES.map((cat) => {
      const isActive = !state.favoritesOnly && state.activeCategory === cat.id;
      const showLock = locked && cat.id !== "all";
      return `<button type="button" class="pill-btn ${isActive ? "active" : ""}" data-cat="${cat.id}" role="tab" aria-selected="${isActive}" title="${showLock ? "Sign in to open " + escapeHTML(cat.name) : ""}">${escapeHTML(cat.shortName)}${showLock ? LOCK_ICON : ""}</button>`;
    }).join("");

    el.quickPills.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateToCategory(btn.dataset.cat);
      });
    });
  }

  function renderFooterLinks() {
    el.footerCategoryLinks.innerHTML = CATEGORIES.filter((c) => c.id !== "all")
      .map(
        (cat) =>
          `<button type="button" class="footer-cat-link" data-cat="${cat.id}">${escapeHTML(cat.name)}</button>`
      )
      .join("");

    el.footerCategoryLinks.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateToCategory(btn.dataset.cat);
      });
    });
  }

  function navigateToCategory(catId) {
    closeDrawer();

    if (catId === "all") {
      if (IS_SUBPAGE) {
        window.location.href = "index.html";
      } else {
        state.activeCategory = "all";
        state.favoritesOnly = false;
        renderAll();
      }
      return;
    }

    const cat = getCategory(catId);
    const targetPage = cat.page || "index.html";

    // Gate all category sub-pages behind Sign Up / Log In
    if (!state.currentUser) {
      state.pendingRedirect = targetPage;
      openAuthModal("login", `Please sign up or log in to open the ${cat.name} page.`);
      return;
    }

    if (IS_SUBPAGE && PAGE_CATEGORY === catId) {
      state.favoritesOnly = false;
      renderAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.location.href = targetPage;
  }

  function selectCategory(catId) {
    navigateToCategory(catId);
  }

  // ===========================
  // Filtering, sorting & render
  // ===========================
  function getFilteredPosts() {
    // Saved list keeps every saved episode; regular listings show only episode 1 of a series
    let list = state.favoritesOnly ? [...state.posts] : [...getListingPosts()];

    if (state.favoritesOnly) {
      list = list.filter((p) => state.favorites.includes(p.id));
    } else if (state.activeCategory !== "all") {
      list = list.filter((p) => p.category === state.activeCategory);
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => {
        const cat = getCategory(p.category);
        const haystack = [
          p.title,
          p.seriesTitle || "",
          p.summary,
          p.author,
          cat.name,
          ...(p.tags || [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    if (state.sortBy === "popular") {
      list.sort((a, b) => b.views - a.views);
    } else if (state.sortBy === "likes") {
      list.sort((a, b) => getPostLikeCount(b) - getPostLikeCount(a));
    } else {
      list.sort((a, b) => b.date.localeCompare(a.date));
    }

    return list;
  }

  function renderSubpageHero() {
    if (!IS_SUBPAGE || !state.currentUser) {
      el.subpageHero.hidden = true;
      el.subpageHero.innerHTML = "";
      return;
    }

    const cat = getCategory(PAGE_CATEGORY);
    const count = countPostsInCategory(PAGE_CATEGORY);
    const label = count === 1 ? "video" : "videos";
    el.subpageHero.hidden = false;
    el.subpageHero.innerHTML = `
      <div class="subpage-hero-left">
        <div class="subpage-breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <span>${escapeHTML(cat.name)}</span>
        </div>
        <div class="subpage-title-row">
          <span class="subpage-icon" aria-hidden="true">${CATEGORY_ICONS[cat.icon]}</span>
          <h1 class="subpage-title">${escapeHTML(cat.name)}</h1>
        </div>
        <p class="subpage-desc">${escapeHTML(cat.description)} · ${count} ${label}</p>
      </div>
      <div class="subpage-hero-actions">
        <a href="index.html" class="secondary-btn">← Back to Home</a>
        <button type="button" class="primary-btn" id="subpageAddBtn">+ Add Video</button>
      </div>
    `;

    const addBtn = document.getElementById("subpageAddBtn");
    if (addBtn) {
      addBtn.addEventListener("click", openPublishModal);
    }
  }

  // ===========================
  // Series page (multi-part videos)
  // ===========================
  function renderSeriesHero(eps) {
    if (!PAGE_SERIES) return;
    if (!eps.length) {
      el.subpageHero.hidden = true;
      el.subpageHero.innerHTML = "";
      return;
    }
    const first = eps[0];
    const cat = getCategory(first.category);
    const title = first.seriesTitle || first.title;
    el.subpageHero.hidden = false;
    el.subpageHero.innerHTML = `
      <div class="subpage-hero-left">
        <div class="subpage-breadcrumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="${escapeHTML(cat.page || "index.html")}">${escapeHTML(cat.name)}</a>
          <span>/</span>
          <span>Series</span>
        </div>
        <div class="subpage-title-row">
          <span class="subpage-icon" aria-hidden="true">${CATEGORY_ICONS[cat.icon]}</span>
          <h1 class="subpage-title">${escapeHTML(title)}</h1>
        </div>
        <p class="subpage-desc">${eps.length} episodes · ${escapeHTML(cat.name)} · about ${escapeHTML(first.duration)} each</p>
      </div>
      <div class="subpage-hero-actions">
        <a href="index.html" class="secondary-btn">← Back to Home</a>
        <button type="button" class="primary-btn" id="seriesPlayBtn">▶ Play Episode 1</button>
      </div>
    `;

    const playBtn = document.getElementById("seriesPlayBtn");
    if (playBtn) {
      playBtn.addEventListener("click", () => openVideoModal(first.id, { autoplay: true }));
    }
  }

  function renderSeriesView() {
    renderCategoryDrawer();
    renderQuickPills();

    const toolbar = document.querySelector(".toolbar-section");
    const gridSection = document.querySelector(".grid-section");
    el.memberGate.hidden = true;
    if (toolbar) toolbar.hidden = false;
    if (gridSection) gridSection.hidden = false;
    el.heroSection.hidden = true;
    el.heroSection.innerHTML = "";
    el.activeSearchBar.hidden = true;
    el.activeFavBar.hidden = true;
    el.clearFilterBtn.hidden = true;

    const eps = getSeriesEpisodes(getSeriesIdFromUrl());
    renderSeriesHero(eps);

    if (!eps.length) {
      el.videoGrid.innerHTML = "";
      el.emptyState.hidden = false;
      el.emptyTitle.textContent = "Series not found";
      el.emptyDesc.textContent = "This series link may be out of date. Head back to the home page to browse all videos.";
      el.sectionHeading.textContent = "Series";
      el.resultMeta.textContent = "0 episodes";
      el.headerCatBadge.classList.remove("visible");
      return;
    }

    const cat = getCategory(eps[0].category);
    el.headerCatBadge.textContent = cat.shortName;
    el.headerCatBadge.classList.add("visible");
    el.sectionHeading.textContent = "All Episodes";
    el.resultMeta.textContent = `${eps.length} episodes`;
    el.emptyState.hidden = true;
    renderGrid(eps);
  }

  function renderHero(filteredList) {
    const showHero =
      !IS_SUBPAGE &&
      state.activeCategory === "all" &&
      !state.searchQuery.trim() &&
      !state.favoritesOnly;

    if (!showHero) {
      el.heroSection.hidden = true;
      el.heroSection.innerHTML = "";
      return;
    }

    const hero = state.posts.find((p) => p.featured) || filteredList[0];
    if (!hero) {
      el.heroSection.hidden = true;
      return;
    }

    const cat = getCategory(hero.category);
    el.heroSection.hidden = false;
    el.heroSection.innerHTML = `
      <article class="hero-card" data-open-post="${hero.id}" tabindex="0" role="button" aria-label="Open featured video: ${escapeHTML(hero.title)}">
        <div class="hero-media">
          <img src="${escapeHTML(hero.cover)}" alt="${escapeHTML(hero.title)}" />
          <div class="hero-play-badge">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            <span>${escapeHTML(hero.duration)} · Editor's Pick</span>
          </div>
        </div>
        <div class="hero-content">
          <div class="hero-kicker">
            <span class="category-chip accent">${escapeHTML(cat.name)}</span>
            <span class="featured-label">FEATURED</span>
          </div>
          <h1 class="hero-title">${escapeHTML(hero.title)}</h1>
          <p class="hero-summary">${escapeHTML(hero.summary)}</p>
          <div class="hero-footer">
            <span class="hero-meta">${escapeHTML(hero.author)} · ${escapeHTML(hero.date)} · ${formatViews(hero.views)} views</span>
            <span class="hero-cta">Watch story →</span>
          </div>
        </div>
      </article>
    `;

    const card = el.heroSection.querySelector("[data-open-post]");
    card.addEventListener("click", () => openVideoModal(hero.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideoModal(hero.id);
      }
    });
  }

  function buildVideoCardHTML(post) {
    const cat = getCategory(post.category);
    const isFav = state.favorites.includes(post.id);
    const likeCount = getPostLikeCount(post);
    const epCount = post.series ? getSeriesEpisodes(post.series).length : 0;
    const seriesBadge = epCount > 1
      ? `<span class="series-badge">${epCount} episodes${post.episode ? ` · Ep ${post.episode}` : ""}</span>`
      : "";
    return `
      <article class="video-card" data-post-id="${post.id}">
        <div class="card-thumb">
          <img src="${escapeHTML(post.cover)}" alt="${escapeHTML(post.title)}" loading="lazy" />
          <div class="card-play-overlay">
            <span class="play-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </div>
          ${seriesBadge}
          <span class="duration-badge">${escapeHTML(post.duration)}</span>
          <button
            type="button"
            class="card-fav-btn ${isFav ? "saved" : ""}"
            data-fav-toggle="${post.id}"
            aria-label="${isFav ? "Remove bookmark" : "Save video"}"
            title="${isFav ? "Saved" : "Save"}"
          >
            <svg viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="category-chip">${escapeHTML(cat.name)}</span>
            <span class="card-date">${escapeHTML(post.date)}</span>
          </div>
          <h3 class="card-title">${escapeHTML(post.title)}</h3>
          <p class="card-summary">${escapeHTML(post.summary)}</p>
          <div class="card-stats">
            <span>${escapeHTML(post.author)}</span>
            <span class="stat-group">
              <span class="stat-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                ${formatViews(post.views)}
              </span>
              <span class="stat-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                ${formatViews(likeCount)}
              </span>
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function bindVideoCards(container) {
    container.querySelectorAll(".video-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-fav-toggle]")) return;
        openVideoModal(card.dataset.postId);
      });
    });

    container.querySelectorAll("[data-fav-toggle]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favToggle);
      });
    });
  }

  // Home page with no search / category / saved filter: show one section per category
  function isGroupedHome() {
    return (
      !IS_SUBPAGE &&
      !PAGE_SERIES &&
      state.activeCategory === "all" &&
      !state.favoritesOnly &&
      !state.searchQuery.trim()
    );
  }

  function renderCategorySections(filteredList) {
    if (!filteredList.length) {
      renderGrid(filteredList);
      return;
    }

    const showingHero = !el.heroSection.hidden;
    const heroId = showingHero ? (state.posts.find((p) => p.featured) || filteredList[0])?.id : null;

    const sections = CATEGORIES.filter((cat) => cat.id !== "all")
      .map((cat) => {
        const posts = filteredList.filter((p) => p.category === cat.id && p.id !== heroId);
        if (!posts.length) return "";
        const count = posts.length;
        return `
          <section class="category-block" data-category-block="${cat.id}" aria-labelledby="catBlockTitle-${cat.id}">
            <div class="category-block-head">
              <div class="category-block-title-wrap">
                <span class="category-block-icon" aria-hidden="true">${CATEGORY_ICONS[cat.icon]}</span>
                <div class="category-block-heading">
                  <h3 class="category-block-title" id="catBlockTitle-${cat.id}">
                    ${escapeHTML(cat.name)}
                    <span class="category-block-count">${count} ${count === 1 ? "video" : "videos"}</span>
                  </h3>
                  <p class="category-block-desc">${escapeHTML(cat.description)}</p>
                </div>
              </div>
              <button type="button" class="category-block-link" data-cat-link="${cat.id}">View all →</button>
            </div>
            <div class="video-grid">
              ${posts.map(buildVideoCardHTML).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    el.emptyState.hidden = true;
    el.videoGrid.classList.add("grouped");
    el.videoGrid.innerHTML = sections;
    bindVideoCards(el.videoGrid);

    el.videoGrid.querySelectorAll("[data-cat-link]").forEach((btn) => {
      btn.addEventListener("click", () => navigateToCategory(btn.dataset.catLink));
    });
  }

  function renderGrid(filteredList) {
    el.videoGrid.classList.remove("grouped");
    const showingHero = !el.heroSection.hidden;
    const heroId = showingHero
      ? (state.posts.find((p) => p.featured) || filteredList[0])?.id
      : null;

    const cards = heroId ? filteredList.filter((p) => p.id !== heroId) : filteredList;

    if (filteredList.length === 0) {
      el.videoGrid.innerHTML = "";
      el.emptyState.hidden = false;
      if (state.favoritesOnly) {
        el.emptyTitle.textContent = "No saved videos yet";
        el.emptyDesc.textContent = "Click the bookmark icon on any video to keep it handy here.";
      } else {
        el.emptyTitle.textContent = "No matching stories found";
        el.emptyDesc.textContent = "Try another keyword, or return to browse all categories.";
      }
      return;
    }

    el.emptyState.hidden = true;
    el.videoGrid.innerHTML = cards.map(buildVideoCardHTML).join("");
    bindVideoCards(el.videoGrid);
  }

  function renderHeaderStatus(filteredList) {
    const cat = getCategory(state.activeCategory);

    if (isGroupedHome()) {
      const catCount = new Set(filteredList.map((p) => p.category)).size;
      const label = filteredList.length === 1 ? "video" : "videos";
      el.headerCatBadge.classList.remove("visible");
      el.sectionHeading.textContent = "Browse by Category";
      el.resultMeta.textContent = `${filteredList.length} ${label} in ${catCount} categories`;
      el.clearFilterBtn.hidden = true;
      el.activeSearchBar.hidden = true;
      el.activeFavBar.hidden = true;
      el.favCountBadge.textContent = String(state.favorites.length);
      return;
    }

    if (state.favoritesOnly) {
      el.headerCatBadge.textContent = "Saved";
      el.headerCatBadge.classList.add("visible");
      el.sectionHeading.textContent = "Saved Videos";
    } else if (state.activeCategory !== "all") {
      el.headerCatBadge.textContent = cat.shortName;
      el.headerCatBadge.classList.add("visible");
      el.sectionHeading.textContent = cat.name;
    } else {
      el.headerCatBadge.classList.remove("visible");
      el.sectionHeading.textContent = "All Stories";
    }

    const label = filteredList.length === 1 ? "video" : "videos";
    el.resultMeta.textContent = `${filteredList.length} ${label}`;
    el.clearFilterBtn.hidden = state.activeCategory === "all" && !state.favoritesOnly;

    const q = state.searchQuery.trim();
    if (q) {
      el.activeSearchBar.hidden = false;
      el.searchKeywordDisplay.textContent = q;
    } else {
      el.activeSearchBar.hidden = true;
    }

    el.activeFavBar.hidden = !state.favoritesOnly;
    el.favCountBadge.textContent = String(state.favorites.length);
  }

  function renderAll() {
    if (PAGE_SERIES) {
      renderSeriesView();
      return;
    }

    renderCategoryDrawer();
    renderQuickPills();

    const toolbar = document.querySelector(".toolbar-section");
    const gridSection = document.querySelector(".grid-section");

    // If visitor opens a category sub-page directly while signed out, lock it behind the member gate
    if (IS_SUBPAGE && !state.currentUser) {
      const cat = getCategory(PAGE_CATEGORY);
      el.memberGate.hidden = false;
      el.gateTitle.textContent = `Sign in to explore ${cat.name}`;
      el.gateDesc.textContent = `Create a free account or log in to unlock the ${cat.name} page and watch all videos inside.`;
      el.subpageHero.hidden = true;
      el.heroSection.hidden = true;
      el.activeSearchBar.hidden = true;
      el.activeFavBar.hidden = true;
      if (toolbar) toolbar.hidden = true;
      if (gridSection) gridSection.hidden = true;
      el.headerCatBadge.textContent = cat.shortName;
      el.headerCatBadge.classList.add("visible");
      return;
    }

    el.memberGate.hidden = true;
    if (toolbar) toolbar.hidden = false;
    if (gridSection) gridSection.hidden = false;

    const filtered = getFilteredPosts();
    renderSubpageHero();
    renderHero(filtered);
    renderHeaderStatus(filtered);
    if (isGroupedHome()) {
      renderCategorySections(filtered);
    } else {
      renderGrid(filtered);
    }
  }

  // ===========================
  // Search controls
  // ===========================
  function openSearchBar() {
    el.searchWrap.classList.add("open");
    el.searchToggle.setAttribute("aria-expanded", "true");
    closeDrawer();
    setTimeout(() => el.searchInput.focus(), 40);
  }

  function closeSearchBarIfEmpty() {
    if (!state.searchQuery.trim()) {
      el.searchWrap.classList.remove("open");
      el.searchToggle.setAttribute("aria-expanded", "false");
    }
  }

  function clearSearch() {
    state.searchQuery = "";
    el.searchInput.value = "";
    el.searchClear.hidden = true;
    renderAll();
  }

  // ===========================
  // Bookmarks & likes
  // ===========================
  function requireLoginOrRun(action) {
    if (!state.currentUser) {
      openAuthModal("login");
      showToast("Please log in to use this feature");
      return;
    }
    action();
  }

  function toggleFavorite(postId) {
    requireLoginOrRun(() => {
      const idx = state.favorites.indexOf(postId);
      if (idx === -1) {
        state.favorites.push(postId);
        showToast("Added to Saved Videos");
      } else {
        state.favorites.splice(idx, 1);
        showToast("Removed from Saved Videos");
      }
      saveJSON(STORAGE_KEYS.FAVS, state.favorites);
      renderAll();
      if (state.activePostId === postId) {
        updateModalActionButtons(postId);
      }
    });
  }

  function toggleLike(postId) {
    const idx = state.likes.indexOf(postId);
    if (idx === -1) {
      state.likes.push(postId);
      showToast("Thanks for the like!");
    } else {
      state.likes.splice(idx, 1);
    }
    saveJSON(STORAGE_KEYS.LIKES, state.likes);
    renderAll();
    if (state.activePostId === postId) {
      updateModalActionButtons(postId);
    }
  }

  // ===========================
  // Video detail modal & player
  // ===========================
  function openVideoModal(postId, options) {
    const opts = options || {};
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;

    state.activePostId = post.id;
    closeDrawer();
    stopPlayback();

    const cat = getCategory(post.category);
    const hasVideo = Boolean(post.video);
    state.playerDurationSec = parseDurationToSec(post.duration);
    state.playerProgressSec = 0;

    el.playerShell.classList.remove("portrait", "no-video");
    el.playerShell.style.removeProperty("--ar");

    el.modalCover.src = post.cover;
    el.modalCover.alt = post.title;
    el.modalCover.hidden = hasVideo;

    if (hasVideo) {
      el.playerVideo.hidden = false;
      el.playerVideo.poster = post.cover;
      el.playerVideo.src = post.video;
      el.playerVideo.muted = false;
      el.pcMuteBtn.classList.remove("muted");
      el.pcMuteBtn.setAttribute("aria-pressed", "false");
    } else {
      el.playerVideo.hidden = true;
      el.playerVideo.removeAttribute("src");
      el.playerVideo.removeAttribute("poster");
      el.playerVideo.load();
      el.playerShell.classList.add("no-video");
    }

    el.pcCurrentTime.textContent = "00:00";
    el.pcDuration.textContent = post.duration;
    el.pcProgress.value = "0";

    el.modalCategory.textContent = cat.name;
    el.modalDate.textContent = post.date;
    el.modalViews.textContent = `${formatViews(post.views)} views`;
    el.modalTitle.textContent = post.title;
    el.modalAuthor.textContent = post.author;

    el.modalArticle.innerHTML = (post.article || [post.summary])
      .map((p) => `<p>${escapeHTML(p)}</p>`)
      .join("");

    el.modalTags.innerHTML = (post.tags || [])
      .map((t) => `<span class="tag-chip"># ${escapeHTML(t)}</span>`)
      .join("");

    updateModalActionButtons(post.id);
    renderSeriesNav(post);
    renderComments(post);

    el.commentTip.textContent = state.currentUser
      ? `Commenting as ${state.currentUser.nickname}`
      : "Log in to post a comment";

    el.videoModal.hidden = false;
    document.body.classList.add("modal-open");

    // Keep the URL shareable while browsing episodes on the series page
    if (PAGE_SERIES && post.series) {
      const url = getSeriesPageUrl(post.series, post.episode || 1);
      if (window.location.search !== url.slice(url.indexOf("?"))) {
        window.history.replaceState(null, "", url);
      }
    }

    if (opts.autoplay && hasVideo) {
      const p = el.playerVideo.play();
      if (p && p.catch) {
        p.catch(() => {
          // Autoplay with sound may be blocked by the browser; the poster stays visible.
        });
      }
    }
  }

  function closeVideoModal() {
    const post = state.posts.find((p) => p.id === state.activePostId);
    stopPlayback();
    state.activePostId = null;
    el.videoModal.hidden = true;
    if (PAGE_SERIES && post && post.series) {
      window.history.replaceState(null, "", getSeriesPageUrl(post.series));
    }
    syncBodyModalLock();
  }

  // ===========================
  // Series navigation inside the video modal
  // ===========================
  function renderSeriesNav(post) {
    const nav = el.modalSeriesNav;
    if (!nav) return;
    if (!post.series) {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }

    const eps = getSeriesEpisodes(post.series);
    const idx = eps.findIndex((p) => p.id === post.id);
    if (idx === -1) {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }
    const prev = eps[idx - 1] || null;
    const next = eps[idx + 1] || null;

    nav.hidden = false;
    nav.innerHTML = `
      <div class="series-nav-info">
        <span class="series-nav-eyebrow">SERIES</span>
        <div class="series-nav-text">
          <a class="series-nav-title" href="${escapeHTML(getSeriesPageUrl(post.series))}">${escapeHTML(post.seriesTitle || "Series")}</a>
          <span class="series-nav-ep">Episode ${idx + 1} of ${eps.length}</span>
        </div>
      </div>
      <div class="series-nav-actions">
        ${prev ? `<button type="button" class="secondary-btn small" data-series-prev>← Previous</button>` : ""}
        ${next
          ? `<button type="button" class="primary-btn small" data-series-next>Next episode →</button>`
          : `<span class="series-nav-end">You've reached the last episode</span>`}
      </div>
    `;

    const prevBtn = nav.querySelector("[data-series-prev]");
    const nextBtn = nav.querySelector("[data-series-next]");
    if (prevBtn) prevBtn.addEventListener("click", () => goToEpisode(prev));
    if (nextBtn) nextBtn.addEventListener("click", () => goToEpisode(next));
  }

  function goToEpisode(ep) {
    if (!ep) return;
    if (PAGE_SERIES) {
      // Already on the series sub-page: switch the player to the next episode in place
      openVideoModal(ep.id, { autoplay: true });
    } else {
      // From the home / category listing: jump to the series sub-page to keep watching
      window.location.href = getSeriesPageUrl(ep.series, ep.episode || 1);
    }
  }

  function updateModalActionButtons(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const isLiked = state.likes.includes(postId);
    const isFav = state.favorites.includes(postId);

    el.modalLikeBtn.classList.toggle("active", isLiked);
    el.modalLikeCount.textContent = formatViews(getPostLikeCount(post));

    el.modalFavBtn.classList.toggle("active", isFav);
    el.modalFavText.textContent = isFav ? "Saved" : "Save";
  }

  function renderComments(post) {
    const comments = getPostComments(post);
    el.commentCountBadge.textContent = String(comments.length);

    if (comments.length === 0) {
      el.commentList.innerHTML = `<li class="comment-item" style="justify-content:center;color:var(--ink-muted);font-size:0.86rem;">No comments yet. Be the first to share a thought!</li>`;
      return;
    }

    el.commentList.innerHTML = comments
      .map((c) => {
        const firstChar = (c.author || "Y").slice(0, 1).toUpperCase();
        return `
          <li class="comment-item">
            <span class="comment-avatar" aria-hidden="true">${escapeHTML(firstChar)}</span>
            <div class="comment-content">
              <div class="comment-meta">
                <strong>${escapeHTML(c.author)}</strong>
                <span>${escapeHTML(c.time)}</span>
              </div>
              <p class="comment-text">${escapeHTML(c.text)}</p>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function togglePlayback() {
    const post = state.posts.find((p) => p.id === state.activePostId);
    if (!post || !post.video) {
      showToast("This story has no video uploaded yet");
      return;
    }
    if (el.playerVideo.paused || el.playerVideo.ended) {
      const p = el.playerVideo.play();
      if (p && p.catch) {
        p.catch(() => showToast("Playback was blocked by the browser"));
      }
    } else {
      el.playerVideo.pause();
    }
  }

  function stopPlayback() {
    state.playerPlaying = false;
    clearInterval(state.playerTimer);
    state.playerTimer = null;
    if (el.playerVideo && !el.playerVideo.paused) {
      el.playerVideo.pause();
    }
    el.playerShell.classList.remove("playing");
    el.playerStatusPill.hidden = true;
    togglePlayIcons(false);
  }

  function togglePlayIcons(playing) {
    document.querySelectorAll("#playerShell .icon-play").forEach((svg) => {
      svg.toggleAttribute("hidden", playing);
      svg.style.display = playing ? "none" : "";
    });
    document.querySelectorAll("#playerShell .icon-pause").forEach((svg) => {
      svg.toggleAttribute("hidden", !playing);
      svg.style.display = playing ? "" : "none";
    });
  }

  // ===========================
  // Auth modal & session (email + password, then a 6-digit code emailed to the user)
  // ===========================
  async function authRequest(action, payload) {
    const res = await fetch(`${AUTH_API}/${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload || {})
    });
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    return { ok: res.ok, status: res.status, data };
  }

  function clearResendTimer() {
    if (state.resendTimer) {
      clearInterval(state.resendTimer);
      state.resendTimer = null;
    }
  }

  function hideAuthErrors() {
    el.authError.hidden = true;
    el.authCodeError.hidden = true;
  }

  function showAuthError(msg) {
    const box = state.authStep === "code" ? el.authCodeError : el.authError;
    const other = state.authStep === "code" ? el.authError : el.authCodeError;
    other.hidden = true;
    box.textContent = msg;
    box.hidden = false;
  }

  function setAuthBusy(kind, busy) {
    state.authBusy = busy;
    const isReg = state.authMode === "register";
    if (kind === "request") {
      el.authSubmitBtn.disabled = busy;
      el.authSubmitBtn.textContent = busy ? (isReg ? "Sending code…" : "Checking…") : isReg ? "Create Account" : "Log In";
    } else {
      el.authVerifyBtn.disabled = busy;
      el.authVerifyBtn.textContent = busy ? "Verifying…" : isReg ? "Verify & Create Account" : "Verify & Log In";
    }
  }

  function resetAuthFlow() {
    clearResendTimer();
    state.authStep = "credentials";
    state.authChallenge = null;
    state.authBusy = false;
    el.authStepCredentials.hidden = false;
    el.authStepCode.hidden = true;
    el.authCode.value = "";
    hideAuthErrors();
    el.authSubmitBtn.disabled = false;
    el.authVerifyBtn.disabled = false;
    el.resendCodeBtn.disabled = false;
    el.codeTimer.textContent = "";
    el.authVerifyBtn.textContent = state.authMode === "register" ? "Verify & Create Account" : "Verify & Log In";
  }

  function openAuthModal(mode, noticeText) {
    closeDrawer();
    closeUserDropdown();
    resetAuthFlow();
    setAuthMode(mode || "login");
    if (noticeText) {
      el.authNotice.textContent = noticeText;
      el.authNotice.hidden = false;
    } else {
      el.authNotice.hidden = true;
    }
    el.authModal.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(() => el.authEmail.focus(), 50);
  }

  function closeAuthModal() {
    resetAuthFlow();
    el.authModal.hidden = true;
    el.authNotice.hidden = true;
    state.pendingRedirect = null;
    syncBodyModalLock();
  }

  function setAuthMode(mode) {
    state.authMode = mode;
    if (state.authStep !== "credentials") {
      resetAuthFlow();
    }
    const isReg = mode === "register";
    el.tabLogin.classList.toggle("active", !isReg);
    el.tabLogin.setAttribute("aria-selected", String(!isReg));
    el.tabRegister.classList.toggle("active", isReg);
    el.tabRegister.setAttribute("aria-selected", String(isReg));
    el.nicknameGroup.hidden = !isReg;
    el.authModalTitle.textContent = isReg ? "Join YanZhou Blog" : "Welcome Back";
    el.authSubmitBtn.textContent = isReg ? "Create Account" : "Log In";
    el.authVerifyBtn.textContent = isReg ? "Verify & Create Account" : "Verify & Log In";
    el.authPassword.setAttribute("autocomplete", isReg ? "new-password" : "current-password");
    el.authHint.textContent = isReg
      ? "We'll email you a 6-digit code to verify your address before your account is created."
      : "We'll email you a 6-digit verification code to confirm it's you.";
    hideAuthErrors();
  }

  function startResendCooldown(seconds) {
    clearResendTimer();
    let left = Math.max(0, Math.round(Number(seconds) || 0));
    const render = () => {
      if (left > 0) {
        el.resendCodeBtn.disabled = true;
        el.codeTimer.textContent = `Resend available in ${left}s`;
      } else {
        el.resendCodeBtn.disabled = false;
        el.codeTimer.textContent = "";
        clearResendTimer();
      }
    };
    render();
    if (left > 0) {
      state.resendTimer = setInterval(() => {
        left -= 1;
        render();
      }, 1000);
    }
  }

  function enterCodeStep(data) {
    state.authStep = "code";
    el.authStepCredentials.hidden = true;
    el.authStepCode.hidden = false;
    el.authCodeEmail.textContent = data.email || (state.authChallenge && state.authChallenge.email) || "";
    el.authCode.value = data.devCode ? String(data.devCode) : "";
    el.authModalTitle.textContent = "Check Your Inbox";
    el.authVerifyBtn.textContent = state.authMode === "register" ? "Verify & Create Account" : "Verify & Log In";
    el.authVerifyBtn.disabled = false;
    hideAuthErrors();
    startResendCooldown(data.resendAfter || 60);
    setTimeout(() => el.authCode.focus(), 50);
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    if (state.authBusy) return;
    if (state.authStep === "code") {
      await handleVerifyCode();
      return;
    }
    await handleRequestCode();
  }

  async function handleRequestCode() {
    const email = el.authEmail.value.trim().toLowerCase();
    const password = el.authPassword.value;
    const nickname = el.authNickname.value.trim();
    const isReg = state.authMode === "register";

    if (!EMAIL_RE.test(email)) {
      showAuthError("Please enter a valid email address.");
      el.authEmail.focus();
      return;
    }
    if (password.length < 6) {
      showAuthError("Password must be at least 6 characters long.");
      el.authPassword.focus();
      return;
    }
    if (isReg && !nickname) {
      showAuthError("Please choose a display name.");
      el.authNickname.focus();
      return;
    }

    hideAuthErrors();
    state.authChallenge = { mode: state.authMode, email, password, nickname };
    setAuthBusy("request", true);
    try {
      const res = await authRequest("request-code", { mode: state.authMode, email, password, nickname });
      if (!res.ok) {
        showAuthError(res.data.message || "Could not send the verification code. Please try again.");
        return;
      }
      enterCodeStep(res.data);
    } catch {
      showAuthError("Network error. Please check your connection and try again.");
    } finally {
      setAuthBusy("request", false);
    }
  }

  async function handleVerifyCode() {
    const challenge = state.authChallenge;
    if (!challenge || !challenge.email) {
      resetAuthFlow();
      setAuthMode(state.authMode);
      return;
    }
    const code = el.authCode.value.replace(/\D/g, "");
    if (code.length !== 6) {
      showAuthError("Please enter the 6-digit code from your email.");
      el.authCode.focus();
      return;
    }
    hideAuthErrors();
    setAuthBusy("verify", true);
    try {
      const res = await authRequest("verify-code", { email: challenge.email, code });
      if (!res.ok) {
        showAuthError(res.data.message || "Verification failed. Please try again.");
        el.authCode.focus();
        el.authCode.select();
        return;
      }
      finishLogin(res.data.user, challenge.mode === "register");
    } catch {
      showAuthError("Network error. Please check your connection and try again.");
    } finally {
      setAuthBusy("verify", false);
    }
  }

  async function handleResendCode() {
    const challenge = state.authChallenge;
    if (!challenge || state.authBusy) return;
    setAuthBusy("request", true);
    el.resendCodeBtn.disabled = true;
    try {
      const res = await authRequest("request-code", {
        mode: challenge.mode,
        email: challenge.email,
        password: challenge.password,
        nickname: challenge.nickname
      });
      if (!res.ok) {
        showAuthError(res.data.message || "Could not resend the code. Please try again.");
        startResendCooldown(res.data.retryAfter || 30);
        return;
      }
      hideAuthErrors();
      el.authCode.value = res.data.devCode ? String(res.data.devCode) : "";
      startResendCooldown(res.data.resendAfter || 60);
      showToast(`A new code was sent to ${challenge.email}`);
    } catch {
      showAuthError("Network error. Please try again.");
      startResendCooldown(10);
    } finally {
      setAuthBusy("request", false);
    }
  }

  function handleChangeEmail() {
    resetAuthFlow();
    setAuthMode(state.authMode);
    setTimeout(() => el.authEmail.focus(), 30);
  }

  function finishLogin(user, isNew) {
    state.currentUser = { email: user.email, nickname: user.nickname };
    saveJSON(STORAGE_KEYS.USER, state.currentUser);
    const redirect = state.pendingRedirect;
    state.pendingRedirect = null;
    resetAuthFlow();
    el.authForm.reset();
    el.authModal.hidden = true;
    el.authNotice.hidden = true;
    syncBodyModalLock();
    updateUserUI();
    if (redirect) {
      window.location.href = redirect;
      return;
    }
    renderAll();
    showToast(isNew ? `Welcome, ${state.currentUser.nickname}!` : `Welcome back, ${state.currentUser.nickname}`);
  }

  function updateUserUI() {
    if (state.currentUser) {
      el.authTrigger.hidden = true;
      el.userMenuWrap.hidden = false;
      const name = state.currentUser.nickname || "Reader";
      el.userAvatar.textContent = name.slice(0, 1).toUpperCase();
      el.userName.textContent = name;
      el.udName.textContent = name;
      el.udEmail.textContent = state.currentUser.email;
      el.favCountBadge.textContent = String(state.favorites.length);
    } else {
      el.authTrigger.hidden = false;
      el.userMenuWrap.hidden = true;
      closeUserDropdown();
    }
  }

  function toggleUserDropdown() {
    const isHidden = el.userDropdown.hidden;
    el.userDropdown.hidden = !isHidden;
    el.userPill.setAttribute("aria-expanded", String(isHidden));
    if (isHidden) closeDrawer();
  }

  function closeUserDropdown() {
    el.userDropdown.hidden = true;
    el.userPill.setAttribute("aria-expanded", "false");
  }

  async function logout() {
    try {
      await fetch(`${AUTH_API}/logout`, { method: "POST", credentials: "same-origin" });
    } catch {
      // Even if the request fails, clear the local state below.
    }
    state.currentUser = null;
    state.favoritesOnly = false;
    localStorage.removeItem(STORAGE_KEYS.USER);
    updateUserUI();
    renderAll();
    showToast("Signed out");
  }

  // Confirm the cached identity with the server session cookie on page load.
  async function refreshSession() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch(`${AUTH_API}/me`, { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const cached = state.currentUser;
      if (data && data.user) {
        const fresh = { email: data.user.email, nickname: data.user.nickname };
        const changed = !cached || cached.email !== fresh.email || cached.nickname !== fresh.nickname;
        state.currentUser = fresh;
        saveJSON(STORAGE_KEYS.USER, fresh);
        if (changed) {
          updateUserUI();
          renderAll();
        }
      } else if (cached) {
        state.currentUser = null;
        localStorage.removeItem(STORAGE_KEYS.USER);
        updateUserUI();
        renderAll();
      }
    } catch {
      // Offline or static hosting without the API: keep the cached UI state.
    }
  }

  // ===========================
  // Publish modal
  // ===========================
  function openPublishModal() {
    closeUserDropdown();
    if (IS_SUBPAGE && PAGE_CATEGORY) {
      el.pubCategory.value = PAGE_CATEGORY;
    }
    el.publishModal.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(() => el.pubTitle.focus(), 40);
  }

  function closePublishModal() {
    el.publishModal.hidden = true;
    syncBodyModalLock();
  }

  function handlePublishSubmit(e) {
    e.preventDefault();
    const title = el.pubTitle.value.trim();
    const category = el.pubCategory.value;
    const duration = el.pubDuration.value.trim() || "04:20";
    const summary = el.pubSummary.value.trim();
    const tags = el.pubTags.value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (!title || !summary) return;

    const categoryFallbackCovers = {
      animal: "assets/covers/amazing-animals.jpg",
      funny: "assets/covers/built-every-step.jpg",
      tech: "assets/covers/laser-microchip.jpg",
      documentary: "assets/covers/history-of-the-world.jpg",
      food: "assets/covers/shrimp-wontons-part1.jpg"
    };

    const today = new Date().toISOString().slice(0, 10);
    const newPost = {
      id: "custom-" + Date.now(),
      title,
      category,
      duration,
      date: today,
      views: 128,
      likes: 12,
      author: state.currentUser ? state.currentUser.nickname : "YanZhou",
      featured: false,
      cover: categoryFallbackCovers[category] || "assets/covers/amazing-animals.jpg",
      summary,
      article: [summary, "Newly published on YanZhou Blog. Thanks for stopping by and watching!"],
      tags: tags.length ? tags : ["Original"],
      comments: []
    };

    const customPosts = loadJSON(STORAGE_KEYS.POSTS, []);
    customPosts.unshift(newPost);
    saveJSON(STORAGE_KEYS.POSTS, customPosts);
    state.posts.unshift(newPost);
    state.favoritesOnly = false;

    el.publishForm.reset();
    el.pubDuration.value = "04:20";
    closePublishModal();

    if (IS_SUBPAGE && PAGE_CATEGORY !== category) {
      const targetCat = getCategory(category);
      window.location.href = targetCat.page || "index.html";
      return;
    }

    state.activeCategory = IS_SUBPAGE ? PAGE_CATEGORY : category;
    renderAll();
    showToast("Story published!");
  }

  // ===========================
  // Policy modals (Privacy / Terms / Cookies)
  // ===========================
  const POLICY_DOCS = {
    privacy: {
      eyebrow: "PRIVACY POLICY",
      title: "Privacy Policy",
      subtitle: "How YanZhou Blog handles your information",
      sections: [
        {
          heading: "1. Account Data on Our Server",
          body: "To create an account or log in, YanZhou Blog stores your email address, display name and a securely hashed password on our server. Each sign-up or login is confirmed with a one-time 6-digit code sent to your email. Bookmarks, likes, comments and custom published stories remain in your browser's local storage."
        },
        {
          heading: "2. Verification Emails",
          body: "Verification codes are delivered through our email service only to confirm that the address belongs to you. We do not use your email address for marketing or share it with advertisers."
        },
        {
          heading: "3. Data Removal & Contact",
          body: "You can clear local data anytime through your browser settings, and signing out ends your session. To delete your account, reach out to longgong313@gmail.com."
        }
      ]
    },
    terms: {
      eyebrow: "TERMS OF SERVICE",
      title: "Terms of Service",
      subtitle: "Guidelines for using YanZhou Blog",
      sections: [
        {
          heading: "1. Personal & Non-Commercial Viewing",
          body: "YanZhou Blog is a personal video and visual journal offering curated content in Animals, Animation, Tech, Documentaries, and Food for personal enjoyment and non-commercial sharing."
        },
        {
          heading: "2. Member Access to Category Pages",
          body: "Certain category sub-pages require registering or signing in with an account. You are responsible for keeping your credentials safe and for any content you post under your display name."
        },
        {
          heading: "3. Copyright & Community Conduct",
          body: "Please credit YanZhou Blog when sharing original posts. Respectful conversation is expected; unlawful, abusive, or spam content is not permitted. Report copyright concerns to longgong313@gmail.com."
        }
      ]
    },
    cookies: {
      eyebrow: "COOKIE POLICY",
      title: "Cookie Policy",
      subtitle: "Cookies and local browser storage",
      sections: [
        {
          heading: "1. No Advertising or Tracking Cookies",
          body: "YanZhou Blog does not set third-party advertising cookies or cross-site tracking scripts."
        },
        {
          heading: "2. Essential Session Cookie & Local Storage",
          body: "We use a single essential cookie (yz_session) to keep you signed in after you enter your email verification code, plus browser localStorage to remember your saved videos, likes, comments, and custom published stories."
        },
        {
          heading: "3. Managing Your Preferences",
          body: "You can delete or disable cookies and local storage at any time in your browser settings. Note that clearing them will log you out and remove locally saved preferences."
        }
      ]
    }
  };

  function openPolicyModal(policyKey) {
    const doc = POLICY_DOCS[policyKey] || POLICY_DOCS.privacy;
    closeDrawer();
    closeUserDropdown();
    el.statementEyebrow.textContent = doc.eyebrow;
    el.statementTitle.textContent = doc.title;
    el.statementSubtitle.textContent = doc.subtitle;
    el.statementBody.innerHTML = doc.sections
      .map(
        (s) => `
        <div class="statement-item">
          <h3>${escapeHTML(s.heading)}</h3>
          <p>${escapeHTML(s.body)}</p>
        </div>
      `
      )
      .join("");
    el.statementModal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeStatementModal() {
    el.statementModal.hidden = true;
    syncBodyModalLock();
  }

  function syncBodyModalLock() {
    const anyOpen =
      !el.videoModal.hidden ||
      !el.authModal.hidden ||
      !el.publishModal.hidden ||
      !el.statementModal.hidden;
    document.body.classList.toggle("modal-open", anyOpen);
  }

  // ===========================
  // Event listeners
  // ===========================
  function bindEvents() {
    window.addEventListener(
      "scroll",
      () => {
        el.siteHeader.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    el.menuToggle.addEventListener("click", toggleDrawer);
    el.drawerCloseBtn.addEventListener("click", closeDrawer);
    el.drawerBackdrop.addEventListener("click", closeDrawer);

    el.brandHome.addEventListener("click", (e) => {
      if (IS_SUBPAGE || PAGE_SERIES) {
        return; // Allow normal navigation back to index.html
      }
      e.preventDefault();
      state.activeCategory = "all";
      state.favoritesOnly = false;
      clearSearch();
      closeDrawer();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.gateAuthBtn.addEventListener("click", () => {
      const cat = getCategory(PAGE_CATEGORY || "all");
      openAuthModal("login", IS_SUBPAGE ? `Sign up or log in to unlock ${cat.name}.` : "");
    });

    el.searchToggle.addEventListener("click", openSearchBar);
    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.searchQuery = el.searchInput.value;
      renderAll();
    });
    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.searchClear.hidden = !state.searchQuery;
      if (!IS_SUBPAGE && state.searchQuery.trim() && (state.activeCategory !== "all" || state.favoritesOnly)) {
        state.activeCategory = "all";
        state.favoritesOnly = false;
      }
      renderAll();
    });
    el.searchInput.addEventListener("blur", () => {
      setTimeout(closeSearchBarIfEmpty, 120);
    });
    el.searchClear.addEventListener("click", () => {
      clearSearch();
      el.searchInput.focus();
    });
    el.resetSearchBtn.addEventListener("click", () => {
      clearSearch();
      closeSearchBarIfEmpty();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sortBy = el.sortSelect.value;
      renderAll();
    });
    el.clearFilterBtn.addEventListener("click", () => {
      navigateToCategory("all");
    });
    el.exitFavBtn.addEventListener("click", () => {
      state.favoritesOnly = false;
      renderAll();
    });
    el.emptyResetBtn.addEventListener("click", () => {
      if (PAGE_SERIES) {
        window.location.href = "index.html";
        return;
      }
      state.favoritesOnly = false;
      clearSearch();
      closeSearchBarIfEmpty();
      if (!IS_SUBPAGE) {
        state.activeCategory = "all";
      }
      renderAll();
    });

    document.querySelectorAll("[data-policy]").forEach((btn) => {
      btn.addEventListener("click", () => openPolicyModal(btn.dataset.policy));
    });
    el.statementModalClose.addEventListener("click", closeStatementModal);
    el.statementOkBtn.addEventListener("click", closeStatementModal);
    el.statementModal.addEventListener("click", (e) => {
      if (e.target === el.statementModal) closeStatementModal();
    });

    el.authTrigger.addEventListener("click", () => openAuthModal("login"));
    el.authModalClose.addEventListener("click", closeAuthModal);
    el.authModal.addEventListener("click", (e) => {
      if (e.target === el.authModal) closeAuthModal();
    });
    el.tabLogin.addEventListener("click", () => setAuthMode("login"));
    el.tabRegister.addEventListener("click", () => setAuthMode("register"));
    el.authForm.addEventListener("submit", handleAuthSubmit);
    el.resendCodeBtn.addEventListener("click", handleResendCode);
    el.changeEmailBtn.addEventListener("click", handleChangeEmail);
    el.authCode.addEventListener("input", () => {
      const digits = el.authCode.value.replace(/\D/g, "").slice(0, 6);
      if (digits !== el.authCode.value) el.authCode.value = digits;
      el.authCodeError.hidden = true;
    });

    el.userPill.addEventListener("click", toggleUserDropdown);
    el.openPublishBtn.addEventListener("click", openPublishModal);
    el.filterFavoritesBtn.addEventListener("click", () => {
      state.favoritesOnly = true;
      closeUserDropdown();
      renderAll();
    });
    el.logoutBtn.addEventListener("click", logout);

    el.publishModalClose.addEventListener("click", closePublishModal);
    el.publishModal.addEventListener("click", (e) => {
      if (e.target === el.publishModal) closePublishModal();
    });
    el.publishForm.addEventListener("submit", handlePublishSubmit);

    el.videoModalClose.addEventListener("click", closeVideoModal);
    el.videoModal.addEventListener("click", (e) => {
      if (e.target === el.videoModal) closeVideoModal();
    });
    el.playerCenterPlay.addEventListener("click", togglePlayback);
    el.pcPlayBtn.addEventListener("click", togglePlayback);

    el.playerVideo.addEventListener("loadedmetadata", () => {
      const w = el.playerVideo.videoWidth || 16;
      const h = el.playerVideo.videoHeight || 9;
      el.playerShell.style.setProperty("--ar", `${w} / ${h}`);
      el.playerShell.classList.toggle("portrait", h > w);
      if (isFinite(el.playerVideo.duration) && el.playerVideo.duration > 0) {
        el.pcDuration.textContent = formatSec(el.playerVideo.duration);
      }
    });
    el.playerVideo.addEventListener("play", () => {
      state.playerPlaying = true;
      el.playerShell.classList.add("playing");
      el.playerStatusPill.hidden = false;
      togglePlayIcons(true);
    });
    el.playerVideo.addEventListener("pause", () => {
      state.playerPlaying = false;
      el.playerShell.classList.remove("playing");
      el.playerStatusPill.hidden = true;
      togglePlayIcons(false);
    });
    el.playerVideo.addEventListener("ended", () => {
      state.playerPlaying = false;
      el.playerShell.classList.remove("playing");
      el.playerStatusPill.hidden = true;
      togglePlayIcons(false);
      el.pcProgress.value = "100";
    });
    el.playerVideo.addEventListener("timeupdate", () => {
      const d = el.playerVideo.duration;
      if (!d || !isFinite(d)) return;
      el.pcCurrentTime.textContent = formatSec(el.playerVideo.currentTime);
      el.pcProgress.value = String((el.playerVideo.currentTime / d) * 100);
    });
    el.playerVideo.addEventListener("error", () => {
      if (el.playerVideo.getAttribute("src")) {
        showToast("Video failed to load. Please try again.");
      }
    });
    el.playerVideo.addEventListener("click", togglePlayback);
    el.playerVideo.addEventListener("dblclick", () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (el.playerShell.requestFullscreen) {
        el.playerShell.requestFullscreen().catch(() => {});
      }
    });

    el.pcProgress.addEventListener("input", () => {
      const d = el.playerVideo.duration;
      if (!d || !isFinite(d)) return;
      const pct = Number(el.pcProgress.value) / 100;
      const target = pct * d;
      el.playerVideo.currentTime = target;
      el.pcCurrentTime.textContent = formatSec(target);
    });
    el.pcMuteBtn.addEventListener("click", () => {
      if (!el.playerVideo.getAttribute("src")) return;
      el.playerVideo.muted = !el.playerVideo.muted;
      el.pcMuteBtn.classList.toggle("muted", el.playerVideo.muted);
      el.pcMuteBtn.setAttribute("aria-pressed", el.playerVideo.muted ? "true" : "false");
    });

    el.modalLikeBtn.addEventListener("click", () => {
      if (state.activePostId) toggleLike(state.activePostId);
    });
    el.modalFavBtn.addEventListener("click", () => {
      if (state.activePostId) toggleFavorite(state.activePostId);
    });
    el.modalShareBtn.addEventListener("click", () => {
      const post = state.posts.find((p) => p.id === state.activePostId);
      let shareUrl = window.location.href;
      if (post && post.series) {
        shareUrl = PAGE_SERIES
          ? window.location.href
          : new URL(getSeriesPageUrl(post.series, post.episode || 1), window.location.href).href;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
      showToast("Link copied to clipboard!");
    });

    el.commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.activePostId) return;
      const text = el.commentInput.value.trim();
      if (!text) return;

      requireLoginOrRun(() => {
        const post = state.posts.find((p) => p.id === state.activePostId);
        if (!post) return;
        const newComment = {
          id: "cm-" + Date.now(),
          author: state.currentUser.nickname,
          time: "Just now",
          text
        };
        if (!state.commentsMap[post.id]) state.commentsMap[post.id] = [];
        state.commentsMap[post.id].unshift(newComment);
        saveJSON(STORAGE_KEYS.COMMENTS, state.commentsMap);
        el.commentInput.value = "";
        renderComments(post);
        showToast("Comment posted");
      });
    });

    document.addEventListener("click", (e) => {
      if (!el.userMenuWrap.contains(e.target)) {
        closeUserDropdown();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.videoModal.hidden) closeVideoModal();
        else if (!el.authModal.hidden) closeAuthModal();
        else if (!el.publishModal.hidden) closePublishModal();
        else if (!el.statementModal.hidden) closeStatementModal();
        else if (state.drawerOpen) closeDrawer();
        else if (!el.userDropdown.hidden) closeUserDropdown();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchBar();
      }
    });
  }

  function init() {
    cacheElements();
    initData();
    updateUserUI();
    renderFooterLinks();
    renderAll();
    bindEvents();
    refreshSession();

    // series.html?series=<id>&ep=<n>: jump straight into that episode
    if (PAGE_SERIES) {
      const eps = getSeriesEpisodes(getSeriesIdFromUrl());
      const epParam = getEpisodeParamFromUrl();
      if (eps.length && epParam !== null) {
        const target = eps.find((p) => (p.episode || 1) === epParam) || eps[0];
        openVideoModal(target.id, { autoplay: true });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
