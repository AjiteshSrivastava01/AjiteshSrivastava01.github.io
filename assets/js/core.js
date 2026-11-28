// Shared code for every page: loading content, header/footer, ⌘K search, scroll reveals.
// You shouldn't need to edit this file to change content. Edit the files in /content instead.

import { projectArt } from "./art.js";

/* ---------------- tiny helpers ---------------- */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s = "") {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
// Escapes text, then allows **bold** — used for short one-line fields in site.json.
export function inline(s = "") {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
const isExternal = (src) => /^(https?:)?\/\//.test(src) || src.startsWith("/") || src.startsWith("data:");
// Image paths in project files are relative to content/projects/
export function projectAsset(src) {
  if (!src) return "";
  return isExternal(src) || src.startsWith("content/") ? src : `content/projects/${src.replace(/^\.\//, "")}`;
}

/* ---------------- content loading ---------------- */
async function getText(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

let sitePromise;
export function loadSite() {
  sitePromise ??= getText("content/site.json").then(JSON.parse);
  return sitePromise;
}

// Reads the small "front matter" block at the top of each project file:
//   ---
//   title: My project
//   tags: [Hardware, FPGA]
//   featured: true
//   ---
export function parseFrontMatter(text) {
  const m = text.match(/^﻿?---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const raw of m[1].split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (val.startsWith("[") && val.endsWith("]")) {
      val = val.slice(1, -1).split(",").map((v) => unquote(v.trim())).filter(Boolean);
    } else if (val === "true" || val === "false") {
      val = val === "true";
    } else {
      val = unquote(val);
    }
    data[key] = val;
  }
  return { data, body: m[2] };
}
const unquote = (v) => (/^(["']).*\1$/.test(v) ? v.slice(1, -1) : v);

let projectsPromise;
export function loadProjects() {
  projectsPromise ??= (async () => {
    const list = JSON.parse(await getText("content/projects/projects.json"));
    const files = await Promise.all(
      list.map(async (slug) => {
        try {
          const { data, body } = parseFrontMatter(await getText(`content/projects/${slug}.md`));
          return { slug, tags: [], tools: [], ...data, body };
        } catch (err) {
          console.warn(`Couldn't load project "${slug}". Check content/projects/projects.json.`, err);
          return null;
        }
      })
    );
    return files.filter(Boolean).filter((p) => p.hidden !== true);
  })();
  return projectsPromise;
}

/* ---------------- project card + cover ---------------- */
let artCount = 0;
export function coverHTML(p) {
  if (p.cover) return `<img src="${esc(projectAsset(p.cover))}" alt="${esc(p.coverAlt || p.title)}" loading="lazy">`;
  return projectArt(p, ++artCount);
}

export function cardHTML(p, { wide = false, delay = 0 } = {}) {
  const tags = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const status = p.status ? `<span class="tag status">${esc(p.status)}</span>` : "";
  const stat = p.stat
    ? `<div><p class="stat">${esc(p.stat)}</p><span class="stat-label">${esc(p.statLabel || "")}</span></div>`
    : "";
  return `
  <a class="pcard${wide ? " wide" : ""}" href="project.html?p=${encodeURIComponent(p.slug)}" data-reveal style="--d:${delay}s" data-slug="${esc(p.slug)}">
    <div class="edge cut"><div class="inner cut">
      <div class="art">${coverHTML(p)}</div>
      <div class="body">
        <div class="tags">${tags}${status}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary || "")}</p>
        ${stat}
        <div class="meta"><span>${esc((p.tools || []).join(" · "))}</span><span class="go" aria-hidden="true">→</span></div>
      </div>
    </div></div>
  </a>`;
}

// Lets the browser morph the card picture into the project page's cover picture.
export function wireCardTransitions(root = document) {
  root.addEventListener("click", (e) => {
    const card = e.target.closest(".pcard");
    if (!card) return;
    $$(".pcard .art").forEach((a) => (a.style.viewTransitionName = ""));
    const art = $(".art", card);
    if (art) art.style.viewTransitionName = "cover";
  });
}

/* ---------------- header & footer ---------------- */
// On the home page, section links just scroll; elsewhere they go to the home page first.
export const homeHref = (hash) => (document.body.dataset.page === "home" ? hash : `index.html${hash}`);

const icon = {
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
};
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export function resumeMenu(site, { label = "Resume", cls = "btn btn-white btn-sm", left = false } = {}) {
  const items = (site.resumes || [])
    .map((r) => `<a href="${esc(r.file)}" target="_blank" rel="noopener"><strong>${esc(r.label)}</strong><span>${esc(r.note || "")}</span></a>`)
    .join("");
  return `<details class="dropdown"><summary class="${cls}">${esc(label)} ${icon.chev}</summary><div class="dropdown-menu${left ? " left" : ""}">${items}</div></details>`;
}

function renderHeader(site, active) {
  const links = [
    ["projects", "projects.html", "Projects"],
    ["experience", homeHref("#experience"), "Experience"],
    ["skills", homeHref("#skills"), "Skills"],
    ["contact", homeHref("#contact"), "Contact"],
  ]
    .map(([key, href, text]) => `<a class="navlink" href="${href}"${active === key ? ' aria-current="page"' : ""}>${text}</a>`)
    .join("");
  const initials = site.initials || site.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const header = document.createElement("header");
  header.className = "site-header";
  header.style.viewTransitionName = "site-header";
  header.innerHTML = `
    <div class="nav-pill">
      <a class="brand" href="index.html"><span class="brand-mark cut-sm">${esc(initials)}</span>
        <span class="brand-text"><span class="brand-name">${esc(site.name)}</span><span class="brand-sub">${esc(site.shortTitle || "")}</span></span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">${icon.menu}</button>
      <nav id="nav-links" class="nav-links" aria-label="Main">
        ${links}
        <button class="jump" type="button" data-open-palette aria-label="Search the site">${icon.search}<span>jump_to</span><kbd>${isMac ? "⌘K" : "Ctrl K"}</kbd></button>
        ${resumeMenu(site)}
      </nav>
    </div>`;
  document.body.prepend(header);

  const btn = $(".menu-btn", header);
  const nav = $(".nav-links", header);
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a.navlink")) {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function renderFooter(site) {
  const f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = `© ${new Date().getFullYear()} ${esc(site.name.toUpperCase())} · ${esc((site.location || "").toUpperCase())}`;
  document.body.append(f);
}

// Close any open dropdown when clicking elsewhere or pressing Escape
function wireDropdowns() {
  document.addEventListener("click", (e) => {
    $$("details.dropdown[open]").forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $$("details.dropdown[open]").forEach((d) => (d.open = false));
  });
}

/* ---------------- ⌘K command palette ---------------- */
async function buildPalette(site) {
  const dlg = document.createElement("dialog");
  dlg.className = "palette";
  dlg.setAttribute("aria-label", "Search the site");
  dlg.innerHTML = `
    <div class="palette-top">${icon.search}
      <input type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" placeholder="Search projects, skills, pages…" autocomplete="off" spellcheck="false">
      <span class="palette-esc">ESC</span></div>
    <ul id="palette-list" role="listbox"></ul>`;
  document.body.append(dlg);
  const input = $("input", dlg);
  const list = $("ul", dlg);

  let projects = [];
  try { projects = await loadProjects(); } catch { /* palette still works for pages */ }

  const items = [
    { group: "Pages", label: "Home", hint: "top", href: homeHref("#top") },
    { group: "Pages", label: "All projects", hint: "filterable", href: "projects.html" },
    { group: "Pages", label: "Experience", hint: "where I've worked", href: homeHref("#experience") },
    { group: "Pages", label: "Skills", hint: "tools & languages", href: homeHref("#skills"), keys: (site.skills || []).flatMap((s) => s.items).join(" ") },
    { group: "Pages", label: "Contact", hint: "email & links", href: homeHref("#contact") },
    ...projects.map((p) => ({
      group: "Projects", label: p.title, hint: (p.tags || []).join(" · "),
      href: `project.html?p=${encodeURIComponent(p.slug)}`,
      keys: [p.summary, ...(p.tools || []), p.status].join(" "),
    })),
    ...(site.resumes || []).map((r) => ({ group: "Resume", label: r.label, hint: "PDF", href: r.file, newTab: true })),
    { group: "Links", label: "Email me", hint: site.email, href: `mailto:${site.email}` },
    ...(site.links || []).map((l) => ({ group: "Links", label: l.label, hint: l.url.replace(/^https?:\/\/(www\.)?/, ""), href: l.url, newTab: true })),
  ];

  let shown = [];
  let active = 0;

  function render() {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    // Score: title match beats tag/hint match beats keyword match. Sorting is stable, so ties keep page order.
    shown = items
      .map((it, idx) => {
        const label = it.label.toLowerCase(), hint = (it.hint || "").toLowerCase();
        const hay = `${label} ${hint} ${(it.keys || "").toLowerCase()} ${it.group.toLowerCase()}`;
        if (!words.every((w) => hay.includes(w))) return null;
        const score = words.reduce((s, w) => s + (label.includes(w) ? 3 : hint.includes(w) ? 2 : 1), 0);
        return { it, score, idx };
      })
      .filter(Boolean)
      .sort((a, b) => (words.length ? b.score - a.score : 0) || a.idx - b.idx)
      .map((x) => x.it);
    active = Math.min(active, Math.max(shown.length - 1, 0));
    if (!shown.length) {
      list.innerHTML = `<li class="empty">No matches. Try “FPGA” or “Python”.</li>`;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    let html = "";
    let last = "";
    const searching = words.length > 0; // when searching, results are ranked, so show the group inline instead of as headers
    shown.forEach((it, i) => {
      if (!searching && it.group !== last) { html += `<li class="grp" role="presentation">${esc(it.group)}</li>`; last = it.group; }
      const hint = searching ? [it.group, it.hint].filter(Boolean).join(" · ") : it.hint || "";
      html += `<li class="opt" role="option" id="pal-${i}" data-i="${i}" aria-selected="${i === active}"><span>${esc(it.label)}</span><small>${esc(hint)}</small></li>`;
    });
    list.innerHTML = html;
    input.setAttribute("aria-activedescendant", `pal-${active}`);
  }
  function move(d) {
    if (!shown.length) return;
    active = (active + d + shown.length) % shown.length;
    $$(".opt", list).forEach((o) => o.setAttribute("aria-selected", o.dataset.i == active));
    input.setAttribute("aria-activedescendant", `pal-${active}`);
    $(`#pal-${active}`, list)?.scrollIntoView({ block: "nearest" });
  }
  function go(i) {
    const it = shown[i];
    if (!it) return;
    dlg.close();
    if (it.newTab) window.open(it.href, "_blank", "noopener");
    else location.href = it.href;
  }
  const open = () => { if (!dlg.open) { input.value = ""; active = 0; render(); dlg.showModal(); input.focus(); } };

  input.addEventListener("input", () => { active = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") { e.preventDefault(); go(active); }
  });
  list.addEventListener("mousemove", (e) => {
    const o = e.target.closest(".opt");
    if (o && +o.dataset.i !== active) { active = +o.dataset.i; move(0); }
  });
  list.addEventListener("click", (e) => { const o = e.target.closest(".opt"); if (o) go(+o.dataset.i); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click outside

  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-palette]")) open(); });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    else if (e.key === "/" && !typing && !dlg.open) { e.preventDefault(); open(); }
  });
}

/* ---------------- motion ---------------- */
export function observeReveals(root = document) {
  const els = $$("[data-reveal]:not(.in)", root);
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

// Pause the glow animations inside dark panels while they're off-screen
function pauseOffscreen() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle("paused", !en.isIntersecting));
  });
  $$(".panel").forEach((p) => io.observe(p));
}

/* ---------------- page bootstrap ---------------- */
export async function initPage(active) {
  let site;
  try {
    site = await loadSite();
  } catch (err) {
    console.error("Couldn't load content/site.json — check it for a typo (a missing comma or quote).", err);
    document.body.insertAdjacentHTML("afterbegin",
      `<p style="position:fixed;z-index:99;left:16px;right:16px;top:16px;padding:14px 18px;border-radius:12px;background:#FFF1E3;color:#9A3412;font:14px system-ui">Content file <code>content/site.json</code> has an error, so the page can't load. Usually it's a missing comma or quote near your last edit.</p>`);
    throw err;
  }
  renderHeader(site, active);
  renderFooter(site);
  wireDropdowns();
  buildPalette(site);
  pauseOffscreen();
  return site;
}
