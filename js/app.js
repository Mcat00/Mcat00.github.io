(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var HR = "────────────────────────────────────────────────────────────────";

  var UI = {
    ko: {
      pageTitle: "sangjun@moon:~ — 문상준",
      placeholder: "명령어 입력 (help, 도움말, 논문, skills...)",
      draftNote: "# draft: 기본 프로필 외 항목은 더미 데이터입니다 (js/data.js에서 교체)",
      clickToCopy: "(click to copy)",
      cvNotLinked: "[미연결 · js/data.js에서 cv.url 설정]",
      cvOpen: "[open cv.pdf]",
      notFound: "zsh: command not found: ",
      didYouMean: "did you mean",
      helpHintPrefix: "type",
      helpHintOr: "or",
      secAbout: "## about",
      secExperience: "## experience",
      secPublications: "## publications",
      secProjects: "## projects",
      secTools: "## tools (side projects & lab)",
      secSkills: "## skills",
      secAwards: "## awards & patents",
      secContact: "## contact",
      secCv: "## cv",
      secHelp: "## help",
      subEducation: "EDUCATION",
      subExperience: "EXPERIENCE",
      contactNote: "이메일을 클릭하면 주소가 클립보드에 바로 복사됩니다.",
      cvPendingNote: "아직 연결된 이력서 PDF가 없습니다. assets/cv.pdf 추가 후 js/data.js의 profile.cv.url에 경로를 설정하세요.",
      toastEmailCopied: "copied: ",
      toastBibtexCopied: "copied: BibTeX",
      toastCvPending: "cv.pdf 미연결 (js/data.js의 profile.cv.url 설정 필요)",
      toastDummyLink: "더미 링크입니다 (js/data.js에서 실제 URL로 교체)",
      langSwitched: "lang -> ko",
      themeSwitched: "theme -> ",
      openingGithub: "opening ",
      filterAll: "all",
      filterJournal: "journal",
      filterConference: "conference",
      filterPreprint: "preprint",
      helpTip: "tip: 'cat 논문', 'ls skills' 같은 Unix 문법과 Tab 자동완성, ↑/↓ 히스토리, Ctrl+L을 지원합니다.",
    },
    en: {
      pageTitle: "sangjun@moon:~ — Sangjun Moon",
      placeholder: "type a command (help, about, papers, skills...)",
      draftNote: "# draft: sample dummy data shown outside basic profile (edit js/data.js)",
      clickToCopy: "(click to copy)",
      cvNotLinked: "[not linked · set cv.url in js/data.js]",
      cvOpen: "[open cv.pdf]",
      notFound: "zsh: command not found: ",
      didYouMean: "did you mean",
      helpHintPrefix: "type",
      helpHintOr: "or",
      secAbout: "## about",
      secExperience: "## experience",
      secPublications: "## publications",
      secProjects: "## projects",
      secTools: "## tools (side projects & lab)",
      secSkills: "## skills",
      secAwards: "## awards & patents",
      secContact: "## contact",
      secCv: "## cv",
      secHelp: "## help",
      subEducation: "EDUCATION",
      subExperience: "EXPERIENCE",
      contactNote: "Click the email address below to copy it directly.",
      cvPendingNote: "No CV PDF linked yet. Add assets/cv.pdf and set profile.cv.url in js/data.js.",
      toastEmailCopied: "copied: ",
      toastBibtexCopied: "copied: BibTeX",
      toastCvPending: "cv.pdf not linked (set profile.cv.url in js/data.js)",
      toastDummyLink: "sample placeholder link (edit in js/data.js)",
      langSwitched: "lang -> en",
      themeSwitched: "theme -> ",
      openingGithub: "opening ",
      filterAll: "all",
      filterJournal: "journal",
      filterConference: "conference",
      filterPreprint: "preprint",
      helpTip: "tip: supports Unix prefixes ('cat papers', 'ls skills'), Tab autocomplete, ↑/↓ history, and Ctrl+L.",
    },
  };

  // Minimal English-only sidebar items
  var RAIL_ITEMS = [
    { id: "welcome", label: "home" },
    { id: "about", label: "about" },
    { id: "experience", label: "exp" },
    { id: "publications", label: "papers" },
    { id: "projects", label: "projects" },
    { id: "tools", label: "tools" },
    { id: "skills", label: "skills" },
    { id: "awards", label: "awards" },
    { id: "contact", label: "contact" },
    { id: "cv", label: "cv" },
    { id: "help", label: "help" },
  ];

  var HELP_ROWS = [
    { cmd: "home", alias: "처음 / 홈", desc: { ko: "시작 화면 (신경망-서비스 배너 & 요약)", en: "Start screen (neural-to-service banner & summary)" } },
    { cmd: "about", alias: "소개", desc: { ko: "프로필 및 자기소개", en: "Profile & biography" } },
    { cmd: "exp", alias: "학력 / 경력", desc: { ko: "학력, 연구실 및 경력 이력", en: "Education & research experience" } },
    { cmd: "papers", alias: "논문", desc: { ko: "논문 목록, 필터 및 BibTeX", en: "Publications, filters & BibTeX" } },
    { cmd: "projects", alias: "프로젝트", desc: { ko: "공식 연구·산학 프로젝트", en: "Formal R&D and team projects" } },
    { cmd: "tools", alias: "제작물", desc: { ko: "개인 GitHub 및 연구실 서버 도구", en: "Side projects & lab server tools" } },
    { cmd: "skills", alias: "기술스택", desc: { ko: "언어·프레임워크·인프라 (로고 포함)", en: "Tech stack with logos" } },
    { cmd: "awards", alias: "수상 / 특허", desc: { ko: "수상 내역 및 특허 출원", en: "Awards, honors & patents" } },
    { cmd: "contact", alias: "연락처", desc: { ko: "이메일 (클릭 즉시 복사) 및 GitHub", en: "Email (click to copy) & GitHub" } },
    { cmd: "cv", alias: "이력서", desc: { ko: "CV / 이력서 PDF", en: "CV / Resume PDF" } },
    { cmd: "all", alias: "전체", desc: { ko: "모든 섹션 한 번에 출력", en: "Print all sections" } },
    { cmd: "clear", alias: "지우기", desc: { ko: "화면 지우기 (Ctrl+L)", en: "Clear screen (Ctrl+L)" } },
    { cmd: "lang", alias: "한글 / 영어", desc: { ko: "언어 전환 (lang ko | en)", en: "Switch language (lang ko | en)" } },
    { cmd: "theme", alias: "다크 / 라이트", desc: { ko: "테마 전환 (theme dark | light)", en: "Switch theme (theme dark | light)" } },
  ];

  var COMMAND_ALIASES = {
    home: "welcome", welcome: "welcome", init: "welcome", neural: "welcome",
    "홈": "welcome", "처음": "welcome", "시작": "welcome",

    about: "about", whoami: "about", profile: "about", info: "about", neofetch: "about",
    "소개": "about", "프로필": "about", "자기소개": "about", "문상준": "about",

    exp: "experience", experience: "experience", edu: "experience", education: "experience",
    career: "experience", history: "experience",
    "학력": "experience", "경력": "experience", "학력경력": "experience", "이력": "experience",

    papers: "publications", paper: "publications", publications: "publications", pub: "publications", pubs: "publications",
    "논문": "publications", "논문목록": "publications",

    projects: "projects", project: "projects", proj: "projects",
    "프로젝트": "projects", "과제": "projects",

    tools: "tools", tool: "tools", side: "tools", "side-projects": "tools",
    sideprojects: "tools", builds: "tools", lab: "tools",
    "제작물": "tools", "도구": "tools", "사이드": "tools", "사이드프로젝트": "tools", "개인프로젝트": "tools",

    skills: "skills", skill: "skills", stack: "skills", tech: "skills",
    "기술": "skills", "기술스택": "skills", "스택": "skills",

    awards: "awards", award: "awards", patents: "awards", patent: "awards", honors: "awards",
    "수상": "awards", "특허": "awards", "자격": "awards", "수상특허": "awards",

    contact: "contact", email: "contact", mail: "contact",
    "연락처": "contact", "이메일": "contact", "메일": "contact",

    cv: "cv", resume: "cv", "이력서": "cv",

    all: "all", portfolio: "all", "전체": "all", "전체보기": "all", "모두": "all",

    help: "help", "?": "help", man: "help", ls: "help",
    "도움말": "help", "명령어": "help", "목록": "help",

    clear: "clear", cls: "clear", "지우기": "clear", "초기화": "clear",
    lang: "lang", "언어": "lang", "한글": "lang_ko", "한국어": "lang_ko", "영어": "lang_en",
    theme: "theme", "테마": "theme", "다크": "theme_dark", "라이트": "theme_light",
    github: "github", "깃허브": "github",
    copy: "copy", "복사": "copy",
    pwd: "pwd", date: "date", uname: "uname", echo: "echo",
  };

  var AUTOCOMPLETE_WORDS = [
    "home", "about", "exp", "experience", "papers", "publications", "projects",
    "tools", "skills", "awards", "contact", "cv", "all", "help", "clear",
    "github", "lang", "theme",
    "소개", "학력", "경력", "논문", "프로젝트", "제작물", "기술스택", "수상",
    "특허", "연락처", "이메일", "이력서", "전체", "도움말", "지우기", "처음",
  ];

  var SKILL_SVGS = {
    sql: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#79c0ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"></path></svg>',
    onnx: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#58a6ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="6" r="2.5"></circle><circle cx="18" cy="18" r="2.5"></circle><path d="M8.3 10.9 15.7 7.1M8.3 13.1l7.4 3.8M18 8.5v7"></path></svg>',
    slurm: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="5" rx="1.5"></rect><rect x="3" y="10" width="18" height="5" rx="1.5"></rect><rect x="3" y="16" width="18" height="5" rx="1.5"></rect><circle cx="7" cy="6.5" r="0.8" fill="#38bdf8"></circle><circle cx="7" cy="12.5" r="0.8" fill="#38bdf8"></circle><circle cx="7" cy="18.5" r="0.8" fill="#38bdf8"></circle></svg>',
    ssh: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#7ee787" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"></rect><path d="m7 9 3 3-3 3M13 15h4"></path></svg>',
  };

  var DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

  var state = {
    lang: getInitialLang(),
    activeSection: "welcome",
    entries: [],
    entrySeq: 0,
    history: [],
    historyIdx: -1,
    draftInput: "",
  };

  var toastTimer = null;

  function getInitialLang() {
    try {
      var saved = localStorage.getItem("portfolio_lang");
      if (saved === "ko" || saved === "en") return saved;
    } catch (e) {}
    return "ko";
  }

  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] != null ? obj[state.lang] : obj.ko || obj.en || "";
  }

  function ui(key) {
    return (UI[state.lang] && UI[state.lang][key]) || key;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMsg);
        },
        function () {
          fallbackCopy(text, successMsg);
        }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Pure Terminal Stdout Renderers
     ======================================================================== */

  function renderEmailInline() {
    var email = data.profile.email;
    return (
      '<button type="button" class="cli-link is-green" data-action="copy-email">' +
      esc(email) +
      '</button> <span class="c-faint">' +
      esc(ui("clickToCopy")) +
      "</span>"
    );
  }

  function renderCliLink(url, label) {
    if (url === "#") {
      return (
        '<button type="button" class="cli-link" data-action="dummy-link">[' +
        esc(label) +
        "]</button>"
      );
    }
    return (
      '<a class="cli-link" href="' +
      esc(url) +
      '" target="_blank" rel="noopener noreferrer">[' +
      esc(label) +
      "]</a>"
    );
  }

  // ANSI-colored ASCII/Unicode art: Artificial Neural Network -> System -> Real Service & People
  function buildHeroAscii() {
    var lines = [
      '<span class="c-faint">   INPUT       HIDDEN       OUTPUT            PIPELINE             SERVICE &amp; PEOPLE</span>',
      '         <span class="c-faint">╭──────</span> <span class="c-blue">(◎)</span> <span class="c-faint">──────╮</span>                                     <span class="c-dim">┌─</span> <span class="c-cyan">service</span> <span class="c-dim">────────┐</span>',
      '    <span class="c-cyan">(●)</span> <span class="c-faint">─┤  ╲           ╱  ├─</span> <span class="c-purple">(◈)</span> <span class="c-faint">─╮</span>                       <span class="c-green">╭───▸</span> <span class="c-dim">│</span> <span class="c-cyan">▸</span> model   <span class="c-green">active</span> <span class="c-dim">│</span>',
      '         <span class="c-faint">│    ╲       ╱    │       │</span>                       <span class="c-green">│</span>     <span class="c-dim">│</span> <span class="c-cyan">▸</span> status  <span class="c-green">200 OK</span> <span class="c-dim">│</span>',
      '         <span class="c-faint">│      ╲   ╱      │       │</span>     <span class="c-green">╔═══════════╗</span>     <span class="c-green">│</span>     <span class="c-dim">└──────────────────┘</span>',
      '    <span class="c-cyan">(●)</span> <span class="c-faint">─┼──────</span> <span class="c-blue">(◎)</span> <span class="c-faint">──────┼─</span> <span class="c-purple">(◈)</span> <span class="c-faint">─┼</span><span class="c-green">═══▸ ║</span>  <span class="c-bright fw-bold">SYSTEM</span>   <span class="c-green">║ ════┤</span>',
      '         <span class="c-faint">│      ╱   ╲      │       │</span>     <span class="c-green">╚═══════════╝</span>     <span class="c-green">│</span>        <span class="c-yellow">○</span>      <span class="c-yellow">○</span>      <span class="c-yellow">○</span>',
      '         <span class="c-faint">│    ╱       ╲    │       │</span>                       <span class="c-green">│</span>      <span class="c-yellow">╭─┴─╮</span>  <span class="c-yellow">╭─┴─╮</span>  <span class="c-yellow">╭─┴─╮</span>',
      '    <span class="c-cyan">(●)</span> <span class="c-faint">─┤  ╱           ╲  ├─</span> <span class="c-purple">(◈)</span> <span class="c-faint">─╯</span>                       <span class="c-green">╰───▸</span>  <span class="c-yellow">│   │</span>  <span class="c-yellow">│   │</span>  <span class="c-yellow">│   │</span>',
      '         <span class="c-faint">╰──────</span> <span class="c-blue">(◎)</span> <span class="c-faint">──────╯</span>                                           <span class="c-dim">people</span>',
    ];
    return '<pre class="ascii-hero">' + lines.join("\n") + "</pre>";
  }

  function buildWelcomeHtml() {
    var p = data.profile;
    var ghUrl = (p.links && p.links.github) || "";
    var cvHtml =
      p.cv && p.cv.url
        ? '<a class="cli-link" href="' +
          esc(p.cv.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(ui("cvOpen")) +
          "</a>"
        : '<button type="button" class="cli-link c-dim" data-action="cv-pending">' +
          esc(ui("cvNotLinked")) +
          "</button>";

    var quickCmds =
      state.lang === "ko"
        ? ["소개", "학력", "논문", "프로젝트", "제작물", "기술스택", "수상", "연락처", "도움말"]
        : ["about", "exp", "papers", "projects", "tools", "skills", "awards", "contact", "help"];

    return (
      '<div class="stdout">' +
      buildHeroAscii() +
      '<div><span class="c-bright fw-bold">' +
      esc(t(p.name)) +
      '</span> <span class="c-dim">(' +
      esc(state.lang === "ko" ? p.name.en : p.name.ko) +
      ")</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="kv-table">' +
      '<span class="kv-key">edu</span><span class="kv-val">' +
      esc(t(p.affiliation)) +
      "</span>" +
      '<span class="kv-key">role</span><span class="kv-val">' +
      esc(t(p.role)) +
      "</span>" +
      '<span class="kv-key">email</span><span class="kv-val">' +
      renderEmailInline() +
      "</span>" +
      (ghUrl
        ? '<span class="kv-key">github</span><span class="kv-val"><a href="' +
          esc(ghUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(ghUrl) +
          "</a></span>"
        : "") +
      '<span class="kv-key">cv</span><span class="kv-val">' +
      cvHtml +
      "</span>" +
      "</div>" +
      '<p class="out-para">' +
      esc(t(p.tagline)) +
      "</p>" +
      '<div class="cli-actions mt-sm">' +
      '<span class="c-dim">cmd:</span>' +
      quickCmds
        .map(function (c) {
          return (
            '<button type="button" class="cli-link" data-cmd="' +
            esc(c) +
            '">' +
            esc(c) +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      (data.showDraftNotice
        ? '<div class="draft-note">' + esc(ui("draftNote")) + "</div>"
        : "") +
      "</div>"
    );
  }

  function buildAboutHtml() {
    var p = data.profile;
    var paragraphs = (p.aboutParagraphs && p.aboutParagraphs[state.lang]) || [];
    var extra = [];
    if (p.links && p.links.github) extra.push(renderCliLink(p.links.github, "github"));
    if (p.links && p.links.scholar) extra.push(renderCliLink(p.links.scholar, "scholar"));
    if (p.links && p.links.linkedin) extra.push(renderCliLink(p.links.linkedin, "linkedin"));
    if (p.links && p.links.blog) extra.push(renderCliLink(p.links.blog, "blog"));

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secAbout")) +
      '</span><span class="c-dim">' +
      esc(t(p.name)) +
      " · " +
      esc(t(p.affiliation)) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<p class="out-para c-bright">' +
      esc(t(p.tagline)) +
      "</p>" +
      paragraphs
        .map(function (para) {
          return '<p class="out-para">' + esc(para) + "</p>";
        })
        .join("") +
      '<div class="cli-actions mt-sm">' +
      renderEmailInline() +
      extra.join("") +
      "</div>" +
      "</div>"
    );
  }

  function buildExperienceHtml() {
    var eduHtml = (data.education || [])
      .map(function (item) {
        return (
          '<div class="tl-row">' +
          '<span class="tl-period">' +
          esc(item.period) +
          "</span>" +
          '<div><div class="c-bright fw-bold">' +
          esc(t(item.institution)) +
          "</div>" +
          '<div>' +
          esc(t(item.degree)) +
          "</div>" +
          (item.details
            ? '<div class="c-dim">└ ' + esc(t(item.details)) + "</div>"
            : "") +
          "</div></div>"
        );
      })
      .join("");

    var expHtml = (data.experience || [])
      .map(function (item) {
        var bullets = (item.highlights && item.highlights[state.lang]) || [];
        return (
          '<div class="tl-row">' +
          '<span class="tl-period">' +
          esc(item.period) +
          "</span>" +
          '<div><div class="c-bright fw-bold">' +
          esc(t(item.organization)) +
          "</div>" +
          '<div class="c-purple">' +
          esc(t(item.role)) +
          "</div>" +
          bullets
            .map(function (b) {
              return '<div class="c-dim">- ' + esc(b) + "</div>";
            })
            .join("") +
          "</div></div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secExperience")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="cli-group-title">' +
      esc(ui("subEducation")) +
      "</div>" +
      '<div class="cli-list">' +
      eduHtml +
      "</div>" +
      '<div class="cli-group-title">' +
      esc(ui("subExperience")) +
      "</div>" +
      '<div class="cli-list">' +
      expHtml +
      "</div>" +
      "</div>"
    );
  }

  function formatAuthors(authors, highlight) {
    return (authors || [])
      .map(function (author) {
        var safe = esc(author);
        if (highlight && author.indexOf(highlight) !== -1) {
          return '<span class="c-green fw-bold">' + safe + "</span>";
        }
        return safe;
      })
      .join(", ");
  }

  function buildPublicationsHtml(entry) {
    var pubs = data.publications || [];
    var filter = (entry.payload && entry.payload.filter) || "all";
    var openBib = (entry.payload && entry.payload.openBib) || {};

    var counts = { all: pubs.length, journal: 0, conference: 0, preprint: 0 };
    for (var i = 0; i < pubs.length; i++) {
      if (counts[pubs[i].type] != null) counts[pubs[i].type]++;
    }

    var filterKeys = ["all", "journal", "conference"];
    if (counts.preprint > 0) filterKeys.push("preprint");
    var labels = {
      all: ui("filterAll"),
      journal: ui("filterJournal"),
      conference: ui("filterConference"),
      preprint: ui("filterPreprint"),
    };

    var filterHtml = filterKeys
      .map(function (key) {
        var active = filter === key;
        return (
          '<button type="button" class="cli-link' +
          (active ? " is-active" : " c-dim") +
          '" data-entry-id="' +
          entry.id +
          '" data-pub-filter="' +
          key +
          '">[' +
          esc(labels[key]) +
          ":" +
          counts[key] +
          "]</button>"
        );
      })
      .join(" ");

    var filtered = pubs.filter(function (pub) {
      return filter === "all" || pub.type === filter;
    });

    var rows = filtered
      .map(function (pub, idx) {
        var isBibOpen = !!openBib[pub.id];
        var badges = (pub.badges || [])
          .map(function (b) {
            return '<span class="c-yellow">[' + esc(b) + "]</span>";
          })
          .join(" ");

        var links = [];
        if (pub.links && pub.links.paper) links.push(renderCliLink(pub.links.paper, "paper"));
        if (pub.links && pub.links.code) links.push(renderCliLink(pub.links.code, "code"));
        if (pub.links && pub.links.doi) links.push(renderCliLink(pub.links.doi, "doi"));
        if (pub.bibtex) {
          links.push(
            '<button type="button" class="cli-link" data-action="toggle-bibtex" data-entry-id="' +
              entry.id +
              '" data-pub-id="' +
              esc(pub.id) +
              '">[' +
              (isBibOpen ? "hide bibtex" : "bibtex") +
              "]</button>"
          );
        }

        return (
          '<div class="cli-item">' +
          '<div><span class="c-dim">[' +
          (idx + 1) +
          ']</span> <span class="c-bright fw-bold">' +
          esc(t(pub.title)) +
          "</span> " +
          badges +
          "</div>" +
          '<div class="cli-sub-line">' +
          formatAuthors(pub.authors, pub.highlightAuthor) +
          "</div>" +
          '<div class="cli-sub-line"><span class="c-purple">' +
          esc(t(pub.venue)) +
          '</span> <span class="c-faint">(' +
          esc(pub.year) +
          ")</span></div>" +
          (pub.summary
            ? '<div class="cli-sub-bright"><span class="c-faint">│</span> ' +
              esc(t(pub.summary)) +
              "</div>"
            : "") +
          (links.length
            ? '<div class="cli-sub-line cli-actions mt-xs">' +
              links.join("") +
              "</div>"
            : "") +
          (pub.bibtex && isBibOpen
            ? '<pre class="bibtex-pre">' +
              esc(pub.bibtex) +
              '\n<button type="button" class="cli-link is-green" data-action="copy-bibtex" data-pub-id="' +
              esc(pub.id) +
              '">[copy bibtex]</button></pre>'
            : "") +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secPublications")) +
      '</span><div class="cli-actions mt-0">' +
      filterHtml +
      "</div></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="cli-list">' +
      rows +
      "</div>" +
      "</div>"
    );
  }

  function buildProjectsHtml() {
    var rows = (data.projects || [])
      .map(function (proj) {
        var tags = (proj.tags || [])
          .map(function (tag) {
            return '<span class="c-dim">#' + esc(tag) + "</span>";
          })
          .join(" ");
        var links = [];
        if (proj.links && proj.links.github) links.push(renderCliLink(proj.links.github, "github"));
        if (proj.links && proj.links.demo) links.push(renderCliLink(proj.links.demo, "demo"));

        return (
          '<div class="cli-item">' +
          '<div><span class="c-green">●</span> <span class="c-bright fw-bold">' +
          esc(t(proj.title)) +
          '</span> <span class="c-yellow">[' +
          esc(t(proj.category)) +
          ']</span> <span class="c-faint">' +
          esc(proj.period) +
          "</span></div>" +
          '<div class="cli-sub-line"><span class="c-purple">' +
          esc(t(proj.role)) +
          "</span></div>" +
          '<div class="cli-sub-bright">' +
          esc(t(proj.description)) +
          "</div>" +
          (proj.metrics
            ? '<div class="cli-sub-line"><span class="c-green">+ ' +
              esc(t(proj.metrics)) +
              "</span></div>"
            : "") +
          '<div class="cli-sub-line cli-actions mt-xs">' +
          tags +
          (links.length ? " " + links.join("") : "") +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secProjects")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="cli-list">' +
      rows +
      "</div>" +
      "</div>"
    );
  }

  function buildToolsHtml() {
    var rows = (data.sideProjects || [])
      .map(function (item) {
        var tags = (item.tags || [])
          .map(function (tag) {
            return '<span class="c-dim">#' + esc(tag) + "</span>";
          })
          .join(" ");
        var links = [];
        if (item.links && item.links.github) links.push(renderCliLink(item.links.github, "github"));
        if (item.links && item.links.demo) links.push(renderCliLink(item.links.demo, "demo"));

        return (
          '<div class="cli-item">' +
          '<div><span class="c-cyan">▸</span> <span class="c-bright fw-bold">' +
          esc(t(item.title)) +
          '</span> <span class="c-yellow">[' +
          esc(t(item.kind)) +
          "]</span>" +
          (item.status
            ? ' <span class="c-green">(' + esc(t(item.status)) + ")</span>"
            : "") +
          "</div>" +
          '<div class="cli-sub-bright">' +
          esc(t(item.description)) +
          "</div>" +
          '<div class="cli-sub-line cli-actions mt-xs">' +
          tags +
          (links.length ? " " + links.join("") : "") +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secTools")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="cli-list">' +
      rows +
      "</div>" +
      "</div>"
    );
  }

  function getSkillFallbackText(name) {
    var clean = String(name || "").replace(/[^A-Za-z0-9+]/g, "");
    return clean.slice(0, 2).toUpperCase() || "•";
  }

  function renderSkillIcon(item) {
    if (typeof item === "string") {
      return '<span class="skill-icon-fallback">' + esc(getSkillFallbackText(item)) + "</span>";
    }
    if (item.svg && SKILL_SVGS[item.svg]) {
      return '<span class="skill-icon-svg" aria-hidden="true">' + SKILL_SVGS[item.svg] + "</span>";
    }
    var url = item.iconUrl || "";
    if (!url && item.devicon) {
      var variant = item.deviconVariant || "original";
      url = DEVICON_BASE + item.devicon + "/" + item.devicon + "-" + variant + ".svg";
    }
    if (url) {
      var cls = "skill-icon-img" + (item.darkInvert ? " dark-invert" : "");
      return (
        '<img class="' +
        cls +
        '" src="' +
        esc(url) +
        '" alt="" width="18" height="18" loading="lazy" decoding="async" data-fallback="' +
        esc(getSkillFallbackText(item.name)) +
        '" />'
      );
    }
    return '<span class="skill-icon-fallback">' + esc(getSkillFallbackText(item.name)) + "</span>";
  }

  function buildSkillsHtml() {
    var groups = (data.skills || [])
      .map(function (group) {
        var items = (group.items || [])
          .map(function (skill) {
            var label = typeof skill === "string" ? skill : skill.name;
            return (
              '<div class="skill-item">' +
              renderSkillIcon(skill) +
              "<span>" +
              esc(label) +
              "</span></div>"
            );
          })
          .join("");
        return (
          '<div class="cli-group-title"># ' +
          esc(t(group.category)) +
          "</div>" +
          '<div class="skill-grid">' +
          items +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secSkills")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      groups +
      "</div>"
    );
  }

  function buildAwardsHtml() {
    var rows = (data.awards || [])
      .map(function (item) {
        return (
          '<div class="award-line">' +
          '<span class="c-dim">' +
          esc(item.year) +
          "</span>" +
          '<span class="c-yellow">[' +
          esc(t(item.type)) +
          "]</span>" +
          '<div><div class="c-bright">' +
          esc(t(item.title)) +
          '</div><div class="c-dim">└ ' +
          esc(t(item.issuer)) +
          "</div></div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secAwards")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="cli-list">' +
      rows +
      "</div>" +
      "</div>"
    );
  }

  function buildContactHtml() {
    var p = data.profile;
    var rows =
      '<span class="kv-key">email</span><span class="kv-val">' +
      renderEmailInline() +
      "</span>";
    if (p.links && p.links.github) {
      rows +=
        '<span class="kv-key">github</span><span class="kv-val"><a href="' +
        esc(p.links.github) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(p.links.github) +
        "</a></span>";
    }
    var opt = ["scholar", "linkedin", "blog"];
    for (var i = 0; i < opt.length; i++) {
      if (p.links && p.links[opt[i]]) {
        rows +=
          '<span class="kv-key">' +
          opt[i] +
          '</span><span class="kv-val"><a href="' +
          esc(p.links[opt[i]]) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(p.links[opt[i]]) +
          "</a></span>";
      }
    }

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secContact")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<p class="out-para-dim mt-0">' +
      esc(ui("contactNote")) +
      "</p>" +
      '<div class="kv-table">' +
      rows +
      "</div>" +
      "</div>"
    );
  }

  function buildCvHtml() {
    var cv = data.profile.cv || {};
    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secCv")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      (cv.url
        ? '<a class="cli-link is-green" href="' +
          esc(cv.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(ui("cvOpen")) +
          (cv.updatedAt ? " (" + esc(cv.updatedAt) + ")" : "") +
          "</a>"
        : '<p class="out-para-dim mt-0">' +
          esc(ui("cvPendingNote")) +
          "</p>") +
      "</div>"
    );
  }

  function buildHelpHtml() {
    var rows = HELP_ROWS.map(function (r) {
      return (
        '<div><button type="button" class="cli-link" data-cmd="' +
        esc(r.cmd) +
        '">' +
        esc(r.cmd) +
        '</button> <span class="c-faint">(' +
        esc(r.alias) +
        ")</span></div>" +
        '<div class="c-dim">' +
        esc(t(r.desc)) +
        "</div>"
      );
    }).join("");

    return (
      '<div class="stdout">' +
      '<div class="sec-head"><span class="sec-title">' +
      esc(ui("secHelp")) +
      "</span></div>" +
      '<div class="hr-line">' +
      HR +
      "</div>" +
      '<div class="help-grid">' +
      rows +
      "</div>" +
      '<p class="out-para-dim mt-sm">' +
      esc(ui("helpTip")) +
      "</p>" +
      "</div>"
    );
  }

  function buildErrorHtml(payload) {
    var sug =
      payload && payload.suggestion
        ? ' — ' +
          esc(ui("didYouMean")) +
          ' <button type="button" class="cli-link is-green" data-cmd="' +
          esc(payload.suggestion) +
          '">\'' +
          esc(payload.suggestion) +
          "'</button>?"
        : "";
    return (
      '<div class="stdout">' +
      '<div class="c-red">' +
      esc(ui("notFound") + (payload ? payload.raw : "")) +
      "</div>" +
      '<div class="c-dim">hint: ' +
      esc(ui("helpHintPrefix")) +
      ' <button type="button" class="cli-link" data-cmd="help">help</button> ' +
      esc(ui("helpHintOr")) +
      ' <button type="button" class="cli-link" data-cmd="도움말">도움말</button>' +
      sug +
      "</div>" +
      "</div>"
    );
  }

  function buildTextHtml(payload) {
    return '<div class="stdout c-dim">' + esc(payload) + "</div>";
  }

  function buildAllHtml(entry) {
    return [
      buildAboutHtml(),
      buildExperienceHtml(),
      buildPublicationsHtml(entry),
      buildProjectsHtml(),
      buildToolsHtml(),
      buildSkillsHtml(),
      buildAwardsHtml(),
      buildContactHtml(),
    ].join('<div class="section-spacer"></div>');
  }

  function buildEntryBody(entry) {
    switch (entry.type) {
      case "welcome":
        return buildWelcomeHtml();
      case "about":
        return buildAboutHtml();
      case "experience":
        return buildExperienceHtml();
      case "publications":
        return buildPublicationsHtml(entry);
      case "projects":
        return buildProjectsHtml();
      case "tools":
        return buildToolsHtml();
      case "skills":
        return buildSkillsHtml();
      case "awards":
        return buildAwardsHtml();
      case "contact":
        return buildContactHtml();
      case "cv":
        return buildCvHtml();
      case "help":
        return buildHelpHtml();
      case "all":
        return buildAllHtml(entry);
      case "error":
        return buildErrorHtml(entry.payload);
      case "text":
        return buildTextHtml(entry.payload);
      default:
        return "";
    }
  }

  function renderEntryElement(entry) {
    var wrapper = document.createElement("div");
    wrapper.className = "entry";
    wrapper.setAttribute("data-entry-id", String(entry.id));

    var html =
      '<div class="cmd-line">' +
      '<span class="prompt"><span class="c-green">sangjun@moon</span><span class="c-dim">:</span><span class="c-cyan">~</span><span class="c-dim">$</span></span>' +
      '<span class="cmd-echo">' +
      esc(entry.rawCmd || "") +
      "</span>" +
      "</div>" +
      buildEntryBody(entry);

    wrapper.innerHTML = html;
    return wrapper;
  }

  function appendEntry(entry, shouldScroll) {
    state.entries.push(entry);
    var out = document.getElementById("term-output");
    var el = renderEntryElement(entry);
    out.appendChild(el);
    if (shouldScroll !== false) {
      var scroller = document.getElementById("term-scroll");
      if (entry.type === "error" || entry.type === "text" || entry.type === "empty") {
        scroller.scrollTop = scroller.scrollHeight;
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function findEntry(entryId) {
    for (var i = 0; i < state.entries.length; i++) {
      if (String(state.entries[i].id) === String(entryId)) return state.entries[i];
    }
    return null;
  }

  function rerenderEntry(entryId) {
    var entry = findEntry(entryId);
    if (!entry) return;
    var existing = document.querySelector('.entry[data-entry-id="' + entryId + '"]');
    if (!existing || !existing.parentNode) return;
    existing.parentNode.replaceChild(renderEntryElement(entry), existing);
  }

  function rerenderAllEntries() {
    var out = document.getElementById("term-output");
    var frag = document.createDocumentFragment();
    for (var i = 0; i < state.entries.length; i++) {
      frag.appendChild(renderEntryElement(state.entries[i]));
    }
    out.textContent = "";
    out.appendChild(frag);
  }

  /* ========================================================================
     Command Parsing, Typo Matching & Autocomplete
     ======================================================================== */

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    var dp = [];
    for (var i = 0; i <= m; i++) dp[i] = [i];
    for (var j = 1; j <= n; j++) dp[0][j] = j;
    for (var r = 1; r <= m; r++) {
      for (var c = 1; c <= n; c++) {
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        dp[r][c] = Math.min(dp[r - 1][c] + 1, dp[r][c - 1] + 1, dp[r - 1][c - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function findClosestCommand(input) {
    var token = input.toLowerCase();
    var best = null;
    var bestDist = Infinity;
    for (var i = 0; i < AUTOCOMPLETE_WORDS.length; i++) {
      var cand = AUTOCOMPLETE_WORDS[i];
      if (cand.indexOf(token) === 0 && token.length >= 2) return cand;
      var d = levenshtein(token, cand);
      if (d < bestDist) {
        bestDist = d;
        best = cand;
      }
    }
    var maxDist = token.length <= 3 ? 1 : 2;
    return bestDist <= maxDist ? best : null;
  }

  function runCommand(rawInput) {
    var trimmed = String(rawInput || "").trim();
    if (!trimmed) {
      appendEntry({ id: ++state.entrySeq, rawCmd: "", type: "empty" });
      return;
    }

    if (state.history[state.history.length - 1] !== trimmed) {
      state.history.push(trimmed);
    }
    state.historyIdx = state.history.length;
    state.draftInput = "";

    var tokens = trimmed.split(/\s+/);
    var firstLower = tokens[0].toLowerCase().replace(/^\.\//, "");
    var argTokens = tokens.slice(1);

    if (
      (firstLower === "cat" || firstLower === "cd" || firstLower === "open" || firstLower === "show") &&
      argTokens.length > 0
    ) {
      firstLower = argTokens[0].toLowerCase().replace(/^\.\//, "").replace(/\.(md|txt|json)$/, "");
      argTokens = argTokens.slice(1);
    } else if (firstLower === "ls" && argTokens.length > 0 && argTokens[0][0] !== "-") {
      firstLower = argTokens[0].toLowerCase();
      argTokens = argTokens.slice(1);
    }

    var canonical = COMMAND_ALIASES[firstLower];
    if (!canonical) {
      canonical = COMMAND_ALIASES[trimmed.toLowerCase().replace(/\s+/g, "")];
    }

    if (!canonical) {
      appendEntry({
        id: ++state.entrySeq,
        rawCmd: trimmed,
        type: "error",
        payload: {
          raw: tokens[0],
          suggestion: findClosestCommand(firstLower),
        },
      });
      return;
    }

    if (canonical === "clear") {
      state.entries = [];
      document.getElementById("term-output").innerHTML = "";
      updateActiveRail("welcome");
      return;
    }

    if (canonical === "lang" || canonical === "lang_ko" || canonical === "lang_en") {
      var targetLang =
        canonical === "lang_ko"
          ? "ko"
          : canonical === "lang_en"
          ? "en"
          : argTokens[0] === "ko" || argTokens[0] === "kr"
          ? "ko"
          : argTokens[0] === "en"
          ? "en"
          : state.lang === "ko"
          ? "en"
          : "ko";
      setLanguage(targetLang);
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: ui("langSwitched") });
      return;
    }

    if (canonical === "theme" || canonical === "theme_dark" || canonical === "theme_light") {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      var next =
        canonical === "theme_dark"
          ? "dark"
          : canonical === "theme_light"
          ? "light"
          : argTokens[0] === "dark" || argTokens[0] === "light"
          ? argTokens[0]
          : cur === "dark"
          ? "light"
          : "dark";
      setTheme(next);
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: ui("themeSwitched") + next });
      return;
    }

    if (canonical === "github") {
      var ghUrl = (data.profile.links && data.profile.links.github) || "https://github.com/Mcat00";
      window.open(ghUrl, "_blank", "noopener,noreferrer");
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: ui("openingGithub") + ghUrl });
      return;
    }

    if (canonical === "copy") {
      copyText(data.profile.email, ui("toastEmailCopied") + data.profile.email);
      appendEntry({
        id: ++state.entrySeq,
        rawCmd: trimmed,
        type: "text",
        payload: ui("toastEmailCopied") + data.profile.email,
      });
      return;
    }

    if (canonical === "pwd") {
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: "/home/sangjun/portfolio" });
      return;
    }

    if (canonical === "date") {
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: new Date().toString() });
      return;
    }

    if (canonical === "uname") {
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: "Linux moon 6.8.0 portfolio x86_64" });
      return;
    }

    if (canonical === "echo") {
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: argTokens.join(" ") });
      return;
    }

    var payload = {};
    if (canonical === "publications") {
      var f = (argTokens[0] || "").toLowerCase();
      payload.filter = f === "journal" || f === "저널" ? "journal" : f === "conference" || f === "학회" ? "conference" : "all";
      payload.openBib = {};
    } else if (canonical === "all") {
      payload.filter = "all";
      payload.openBib = {};
    }

    updateActiveRail(canonical);
    appendEntry({
      id: ++state.entrySeq,
      rawCmd: trimmed,
      type: canonical,
      payload: payload,
    });
  }

  /* ========================================================================
     Rail, Controls & Events
     ======================================================================== */

  function renderRail() {
    var nav = document.getElementById("rail-nav");
    nav.innerHTML = RAIL_ITEMS.map(function (item) {
      var active = state.activeSection === item.id;
      return (
        '<button type="button" class="rail-btn' +
        (active ? " is-active" : "") +
        '" data-rail-id="' +
        item.id +
        '" data-cmd="' +
        item.label +
        '">' +
        item.label +
        "</button>"
      );
    }).join("");
  }

  function updateActiveRail(id) {
    state.activeSection = id;
    var btns = document.querySelectorAll("[data-rail-id]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-rail-id") === id);
    }
  }

  function syncUiMeta() {
    document.documentElement.lang = state.lang;
    document.title = ui("pageTitle");

    var input = document.getElementById("terminal-input");
    if (input) input.placeholder = ui("placeholder");

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = state.lang === "ko" ? "en" : "kr";

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      themeBtn.textContent = cur === "dark" ? "light" : "dark";
    }
  }

  function setLanguage(lang) {
    state.lang = lang;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}
    syncUiMeta();
    rerenderAllEntries();
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch (e) {}
    syncUiMeta();
  }

  function getAutocompleteSuggestion(val) {
    if (!val || val.indexOf(" ") !== -1) return "";
    var lower = val.toLowerCase();
    for (var i = 0; i < AUTOCOMPLETE_WORDS.length; i++) {
      var w = AUTOCOMPLETE_WORDS[i];
      if (w.indexOf(lower) === 0 && w !== lower) return w;
    }
    return "";
  }

  function updateGhost() {
    var input = document.getElementById("terminal-input");
    var ghost = document.getElementById("input-ghost");
    if (!input || !ghost) return;
    var val = input.value;
    var match = getAutocompleteSuggestion(val);
    ghost.textContent = match ? val + match.slice(val.length) : "";
  }

  function bindEvents() {
    var form = document.getElementById("term-form");
    var input = document.getElementById("terminal-input");
    var scroller = document.getElementById("term-scroll");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = input.value;
      input.value = "";
      updateGhost();
      runCommand(val);
    });

    input.addEventListener("input", updateGhost);

    input.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        var match = getAutocompleteSuggestion(input.value);
        if (match) {
          e.preventDefault();
          input.value = match;
          updateGhost();
        }
      } else if (e.key === "ArrowUp") {
        if (!state.history.length) return;
        e.preventDefault();
        if (state.historyIdx === state.history.length) state.draftInput = input.value;
        if (state.historyIdx > 0) {
          state.historyIdx--;
          input.value = state.history[state.historyIdx];
          updateGhost();
        }
      } else if (e.key === "ArrowDown") {
        if (!state.history.length) return;
        e.preventDefault();
        if (state.historyIdx < state.history.length - 1) {
          state.historyIdx++;
          input.value = state.history[state.historyIdx];
        } else {
          state.historyIdx = state.history.length;
          input.value = state.draftInput;
        }
        updateGhost();
      } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        runCommand("clear");
      } else if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        var cur = input.value;
        input.value = "";
        updateGhost();
        appendEntry({ id: ++state.entrySeq, rawCmd: cur + "^C", type: "empty" });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey && e.key.toLowerCase() === "l" && document.activeElement !== input) {
        e.preventDefault();
        runCommand("clear");
        input.focus();
      }
    });

    scroller.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input")) return;
      var sel = window.getSelection && window.getSelection().toString();
      if (sel) return;
      input.focus();
    });

    document.getElementById("lang-toggle").addEventListener("click", function () {
      setLanguage(state.lang === "ko" ? "en" : "ko");
      input.focus();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(cur === "dark" ? "light" : "dark");
      input.focus();
    });

    // Image load fallback for skill logos
    document.getElementById("term-output").addEventListener(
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

    document.addEventListener("click", function (e) {
      var cmdBtn = e.target.closest("[data-cmd]");
      if (cmdBtn) {
        runCommand(cmdBtn.getAttribute("data-cmd"));
        input.focus();
        return;
      }

      var filterBtn = e.target.closest("[data-pub-filter]");
      if (filterBtn) {
        var entryId = filterBtn.getAttribute("data-entry-id");
        var entry = findEntry(entryId);
        if (entry) {
          entry.payload = entry.payload || {};
          entry.payload.filter = filterBtn.getAttribute("data-pub-filter");
          rerenderEntry(entryId);
        }
        return;
      }

      var actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;

      var action = actionBtn.getAttribute("data-action");
      if (action === "copy-email") {
        copyText(data.profile.email, ui("toastEmailCopied") + data.profile.email);
      } else if (action === "cv-pending") {
        showToast(ui("toastCvPending"));
      } else if (action === "dummy-link") {
        showToast(ui("toastDummyLink"));
      } else if (action === "toggle-bibtex") {
        var bEntryId = actionBtn.getAttribute("data-entry-id");
        var pubId = actionBtn.getAttribute("data-pub-id");
        var bEntry = findEntry(bEntryId);
        if (bEntry) {
          bEntry.payload = bEntry.payload || {};
          bEntry.payload.openBib = bEntry.payload.openBib || {};
          bEntry.payload.openBib[pubId] = !bEntry.payload.openBib[pubId];
          rerenderEntry(bEntryId);
        }
      } else if (action === "copy-bibtex") {
        var targetId = actionBtn.getAttribute("data-pub-id");
        var pubs = data.publications || [];
        for (var i = 0; i < pubs.length; i++) {
          if (pubs[i].id === targetId && pubs[i].bibtex) {
            copyText(pubs[i].bibtex, ui("toastBibtexCopied"));
            break;
          }
        }
      }
    });
  }

  function boot() {
    renderRail();
    syncUiMeta();
    bindEvents();
    appendEntry(
      {
        id: ++state.entrySeq,
        rawCmd: "./init",
        type: "welcome",
      },
      false
    );
    var input = document.getElementById("terminal-input");
    if (input) input.focus();
  }

  boot();
})();
