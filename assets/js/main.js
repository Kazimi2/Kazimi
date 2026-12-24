/* ============================================================
   Kazimi · 交互脚本（无依赖）
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var root = document.documentElement;
  var THEME_KEY = "kazimi-theme";

  /* ---------- 图标 ---------- */
  var ICONS = {
    github:
      '<svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.95.68 1.91 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    link:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1"/></svg>',
    twitter:
      '<svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1.2 2h6.5l4.4 5.9L18.9 2Zm-1.1 18.1h1.7L7.3 3.8H5.5l12.3 16.3Z"/></svg>',
    telegram:
      '<svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 3.4 2.9 10.7c-1 .4-1 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.1.9.7.9.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.3 1.7-.8l3.1-14.6c.3-1.4-.5-2-1.2-1.7ZM8.9 13.9l9.3-5.9-7.3 6.9-.3 3.1-1.7-4.1Z"/></svg>',
    rss:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.6"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || ICONS.link;
  }

  /* ---------- 主题 ---------- */
  var stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = stored || (prefersDark ? "infernal" : "internal");

  function applyTheme(next) {
    theme = next;
    root.setAttribute("data-theme", next);
    var label = document.getElementById("themeLabel");
    var btn = document.getElementById("themeToggle");
    if (label) label.textContent = next === "infernal" ? "Infernal" : "Internal";
    if (btn) btn.setAttribute("aria-pressed", next === "infernal" ? "true" : "false");
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  }
  applyTheme(theme);

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(theme === "infernal" ? "internal" : "infernal");
    });
  }

  /* ---------- 渲染社交链接 ---------- */
  function renderSocials(target, items) {
    if (!target || !items) return;
    target.innerHTML = items
      .map(function (s) {
        return (
          '<a href="' + s.href + '" target="_blank" rel="noopener noreferrer" aria-label="' +
          s.label + '" title="' + s.label + '">' + icon(s.icon) + "</a>"
        );
      })
      .join("");
  }
  renderSocials(document.getElementById("heroSocials"), SITE.socials);

  /* ---------- 首屏内容 ---------- */
  function setText(id, text) {
    var el = document.getElementById(id);
    if (el && text) el.textContent = text;
  }
  setText("roleText", SITE.role);
  setText("heroDesc", SITE.description);
  if (SITE.title) document.title = SITE.title;

  var heroTitle = document.getElementById("heroTitle");
  if (heroTitle && SITE.name) heroTitle.textContent = SITE.name.toUpperCase();

  if (SITE.email) {
    var mail = document.querySelector(".contact-mail");
    if (mail) { mail.textContent = SITE.email; mail.href = "mailto:" + SITE.email; }
  }

  var motto = document.querySelector(".hero-motto");
  if (motto && SITE.motto) motto.textContent = SITE.motto;

  /* 首屏 meta：所在地 / 状态 */
  var metaItems = document.querySelectorAll(".hero-meta li b");
  if (metaItems.length >= 3) {
    if (SITE.location) metaItems[0].textContent = SITE.location;
    if (SITE.status) metaItems[1].textContent = SITE.status;
    if (SITE.domain) metaItems[2].textContent = SITE.domain;
  }

  /* 头像 */
  var avatar = document.getElementById("avatar");
  if (avatar && SITE.avatar) {
    avatar.innerHTML = '<img src="' + SITE.avatar + '" alt="' + (SITE.name || "avatar") + '" />';
  }

  /* 首屏数字 */
  var statBox = document.querySelector(".hero-stats");
  if (statBox && SITE.stats) {
    statBox.innerHTML = SITE.stats
      .map(function (s) {
        return "<div><b>" + s.value + "</b><span>" + s.label + "</span></div>";
      })
      .join("");
  }

  /* ---------- 网页作品 ---------- */
  var grid = document.getElementById("workGrid");
  if (grid && SITE.webWorks) {
    grid.innerHTML = SITE.webWorks
      .map(function (w, i) {
        var tags = (w.tags || [])
          .map(function (t) { return "<span>" + t + "</span>"; })
          .join("");
        var num = String(i + 1).padStart(2, "0");
        var code = w.code
          ? '<p class="work-code"><b>' + w.code.label + "</b>" + w.code.value + "</p>"
          : "";
        return (
          '<article class="project work-card glass reveal">' +
            '<div class="project-top">' +
              '<span class="project-num">' + num + "</span>" +
              '<div class="project-tags">' + tags + "</div>" +
            "</div>" +
            "<h3>" + w.title + "</h3>" +
            "<p>" + w.desc + "</p>" +
            code +
            '<div class="project-foot">' +
              "<span>" + (w.site || "") + "</span>" +
              '<a class="project-link" href="' + w.href + '" target="_blank" rel="noopener noreferrer">打开网页 ' + ICONS.arrow + "</a>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- 应用 ---------- */
  var appGrid = document.getElementById("appGrid");
  if (appGrid && SITE.apps) {
    appGrid.innerHTML = SITE.apps
      .map(function (a, i) {
        var num = String(i + 1).padStart(2, "0");
        var metas = (a.meta || [])
          .map(function (m) { return "<li><span>" + m.label + "</span><b>" + m.value + "</b></li>"; })
          .join("");
        var download = a.download
          ? '<a class="btn btn-primary" href="' + a.download.href + '" download>' +
              ICONS.download + a.download.label +
            "</a>"
          : "";
        var trial = a.trial
          ? '<a class="btn btn-ghost" href="' + a.trial.href + '" target="_blank" rel="noopener noreferrer">' +
              a.trial.label +
            "</a>"
          : "";
        return (
          '<article class="app-card glass reveal">' +
            '<div class="app-head">' +
              '<span class="app-badge"><i></i>' + a.platform + "</span>" +
              '<span class="project-num">' + num + "</span>" +
            "</div>" +
            "<h3>" + a.name + "</h3>" +
            '<p class="app-desc">' + a.desc + "</p>" +
            '<ul class="app-meta">' + metas + "</ul>" +
            '<div class="app-actions">' + download + trial + "</div>" +
            (a.hint ? '<p class="app-hint">' + a.hint + "</p>" : "") +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- 联系链接 ---------- */
  var contactLinks = document.getElementById("contactLinks");
  if (contactLinks && SITE.contactLinks) {
    contactLinks.innerHTML = SITE.contactLinks
      .map(function (s) {
        var external = s.href.charAt(0) !== "#";
        return (
          '<a href="' + s.href + '"' +
            (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" +
            icon(s.icon) + "<span>" + s.label + "</span></a>"
        );
      })
      .join("");
  }

  /* ---------- 年份 ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 滚动揭示 ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 滚动进度 + 导航状态 ---------- */
  var nav = document.querySelector(".nav");
  var bar = document.getElementById("scrollBar");
  var ticking = false;

  function onScroll() {
    var top = window.scrollY || window.pageYOffset;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (docH > 0 ? Math.min(100, (top / docH) * 100) : 0) + "%";
    if (nav) nav.classList.toggle("scrolled", top > 20);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- 滚动高亮 ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#navLinks a"));
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 移动端菜单 ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var navLinksBox = document.getElementById("navLinks");
  if (menuBtn && navLinksBox) {
    menuBtn.addEventListener("click", function () {
      var open = navLinksBox.classList.toggle("open");
      menuBtn.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinksBox.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinksBox.classList.remove("open");
        menuBtn.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 光标光晕 ---------- */
  var glow = document.querySelector(".cursor-glow");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (glow && finePointer) {
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    var tx = gx, ty = gy;
    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      window.requestAnimationFrame(loop);
    })();
  }

  /* ---------- 项目卡片跟随光 ---------- */
  document.addEventListener("mousemove", function (e) {
    var card = e.target.closest ? e.target.closest(".project") : null;
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  }, { passive: true });

  /* ---------- 点击涟漪 ---------- */
  if (finePointer) {
    document.addEventListener("click", function (e) {
      var el = document.createElement("span");
      el.className = "ripple";
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";
      document.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 750);
    });
  }
})();
