// OSLANG website static site generator.
// Reads content/nav.json + content/pages/*.md, emits HTML + search index.
// Dependency-free Node.js.

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const CONTENT = path.join(ROOT, "content");
const PAGES = path.join(CONTENT, "pages");
const ASSETS = path.join(ROOT, "assets");
const OUT = ROOT; // GitHub Pages publishes the repository root

function read(p) { return fs.readFileSync(p, "utf8"); }
function write(p, s) { fs.writeFileSync(p, s); }
function mkdir(p) { if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function escAttr(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;"); }

// ---------- Link helpers ----------

function rootDepth(url) {
  const dir = path.posix.dirname(url);
  return dir === "." ? 0 : dir.split("/").length;
}
function rootPath(url) { return "../".repeat(rootDepth(url)); }

// Rewrite unprefixed relative href/src to be relative to site root, given root prefix.
// Skips absolute (http), fragment (#), and root-absolute (/) URLs.
function relLinks(html, root) {
  if (!root) return html;
  return html.replace(/(href|src)="([^"#][^"]*)"/g, (m, attr, url) => {
    if (url.startsWith("http") || url.startsWith("/") || url.startsWith("../") || url.startsWith("./")) return m;
    return attr + "=\"" + root + url + "\"";
  });
}

// Convert markdown .md links to page-relative .html links, resolved via nav.json.
function mdLinksToHtml(md, currentFile) {
  const curUrl = currentFile ? fileToUrl[currentFile] : null;
  return md.replace(/\]\(([^)]*?\.md)(#([^)]*))?\)/g, (m, u, anchor, hash) => {
    const h = hash ? "#" + hash : "";
    let targetUrl = null;
    if (curUrl) {
      const candFile = path.posix.join(path.posix.dirname(currentFile), u);
      if (fileToUrl[candFile]) targetUrl = fileToUrl[candFile];
      else {
        const base = path.posix.basename(u);
        if (basenameToUrl[base]) targetUrl = basenameToUrl[base];
      }
    }
    if (!targetUrl) targetUrl = u.replace(/\.md$/, ".html");
    let href = targetUrl;
    if (curUrl && targetUrl.startsWith("docs/")) href = pageRelative(curUrl, targetUrl);
    return "](" + href + h + ")";
  });
}

// ---------- Minimal markdown -> HTML ----------

const BLOCK_KEYWORDS = new Set([
  "IF","THEN","ELIF","ELSE","END","FOR","TO","STEP","WHILE","DO","BREAK","CONTINUE",
  "FUNCTION","END FUNCTION","VAR","GLOBAL","RETURN","CLASS","END CLASS","CONSTRUCTOR",
  "PUBLIC","PRIVATE","PROTECTED","ME","NEW","TRUE","FALSE","NULL","AND","OR","NOT","MOD",
  "PRINT","INPUT","CLEAR","STR","NUMBER","BOOL","COUNT","TYPEOF","USING","SWITCH","CASE",
  "DEFAULT","EVENT","ON","END ON","RAISE","VIRTUAL","OVERRIDE","EXTENDS","THIS","ENUM",
  "END ENUM","SHOW","INTERFACE","END INTERFACE","BASE","TRY","CATCH","EXIT","ARGS",
  "KEYCODE"
]);
const BUILTINS = new Set([
  "PRINT","INPUT","CLEAR","STR","NUMBER","BOOL","COUNT","TYPEOF","SHOW","EXIT",
  "OSL.CONSOLE","OSL.FILE","OSL.APP","OSL.I18N","OSL.JSON","OSL.CSV","OSL.XML",
  "OSL.CNF","MATH","DATE","TIME","DIR","OSB.NET"
]);

