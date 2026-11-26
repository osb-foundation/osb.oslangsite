// OSLANG website client behavior.
// Dependency-free. Search runs entirely in the browser against a static JSON index.

(function () {
  "use strict";

  // ---------- Mobile nav toggle ----------
  var toggle = document.querySelector(".nav-toggle");
  var topNav = document.getElementById("site-nav");
  if (toggle && topNav) {
    toggle.addEventListener("click", function () {
      var open = topNav.hasAttribute("open");
      if (open) { topNav.removeAttribute("open"); toggle.setAttribute("aria-expanded", "false"); }
      else { topNav.setAttribute("open", ""); toggle.setAttribute("aria-expanded", "true"); }
    });
    // Close when a link is clicked
    topNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        topNav.removeAttribute("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Sidebar section toggles (mobile) ----------
  document.querySelectorAll(".nav-section-toggle").forEach(function (btn) {
    var list = document.getElementById(btn.getAttribute("aria-controls"));
    if (!list) return;
    btn.addEventListener("click", function () {
      var hidden = list.hasAttribute("hidden");
      if (hidden) { list.removeAttribute("hidden"); btn.setAttribute("aria-expanded", "true"); }
      else { list.setAttribute("hidden", ""); btn.setAttribute("aria-expanded", "false"); }
    });
  });

  // ---------- Copy-to-clipboard buttons on code blocks ----------
  document.querySelectorAll("pre.oslang-code").forEach(function (pre) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.setAttribute("aria-label", "Copy code to clipboard");
    btn.textContent = "Copy";
    pre.appendChild(btn);
    btn.addEventListener("click", function () {
      var code = pre.querySelector("code");
      var text = code ? code.textContent : "";
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        btn.setAttribute("aria-checked", "true");
        setTimeout(function () {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
          btn.setAttribute("aria-checked", "false");
        }, 1600);
      }, function () {
        btn.textContent = "Cannot copy";
        setTimeout(function () { btn.textContent = "Copy"; }, 1600);
      });
    });
  });

  // ---------- Syntax highlighting (lightweight OSLANG) ----------
  (function () {
    var KEYWORDS = [
      "IF","THEN","ELIF","ELSE","END","FOR","TO","STEP","WHILE","DO","BREAK","CONTINUE",
      "FUNCTION","END FUNCTION","VAR","GLOBAL","RETURN","CLASS","END CLASS","CONSTRUCTOR",
      "PUBLIC","PRIVATE","PROTECTED","ME","NEW","TRUE","FALSE","NULL","AND","OR","NOT","MOD",
      "PRINT","INPUT","CLEAR","STR","NUMBER","BOOL","COUNT","TYPEOF","USING","SWITCH","CASE",
      "DEFAULT","EVENT","ON","END ON","RAISE","VIRTUAL","OVERRIDE","EXTENDS","THIS","ENUM",
      "END ENUM","SHOW","INTERFACE","END INTERFACE","BASE","TRY","CATCH","EXIT","ARGS","KEYCODE"
    ];
    var BUILTINS = [
      "PRINT","INPUT","CLEAR","STR","NUMBER","BOOL","COUNT","TYPEOF","SHOW","EXIT",
      "OSL.CONSOLE","OSL.FILE","OSL.APP","OSL.I18N","OSL.JSON","OSL.CSV","OSL.XML",
      "OSL.CNF","MATH","DATE","TIME","DIR","OSB.NET"
    ];
    function esc(t) { return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
    function hl(code) {
      var s = esc(code);
      s = s.replace(/('(?:[^']*)?|REM[^\n]*)/g, function (m) { return "<span class=\"hl-comment\">" + esc(m) + "</span>"; });
      s = s.replace(/"(?:\\.|[^"\\])*"/g, function (m) { return "<span class=\"hl-string\">" + esc(m) + "</span>"; });
      s = s.replace(/\b(-?\d+(?:\.\d+)?)\b/g, function (m) { return "<span class=\"hl-number\">" + esc(m) + "</span>"; });
      s = s.replace(/\b(OSL\.[A-Z]+|MATH|DATE|TIME|OSB\.NET|DIR)\b/g, function (m) { return "<span class=\"hl-namespace\">" + esc(m) + "</span>"; });
      s = s.replace(/\b([A-Z][A-Z0-9_.]*)\b/g, function (m) {
        var u = m.toUpperCase();
        if (KEYWORDS.indexOf(u) !== -1) return "<span class=\"hl-keyword\">" + esc(m) + "</span>";
        if (BUILTINS.indexOf(u) !== -1) return "<span class=\"hl-builtin\">" + esc(m) + "</span>";
        return esc(m);
      });
      return s;
    }
    document.querySelectorAll("pre.oslang-code code.lang-osl, pre.oslang-code code.lang-oslang, pre.oslang-code code:not([class])").forEach(function (code) {
      if (code.innerHTML !== "") return; // already highlighted by the server
      code.innerHTML = hl(code.textContent);
    });
  })();

  // ---------- Table of contents scroll highlight ----------
  var tocLinks = document.querySelectorAll(".toc a");
  if (tocLinks.length) {
    var targets = [];
    tocLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) targets.push({ el: el, link: a });
    });
    function highlightToc() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var header = document.querySelector(".site-header") || { offsetHeight: 0 };
      var threshold = y + header.offsetHeight + 120;
      var current = null;
      targets.forEach(function (t) {
        var rect = t.el.getBoundingClientRect();
        var top = rect.top + y;
        if (top <= threshold) current = t.link;
      });
      tocLinks.forEach(function (a) { a.classList.remove("active"); });
      if (current) current.classList.add("active");
    }
    window.addEventListener("scroll", highlightToc, { passive: true });
    highlightToc();
  }

  // ---------- Search ----------
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var searchEmpty = document.getElementById("search-empty");
  var searchIndex = null;

  function loadSearch() {
    var path = document.getElementById("search-index-path");
    var url = path ? path.getAttribute("data-path") : (location.pathname.includes("/docs/") ? "../assets/search/index.json" : "assets/search/index.json");
    fetch(url).then(function (r) { return r.json(); }).then(function (idx) {
      searchIndex = idx;
    }).catch(function () { searchIndex = { version: "0.8", pages: [] }; });
  }
  if (searchInput) loadSearch();

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
      var q = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";
      if (searchEmpty) searchEmpty.hidden = true;
      if (!q || !searchIndex) return;
      var pages = searchIndex.pages || [];
      var matches = pages.filter(function (p) {
        var h = (p.title + " " + p.summary + " " + p.content + " " + p.section).toLowerCase();
        return h.indexOf(q) !== -1;
      });
      if (matches.length === 0) {
        if (searchEmpty) searchEmpty.hidden = false;
        return;
      }
      matches.slice(0, 10).forEach(function (p) {
        var item = document.createElement("a");
        item.className = "search-result";
        item.href = p.url;
        item.title = p.title;
        item.innerHTML = "<strong>" + escHtml(p.title) + "</strong><p>" + escHtml(p.summary) + "</p><span class=\"search-result-section\">" + escHtml(p.section) + "</span>";
        searchResults.appendChild(item);
      });
      searchInput.setAttribute("aria-expanded", matches.length ? "true" : "false");
    });
    searchInput.addEventListener("focus", function () { if (searchInput.value.trim()) searchResults.hidden = false; });
    searchInput.addEventListener("blur", function () { setTimeout(function () { searchResults.hidden = true; }, 180); });
  }

  function escHtml(t) { return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  // Close search on escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && searchResults) { searchResults.innerHTML = ""; if (searchEmpty) searchEmpty.hidden = true; if (searchInput) searchInput.blur(); }
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey) && searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });
})();
