(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var HR_HTML = '<div class="hr-line"></div>';

  var SHARED_UI = {
    clickToCopy: "(click to copy)",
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
    secHelp: "## help",
    subEducation: "EDUCATION",
    subExperience: "EXPERIENCE",
    toastEmailCopied: "copied: ",
    toastBibtexCopied: "copied: BibTeX",
    themeSwitched: "theme -> ",
    openingGithub: "opening ",
    filterAll: "all",
    filterJournal: "journal",
    filterConference: "conference",
    filterPreprint: "preprint",
  };

  var UI = {
    ko: {
      pageTitle: "sangjun@moon:~ — 문상준",
      placeholder: "명령어 입력 (help, 도움말, 논문, skills...)",
      draftNote: "# draft: 기본 프로필 외 항목은 더미 데이터입니다 (js/data.js에서 교체)",
      cvNotLinked: "[미연결 · js/data.js에서 cv.url 설정]",
      contactNote: "이메일을 클릭하면 주소가 클립보드에 바로 복사됩니다.",
      toastCvPending: "cv.pdf 미연결 (js/data.js의 profile.cv.url 설정 필요)",
      toastDummyLink: "더미 링크입니다 (js/data.js에서 실제 URL로 교체)",
      langSwitched: "lang -> ko",
      launchingWeb: "모던 웹 인터페이스로 전환합니다...",
      helpTip: "tip: 'cat 논문', 'ls skills' 같은 Unix 문법과 Tab 자동완성, ↑/↓ 히스토리, Ctrl+L을 지원합니다.",
    },
    en: {
      pageTitle: "sangjun@moon:~ — Sangjun Moon",
      placeholder: "type a command (help, about, papers, skills...)",
      draftNote: "# draft: sample dummy data shown outside basic profile (edit js/data.js)",
      cvNotLinked: "[not linked · set cv.url in js/data.js]",
      contactNote: "Click the email address below to copy it directly.",
      toastCvPending: "cv.pdf not linked (set profile.cv.url in js/data.js)",
      toastDummyLink: "sample placeholder link (edit in js/data.js)",
      langSwitched: "lang -> en",
      launchingWeb: "switching to modern web interface...",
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
    { id: "help", label: "help" },
  ];

  var HELP_ROWS = [
    { cmd: "home", alias: "처음 / 홈", desc: { ko: "시작 화면 (휴머노이드·신경망·데이터센터 배너)", en: "Start screen (humanoid, neural net & data center)" } },
    { cmd: "about", alias: "소개", desc: { ko: "프로필 및 자기소개", en: "Profile & biography" } },
    { cmd: "exp", alias: "학력 / 경력", desc: { ko: "학력, 연구실 및 경력 이력", en: "Education & research experience" } },
    { cmd: "papers", alias: "논문", desc: { ko: "논문 목록, 필터 및 BibTeX", en: "Publications, filters & BibTeX" } },
    { cmd: "projects", alias: "프로젝트", desc: { ko: "공식 연구·산학 프로젝트", en: "Formal R&D and team projects" } },
    { cmd: "tools", alias: "제작물", desc: { ko: "개인 GitHub 및 연구실 서버 도구", en: "Side projects & lab server tools" } },
    { cmd: "skills", alias: "기술스택", desc: { ko: "언어·프레임워크·인프라 (로고 포함)", en: "Tech stack with logos" } },
    { cmd: "awards", alias: "수상 / 특허", desc: { ko: "수상 내역 및 특허 출원", en: "Awards, honors & patents" } },
    { cmd: "contact", alias: "연락처", desc: { ko: "이메일 (클릭 즉시 복사) 및 GitHub", en: "Email (click to copy) & GitHub" } },
    { cmd: "all", alias: "전체", desc: { ko: "모든 섹션 한 번에 출력", en: "Print all sections" } },
    { cmd: "clear", alias: "지우기", desc: { ko: "화면 지우기 (Ctrl+L)", en: "Clear screen (Ctrl+L)" } },
    { cmd: "lang", alias: "한글 / 영어", desc: { ko: "언어 전환 (lang ko | en)", en: "Switch language (lang ko | en)" } },
    { cmd: "theme", alias: "다크 / 라이트", desc: { ko: "테마 전환 (theme dark | light)", en: "Switch theme (theme dark | light)" } },
    { cmd: "gui", alias: "web / startx / 웹", desc: { ko: "모던 웹 인터페이스로 모핑 전환", en: "Morph into modern web interface" } },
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

    all: "all", portfolio: "all", "전체": "all", "전체보기": "all", "모두": "all",

    help: "help", "?": "help", man: "help", ls: "help",
    "도움말": "help", "명령어": "help", "목록": "help",

    clear: "clear", cls: "clear", "지우기": "clear", "초기화": "clear",
    gui: "web", web: "web", startx: "web", modern: "web", apple: "web", ui: "web",
    "웹": "web", "모던": "web", "웹모드": "web",
    lang: "lang", "언어": "lang", "한글": "lang_ko", "한국어": "lang_ko", "영어": "lang_en",
    theme: "theme", "테마": "theme", "다크": "theme_dark", "라이트": "theme_light",
    github: "github", "깃허브": "github",
    copy: "copy", "복사": "copy",
    pwd: "pwd", date: "date", uname: "uname", echo: "echo",
  };

  var AUTOCOMPLETE_WORDS = [
    "home", "about", "exp", "experience", "papers", "publications", "projects",
    "tools", "skills", "awards", "contact", "all", "help", "clear",
    "gui", "web", "startx", "modern",
    "github", "lang", "theme",
    "소개", "학력", "경력", "논문", "프로젝트", "제작물", "기술스택", "수상",
    "특허", "연락처", "이메일", "전체", "도움말", "지우기", "처음", "웹",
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
    termLangDirty: false,
  };

  var toastTimer = null;
  var dom = {};

  function cacheDom() {
    dom.termLayout = document.getElementById("term-layout");
    dom.webRoot = document.getElementById("web-root");
    dom.railNav = document.getElementById("rail-nav");
    dom.railBtns = null;
    dom.output = document.getElementById("term-output");
    dom.scroll = document.getElementById("term-scroll");
    dom.form = document.getElementById("term-form");
    dom.input = document.getElementById("terminal-input");
    dom.ghost = document.getElementById("input-ghost");
    dom.langToggle = document.getElementById("lang-toggle");
    dom.themeToggle = document.getElementById("theme-toggle");
    dom.toast = document.getElementById("toast");
  }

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
    var dict = UI[state.lang];
    return (dict && dict[key] != null) ? dict[key] : SHARED_UI[key] != null ? SHARED_UI[key] : key;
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
    var el = dom.toast || document.getElementById("toast");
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

  /* ========================================================================
     Dynamic-Resolution 3D [Humanoid <- Neural Network <- Data Center] Engine
     - True dynamic grid resolution (W x H scales character density with screen)
     - LEFT:   3D sculpted cybernetic humanoid bust with cutaway neural brain
     - CENTER: Multi-layer neural network bridging Data Center -> Humanoid
     - RIGHT:  3D isometric twin GPU Data Center racks with live compute LEDs
     - Autonomous RIGHT -> LEFT signal flow (Data Center -> Net -> Brain -> Eye)
     ======================================================================== */

  var HeroAsciiEngine = (function () {
    var RAMP = " .,:;i1tfLCG08@#";
    var RAMP_LEN = RAMP.length;

    // Sculpted anatomical cybernetic humanoid side profile (facing right ->)
    var FRONT_PROFILE = [
      [-0.88, -0.34], [-0.86, -0.14], [-0.80, 0.00], [-0.68, 0.09],
      [-0.54, 0.13],  [-0.42, 0.16],  [-0.33, 0.12], [-0.22, 0.20],
      [-0.11, 0.27],  [-0.06, 0.23],  [-0.02, 0.16], [0.04, 0.20],
      [0.09, 0.15],   [0.14, 0.19],   [0.21, 0.14],  [0.29, 0.18],
      [0.36, 0.12],   [0.42, 0.00],   [0.54, -0.02], [0.68, 0.03],
      [0.82, 0.14],   [0.94, 0.22],
    ];

    var BACK_PROFILE = [
      [-0.88, -0.34], [-0.86, -0.54], [-0.78, -0.71], [-0.62, -0.83],
      [-0.42, -0.87], [-0.22, -0.82], [-0.04, -0.71], [0.14, -0.57],
      [0.34, -0.52],  [0.54, -0.56],  [0.70, -0.75],  [0.84, -0.94],
      [0.94, -1.04],
    ];

    var HEAD_X = -0.58;
    var HEAD_SCALE = 0.86;

    // Scene-space node coordinates (Data Center -> L1 -> L2 -> L3 -> Humanoid Brain)
    var DC_PORTS = [
      [0.74, -0.56], [0.74, -0.32], [0.74, -0.08],
      [0.74, 0.16],  [0.74, 0.40],  [0.74, 0.64],
    ];
    var LAYER1 = [
      [0.48, -0.64], [0.50, -0.34], [0.52, -0.02], [0.50, 0.30], [0.46, 0.60],
    ];
    var LAYER2 = [
      [0.16, -0.72], [0.18, -0.38], [0.20, -0.04], [0.18, 0.30], [0.14, 0.62],
    ];
    var LAYER3 = [
      [-0.18, -0.64], [-0.14, -0.34], [-0.14, -0.02], [-0.20, 0.32],
    ];
    var BRAIN_LOCAL = [
      [-0.58, -0.62], [-0.42, -0.68], [-0.24, -0.60],
      [-0.66, -0.46], [-0.49, -0.50], [-0.32, -0.47], [-0.18, -0.44],
      [-0.58, -0.31], [-0.38, -0.33], [-0.24, -0.32],
    ];
    var BRAIN_NODES = BRAIN_LOCAL.map(function (p) {
      return [p[0] * HEAD_SCALE + HEAD_X, p[1] * HEAD_SCALE];
    });

    var ALL_NODES = DC_PORTS.concat(LAYER1, LAYER2, LAYER3, BRAIN_NODES);
    var I_DC = 0;
    var I_L1 = I_DC + DC_PORTS.length;
    var I_L2 = I_L1 + LAYER1.length;
    var I_L3 = I_L2 + LAYER2.length;
    var I_BR = I_L3 + LAYER3.length;

    // Directed edges ALWAYS flowing RIGHT -> LEFT (Data Center -> Neural Net -> Humanoid Brain)
    var EDGES = (function buildEdges() {
      var list = [];
      // Stage 0: Data Center ports -> Layer 1
      for (var d = 0; d < DC_PORTS.length; d++) {
        for (var j1 = 0; j1 < LAYER1.length; j1++) {
          if (Math.abs(DC_PORTS[d][1] - LAYER1[j1][1]) < 0.34) {
            list.push([I_DC + d, I_L1 + j1, 0]);
          }
        }
      }
      // Stage 1: Layer 1 -> Layer 2
      for (var a1 = 0; a1 < LAYER1.length; a1++) {
        for (var b1 = 0; b1 < LAYER2.length; b1++) {
          if (Math.abs(a1 - b1) <= 1) list.push([I_L1 + a1, I_L2 + b1, 1]);
        }
      }
      // Stage 2: Layer 2 -> Layer 3
      for (var a2 = 0; a2 < LAYER2.length; a2++) {
        for (var b2 = 0; b2 < LAYER3.length; b2++) {
          if (Math.abs(LAYER2[a2][1] - LAYER3[b2][1]) < 0.42) {
            list.push([I_L2 + a2, I_L3 + b2, 2]);
          }
        }
      }
      // Stage 3: Layer 3 -> Humanoid Cutaway Brain
      var l3ToBrain = [
        [0, 1], [0, 2], [1, 2], [1, 5], [1, 6], [2, 6], [2, 9], [3, 8], [3, 9],
      ];
      for (var br = 0; br < l3ToBrain.length; br++) {
        list.push([I_L3 + l3ToBrain[br][0], I_BR + l3ToBrain[br][1], 3]);
      }
      // Stage 4: Internal Brain cortical cascade (right -> left inside skull)
      for (var i = 0; i < BRAIN_LOCAL.length; i++) {
        for (var j = 0; j < BRAIN_LOCAL.length; j++) {
          if (BRAIN_LOCAL[i][0] > BRAIN_LOCAL[j][0]) {
            var dx = BRAIN_LOCAL[j][0] - BRAIN_LOCAL[i][0];
            var dy = BRAIN_LOCAL[j][1] - BRAIN_LOCAL[i][1];
            if (Math.sqrt(dx * dx + dy * dy) < 0.25) {
              list.push([I_BR + i, I_BR + j, 4]);
            }
          }
        }
      }
      return list;
    })();

    // ANSI color class table (run-length encoded per row)
    var CLS = [
      "",         // 0: space
      "a-b0",     // 1: bust deep shadow
      "a-b1",     // 2: bust shadow
      "a-b2",     // 3: bust mid-dark
      "a-b3",     // 4: bust mid
      "a-b4",     // 5: bust lit metallic
      "a-b5",     // 6: bust bright specular
      "a-rim",    // 7: front facial chrome rim
      "a-seam",   // 8: cybernetic panel seam & ear ring
      "a-cav",    // 9: cutaway cranium bezel
      "a-eye",    // 10: glowing optic iris
      "a-eyeh",   // 11: optic visor lens
      "a-be",     // 12: brain internal synapse
      "a-bn",     // 13: brain internal node
      "a-edge",   // 14: center neural network edge
      "a-node",   // 15: center resting neural node
      "a-fire",   // 16: active firing node / emerald LED
      "a-sig1",   // 17: primary emerald signal pulse
      "a-sig2",   // 18: secondary violet/cyan signal pulse
      "a-dc-fr",  // 19: data center primary rack frame
      "a-dc-sd",  // 20: data center 3D roof & side panel
      "a-dc-bk",  // 21: data center background rack
      "a-dc-vt",  // 22: data center GPU blade vent grille
      "a-dc-ld",  // 23: data center amber/cyan secondary LED
    ];

    function sampleCurve(pts, y) {
      if (y <= pts[0][0]) return pts[0][1];
      if (y >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
      for (var i = 0; i < pts.length - 1; i++) {
        var y0 = pts[i][0];
        var y1 = pts[i + 1][0];
        if (y0 <= y && y <= y1) {
          var t = (y - y0) / (y1 - y0);
          var p0 = pts[i > 0 ? i - 1 : 0][1];
          var p1 = pts[i][1];
          var p2 = pts[i + 1][1];
          var p3 = pts[i + 2 < pts.length ? i + 2 : pts.length - 1][1];
          var t2 = t * t;
          var t3 = t2 * t;
          return (
            0.5 *
            (2 * p1 +
              (-p0 + p2) * t +
              (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
              (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
          );
        }
      }
      return pts[pts.length - 1][1];
    }

    var stateGrid = {
      W: 0,
      H: 0,
      aspect: 0.56,
      worldW: 1.36,
      sc: 0.96,
      xOff: 0,
      baseCh: [],
      baseCls: null,
      eyeCells: [],
      dcLeds: [],
      workCh: [],
      workCls: null,
      touchedIdx: null,
      touchedLen: 0,
      dynamicRows: [],
      prevRowHtml: [],
      edgePixels: [],
      nodeGrid: [],
    };

    var animState = {
      rafId: 0,
      resizeRafId: 0,
      lastFrame: 0,
      t: 1.5,
      inView: true,
      targets: [],
      metricsCache: null,
      resizeObserver: null,
      intersectionObserver: null,
      observedEl: null,
      reducedMotion:
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    };

    function s2g(sx, sy) {
      var wx = sx * stateGrid.sc + (stateGrid.xOff || 0);
      var wy = sy * stateGrid.sc;
      var gx = Math.round(((wx / stateGrid.worldW) * 0.5 + 0.5) * (stateGrid.W - 1));
      var gy = Math.round((wy * 0.5 + 0.5) * (stateGrid.H - 1));
      return [gx, gy];
    }

    function bakeIsoRack(baseCh, baseCls, solidMask, dcLeds, W, H, x0, x1, y0, y1, dCols, dRows, nBlades, isBack) {
      function put(x, y, ch, cls) {
        if (x < 0 || x >= W || y < 0 || y >= H) return;
        var idx = y * W + x;
        if (isBack && solidMask[idx]) return;
        baseCh[idx] = ch;
        baseCls[idx] = cls;
        solidMask[idx] = 1;
      }

      var frameCls = isBack ? 21 : 19;
      var sideCls = isBack ? 21 : 20;
      var ventCls = isBack ? 21 : 22;

      // 1. Top 3D isometric roof
      for (var r = 1; r <= dRows; r++) {
        var ry = y0 - r;
        var shift = Math.round((r / dRows) * dCols);
        var rx0 = x0 + shift;
        var rx1 = x1 + shift;
        for (var rx = rx0; rx <= rx1; rx++) {
          if (r === dRows) {
            put(rx, ry, rx === rx0 || rx === rx1 ? "+" : "-", frameCls);
          } else if (rx === rx0 || rx === rx1) {
            put(rx, ry, "/", frameCls);
          } else {
            put(rx, ry, isBack ? "." : r === 1 ? "=" : ":", sideCls);
          }
        }
      }

      // 2. Right 3D isometric side panel
      for (var c = 1; c <= dCols; c++) {
        var sx = x1 + c;
        var shiftY = Math.round((c / dCols) * dRows);
        var ry0 = y0 - shiftY;
        var ry1 = y1 - shiftY;
        for (var sy = ry0; sy <= ry1; sy++) {
          if (c === dCols) {
            put(sx, sy, sy === ry0 || sy === ry1 ? "+" : "|", frameCls);
          } else if (sy === ry0 || sy === ry1) {
            put(sx, sy, "/", frameCls);
          } else {
            put(sx, sy, isBack ? "." : sy % 2 === 0 ? ":" : ";", sideCls);
          }
        }
      }

      // 3. Front face with stacked GPU compute blades
      var innerH = Math.max(1, y1 - y0 - 1);
      var innerW = Math.max(1, x1 - x0 - 1);

      // Compute single clean center row per blade for status LEDs
      var bladeRowStart = new Array(nBlades);
      var bladeRowEnd = new Array(nBlades);
      for (var bi = 0; bi < nBlades; bi++) {
        bladeRowStart[bi] = 9999;
        bladeRowEnd[bi] = -1;
      }
      for (var cy = 0; cy < innerH; cy++) {
        var bId = Math.min(nBlades - 1, Math.floor((cy * nBlades) / innerH));
        var prevBId = cy > 0 ? Math.min(nBlades - 1, Math.floor(((cy - 1) * nBlades) / innerH)) : -1;
        if (cy > 0 && bId !== prevBId) continue;
        if (cy < bladeRowStart[bId]) bladeRowStart[bId] = cy;
        if (cy > bladeRowEnd[bId]) bladeRowEnd[bId] = cy;
      }
      var bladeMidRow = new Array(nBlades);
      for (var bm = 0; bm < nBlades; bm++) {
        bladeMidRow[bm] = Math.floor((bladeRowStart[bm] + bladeRowEnd[bm]) * 0.5);
      }

      var led1Col = Math.max(1, Math.round(innerW * 0.14));
      var led2Col = Math.max(led1Col + 2, Math.round(innerW * 0.28));
      var ventStart = Math.max(led2Col + 2, Math.round(innerW * 0.42));
      var ventEnd = Math.max(ventStart + 1, Math.round(innerW * 0.90));

      for (var y = y0; y <= y1; y++) {
        for (var x = x0; x <= x1; x++) {
          if ((x === x0 || x === x1) && (y === y0 || y === y1)) {
            put(x, y, "+", frameCls);
          } else if (y === y0 || y === y1) {
            put(x, y, "=", frameCls);
          } else if (x === x0 || x === x1) {
            put(x, y, "|", frameCls);
          } else {
            var iy = y - y0 - 1;
            var ix = x - x0 - 1;
            var bIdx = Math.min(nBlades - 1, Math.floor((iy * nBlades) / innerH));
            var prevB = iy > 0 ? Math.min(nBlades - 1, Math.floor(((iy - 1) * nBlades) / innerH)) : -1;

            if (iy > 0 && bIdx !== prevB) {
              put(x, y, "-", sideCls);
            } else if (isBack) {
              put(x, y, ix > 1 && ix < innerW - 2 && ix % 2 === 0 ? ":" : " ", 21);
            } else {
              var isMid = iy === bladeMidRow[bIdx];
              var inVentBand = iy >= bladeRowStart[bIdx] && iy <= bladeRowEnd[bIdx] && (iy === bladeMidRow[bIdx] || (bladeRowEnd[bIdx] - bladeRowStart[bIdx] >= 3 && iy === bladeMidRow[bIdx] + 1));
              if (isMid && ix === led1Col) {
                put(x, y, "o", sideCls);
                dcLeds.push([y * W + x, bIdx, 0]);
              } else if (isMid && ix === led2Col) {
                put(x, y, ".", sideCls);
                dcLeds.push([y * W + x, bIdx, 1]);
              } else if (inVentBand && ix >= ventStart && ix <= ventEnd) {
                put(x, y, (ix + bIdx) % 2 === 0 ? "#" : "=", ventCls);
              } else {
                put(x, y, " ", 0);
              }
            }
          }
        }
      }
    }

    function bakeResolution(W, H, aspect) {
      stateGrid.W = W;
      stateGrid.H = H;
      stateGrid.aspect = aspect;
      stateGrid.worldW = (W * aspect) / H;

      // Full scene spans sx in [-1.48 (left shoulder) .. +1.42 (back DC rack)] -> width 2.90, center -0.03
      var scaleY = 0.96;
      var scaleX = (stateGrid.worldW * 1.92) / 2.98;
      stateGrid.sc = Math.min(scaleY, scaleX);
      stateGrid.xOff = 0.03 * stateGrid.sc;

      var total = W * H;
      var baseCh = new Array(total);
      var baseCls = new Uint8Array(total);
      var solidMask = new Uint8Array(total);
      var eyeCells = [];
      var dcLeds = [];

      for (var i = 0; i < total; i++) {
        baseCh[i] = " ";
        baseCls[i] = 0;
        solidMask[i] = 0;
      }

      // ------------------------------------------------------------------
      // 1. LEFT ZONE: 3D Sculpted Cybernetic Humanoid Bust
      // ------------------------------------------------------------------
      var lx = 0.74;
      var ly = -0.38;
      var lz = 0.55;
      var ll = Math.sqrt(lx * lx + ly * ly + lz * lz);
      lx /= ll;
      ly /= ll;
      lz /= ll;

      var pxH = 2.0 / ((H - 1) * stateGrid.sc * HEAD_SCALE);
      // Snap cybernetic eye vertical center to exact scanline row to eliminate Nyquist aliasing
      var eyeTargetGy = Math.round(((-0.29 * HEAD_SCALE * stateGrid.sc) * 0.5 + 0.5) * (H - 1));
      var eyeCy = (((eyeTargetGy / (H - 1) - 0.5) * 2.0) / stateGrid.sc) / HEAD_SCALE;
      var eyeRx = 0.098;
      var eyeRy = Math.max(0.044, pxH * 1.02);

      for (var gy = 0; gy < H; gy++) {
        var wy = (gy / (H - 1) - 0.5) * 2.0;
        var sy = wy / stateGrid.sc;
        var hy = sy / HEAD_SCALE;
        if (hy < -0.88 || hy > 0.94) continue;

        var xf = sampleCurve(FRONT_PROFILE, hy);
        var xb = sampleCurve(BACK_PROFILE, hy);
        if (xf <= xb + 0.015) continue;

        var midX = 0.5 * (xf + xb);
        var halfW = 0.5 * (xf - xb);
        var xfU = sampleCurve(FRONT_PROFILE, hy - 0.025);
        var xfD = sampleCurve(FRONT_PROFILE, hy + 0.025);
        var slopeY = (xfD - xfU) / 0.05;

        for (var gx = 0; gx < W; gx++) {
          var wx = (gx / (W - 1) - 0.5) * 2.0 * stateGrid.worldW;
          var sx = (wx - stateGrid.xOff) / stateGrid.sc;
          var hx = (sx - HEAD_X) / HEAD_SCALE;
          if (hx < xb || hx > xf) continue;

          var idx = gy * W + gx;
          var u = (hx - midX) / halfW;
          var z = Math.sqrt(Math.max(0, 1 - u * u));

          var bx = (hx + 0.43) / 0.36;
          var by = (hy + 0.48) / 0.30;
          var brainD = Math.sqrt(bx * bx + by * by);

          var ex = (hx + 0.01) / eyeRx;
          var ey = (hy - eyeCy) / eyeRy;
          var eyeD = Math.sqrt(ex * ex + ey * ey);
          if (eyeD < 1.15) {
            solidMask[idx] = 1;
            if (eyeD < 0.56) {
              baseCh[idx] = "@";
              baseCls[idx] = 10;
              eyeCells.push([idx, 1]);
            } else if (eyeD < 0.84) {
              baseCh[idx] = "=";
              baseCls[idx] = 11;
              eyeCells.push([idx, 0]);
            } else {
              baseCh[idx] = ":";
              baseCls[idx] = 1;
            }
            continue;
          }

          var earD = Math.sqrt(
            Math.pow((hx + 0.42) / 0.09, 2) + Math.pow((hy + 0.10) / 0.11, 2)
          );
          if (earD < 1.05) {
            solidMask[idx] = 1;
            if (earD > 0.75) {
              baseCh[idx] = Math.abs(hx + 0.42) < 0.03 ? "O" : ":";
              baseCls[idx] = 8;
            } else {
              baseCh[idx] = earD < 0.3 ? "+" : ".";
              baseCls[idx] = earD < 0.3 ? 11 : 1;
            }
            continue;
          }

          if (brainD < 1.0) {
            if (brainD > 0.87) {
              baseCh[idx] = ":";
              baseCls[idx] = 9;
            } else {
              baseCh[idx] = (gx + gy) % 3 === 0 ? "." : " ";
              baseCls[idx] = (gx + gy) % 3 === 0 ? 1 : 0;
            }
            continue;
          }

          solidMask[idx] = 1;

          var jawX = -0.38 + (hy + 0.02) * 0.72;
          if (hy > -0.02 && hy < 0.35 && Math.abs(hx - jawX) < pxH * 0.50) {
            baseCh[idx] = "/";
            baseCls[idx] = 8;
            continue;
          }
          var collarY = 0.74 - (hx + 0.40) * 0.18;
          if (hx > -0.82 && hx < 0.12 && Math.abs(hy - collarY) < pxH * 0.36) {
            baseCh[idx] = "-";
            baseCls[idx] = 8;
            continue;
          }

          var nx = u * 0.90;
          var ny = -slopeY * 0.22 * (u > 0 ? u : 0) + (hy + 0.12) * 0.14;
          var nz = z;
          var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6;
          nx /= nl;
          ny /= nl;
          nz /= nl;

          var cheekD = Math.sqrt(
            Math.pow((hx + 0.10) / 0.16, 2) + Math.pow((hy + 0.09) / 0.16, 2)
          );
          var cheek = cheekD < 1 ? (1 - cheekD) * 0.16 : 0;
          var ndotl = nx * lx + ny * ly + nz * lz;
          if (ndotl < 0) ndotl = 0;
          var frontRim = u > 0.74 ? Math.pow((u - 0.74) / 0.26, 1.5) : 0;
          var spec = Math.pow(ndotl, 5) * 0.32;

          var lum = 0.08 + ndotl * 0.62 + cheek + spec + frontRim * 0.56;
          if (lum > 1) lum = 1;

          var rIdx = Math.floor(lum * (RAMP_LEN - 1));
          baseCh[idx] = rIdx > 0 ? RAMP.charAt(rIdx) : ".";

          if (frontRim > 0.42) baseCls[idx] = 7;
          else if (lum < 0.18) baseCls[idx] = 1;
          else if (lum < 0.32) baseCls[idx] = 2;
          else if (lum < 0.48) baseCls[idx] = 3;
          else if (lum < 0.64) baseCls[idx] = 4;
          else if (lum < 0.80) baseCls[idx] = 5;
          else baseCls[idx] = 6;
        }
      }

      // ------------------------------------------------------------------
      // 2. RIGHT ZONE: Crisp Integer-Grid 3D Isometric Twin GPU Server Racks
      // ------------------------------------------------------------------
      var fgTL = s2g(0.76, -0.70);
      var fgBR = s2g(1.12, 0.78);
      var dCols = Math.max(3, Math.round((fgBR[0] - fgTL[0]) * 0.28));
      var dRows = Math.max(2, Math.round(dCols * 0.56));
      var nBlades = H >= 42 ? 7 : 6;

      // Primary front GPU rack (drawn first so secondary rack occludes cleanly behind it)
      bakeIsoRack(
        baseCh, baseCls, solidMask, dcLeds, W, H,
        fgTL[0], fgBR[0], fgTL[1], fgBR[1],
        dCols, dRows, nBlades, false
      );

      // Secondary recessed Data Center rack tower behind-right
      var bgW = Math.max(8, Math.round((fgBR[0] - fgTL[0]) * 0.78));
      var bgDCols = Math.max(2, Math.round(dCols * 0.75));
      var bgDRows = Math.max(1, Math.round(dRows * 0.75));
      var bgX0 = fgBR[0] - 1;
      var bgX1 = Math.min(W - bgDCols - 2, bgX0 + bgW);
      var bgY0 = Math.max(bgDRows + 1, fgTL[1] - Math.max(2, Math.round(dRows * 1.1)));
      var bgY1 = Math.max(bgY0 + 10, fgBR[1] - Math.max(2, Math.round(dRows * 1.1)));
      if (bgX1 - bgX0 >= 6) {
        bakeIsoRack(
          baseCh, baseCls, solidMask, dcLeds, W, H,
          bgX0, bgX1, bgY0, bgY1,
          bgDCols, bgDRows, nBlades, true
        );
      }

      // ------------------------------------------------------------------
      // 3. Pre-rasterize Neural Network nodes & RIGHT -> LEFT edge paths
      // ------------------------------------------------------------------
      var dcPortX = Math.max(0, fgTL[0] - 1);
      var nodeGrid = ALL_NODES.map(function (nd, idx) {
        var g = s2g(nd[0], nd[1]);
        var gx = idx < I_L1 ? dcPortX : g[0];
        return {
          gx: gx,
          gy: g[1],
          sx: nd[0],
          sy: nd[1],
          kind: idx < I_L1 ? "dc" : idx >= I_BR ? "brain" : "net",
        };
      });

      var edgePixels = [];
      for (var e = 0; e < EDGES.length; e++) {
        var ed = EDGES[e];
        var n1 = nodeGrid[ed[0]];
        var n2 = nodeGrid[ed[1]];
        var stage = ed[2];
        var dx = n2.gx - n1.gx;
        var dy = n2.gy - n1.gy;
        var steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
        var ang = Math.abs(Math.atan2(dy, dx));
        var tch =
          ang < 0.34 || ang > Math.PI - 0.34
            ? "-"
            : Math.abs(ang - Math.PI * 0.5) < 0.34
            ? "|"
            : dx * dy > 0
            ? "\\"
            : "/";

        var pts = [];
        for (var s = 1; s < steps; s++) {
          var frac = s / steps;
          var pgx = Math.round(n1.gx + dx * frac);
          var pgy = Math.round(n1.gy + dy * frac);
          if (pgx < 0 || pgx >= W || pgy < 0 || pgy >= H) continue;
          var pidx = pgy * W + pgx;
          // Preserve unobstructed humanoid facial silhouette
          if (stage === 3 && solidMask[pidx]) continue;
          pts.push([pidx, frac, s % 2 === 0]);
        }
        edgePixels.push({
          pts: pts,
          stage: stage,
          tch: stage <= 2 ? tch : ":",
          phase: n1.sy * 0.28 + (e % 3) * 0.14,
          alt: e % 2,
        });
      }

      // Collect exact set of dynamic rows so static rows are rendered once and skipped every frame
      var rowDynMask = new Uint8Array(H);
      var maxTouched = dcLeds.length + eyeCells.length + nodeGrid.length * 3;
      for (var d1 = 0; d1 < dcLeds.length; d1++) {
        rowDynMask[(dcLeds[d1][0] / W) | 0] = 1;
      }
      for (var d2 = 0; d2 < eyeCells.length; d2++) {
        rowDynMask[(eyeCells[d2][0] / W) | 0] = 1;
      }
      for (var d3 = 0; d3 < nodeGrid.length; d3++) {
        var ng = nodeGrid[d3];
        if (ng.gy >= 0 && ng.gy < H) rowDynMask[ng.gy] = 1;
      }
      for (var d4 = 0; d4 < edgePixels.length; d4++) {
        var ePts = edgePixels[d4].pts;
        maxTouched += ePts.length;
        for (var d5 = 0; d5 < ePts.length; d5++) {
          rowDynMask[(ePts[d5][0] / W) | 0] = 1;
        }
      }
      var dynamicRows = [];
      for (var dr = 0; dr < H; dr++) {
        if (rowDynMask[dr]) dynamicRows.push(dr);
      }

      stateGrid.baseCh = baseCh;
      stateGrid.baseCls = baseCls;
      stateGrid.eyeCells = eyeCells;
      stateGrid.dcLeds = dcLeds;
      stateGrid.workCh = baseCh.slice();
      stateGrid.workCls = new Uint8Array(baseCls);
      stateGrid.touchedIdx = new Int32Array(Math.max(16, maxTouched + 16));
      stateGrid.touchedLen = 0;
      stateGrid.dynamicRows = dynamicRows;
      stateGrid.prevRowHtml = new Array(H);
      stateGrid.edgePixels = edgePixels;
      stateGrid.nodeGrid = nodeGrid;
    }

    function encodeRow(row) {
      var W = stateGrid.W;
      var workCh = stateGrid.workCh;
      var workCls = stateGrid.workCls;
      var base = row * W;
      var out = "";
      var curCls = -1;
      var chunk = "";
      for (var col = 0; col < W; col++) {
        var cIdx = base + col;
        var cid = workCls[cIdx];
        var chOut = workCh[cIdx];
        if (cid !== curCls) {
          if (chunk) {
            out += curCls > 0 ? '<span class="' + CLS[curCls] + '">' + chunk + "</span>" : chunk;
          }
          curCls = cid;
          chunk = chOut;
        } else {
          chunk += chOut;
        }
      }
      if (chunk) {
        out += curCls > 0 ? '<span class="' + CLS[curCls] + '">' + chunk + "</span>" : chunk;
      }
      return out;
    }

    function stepFrameState() {
      var W = stateGrid.W;
      var H = stateGrid.H;
      var workCh = stateGrid.workCh;
      var workCls = stateGrid.workCls;
      var baseCh = stateGrid.baseCh;
      var baseCls = stateGrid.baseCls;
      var touched = stateGrid.touchedIdx;
      var prevLen = stateGrid.touchedLen;
      var t = animState.t;

      // 1. Restore ONLY cells touched on previous frame (~5% of grid instead of full copy)
      for (var r = 0; r < prevLen; r++) {
        var rIdx = touched[r];
        workCh[rIdx] = baseCh[rIdx];
        workCls[rIdx] = baseCls[rIdx];
      }
      var tLen = 0;

      function setCell(idx, ch, cls) {
        workCh[idx] = ch;
        workCls[idx] = cls;
        touched[tLen++] = idx;
      }

      // 2. Animate Data Center GPU blade status LEDs
      var dcLeds = stateGrid.dcLeds;
      for (var dl = 0; dl < dcLeds.length; dl++) {
        var led = dcLeds[dl];
        var bIdx = led[1];
        if (led[2] === 0) {
          var on1 = Math.sin(t * 2.5 + bIdx * 1.45) > -0.15;
          setCell(led[0], on1 ? "@" : "o", on1 ? 16 : 20);
        } else {
          var on2 = Math.sin(t * 3.8 - bIdx * 2.1) > 0.25;
          setCell(led[0], on2 ? "*" : ".", on2 ? 23 : 20);
        }
      }

      // 3. Draw RIGHT -> LEFT Neural Network synapses & cascading data packets
      var edgePixels = stateGrid.edgePixels;
      for (var e = 0; e < edgePixels.length; e++) {
        var ep = edgePixels[e];
        var pts = ep.pts;
        var baseEdgeCls = ep.stage === 4 ? 12 : 14;
        var sigCls = ep.alt === 0 ? 17 : 18;
        var rawPhase = (t * 0.78 - ep.stage * 0.34 + ep.phase) % 2.1;
        if (rawPhase < 0) rawPhase += 2.1;

        for (var p = 0; p < pts.length; p++) {
          var pt = pts[p];
          var du = Math.abs(pt[1] - rawPhase);
          if (du < 0.135) {
            setCell(pt[0], du < 0.058 ? "*" : "+", sigCls);
          } else if (pt[2]) {
            setCell(pt[0], ep.tch, baseEdgeCls);
          }
        }
      }

      // 4. Draw nodes with RIGHT -> LEFT activation wave
      var nodeGrid = stateGrid.nodeGrid;
      for (var n = 0; n < nodeGrid.length; n++) {
        var nd = nodeGrid[n];
        if (nd.gx < 0 || nd.gx >= W || nd.gy < 0 || nd.gy >= H) continue;
        var nIdx = nd.gy * W + nd.gx;
        var firing = Math.sin(t * 1.9 + nd.sx * 2.1 + nd.sy * 0.9) > 0.58;

        if (nd.kind === "dc") {
          setCell(nIdx, firing ? "<" : ":", firing ? 16 : 14);
        } else if (nd.kind === "brain") {
          setCell(nIdx, firing ? "@" : "O", firing ? 16 : 13);
        } else {
          setCell(nIdx, firing ? "@" : "O", firing ? 16 : 15);
          if (nd.gx > 0 && nd.gx < W - 1) {
            setCell(nIdx - 1, firing ? "[" : "(", firing ? 16 : 14);
            setCell(nIdx + 1, firing ? "]" : ")", firing ? 16 : 14);
          }
        }
      }

      // 5. Optic eye response synced with incoming brain wave
      var eyeCls = Math.sin(t * 1.9 - 1.9) > 0.35 ? 16 : 10;
      var eyeCells = stateGrid.eyeCells;
      for (var ec = 0; ec < eyeCells.length; ec++) {
        if (eyeCells[ec][1] === 1) {
          setCell(eyeCells[ec][0], "@", eyeCls);
        }
      }

      stateGrid.touchedLen = tLen;
    }

    function queryVisible(selector) {
      var mode = document.documentElement.getAttribute("data-mode") || "terminal";
      var root = mode === "web" ? dom.webRoot : dom.termLayout;
      return (root || document).querySelectorAll(selector);
    }

    function mountTargetRows() {
      var nodes = queryVisible(".ascii-hero[data-ascii-live]");
      var H = stateGrid.H;
      var targets = [];
      if (!nodes.length || !H) {
        animState.targets = targets;
        return;
      }

      stepFrameState();
      var fullRows = new Array(H);
      for (var r = 0; r < H; r++) {
        fullRows[r] = encodeRow(r);
        stateGrid.prevRowHtml[r] = fullRows[r];
      }

      for (var i = 0; i < nodes.length; i++) {
        var pre = nodes[i];
        var frag = document.createDocumentFragment();
        var rowEls = new Array(H);
        for (var row = 0; row < H; row++) {
          var span = document.createElement("span");
          span.className = "ascii-row";
          span.innerHTML = fullRows[row];
          rowEls[row] = span;
          frag.appendChild(span);
        }
        pre.textContent = "";
        pre.appendChild(frag);
        targets.push({ pre: pre, rows: rowEls });
      }
      animState.targets = targets;
    }

    function paintDiffFrame() {
      var targets = animState.targets;
      if (!targets.length) return false;

      stepFrameState();
      var dynRows = stateGrid.dynamicRows;
      var prevRowHtml = stateGrid.prevRowHtml;

      for (var d = 0; d < dynRows.length; d++) {
        var row = dynRows[d];
        var nextHtml = encodeRow(row);
        if (nextHtml !== prevRowHtml[row]) {
          prevRowHtml[row] = nextHtml;
          for (var i = 0; i < targets.length; i++) {
            targets[i].rows[row].innerHTML = nextHtml;
          }
        }
      }
      return true;
    }

    function measureCharMetrics(pre, forceProbe) {
      var fontSize = 9;
      var lineHeight = 9.72;
      if (pre && window.getComputedStyle) {
        var cs = window.getComputedStyle(pre);
        var fs = parseFloat(cs.fontSize);
        if (fs > 0) fontSize = fs;
        var lh = parseFloat(cs.lineHeight);
        if (lh > 0) lineHeight = lh;
        else lineHeight = fontSize * 1.08;
      }
      if (!forceProbe && animState.metricsCache && animState.metricsCache.fontSize === fontSize) {
        return animState.metricsCache;
      }
      var charW = fontSize * 0.62;
      if (pre && pre.parentNode && document.createElement) {
        var probe = document.createElement("span");
        probe.textContent = "MMMMMMMMMMMMMMMMMMMM";
        probe.style.position = "absolute";
        probe.style.visibility = "hidden";
        probe.style.whiteSpace = "pre";
        probe.style.fontFamily = "inherit";
        probe.style.fontSize = fontSize + "px";
        probe.style.lineHeight = lineHeight + "px";
        probe.style.letterSpacing = "0.01em";
        pre.parentNode.appendChild(probe);
        if (probe.getBoundingClientRect) {
          var rect = probe.getBoundingClientRect();
          if (rect.width > 0) charW = rect.width / 20;
          if (rect.height > 0) lineHeight = rect.height;
        }
        pre.parentNode.removeChild(probe);
      }
      animState.metricsCache = { fontSize: fontSize, charW: charW, lineHeight: lineHeight };
      return animState.metricsCache;
    }

    function measureAndSyncResolution(stageEl, forceProbe) {
      if (!stageEl || !stageEl.clientWidth) return false;
      var pre = stageEl.querySelector(".ascii-hero");
      var metrics = measureCharMetrics(pre, forceProbe);
      var charW = metrics.charW;
      var lineHeight = metrics.lineHeight;

      var availW = Math.max(240, stageEl.clientWidth - 4);
      var targetCols = Math.floor(availW / charW) - 1;
      if (targetCols < 62) targetCols = 62;
      if (targetCols > 160) targetCols = 160;

      var idealPxH = availW / 1.50;
      var maxPxH = Math.max(250, Math.min((window.innerHeight || 900) * 0.68, 720));
      var targetPxH = Math.min(idealPxH, maxPxH);
      var targetRows = Math.floor(targetPxH / lineHeight);
      if (targetRows < 26) targetRows = 26;
      if (targetRows > 72) targetRows = 72;

      var aspect = charW / lineHeight;
      if (
        Math.abs(targetCols - stateGrid.W) >= 2 ||
        Math.abs(targetRows - stateGrid.H) >= 2 ||
        Math.abs(aspect - stateGrid.aspect) > 0.015 ||
        !stateGrid.baseCls
      ) {
        bakeResolution(targetCols, targetRows, aspect);
        return true;
      }
      return false;
    }

    function scheduleTick() {
      if (!animState.reducedMotion && !animState.rafId && !document.hidden && animState.inView && animState.targets.length) {
        animState.lastFrame = 0;
        animState.rafId = window.requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      animState.rafId = 0;
      if (document.hidden || !animState.inView || !animState.targets.length) return;

      if (!animState.lastFrame || now - animState.lastFrame >= 48) {
        var dt = animState.lastFrame ? Math.min(0.08, (now - animState.lastFrame) / 1000) : 0.048;
        animState.lastFrame = now;
        animState.t += dt;
        paintDiffFrame();
      }

      if (!animState.reducedMotion) {
        animState.rafId = window.requestAnimationFrame(tick);
      }
    }

    function scheduleResizeSync(forceProbe) {
      if (animState.resizeRafId) return;
      animState.resizeRafId = window.requestAnimationFrame(function () {
        animState.resizeRafId = 0;
        if (animState.observedEl && measureAndSyncResolution(animState.observedEl, forceProbe)) {
          mountTargetRows();
        }
      });
    }

    function attachObservers() {
      var stages = queryVisible(".ascii-stage");
      var stageEl = stages.length ? stages[stages.length - 1] : null;
      if (!stageEl) return;

      var resized = measureAndSyncResolution(stageEl, false);
      if (!stateGrid.baseCls) {
        bakeResolution(112, 46, 0.56);
        resized = true;
      }

      if (typeof ResizeObserver === "function") {
        if (!animState.resizeObserver) {
          animState.resizeObserver = new ResizeObserver(function () {
            scheduleResizeSync(false);
          });
        }
        if (animState.observedEl && animState.observedEl !== stageEl) {
          animState.resizeObserver.unobserve(animState.observedEl);
        }
        animState.resizeObserver.observe(stageEl);
      }

      if (typeof IntersectionObserver === "function") {
        if (!animState.intersectionObserver) {
          animState.intersectionObserver = new IntersectionObserver(function (entries) {
            var visible = false;
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].isIntersecting) {
                visible = true;
                break;
              }
            }
            animState.inView = visible;
            if (visible) scheduleTick();
            else if (animState.rafId) {
              window.cancelAnimationFrame(animState.rafId);
              animState.rafId = 0;
            }
          });
        } else if (animState.observedEl && animState.observedEl !== stageEl) {
          animState.intersectionObserver.unobserve(animState.observedEl);
        }
        animState.intersectionObserver.observe(stageEl);
      }

      animState.observedEl = stageEl;
      return resized;
    }

    function start() {
      var nodes = queryVisible(".ascii-hero[data-ascii-live]");
      if (!nodes.length) {
        stop();
        return;
      }
      animState.inView = true;
      var resized = attachObservers();
      var sameTargets = !resized && animState.targets.length === nodes.length;
      if (sameTargets) {
        for (var i = 0; i < nodes.length; i++) {
          if (animState.targets[i].pre !== nodes[i] || animState.targets[i].rows.length !== stateGrid.H) {
            sameTargets = false;
            break;
          }
        }
      }
      if (!sameTargets) {
        mountTargetRows();
      }
      scheduleTick();
    }

    function stop() {
      if (animState.rafId) {
        window.cancelAnimationFrame(animState.rafId);
        animState.rafId = 0;
      }
      if (animState.resizeRafId) {
        window.cancelAnimationFrame(animState.resizeRafId);
        animState.resizeRafId = 0;
      }
      if (animState.observedEl) {
        if (animState.resizeObserver) animState.resizeObserver.unobserve(animState.observedEl);
        if (animState.intersectionObserver) animState.intersectionObserver.unobserve(animState.observedEl);
        animState.observedEl = null;
      }
      animState.targets = [];
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (animState.rafId) {
          window.cancelAnimationFrame(animState.rafId);
          animState.rafId = 0;
        }
      } else {
        scheduleTick();
      }
    });

    window.addEventListener("resize", function () {
      scheduleResizeSync(false);
    });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(function () {
        animState.metricsCache = null;
        scheduleResizeSync(true);
      });
    }

    return {
      start: start,
      stop: stop,
    };
  })();

  function buildHeroAscii() {
    return (
      '<div class="hero-visual">' +
      '<div class="ascii-stage">' +
      '<pre class="ascii-hero" data-ascii-live="1" aria-label="High-density 3D humanoid, neural network, and AI data center ASCII art"></pre>' +
      "</div>" +
      "</div>"
    );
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

    return (
      '<div class="stdout">' +
      '<div class="hero-grid">' +
      buildHeroAscii() +
      '<div class="hero-info">' +
      '<div class="hero-header">' +
      '<div class="hero-name-row">' +
      '<span class="hero-name">' +
      esc(t(p.name)) +
      "</span>" +
      '<span class="hero-name-alt">' +
      esc(state.lang === "ko" ? p.name.en : p.name.ko) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="hr-line"></div>' +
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
          esc(ghUrl.replace(/^https?:\/\//, "")) +
          "</a></span>"
        : "") +
      '<span class="kv-key">cv</span><span class="kv-val">' +
      cvHtml +
      "</span>" +
      "</div>" +
      '<p class="hero-bio">' +
      esc(t(p.tagline)) +
      "</p>" +
      '<div class="term-palette" aria-hidden="true">' +
      '<span class="pal-swatch pal-1"></span>' +
      '<span class="pal-swatch pal-2"></span>' +
      '<span class="pal-swatch pal-3"></span>' +
      '<span class="pal-swatch pal-4"></span>' +
      '<span class="pal-swatch pal-5"></span>' +
      '<span class="pal-swatch pal-6"></span>' +
      '<span class="pal-swatch pal-7"></span>' +
      '<span class="pal-swatch pal-8"></span>' +
      "</div>" +
      (data.showDraftNotice
        ? '<div class="draft-note">' + esc(ui("draftNote")) + "</div>"
        : "") +
      "</div>" +
      "</div>" +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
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
      HR_HTML +
      '<p class="out-para-dim mt-0">' +
      esc(ui("contactNote")) +
      "</p>" +
      '<div class="kv-table">' +
      rows +
      "</div>" +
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
      HR_HTML +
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

    var cmdHtml = entry.hidePrompt
      ? ""
      : '<div class="cmd-line">' +
        '<span class="prompt"><span class="c-green">sangjun@moon</span><span class="c-dim">:</span><span class="c-cyan">~</span><span class="c-dim">$</span></span>' +
        '<span class="cmd-echo">' +
        esc(entry.rawCmd || "") +
        "</span>" +
        "</div>";

    wrapper.innerHTML = cmdHtml + buildEntryBody(entry);
    return wrapper;
  }

  function appendEntry(entry, shouldScroll) {
    state.entries.push(entry);
    var el = renderEntryElement(entry);
    dom.output.appendChild(el);
    if (entry.type === "welcome") {
      HeroAsciiEngine.start();
    }
    if (shouldScroll !== false) {
      if (entry.type === "error" || entry.type === "text" || entry.type === "empty") {
        dom.scroll.scrollTop = dom.scroll.scrollHeight;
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
    var existing = dom.output.querySelector('.entry[data-entry-id="' + entryId + '"]');
    if (!existing || !existing.parentNode) return;
    existing.parentNode.replaceChild(renderEntryElement(entry), existing);
  }

  function rerenderAllEntries(skipAsciiStart) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < state.entries.length; i++) {
      frag.appendChild(renderEntryElement(state.entries[i]));
    }
    dom.output.textContent = "";
    dom.output.appendChild(frag);
    state.termLangDirty = false;
    if (!skipAsciiStart) HeroAsciiEngine.start();
  }

  /* ========================================================================
     Command Parsing, Typo Matching & Autocomplete
     ======================================================================== */

  function levenshtein(a, b) {
    var m = a.length;
    var n = b.length;
    var row = new Array(n + 1);
    for (var j = 0; j <= n; j++) row[j] = j;
    for (var r = 1; r <= m; r++) {
      var prev = row[0];
      row[0] = r;
      for (var c = 1; c <= n; c++) {
        var cur = row[c];
        var cost = a[r - 1] === b[c - 1] ? 0 : 1;
        row[c] = Math.min(row[c] + 1, row[c - 1] + 1, prev + cost);
        prev = cur;
      }
    }
    return row[n];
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
      dom.output.textContent = "";
      HeroAsciiEngine.stop();
      updateActiveRail("welcome");
      return;
    }

    if (canonical === "web") {
      appendEntry({ id: ++state.entrySeq, rawCmd: trimmed, type: "text", payload: ui("launchingWeb") }, false);
      if (window.PortfolioWebView) {
        window.PortfolioWebView.enter();
      }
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
    dom.railNav.innerHTML = RAIL_ITEMS.map(function (item) {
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
    dom.railBtns = dom.railNav.querySelectorAll("[data-rail-id]");
  }

  function updateActiveRail(id) {
    state.activeSection = id;
    var btns = dom.railBtns || dom.railNav.querySelectorAll("[data-rail-id]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-rail-id") === id);
    }
  }

  function syncUiMeta() {
    document.documentElement.lang = state.lang;
    document.title = ui("pageTitle");

    if (dom.input) dom.input.placeholder = ui("placeholder");
    if (dom.langToggle) dom.langToggle.textContent = state.lang === "ko" ? "en" : "kr";
    if (dom.themeToggle) {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      dom.themeToggle.textContent = cur === "dark" ? "light" : "dark";
    }
  }

  function setLanguage(lang) {
    state.lang = lang;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}
    syncUiMeta();
    var inWeb = window.PortfolioWebView && window.PortfolioWebView.isActive();
    if (inWeb) {
      state.termLangDirty = true;
      window.PortfolioWebView.onLanguageChange();
    } else {
      rerenderAllEntries();
      if (window.PortfolioWebView) window.PortfolioWebView.onLanguageChange();
    }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch (e) {}
    syncUiMeta();
    if (window.PortfolioWebView) window.PortfolioWebView.onThemeChange();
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
    if (!dom.input || !dom.ghost) return;
    var val = dom.input.value;
    var match = getAutocompleteSuggestion(val);
    dom.ghost.textContent = match ? val + match.slice(val.length) : "";
  }

  function bindEvents() {
    var input = dom.input;

    dom.form.addEventListener("submit", function (e) {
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

    dom.scroll.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input")) return;
      var sel = window.getSelection && window.getSelection().toString();
      if (sel) return;
      input.focus();
    });

    dom.langToggle.addEventListener("click", function () {
      setLanguage(state.lang === "ko" ? "en" : "ko");
      input.focus();
    });

    dom.themeToggle.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(cur === "dark" ? "light" : "dark");
      input.focus();
    });

    // Image load fallback for skill logos
    dom.output.addEventListener(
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
        if (!window.PortfolioWebView || !window.PortfolioWebView.isActive()) {
          input.focus();
        }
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
    cacheDom();
    renderRail();
    syncUiMeta();
    bindEvents();

    if (window.PortfolioWebView) {
      window.PortfolioWebView.init({
        data: data,
        t: t,
        esc: esc,
        getLang: function () {
          return state.lang;
        },
        getTheme: function () {
          return document.documentElement.getAttribute("data-theme") || "dark";
        },
        setLanguage: setLanguage,
        setTheme: setTheme,
        renderSkillIcon: renderSkillIcon,
        copyEmail: function () {
          copyText(data.profile.email, ui("toastEmailCopied") + data.profile.email);
        },
        copyBibtex: function (pubId) {
          var pubs = data.publications || [];
          for (var i = 0; i < pubs.length; i++) {
            if (pubs[i].id === pubId && pubs[i].bibtex) {
              copyText(pubs[i].bibtex, ui("toastBibtexCopied"));
              break;
            }
          }
        },
        showCvPending: function () {
          showToast(ui("toastCvPending"));
        },
        showDummyLink: function () {
          showToast(ui("toastDummyLink"));
        },
        restartAscii: function () {
          HeroAsciiEngine.start();
        },
        syncTerminalIfDirty: function () {
          if (state.termLangDirty) rerenderAllEntries(true);
        },
        focusTerminal: function () {
          if (dom.input) dom.input.focus();
        },
      });
    }

    appendEntry(
      {
        id: ++state.entrySeq,
        rawCmd: "",
        type: "welcome",
        hidePrompt: true,
      },
      false
    );

    if (window.location.hash === "#web" && window.PortfolioWebView) {
      window.PortfolioWebView.enter({ instant: true });
    } else if (dom.input) {
      dom.input.focus();
    }
  }

  boot();
})();