function highlightOslang(code) {
  return code
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/('(?:[^']*)?|REM[^\n]*)/g, m => m.startsWith("'") ? `<span class="hl-comment">${esc(m)}</span>` : `<span class="hl-comment">${esc(m)}</span>`)
    .replace(/"(?:\\.|[^"\\])*"/g, m => `<span class="hl-string">${esc(m)}</span>`)
    .replace(/\b(-?\d+(?:\.\d+)?)\b/g, m => `<span class="hl-number">${esc(m)}</span>`)
    .replace(/\b(OSL\.[A-Z]+|MATH|DATE|TIME|OSB\.NET|DIR)\b/g, m => `<span class="hl-namespace">${esc(m)}</span>`)
    .replace(/\b([A-Z][A-Z0-9_.]*)\b/g, m => {
      const upper = m.toUpperCase();
      if (BLOCK_KEYWORDS.has(upper)) return `<span class="hl-keyword">${esc(m)}</span>`;
      if (BUILTINS.has(upper)) return `<span class="hl-builtin">${esc(m)}</span>`;
      return esc(m);
    });
}

function escapeHtmlText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(md, currentFile) {
  md = mdLinksToHtml(md, currentFile);
  return md
    // links [text](url)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${escAttr(u)}">${inline(t)}</a>`)
    // inline code
    .replace(/`([^`]+)`/g, (_, c) => `<code>${esc(c)}</code>`)
    // bold **
    .replace(/\*\*(.+?)\*\*/g, (_, c) => `<strong>${inline(c)}</strong>`)
    // italic * (not already consumed)
    .replace(/\*([^*]+?)\*/g, (_, c) => `<em>${inline(c)}</em>`);
}

function headingId(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function mdToHtml(md, currentFile) {
  const lines = md.split("\n");
  const out = [];
  let i = 0;
  let inList = false;
  let listType = null;

  const flushList = () => {
    if (inList) {
      out.push(listType === "u" ? "</ul>" : "</ol>");
      inList = false; listType = null;
    }
  };

  while (i < lines.length) {
    let line = lines[i];

    // Fenced code block
    if (/^```/.test(line)) {
      flushList();
      const lang = line.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      const highlighted = lang === "osl" || lang === "oslang"
        ? codeLines.map(highlightOslang).join("\n")
        : codeLines.map(escapeHtmlText).join("\n");
      out.push(`<pre><code class="lang-${esc(lang || 'text')} oslang-code">${highlighted}</code></pre>`);
      i++;
      continue;
    }

    // Heading
    const h = line.match(/^(#{1,6})\s+(.+)/);
    if (h) {
      flushList();
      const level = h[1].length;
      const text = h[2].trim();
      const id = headingId(text);
      out.push(`<h${level} id="${id}">${inline(text, currentFile)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote / callout
    if (/^>\s/.test(line)) {
      flushList();
      const bqLines = [];
      while (i < lines.length && /^>\s/.test(lines[i])) {
        bqLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      const inner = inline(bqLines.join(" ").trim(), currentFile);
      let kind = "note";
      const m = inner.match(/^\*\*(Note|Warning|Important|Limitation|Tip)\*\*/i);
      if (m) kind = m[1].toLowerCase();
      out.push(`<div class="callout callout-${kind}">${inner}</div>`);
      continue;
    }

    // Table
    if (/^\s*\|/.test(line)) {
      flushList();
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        const cells = lines[i].replace(/^\s*\||\s*\|$/g, "").split("|").map(c => c.trim());
        if (!cells.some(c => /^:?-+:?$/.test(c))) {
          rows.push(cells.map(c => inline(c, currentFile)));
        }
        i++;
      }
      if (rows.length) {
        out.push("<table>");
        out.push("<thead><tr>" + rows[0].map(c => `<th>${c}</th>`).join("") + "</tr></thead>");
        out.push("<tbody>" + rows.slice(1).map(r => "<tr>" + r.map(c => `<td>${c}</td>`).join("") + "</tr>").join("") + "</tbody>");
        out.push("</table>");
      }
      continue;
    }

    // Horizontal rule
    if (/^\s*---\s*$/.test(line)) {
      flushList();
      out.push("<hr>");
      i++;
      continue;
    }

    // List
    const li = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)/);
    if (li) {
      const type = li[2] === "-" ? "u" : (li[2] === "*" ? "u" : "o");
      if (!inList) { out.push(type === "u" ? "<ul>" : "<ol>"); inList = true; listType = type; }
      out.push(`<li>${inline(li[3].trim(), currentFile)}</li>`);
      i++;
      continue;
    }

    // Blank line -> paragraph break
    if (line.trim() === "") {
      flushList();
      out.push("");
      i++;
      continue;
    }

    // Paragraph
    const para = [];
    while (i < lines.length && lines[i].trim() !== "" && !/^(#{1,6}|>|```|\s*\||\s*---|([-*]|\d+\.)\s)/.test(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    flushList();
    out.push("<p>" + inline(para.join(" "), currentFile) + "</p>");
  }
  flushList();
  return out.join("\n");
}

// ---------- Nav / site config ----------

const NAV = JSON.parse(read(path.join(CONTENT, "nav.json")));
const SITE = NAV.site;

// Map content file path -> output url, and basename -> url (fallback for bare-name links).
const fileToUrl = {};
const basenameToUrl = {};
for (const sec of NAV.sections) {
  for (const p of sec.pages) {
    fileToUrl[p.file] = p.url;
    const base = path.posix.basename(p.file);
    if (!basenameToUrl[base]) basenameToUrl[base] = p.url;
  }
}

// Resolve a site-root-relative target url to a url relative to the current page's output url.
function pageRelative(fromUrl, toUrl) {
  const fromParts = path.posix.dirname(fromUrl).split("/");
  const toParts = toUrl.split("/");
  let i = 0;
  while (i < fromParts.length && i < toParts.length - 1 && fromParts[i] === toParts[i]) i++;
  const up = "../".repeat(fromParts.length - i);
  const down = toParts.slice(i, toParts.length - 1);
  const file = toParts[toParts.length - 1];
  let rel = up + (down.length ? down.join("/") + "/" : "") + file;
  if (!rel.startsWith("../") && !rel.includes("/")) rel = "./" + rel;
  return rel;
}

function collectPages(sections) {
  const pages = [];
  const byId = {};
  for (const sec of sections) {
    for (const p of sec.pages) {
      const page = {
        ...p,
        sectionId: sec.id,
        sectionTitle: sec.title,
        content: read(path.join(PAGES, p.file)),
        url: p.url
      };
      page.html = mdToHtml(page.content, page.file);
      pages.push(page);
      byId[p.id] = page;
    }
  }
  return { pages, byId };
}

const { pages, byId } = collectPages(NAV.sections);

// ---------- Helpers ----------

function findPage(id) { return byId[id]; }
function pageSection(p) { return NAV.sections.find(s => s.pages.some(x => x.id === p.id)); }

function renderNav(activeId) {
  let html = '<nav class="sidebar-nav" aria-label="Documentation">';
  for (const sec of NAV.sections) {
    const activeSec = sec.pages.some(p => p.id === activeId || p.id === activeId);
    const someActive = sec.pages.some(p => p.id === activeId);
    html += `<div class="nav-section">`;
    html += `<button class="nav-section-toggle" aria-expanded="${someActive}" aria-controls="nav-${sec.id}" id="btn-${sec.id}">${esc(sec.title)}</button>`;
    html += `<ul class="nav-pages" id="nav-${sec.id}"${someActive ? "" : " hidden"}>`;
    for (const p of sec.pages) {
      const active = p.id === activeId ? ' class="active"' : "";
      html += `<li><a href="${escAttr(p.url)}"${active}>${esc(p.title)}</a></li>`;
    }
    html += `</ul></div>`;
  }
  html += "</nav>";
  return html;
}

function breadcrumbs(p) {
  const sec = pageSection(p);
  let b = `<li><a href="index.html">Home</a></li>
           <li><a href="docs/index.html">Documentation</a></li>
           <li><a href="${escAttr(sec ? sec.pages[0].url : "docs/index.html")}">${esc(sec ? sec.title : "Docs")}</a></li>
           <li>${esc(p.title)}</li>`;
  return b;
}

function prevNext(p, all) {
  const idx = all.findIndex(x => x.id === p.id);
  let prev = null, next = null;
  // same section preferred
  const secPages = all.filter(x => x.sectionId === p.sectionId);
  const sIdx = secPages.findIndex(x => x.id === p.id);
  if (sIdx > 0) prev = secPages[sIdx - 1];
  if (sIdx < secPages.length - 1) next = secPages[sIdx + 1];
  return { prev, next };
}

function toc(html) {
  const ids = [];
  const matches = html.matchAll(/<h([1-6]) id="([^"]+)">([^<]*)/g);
  for (const m of matches) {
    ids.push({ level: parseInt(m[1], 10), id: m[2], text: m[3] });
  }
  if (!ids.length) return "";
  let out = '<nav class="toc" aria-label="Table of contents"><ul>';
  for (const t of ids) out += `<li><a href="#${t.id}">${esc(t.text)}</a></li>`;
  out += "</ul></nav>";
  return out;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function layout(pageTitle, body, opts = {}) {
  const activeId = opts.activeId || "";
  const isDoc = opts.isDoc || false;
  const page = opts.page || null;
  const pageUrl = opts.pageUrl || (page ? page.url : null);
  const root = pageUrl ? rootPath(pageUrl) : "";
  const sidebar = isDoc ? renderNav(activeId) : "";
  const breadcrumb = isDoc && page ? `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${breadcrumbs(page)}</ol></nav>` : "";
  const prevnext = isDoc && page ? (() => {
    const { prev, next } = prevNext(page, pages);
    let pHtml = prev ? `<a href="${escAttr(prev.url)}" class="nav-link nav-prev">&#9664; ${esc(prev.title)}</a>` : `<span class="nav-link nav-prev disabled"></span>`;
    let nHtml = next ? `<a href="${escAttr(next.url)}" class="nav-link nav-next">${esc(next.title)} &#9654;</a>` : `<span class="nav-link nav-next disabled"></span>`;
    return `<div class="article-nav">${pHtml}${nHtml}</div>`;
  })() : "";
  const tocHtml = isDoc && page ? toc(page.html) : "";
  const mainClass = isDoc ? "article" : "landing";

  let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(pageTitle)} — OSLANG ${SITE.languageVersion}</title>
<meta name="description" content="${esc(opts.description || pageTitle)}">
<link rel="stylesheet" href="assets/css/site.css">
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
</head>
<body>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="index.html">
      <span class="brand-mark">OSLANG</span>
      <span class="brand-name">OSLANG</span>
    </a>
    <span class="version-badge">v${SITE.languageVersion}</span>
    <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="site-nav">&#9776;</button>
    <nav class="top-nav" id="site-nav" hidden>
      <a href="index.html">Home</a>
      <a href="docs/index.html">Documentation</a>
      <a href="downloads.html">Downloads</a>
      <a href="versions.html">Version History</a>
      <a href="ecosystem.html">OSB Ecosystem</a>
      <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
    </nav>
    <div class="header-search" role="search" aria-label="Search documentation">
      <input type="search" id="search-input" placeholder="Search documentation…" aria-controls="search-results" autocomplete="off" spellcheck="false">
      <div id="search-results" class="search-results-panel" hidden></div>
      <div id="search-empty" class="search-empty" hidden>No results found.</div>
      <span id="search-index-path" data-path="assets/search/index.json" hidden></span>
    </div>
  </div>
</header>

${isDoc ? `<div class="doc-shell">` : ``}
${sidebar}
${isDoc ? `<main class="doc-main">` : `<main class="page-main">`}
  ${breadcrumb}
  ${body}
  ${prevnext}
</main>
${isDoc ? `</div>` : ``}

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <span class="brand-mark">OSLANG</span>
      <span class="brand-name">OSLANG ${SITE.languageVersion}</span>
    </div>
    <p>${SITE.shortTitle} ${SITE.languageVersion} — the scripting language for OSB (Operating System, made Basic).</p>
    <nav class="footer-nav">
      <a href="${SITE.github}">Source repository</a>
      <a href="${SITE.foundation}">OSB Foundation</a>
      <a href="https://trello.com/b/uzVFZWqw/osb" target="_blank" rel="noopener">Public roadmap</a>
    </nav>
    <p class="copyright">&copy; OSB Foundation. OSLANG ${SITE.languageVersion} documentation, MIT-licensed.</p>
  </div>
</footer>

<script src="assets/js/site.js"></script>
</body>
</html>`;

  html = relLinks(html, root);
  return html;
}

// ---------- Build ----------

mkdir(path.join(ASSETS, "search"));

// Copy assets passed through
function copyAsset(src) { write(path.join(OUT, src), read(path.join(ROOT, src))); }

// Build documentation pages
const docIndexEntries = [];
for (const sec of NAV.sections) {
  for (const p of sec.pages) {
    const outDir = path.join(OUT, path.dirname(p.url));
    mkdir(outDir);
    p.content = read(path.join(PAGES, p.file));
    p.html = mdToHtml(p.content, p.file);
    const body = `
<article class="doc-article">
  <header class="doc-header">
    <h1>${esc(p.title)}</h1>
    <p class="doc-lead">${esc(p.summary || "")}</p>
    <div class="doc-meta"><span class="spec-tag">Spec ${p.spec || SITE.specVersion}</span><span class="source-tag">Source: ${esc(p.source || "OSLANG-SPEC.md / OSLANG-0.8-SPEC.md")}</span></div>
  </header>
  ${toc(p.html)}
  <div class="doc-body">${p.html}</div>
  <div class="doc-footer"><hr><p class="doc-source">Authoritative source: <a href="${escAttr(p.sourceUrl || SITE.github)}">${esc(p.sourceLabel || "OSLANG specification")}</a>. <a href="${SITE.github}/blob/main/OSLANG-0.8-SPEC.md" target="_blank" rel="noopener">OSLANG 0.8 specification</a>.</p></div>
</article>
`;
    const html = layout(p.title, body, { activeId: p.id, isDoc: true, page: p, description: p.summary });
    write(path.join(OUT, p.url), html);
    docIndexEntries.push({
      id: p.id, title: p.title, url: p.url, section: p.sectionTitle,
      summary: p.summary || "", content: stripTags(p.html)
    });
  }
}

// Documentation index page
const docIndexBody = `
<article class="doc-article">
  <header class="doc-header">
    <h1>Documentation</h1>
    <p class="doc-lead">The complete OSLANG ${SITE.languageVersion} documentation, organized by topic. Every page is traceable to the OSLANG 0.8 specification or its base (OSLANG 0.73).</p>
  </header>
  <div class="doc-body">
    <p>OSLANG ${SITE.languageVersion} formalizes object identity, equality, closure semantics, and object lifetime. It introduces <strong>no new syntax, operators, or standard-library APIs</strong>; the language core is OSLANG 0.73 plus the 0.8 memory-semantics changes documented in the <em>Runtime and Error Handling</em> section.</p>
    <div class="section-grid">
${NAV.sections.map(sec => `
      <div class="doc-section-card">
        <h3><a href="${escAttr(sec.pages[0].url)}">${esc(sec.title)}</a></h3>
        <ul>
${sec.pages.map(p => `<li><a href="${escAttr(p.url)}">${esc(p.title)}</a></li>`).join("")}
        </ul>
      </div>
`).join("")}
    </div>
  </div>
</article>
`;
const docIndexHtml = layout("Documentation", docIndexBody, { activeId: null, isDoc: true, page: null, pageUrl: "docs/index.html", description: "OSLANG documentation index" });
write(path.join(OUT, "docs/index.html"), docIndexHtml);

// Landing page
const landingBody = `
<section class="hero">
  <div class="hero-inner">
    <div class="hero-badge">OSLANG ${SITE.languageVersion}</div>
    <h1>The approachable scripting language for OSB.</h1>
    <p class="hero-sub">OSLANG is a dynamically typed, interpreted programming language influenced by Euphoria, BASIC, and Python. It supports procedural, object-oriented, and event-driven programming with order-independent declarations and multi-file programs.</p>
    <div class="hero-cta">
      <a href="docs/index.html" class="btn btn-primary">Documentation</a>
      <a href="docs/examples/index.html" class="btn btn-secondary">Examples</a>
      <a href="downloads.html" class="btn btn-secondary">Downloads</a>
    </div>
  </div>
</section>

<section class="section">
  <h2>What is OSLANG?</h2>
  <p>OSLANG is the scripting language for <strong>OSB (Operating System, made Basic)</strong>, a DOS-inspired operating system built from scratch. It is a complete language stack: lexer, parser, compiler, and runtime. Programs are stored in <code>.osl</code> files and executed by the OSLANG interpreter, with <code>FUNCTION MAIN()</code> as the entry point.</p>
  <div class="grid grid-3">
    <div class="card">
      <h3>Design influences</h3>
      <p>OSLANG draws design influence from <strong>Euphoria</strong>, <strong>BASIC</strong>, and <strong>Python</strong> — approachable syntax, readability, and rapid development. These are influences, not claims of syntax or semantic compatibility with any of them.</p>
    </div>
    <div class="card">
      <h3>Programming model</h3>
      <p>Procedural, object-oriented, and event-driven. Dynamically typed with type stability, classes with single inheritance, closures, enums, and a standard library under the <code>OSL.*</code> namespace.</p>
    </div>
    <div class="card">
      <h3>Relationship with OSB</h3>
      <p>OSLANG is a programming language; OSB is an operating system. They are related, separate projects. OSLANG scripts run on the OSB platform and can use host capabilities through <code>OSL.*</code> and <code>OSB.*</code> APIs.</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <h2>Design goals (OSLANG 0.8)</h2>
  <ul class="goals">
    <li><strong>Object identity and equality</strong> — formalize language-level object identity, equality by value category, closure equality, and object lifetime.</li>
    <li><strong>Closure equality (breaking)</strong> — closures now compare by identity; a closure equals itself, distinct closures remain unequal.</li>
    <li><strong>No new syntax</strong> — 0.8 introduces no new syntax, operators, or standard-library additions; it preserves OSLANG 0.73 semantics.</li>
    <li><strong>Allocation failure deferred</strong> — out-of-memory behavior remains unresolved; no catchable OOM guarantee is introduced.</li>
  </ul>
</section>

<section class="section">
  <h2>Get started</h2>
  <div class="grid grid-3">
    <div class="card">
      <h3>Read the documentation</h3>
      <p>Complete language reference, standard library, and examples for OSLANG 0.8.</p>
      <a href="docs/index.html" class="btn btn-tertiary">Open docs</a>
    </div>
    <div class="card">
      <h3>Install the editor extension</h3>
      <p>Syntax highlighting and IntelliSense for VS Code / VSCodium (v0.1.4).</p>
      <a href="downloads.html#vscode-extension" class="btn btn-tertiary">Download VSIX</a>
    </div>
    <div class="card">
      <h3>Runtime download</h3>
      <p>No official interpreter release has been published yet.</p>
      <a href="downloads.html#runtime" class="btn btn-tertiary">Check status</a>
    </div>
  </div>
</section>
`;
const landingHtml = layout("OSLANG — Official website", landingBody, { isDoc: false, description: "Official OSLANG website and documentation" });
write(path.join(OUT, "index.html"), landingHtml);

// Standalone top-level pages (landing, downloads, versions, ecosystem)
const STANDALONE = [
  { id: "downloads", title: "Downloads", file: "downloads.md", url: "downloads.html", description: "OSLANG runtime and VS Code extension downloads" },
  { id: "versions", title: "Version History", file: "versions.md", url: "versions.html", description: "OSLANG language version history and changelog" },
  { id: "ecosystem", title: "OSB Ecosystem", file: "ecosystem.md", url: "ecosystem.html", description: "OSLANG's relationship with the OSB ecosystem" },
];
for (const p of STANDALONE) {
  const body = `<article class="doc-article">${mdToHtml(read(path.join(CONTENT, "pages", p.file)), p.file)}</article>`;
  const html = layout(p.title, body, { isDoc: false, description: p.description });
  write(path.join(OUT, p.url), html);
}

// Search index
write(path.join(ASSETS, "search", "index.json"), JSON.stringify({ version: SITE.languageVersion, pages: docIndexEntries }, null, 2));

console.log(`Built ${docIndexEntries.length} documentation pages + ${STANDALONE.length} standalone pages + search index.`);
