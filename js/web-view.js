(function () {
  "use strict";

  /* ========================================================================
     Apple-Inspired Modern Web View & Keynote-Style Morph Engine
     Single source of truth: window.PORTFOLIO_DATA (via bridge from app.js)
     Zero external dependencies — Native View Transitions API + FLIP fallback
     ======================================================================== */

  var bridge = null;
  var webRoot = null;
  var termLayout = null;
  var isMounted = false;
  var isLangDirty = false;
  var isMorphing = false;
  var scrollSpyObserver = null;
  var revealObserver = null;
  var CURRENT_YEAR = new Date().getFullYear();

  var wDom = {
    langBtn: null,
    themeBtn: null,
    navLinks: null,
    pubBox: null,
  };

  var webState = {
    pubFilter: "all",
    openBib: {},
    activeSection: "web-hero",
  };

  var NAV_LINKS = [
    { id: "web-about", morphKey: "about", label: { ko: "소개", en: "About" } },
    { id: "web-experience", morphKey: "exp", label: { ko: "이력", en: "Experience" } },
    { id: "web-publications", morphKey: "papers", label: { ko: "논문", en: "Papers" } },
    { id: "web-projects", morphKey: "projects", label: { ko: "프로젝트", en: "Projects" } },
    { id: "web-tools", morphKey: "tools", label: { ko: "제작물", en: "Tools" } },
    { id: "web-skills", morphKey: "skills", label: { ko: "기술", en: "Skills" } },
    { id: "web-awards", morphKey: "awards", label: { ko: "수상", en: "Awards" } },
    { id: "web-contact", morphKey: "contact", label: { ko: "연락처", en: "Contact" } },
  ];

  var WEB_SHARED = {
    terminalBtn: "Terminal",
    openGithub: "GitHub",
    eyebrowAbout: "ABOUT",
    eyebrowExp: "BACKGROUND",
    eyebrowPubs: "PUBLICATIONS",
    doi: "DOI",
    bibtex: "BibTeX",
    eyebrowProjects: "PROJECTS",
    eyebrowTools: "SIDE PROJECTS & TOOLS",
    eyebrowSkills: "SKILLS",
    eyebrowAwards: "HONORS & PATENTS",
    eyebrowContact: "CONTACT",
    metaGithub: "GitHub",
  };

  var WEB_COPY = {
    ko: {
      terminalTitle: "터미널 모드로 돌아가기 (`)",
      themeToLight: "라이트 테마로 전환",
      themeToDark: "다크 테마로 전환",
      langTitle: "영어로 전환",
      copyEmail: "이메일 복사",
      openCv: "이력서 PDF",
      cvPending: "이력서 준비 중",
      titleAbout: "연구와 엔지니어링의 접점에서.",
      titleExp: "학력 및 경력",
      subEdu: "학력",
      subExp: "경력",
      titlePubs: "논문 및 학술 활동",
      filterAll: "전체",
      filterJournal: "저널",
      filterConference: "학회",
      filterPreprint: "프리프린트",
      paper: "논문 보기",
      code: "코드",
      hideBibtex: "BibTeX 닫기",
      copyBibtex: "BibTeX 복사",
      titleProjects: "주요 연구·개발 프로젝트",
      titleTools: "직접 만든 도구와 인프라",
      titleSkills: "기술 스택",
      titleAwards: "수상 및 특허",
      titleContact: "함께 이야기해요.",
      contactSub: "연구 협업, 엔지니어링, 혹은 흥미로운 기술 이야기는 언제든 환영합니다.",
      clickToCopy: "클릭하여 복사",
      metaAffiliation: "소속",
      metaRole: "역할",
      metaEmail: "이메일",
      draftNote: "미리보기 모드: 기본 프로필 외 일부 항목은 예시 데이터입니다 (js/data.js에서 교체 가능).",
    },
    en: {
      terminalTitle: "Return to Terminal Mode (`)",
      themeToLight: "Switch to Light Mode",
      themeToDark: "Switch to Dark Mode",
      langTitle: "Switch to Korean",
      copyEmail: "Copy Email",
      openCv: "Resume PDF",
      cvPending: "CV Coming Soon",
      titleAbout: "At the intersection of research and systems.",
      titleExp: "Education & Experience",
      subEdu: "Education",
      subExp: "Experience",
      titlePubs: "Selected Publications",
      filterAll: "All",
      filterJournal: "Journal",
      filterConference: "Conference",
      filterPreprint: "Preprint",
      paper: "Paper",
      code: "Code",
      hideBibtex: "Hide BibTeX",
      copyBibtex: "Copy BibTeX",
      titleProjects: "Research & Engineering Projects",
      titleTools: "Developer Tools & Lab Builds",
      titleSkills: "Technical Stack",
      titleAwards: "Awards & Patents",
      titleContact: "Let's connect.",
      contactSub: "Always happy to discuss research collaborations, systems engineering, or interesting ideas.",
      clickToCopy: "Click to copy",
      metaAffiliation: "Affiliation",
      metaRole: "Focus",
      metaEmail: "Email",
      draftNote: "Preview mode: sample entries shown outside basic profile (edit js/data.js).",
    },
  };

  var ICON_SUN =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  var ICON_MOON =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  var ICON_ARROW_UP_RIGHT =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>';
  var ICON_COPY =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
  var ICON_TERM =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>';

  function w(key) {
    var lang = bridge.getLang();
    var dict = WEB_COPY[lang] || WEB_COPY.ko;
    return dict[key] != null ? dict[key] : WEB_SHARED[key] != null ? WEB_SHARED[key] : key;
  }

  function isElementVisibleInViewport(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    var vh = window.innerHeight || 900;
    var vw = window.innerWidth || 1440;
    return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  }

  function getLatestVisible(selector, root) {
    var scope = root || document;
    var list = scope.querySelectorAll(selector);
    for (var i = list.length - 1; i >= 0; i--) {
      if (isElementVisibleInViewport(list[i])) return list[i];
    }
    return null;
  }

  /* ========================================================================
     Render Apple-Style Web Portfolio HTML
     ======================================================================== */

  function renderWebLink(url, label, extraClass) {
    var esc = bridge.esc;
    var cls = "web-link-pill" + (extraClass ? " " + extraClass : "");
    if (!url || url === "#") {
      return (
        '<button type="button" class="' +
        cls +
        '" data-web-action="dummy-link">' +
        esc(label) +
        "</button>"
      );
    }
    return (
      '<a class="' +
      cls +
      '" href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(label) +
      ICON_ARROW_UP_RIGHT +
      "</a>"
    );
  }

  function buildNavHtml() {
    var esc = bridge.esc;
    var t = bridge.t;
    var lang = bridge.getLang();
    var theme = bridge.getTheme();

    var linksHtml = NAV_LINKS.map(function (item) {
      var active = webState.activeSection === item.id;
      return (
        '<a href="#' +
        item.id +
        '" class="web-nav-link' +
        (active ? " is-active" : "") +
        '" data-web-nav="' +
        item.id +
        '" data-morph-key="nav-' +
        item.morphKey +
        '">' +
        esc(t(item.label)) +
        "</a>"
      );
    }).join("");

    return (
      '<header class="web-nav" data-morph-key="nav-surface">' +
      '<div class="web-nav-inner">' +
      '<a href="#web-hero" class="web-brand" data-web-nav="web-hero" data-morph-key="brand">' +
      '<span class="web-brand-dot" aria-hidden="true"></span>' +
      '<span class="web-brand-text">~/moon</span>' +
      "</a>" +
      '<nav class="web-nav-links" aria-label="Primary">' +
      linksHtml +
      "</nav>" +
      '<div class="web-nav-controls">' +
      '<button type="button" class="web-icon-btn web-lang-btn" data-web-action="toggle-lang" data-morph-key="lang" title="' +
      esc(w("langTitle")) +
      '">' +
      (lang === "ko" ? "EN" : "KR") +
      "</button>" +
      '<button type="button" class="web-icon-btn web-theme-btn" data-web-action="toggle-theme" data-morph-key="theme" aria-label="' +
      esc(theme === "dark" ? w("themeToLight") : w("themeToDark")) +
      '" title="' +
      esc(theme === "dark" ? w("themeToLight") : w("themeToDark")) +
      '">' +
      (theme === "dark" ? ICON_SUN : ICON_MOON) +
      "</button>" +
      '<button type="button" class="web-term-pill" data-web-action="to-terminal" data-morph-key="terminal-pill" title="' +
      esc(w("terminalTitle")) +
      '">' +
      ICON_TERM +
      "<span>" +
      esc(w("terminalBtn")) +
      "</span>" +
      "</button>" +
      "</div>" +
      "</div>" +
      "</header>"
    );
  }

  function buildHeroHtml() {
    var data = bridge.data;
    var p = data.profile;
    var esc = bridge.esc;
    var t = bridge.t;
    var lang = bridge.getLang();
    var ghUrl = (p.links && p.links.github) || "";
    var cv = p.cv || {};

    var cvBtn = cv.url
      ? '<a class="web-btn web-btn-ghost" href="' +
        esc(cv.url) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(w("openCv")) +
        ICON_ARROW_UP_RIGHT +
        "</a>"
      : '<button type="button" class="web-btn web-btn-ghost" data-web-action="cv-pending">' +
        esc(w("cvPending")) +
        "</button>";

    return (
      '<section class="web-hero" id="web-hero">' +
      '<div class="web-container web-hero-grid">' +
      '<div class="web-hero-copy">' +
      '<div class="web-eyebrow-pill web-stagger">' +
      '<span class="web-eyebrow-dot" aria-hidden="true"></span>' +
      "<span>" +
      esc(t(p.affiliation)) +
      "</span>" +
      "</div>" +
      '<h1 class="web-hero-name" data-morph-key="hero-name">' +
      esc(t(p.name)) +
      "</h1>" +
      '<div class="web-hero-subrow web-stagger">' +
      '<span class="web-hero-alt">' +
      esc(lang === "ko" ? p.name.en : p.name.ko) +
      "</span>" +
      '<span class="web-sep" aria-hidden="true">·</span>' +
      '<span class="web-hero-role">' +
      esc(t(p.role)) +
      "</span>" +
      "</div>" +
      '<p class="web-hero-tagline" data-morph-key="hero-bio">' +
      esc(t(p.tagline)) +
      "</p>" +
      '<div class="web-hero-actions web-stagger">' +
      '<button type="button" class="web-btn web-btn-primary" data-web-action="copy-email">' +
      ICON_COPY +
      "<span>" +
      esc(w("copyEmail")) +
      "</span>" +
      "</button>" +
      (ghUrl
        ? '<a class="web-btn web-btn-secondary" href="' +
          esc(ghUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(w("openGithub")) +
          ICON_ARROW_UP_RIGHT +
          "</a>"
        : "") +
      cvBtn +
      "</div>" +
      "</div>" +
      '<div class="web-hero-visual" data-morph-key="hero-visual">' +
      '<div class="web-ascii-frame">' +
      '<div class="ascii-stage web-ascii-stage">' +
      '<pre class="ascii-hero web-ascii-hero" data-ascii-live="1" aria-label="High-density 3D humanoid, neural network, and AI data center ASCII art"></pre>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildAboutHtml() {
    var data = bridge.data;
    var p = data.profile;
    var esc = bridge.esc;
    var t = bridge.t;
    var lang = bridge.getLang();
    var paragraphs = (p.aboutParagraphs && p.aboutParagraphs[lang]) || [];
    var ghUrl = (p.links && p.links.github) || "";

    return (
      '<section class="web-section web-section-alt" id="web-about">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowAbout")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleAbout")) +
      "</h2>" +
      "</div>" +
      '<div class="web-about-grid">' +
      '<div class="web-about-prose">' +
      paragraphs
        .map(function (para) {
          return '<p class="web-para">' + esc(para) + "</p>";
        })
        .join("") +
      "</div>" +
      '<dl class="web-meta-card">' +
      '<div class="web-meta-row"><dt>' +
      esc(w("metaAffiliation")) +
      "</dt><dd>" +
      esc(t(p.affiliation)) +
      "</dd></div>" +
      '<div class="web-meta-row"><dt>' +
      esc(w("metaRole")) +
      "</dt><dd>" +
      esc(t(p.role)) +
      "</dd></div>" +
      '<div class="web-meta-row"><dt>' +
      esc(w("metaEmail")) +
      '</dt><dd><button type="button" class="web-inline-copy" data-web-action="copy-email">' +
      esc(p.email) +
      "</button></dd></div>" +
      (ghUrl
        ? '<div class="web-meta-row"><dt>' +
          esc(w("metaGithub")) +
          '</dt><dd><a class="web-inline-link" href="' +
          esc(ghUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(ghUrl.replace(/^https?:\/\//, "")) +
          "</a></dd></div>"
        : "") +
      "</dl>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildExperienceHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;
    var lang = bridge.getLang();

    var eduItems = (data.education || [])
      .map(function (item) {
        return (
          '<article class="web-tl-item">' +
          '<div class="web-tl-period">' +
          esc(item.period) +
          "</div>" +
          '<div class="web-tl-body">' +
          '<h4 class="web-tl-title">' +
          esc(t(item.institution)) +
          "</h4>" +
          '<div class="web-tl-role">' +
          esc(t(item.degree)) +
          "</div>" +
          (item.details
            ? '<p class="web-tl-desc">' + esc(t(item.details)) + "</p>"
            : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var expItems = (data.experience || [])
      .map(function (item) {
        var bullets = (item.highlights && item.highlights[lang]) || [];
        return (
          '<article class="web-tl-item">' +
          '<div class="web-tl-period">' +
          esc(item.period) +
          "</div>" +
          '<div class="web-tl-body">' +
          '<h4 class="web-tl-title">' +
          esc(t(item.organization)) +
          "</h4>" +
          '<div class="web-tl-role is-accent">' +
          esc(t(item.role)) +
          "</div>" +
          (bullets.length
            ? '<ul class="web-tl-list">' +
              bullets
                .map(function (b) {
                  return "<li>" + esc(b) + "</li>";
                })
                .join("") +
              "</ul>"
            : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="web-section" id="web-experience">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowExp")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleExp")) +
      "</h2>" +
      "</div>" +
      '<div class="web-exp-columns">' +
      '<div class="web-exp-col">' +
      '<h3 class="web-col-label">' +
      esc(w("subEdu")) +
      "</h3>" +
      '<div class="web-timeline">' +
      eduItems +
      "</div>" +
      "</div>" +
      '<div class="web-exp-col">' +
      '<h3 class="web-col-label">' +
      esc(w("subExp")) +
      "</h3>" +
      '<div class="web-timeline">' +
      expItems +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function formatWebAuthors(authors, highlight) {
    var esc = bridge.esc;
    return (authors || [])
      .map(function (author) {
        var safe = esc(author);
        if (highlight && author.indexOf(highlight) !== -1) {
          return '<strong class="web-author-me">' + safe + "</strong>";
        }
        return safe;
      })
      .join(", ");
  }

  function buildPublicationsInnerHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;
    var pubs = data.publications || [];
    var filter = webState.pubFilter;

    var counts = { all: pubs.length, journal: 0, conference: 0, preprint: 0 };
    for (var i = 0; i < pubs.length; i++) {
      if (counts[pubs[i].type] != null) counts[pubs[i].type]++;
    }

    var filterKeys = ["all", "journal", "conference"];
    if (counts.preprint > 0) filterKeys.push("preprint");
    var labelMap = {
      all: w("filterAll"),
      journal: w("filterJournal"),
      conference: w("filterConference"),
      preprint: w("filterPreprint"),
    };

    var segHtml = filterKeys
      .map(function (key) {
        var active = filter === key;
        return (
          '<button type="button" class="web-seg-btn' +
          (active ? " is-active" : "") +
          '" data-web-pub-filter="' +
          key +
          '">' +
          esc(labelMap[key]) +
          ' <span class="web-seg-count">' +
          counts[key] +
          "</span></button>"
        );
      })
      .join("");

    var filtered = pubs.filter(function (pub) {
      return filter === "all" || pub.type === filter;
    });

    var cardsHtml = filtered
      .map(function (pub) {
        var isBibOpen = !!webState.openBib[pub.id];
        var badges = (pub.badges || [])
          .map(function (b) {
            return '<span class="web-badge">' + esc(b) + "</span>";
          })
          .join("");

        var actions = [];
        if (pub.links && pub.links.paper) actions.push(renderWebLink(pub.links.paper, w("paper")));
        if (pub.links && pub.links.code) actions.push(renderWebLink(pub.links.code, w("code")));
        if (pub.links && pub.links.doi) actions.push(renderWebLink(pub.links.doi, w("doi")));
        if (pub.bibtex) {
          actions.push(
            '<button type="button" class="web-link-pill' +
              (isBibOpen ? " is-active" : "") +
              '" data-web-action="toggle-bibtex" data-pub-id="' +
              esc(pub.id) +
              '">' +
              esc(isBibOpen ? w("hideBibtex") : w("bibtex")) +
              "</button>"
          );
        }

        return (
          '<article class="web-pub-card">' +
          '<div class="web-pub-top">' +
          '<span class="web-pub-year">' +
          esc(pub.year) +
          "</span>" +
          '<div class="web-badges">' +
          badges +
          "</div>" +
          "</div>" +
          '<h3 class="web-pub-title">' +
          esc(t(pub.title)) +
          "</h3>" +
          '<div class="web-pub-authors">' +
          formatWebAuthors(pub.authors, pub.highlightAuthor) +
          "</div>" +
          '<div class="web-pub-venue">' +
          esc(t(pub.venue)) +
          "</div>" +
          (pub.summary
            ? '<p class="web-pub-summary">' + esc(t(pub.summary)) + "</p>"
            : "") +
          (actions.length
            ? '<div class="web-card-actions">' + actions.join("") + "</div>"
            : "") +
          (pub.bibtex && isBibOpen
            ? '<div class="web-bibtex-box">' +
              '<pre class="web-bibtex-pre">' +
              esc(pub.bibtex) +
              "</pre>" +
              '<button type="button" class="web-link-pill is-accent" data-web-action="copy-bibtex" data-pub-id="' +
              esc(pub.id) +
              '">' +
              ICON_COPY +
              "<span>" +
              esc(w("copyBibtex")) +
              "</span></button>" +
              "</div>"
            : "") +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="web-sec-head web-sec-head-split">' +
      "<div>" +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowPubs")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titlePubs")) +
      "</h2>" +
      "</div>" +
      '<div class="web-segmented" role="tablist">' +
      segHtml +
      "</div>" +
      "</div>" +
      '<div class="web-pub-list">' +
      cardsHtml +
      "</div>"
    );
  }

  function buildPublicationsHtml() {
    return (
      '<section class="web-section web-section-alt" id="web-publications">' +
      '<div class="web-container web-reveal" id="web-pub-container">' +
      buildPublicationsInnerHtml() +
      "</div>" +
      "</section>"
    );
  }

  function buildProjectsHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;

    var cards = (data.projects || [])
      .map(function (proj) {
        var tags = (proj.tags || [])
          .map(function (tag) {
            return '<span class="web-tag">' + esc(tag) + "</span>";
          })
          .join("");
        var links = [];
        if (proj.links && proj.links.github) links.push(renderWebLink(proj.links.github, "GitHub"));
        if (proj.links && proj.links.demo) links.push(renderWebLink(proj.links.demo, "Demo"));

        return (
          '<article class="web-bento-card">' +
          '<div class="web-card-kicker">' +
          '<span class="web-kicker-cat">' +
          esc(t(proj.category)) +
          "</span>" +
          '<span class="web-kicker-period">' +
          esc(proj.period) +
          "</span>" +
          "</div>" +
          '<h3 class="web-card-title">' +
          esc(t(proj.title)) +
          "</h3>" +
          '<div class="web-card-role">' +
          esc(t(proj.role)) +
          "</div>" +
          '<p class="web-card-desc">' +
          esc(t(proj.description)) +
          "</p>" +
          (proj.metrics
            ? '<div class="web-metric-pill">' + esc(t(proj.metrics)) + "</div>"
            : "") +
          '<div class="web-card-footer">' +
          '<div class="web-tags">' +
          tags +
          "</div>" +
          (links.length ? '<div class="web-card-actions">' + links.join("") + "</div>" : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="web-section" id="web-projects">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowProjects")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleProjects")) +
      "</h2>" +
      "</div>" +
      '<div class="web-grid-2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildToolsHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;

    var cards = (data.sideProjects || [])
      .map(function (item) {
        var tags = (item.tags || [])
          .map(function (tag) {
            return '<span class="web-tag">' + esc(tag) + "</span>";
          })
          .join("");
        var links = [];
        if (item.links && item.links.github) links.push(renderWebLink(item.links.github, "GitHub"));
        if (item.links && item.links.demo) links.push(renderWebLink(item.links.demo, "Demo"));

        return (
          '<article class="web-tool-card">' +
          '<div class="web-card-kicker">' +
          '<span class="web-kicker-cat">' +
          esc(t(item.kind)) +
          "</span>" +
          (item.status
            ? '<span class="web-status-pill"><span class="web-status-dot" aria-hidden="true"></span>' +
              esc(t(item.status)) +
              "</span>"
            : "") +
          "</div>" +
          '<h3 class="web-card-title is-compact">' +
          esc(t(item.title)) +
          "</h3>" +
          '<p class="web-card-desc">' +
          esc(t(item.description)) +
          "</p>" +
          '<div class="web-card-footer">' +
          '<div class="web-tags">' +
          tags +
          "</div>" +
          (links.length ? '<div class="web-card-actions">' + links.join("") + "</div>" : "") +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="web-section web-section-alt" id="web-tools">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowTools")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleTools")) +
      "</h2>" +
      "</div>" +
      '<div class="web-grid-2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildSkillsHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;

    var groups = (data.skills || [])
      .map(function (group) {
        var chips = (group.items || [])
          .map(function (skill) {
            var label = typeof skill === "string" ? skill : skill.name;
            return (
              '<div class="web-skill-chip">' +
              bridge.renderSkillIcon(skill) +
              "<span>" +
              esc(label) +
              "</span></div>"
            );
          })
          .join("");
        return (
          '<div class="web-skill-card">' +
          '<h3 class="web-skill-cat">' +
          esc(t(group.category)) +
          "</h3>" +
          '<div class="web-skill-chips">' +
          chips +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="web-section" id="web-skills">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowSkills")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleSkills")) +
      "</h2>" +
      "</div>" +
      '<div class="web-skills-grid">' +
      groups +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildAwardsHtml() {
    var data = bridge.data;
    var esc = bridge.esc;
    var t = bridge.t;

    var rows = (data.awards || [])
      .map(function (item) {
        return (
          '<div class="web-award-row">' +
          '<span class="web-award-year">' +
          esc(item.year) +
          "</span>" +
          '<span class="web-award-type">' +
          esc(t(item.type)) +
          "</span>" +
          '<div class="web-award-info">' +
          '<div class="web-award-title">' +
          esc(t(item.title)) +
          "</div>" +
          '<div class="web-award-issuer">' +
          esc(t(item.issuer)) +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="web-section web-section-alt" id="web-awards">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-sec-head">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowAwards")) +
      "</span>" +
      '<h2 class="web-sec-title">' +
      esc(w("titleAwards")) +
      "</h2>" +
      "</div>" +
      '<div class="web-award-list">' +
      rows +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildContactAndFooterHtml() {
    var data = bridge.data;
    var p = data.profile;
    var esc = bridge.esc;
    var t = bridge.t;
    var ghUrl = (p.links && p.links.github) || "";
    var extraLinks = [];
    if (ghUrl) extraLinks.push({ label: "GitHub", url: ghUrl });
    if (p.links && p.links.scholar) extraLinks.push({ label: "Google Scholar", url: p.links.scholar });
    if (p.links && p.links.linkedin) extraLinks.push({ label: "LinkedIn", url: p.links.linkedin });
    if (p.links && p.links.blog) extraLinks.push({ label: "Blog", url: p.links.blog });

    var socialsHtml = extraLinks
      .map(function (l) {
        return (
          '<a class="web-btn web-btn-secondary" href="' +
          esc(l.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(l.label) +
          ICON_ARROW_UP_RIGHT +
          "</a>"
        );
      })
      .join("");

    return (
      '<section class="web-section web-contact-section" id="web-contact">' +
      '<div class="web-container web-reveal">' +
      '<div class="web-contact-box">' +
      '<span class="web-eyebrow">' +
      esc(w("eyebrowContact")) +
      "</span>" +
      '<h2 class="web-contact-title">' +
      esc(w("titleContact")) +
      "</h2>" +
      '<p class="web-contact-sub">' +
      esc(w("contactSub")) +
      "</p>" +
      '<div class="web-contact-actions">' +
      '<button type="button" class="web-btn web-btn-primary web-btn-lg" data-web-action="copy-email">' +
      ICON_COPY +
      "<span>" +
      esc(p.email) +
      "</span>" +
      '<span class="web-btn-hint">' +
      esc(w("clickToCopy")) +
      "</span>" +
      "</button>" +
      socialsHtml +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>" +
      '<footer class="web-footer">' +
      '<div class="web-container web-footer-inner">' +
      '<div class="web-footer-copy">' +
      "<span>© " +
      CURRENT_YEAR +
      " " +
      esc(t(p.name)) +
      "</span>" +
      (data.showDraftNotice
        ? '<span class="web-footer-draft">' + esc(w("draftNote")) + "</span>"
        : "") +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  function cacheWebDom() {
    if (!webRoot) return;
    wDom.langBtn = webRoot.querySelector(".web-lang-btn");
    wDom.themeBtn = webRoot.querySelector(".web-theme-btn");
    wDom.navLinks = webRoot.querySelectorAll(".web-nav-link[data-web-nav]");
    wDom.pubBox = document.getElementById("web-pub-container");
  }

  function renderFullWeb() {
    if (!webRoot) return;
    webRoot.innerHTML =
      buildNavHtml() +
      '<main class="web-main">' +
      buildHeroHtml() +
      buildAboutHtml() +
      buildExperienceHtml() +
      buildPublicationsHtml() +
      buildProjectsHtml() +
      buildToolsHtml() +
      buildSkillsHtml() +
      buildAwardsHtml() +
      buildContactAndFooterHtml() +
      "</main>";
    isMounted = true;
    isLangDirty = false;
    cacheWebDom();
    setupObservers();
  }

  function syncNavControls() {
    if (!isMounted || !webRoot) return;
    var lang = bridge.getLang();
    var theme = bridge.getTheme();
    if (wDom.langBtn) {
      wDom.langBtn.textContent = lang === "ko" ? "EN" : "KR";
      wDom.langBtn.title = w("langTitle");
    }
    if (wDom.themeBtn) {
      wDom.themeBtn.innerHTML = theme === "dark" ? ICON_SUN : ICON_MOON;
      var label = theme === "dark" ? w("themeToLight") : w("themeToDark");
      wDom.themeBtn.setAttribute("aria-label", label);
      wDom.themeBtn.title = label;
    }
  }

  /* ========================================================================
     Scroll Spy & Apple-Style Reveal Observer
     ======================================================================== */

  function teardownObservers() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
  }

  function setupObservers() {
    teardownObservers();
    if (!webRoot) return;

    var reveals = webRoot.querySelectorAll(".web-reveal:not(.is-visible)");
    if (typeof IntersectionObserver === "function") {
      if (reveals.length) {
        revealObserver = new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].isIntersecting) {
                entries[i].target.classList.add("is-visible");
                revealObserver.unobserve(entries[i].target);
              }
            }
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
        );
        for (var r = 0; r < reveals.length; r++) {
          revealObserver.observe(reveals[r]);
        }
      }

      var sections = webRoot.querySelectorAll("section[id]");
      scrollSpyObserver = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            if (entries[j].isIntersecting) {
              setActiveNav(entries[j].target.id);
            }
          }
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
      );
      for (var s = 0; s < sections.length; s++) {
        scrollSpyObserver.observe(sections[s]);
      }
    } else {
      for (var k = 0; k < reveals.length; k++) {
        reveals[k].classList.add("is-visible");
      }
    }
  }

  function setActiveNav(sectionId) {
    if (webState.activeSection === sectionId) return;
    webState.activeSection = sectionId;
    var links = wDom.navLinks;
    if (!links) return;
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("is-active", links[i].getAttribute("data-web-nav") === sectionId);
    }
  }

  /* ========================================================================
     Keynote / PowerPoint Morph Orchestrator
     1) Native View Transitions API (GPU cross-element morph)
     2) Lightweight FLIP fallback for browsers without startViewTransition
     ======================================================================== */

  function collectTerminalAnchors() {
    var map = {};
    if (!termLayout) return map;

    var rail = termLayout.querySelector(".term-rail");
    if (isElementVisibleInViewport(rail)) map["nav-surface"] = rail;

    var brand = termLayout.querySelector(".rail-brand");
    if (isElementVisibleInViewport(brand)) map["brand"] = brand;

    var langBtn = document.getElementById("lang-toggle");
    if (isElementVisibleInViewport(langBtn)) map["lang"] = langBtn;

    var themeBtn = document.getElementById("theme-toggle");
    if (isElementVisibleInViewport(themeBtn)) map["theme"] = themeBtn;

    var guiBtn = termLayout.querySelector('.rail-utils [data-cmd="gui"]');
    if (isElementVisibleInViewport(guiBtn)) map["terminal-pill"] = guiBtn;

    var railNavMap = {
      about: "about",
      experience: "exp",
      publications: "papers",
      projects: "projects",
      tools: "tools",
      skills: "skills",
      awards: "awards",
      contact: "contact",
    };
    var railBtns = termLayout.querySelectorAll("#rail-nav .rail-btn[data-rail-id]");
    for (var i = 0; i < railBtns.length; i++) {
      var rid = railBtns[i].getAttribute("data-rail-id");
      if (railNavMap[rid] && isElementVisibleInViewport(railBtns[i])) {
        map["nav-" + railNavMap[rid]] = railBtns[i];
      }
    }

    var heroVisual = getLatestVisible(".hero-visual", termLayout);
    if (heroVisual) map["hero-visual"] = heroVisual;

    var heroName = getLatestVisible(".hero-name", termLayout);
    if (heroName) map["hero-name"] = heroName;

    var heroBio = getLatestVisible(".hero-bio", termLayout);
    if (heroBio) map["hero-bio"] = heroBio;

    return map;
  }

  function collectWebAnchors() {
    var map = {};
    if (!webRoot) return map;
    var els = webRoot.querySelectorAll("[data-morph-key]");
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute("data-morph-key");
      if (key && !map[key] && isElementVisibleInViewport(els[i])) {
        map[key] = els[i];
      }
    }
    return map;
  }

  function applyMorphNames(anchorMap, allowedKeys) {
    var applied = [];
    var keys = Object.keys(anchorMap);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (allowedKeys && !allowedKeys[k]) continue;
      var el = anchorMap[k];
      if (el) {
        el.style.viewTransitionName = "morph-" + k;
        applied.push(el);
      }
    }
    return applied;
  }

  function clearMorphNames(elements) {
    for (var i = 0; i < elements.length; i++) {
      if (elements[i]) elements[i].style.viewTransitionName = "";
    }
  }

  function runFlipFallback(beforeMap, switchDom, collectAfterMap, onDone) {
    var beforeRects = {};
    var keys = Object.keys(beforeMap);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var r = beforeMap[k].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) beforeRects[k] = r;
    }

    switchDom();

    var afterMap = collectAfterMap();
    var animated = [];

    for (var j = 0; j < keys.length; j++) {
      var key = keys[j];
      var first = beforeRects[key];
      var target = afterMap[key];
      if (!first || !target) continue;
      var last = target.getBoundingClientRect();
      if (last.width <= 0 || last.height <= 0) continue;

      var dx = first.left - last.left;
      var dy = first.top - last.top;
      var sx = Math.max(0.35, Math.min(2.6, first.width / last.width));
      var sy = Math.max(0.35, Math.min(2.6, first.height / last.height));
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.02 && Math.abs(sy - 1) < 0.02) {
        continue;
      }

      target.style.transformOrigin = "top left";
      target.style.transition = "none";
      target.style.transform =
        "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0) scale(" + sx.toFixed(3) + ", " + sy.toFixed(3) + ")";
      target.style.willChange = "transform";
      animated.push(target);
    }

    if (!animated.length) {
      onDone();
      return;
    }

    // Force layout flush
    void document.body.offsetHeight;

    window.requestAnimationFrame(function () {
      for (var m = 0; m < animated.length; m++) {
        animated[m].style.transition = "transform 1050ms cubic-bezier(0.36, 0.08, 0.16, 1)";
        animated[m].style.transform = "none";
      }
      window.setTimeout(function () {
        for (var c = 0; c < animated.length; c++) {
          animated[c].style.transition = "";
          animated[c].style.transform = "";
          animated[c].style.transformOrigin = "";
          animated[c].style.willChange = "";
        }
        onDone();
      }, 1090);
    });
  }

  function switchMode(targetMode, options) {
    var opts = options || {};
    var currentMode = document.documentElement.getAttribute("data-mode") || "terminal";
    if ((currentMode === targetMode && (targetMode !== "web" || isMounted)) || isMorphing) return;

    var instant =
      !!opts.instant ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    var toWeb = targetMode === "web";

    var performDomSwap = function () {
      if (toWeb) {
        var webCss = document.getElementById("web-mode-css");
        if (webCss && webCss.media !== "all") webCss.media = "all";
        if (!isMounted || isLangDirty) renderFullWeb();
        else {
          syncNavControls();
          setupObservers();
        }
        termLayout.hidden = true;
        webRoot.hidden = false;
        document.documentElement.setAttribute("data-mode", "web");
        try {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        } catch (e) {
          window.scrollTo(0, 0);
        }
        setActiveNav("web-hero");
        webRoot.classList.add("is-entering");
        bridge.restartAscii();
      } else {
        teardownObservers();
        webRoot.hidden = true;
        webRoot.classList.remove("is-entering");
        termLayout.hidden = false;
        document.documentElement.setAttribute("data-mode", "terminal");
        if (bridge.syncTerminalIfDirty) bridge.syncTerminalIfDirty();
        try {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        } catch (e) {
          window.scrollTo(0, 0);
        }
        bridge.restartAscii();
      }
    };

    var finishSwap = function () {
      isMorphing = false;
      if (toWeb) {
        window.setTimeout(function () {
          if (webRoot) webRoot.classList.remove("is-entering");
        }, 1250);
        try {
          if (window.location.hash !== "#web") {
            history.replaceState(null, "", "#web");
          }
        } catch (e) {}
      } else {
        try {
          if (window.location.hash === "#web") {
            history.replaceState(null, "", window.location.pathname + window.location.search);
          }
        } catch (e) {}
        bridge.focusTerminal();
      }
    };

    if (instant) {
      performDomSwap();
      finishSwap();
      return;
    }

    isMorphing = true;

    var beforeMap = toWeb ? collectTerminalAnchors() : collectWebAnchors();

    if (typeof document.startViewTransition === "function") {
      var taggedBefore = applyMorphNames(beforeMap, null);
      var taggedAfter = [];

      var transition;
      try {
        transition = document.startViewTransition(function () {
          clearMorphNames(taggedBefore);
          performDomSwap();
          var afterMap = toWeb ? collectWebAnchors() : collectTerminalAnchors();
          // Only keep matched keys so unmatched elements crossfade cleanly with root
          var allowed = {};
          var bKeys = Object.keys(beforeMap);
          for (var i = 0; i < bKeys.length; i++) {
            if (afterMap[bKeys[i]]) allowed[bKeys[i]] = true;
          }
          taggedAfter = applyMorphNames(afterMap, allowed);
        });
      } catch (err) {
        clearMorphNames(taggedBefore);
        clearMorphNames(taggedAfter);
        performDomSwap();
        finishSwap();
        return;
      }

      transition.finished.then(
        function () {
          clearMorphNames(taggedBefore);
          clearMorphNames(taggedAfter);
          finishSwap();
        },
        function () {
          clearMorphNames(taggedBefore);
          clearMorphNames(taggedAfter);
          finishSwap();
        }
      );
    } else {
      runFlipFallback(
        beforeMap,
        performDomSwap,
        function () {
          return toWeb ? collectWebAnchors() : collectTerminalAnchors();
        },
        finishSwap
      );
    }
  }

  /* ========================================================================
     Web Mode Event Delegation
     ======================================================================== */

  function bindWebEvents() {
    if (!webRoot) return;

    webRoot.addEventListener("click", function (e) {
      var navLink = e.target.closest("[data-web-nav]");
      if (navLink) {
        e.preventDefault();
        var targetId = navLink.getAttribute("data-web-nav");
        var targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      var filterBtn = e.target.closest("[data-web-pub-filter]");
      if (filterBtn) {
        webState.pubFilter = filterBtn.getAttribute("data-web-pub-filter") || "all";
        if (wDom.pubBox) wDom.pubBox.innerHTML = buildPublicationsInnerHtml();
        return;
      }

      var actionBtn = e.target.closest("[data-web-action]");
      if (!actionBtn) return;

      var action = actionBtn.getAttribute("data-web-action");
      if (action === "to-terminal") {
        switchMode("terminal");
      } else if (action === "toggle-theme") {
        var cur = bridge.getTheme();
        bridge.setTheme(cur === "dark" ? "light" : "dark");
      } else if (action === "toggle-lang") {
        var curLang = bridge.getLang();
        bridge.setLanguage(curLang === "ko" ? "en" : "ko");
      } else if (action === "copy-email") {
        bridge.copyEmail();
      } else if (action === "cv-pending") {
        bridge.showCvPending();
      } else if (action === "dummy-link") {
        bridge.showDummyLink();
      } else if (action === "toggle-bibtex") {
        var pid = actionBtn.getAttribute("data-pub-id");
        if (pid) {
          webState.openBib[pid] = !webState.openBib[pid];
          if (wDom.pubBox) wDom.pubBox.innerHTML = buildPublicationsInnerHtml();
        }
      } else if (action === "copy-bibtex") {
        var cpid = actionBtn.getAttribute("data-pub-id");
        if (cpid) bridge.copyBibtex(cpid);
      }
    });

    // Image load fallback for skill logos in web mode
    webRoot.addEventListener(
      "error",
      function (e) {
        var img = e.target;
        if (!img || img.tagName !== "IMG") return;
        var fb = document.createElement("span");
        fb.className = "skill-icon-fallback";
        fb.textContent = img.getAttribute("data-fallback") || "•";
        if (img.parentNode) img.parentNode.replaceChild(fb, img);
      },
      true
    );

    // Quick backtick (`) shortcut to return to terminal from web mode
    document.addEventListener("keydown", function (e) {
      if ((document.documentElement.getAttribute("data-mode") || "terminal") !== "web") return;
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "`" && !e.metaKey && !e.altKey) {
        e.preventDefault();
        switchMode("terminal");
      }
    });
  }

  /* ========================================================================
     Public API
     ======================================================================== */

  window.PortfolioWebView = {
    init: function (appBridge) {
      bridge = appBridge;
      webRoot = document.getElementById("web-root");
      termLayout = document.getElementById("term-layout");
      bindWebEvents();
    },

    enter: function (options) {
      switchMode("web", options);
    },

    exit: function (options) {
      switchMode("terminal", options);
    },

    isActive: function () {
      return (document.documentElement.getAttribute("data-mode") || "terminal") === "web";
    },

    onLanguageChange: function () {
      if (!isMounted) return;
      if (!this.isActive()) {
        isLangDirty = true;
        return;
      }
      renderFullWeb();
      var reveals = webRoot.querySelectorAll(".web-reveal");
      for (var i = 0; i < reveals.length; i++) {
        if (isElementVisibleInViewport(reveals[i])) {
          reveals[i].classList.add("is-visible");
        }
      }
      bridge.restartAscii();
    },

    onThemeChange: function () {
      syncNavControls();
    },
  };
})();
