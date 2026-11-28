import { $, esc, initPage, loadProjects, coverHTML, projectAsset, observeReveals } from "./core.js";
import { marked } from "../vendor/marked.esm.js";

await initPage("projects");

const slug = new URLSearchParams(location.search).get("p");
const projects = await loadProjects();
const i = projects.findIndex((p) => p.slug === slug);
const p = projects[i];

if (!p) {
  document.title = "Project not found — Ajitesh Srivastava";
  $("#crumb").textContent = "not found";
  $("#page-title").textContent = "Project not found";
  $("#lead").innerHTML = `That project doesn't exist (yet). <a href="projects.html" style="color:#BFE6FF">See all projects →</a>`;
  $("#cover").remove();
  observeReveals();
} else {
  document.title = `${p.title} — Ajitesh Srivastava`;
  $('meta[name="description"]')?.setAttribute("content", p.summary || p.title);
  $("#crumb").textContent = p.slug;
  $("#page-title").textContent = p.title;
  $("#lead").textContent = p.summary || "";
  $("#hero-tags").innerHTML =
    (p.tags || []).map((t) => `<a class="tag dark" href="projects.html?tag=${encodeURIComponent(t)}" style="text-decoration:none">${esc(t)}</a>`).join("") +
    (p.status ? `<span class="tag status">${esc(p.status)}</span>` : "");

  $("#cover").innerHTML = coverHTML(p);

  // Project write-up (Markdown → HTML). Relative image paths point into content/projects/.
  const body = $("#body");
  body.innerHTML = marked.parse(p.body || "");
  body.querySelectorAll("img").forEach((img) => {
    img.src = projectAsset(img.getAttribute("src"));
    img.loading = "lazy";
  });
  body.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });

  const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "");
  const links = [
    p.repo && `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code ↗</a>`,
    p.demo && `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Demo ↗</a>`,
  ].filter(Boolean).join(" · ");
  $("#facts").innerHTML = `
    <div class="edge cut"><div class="in cut"><dl>
      ${row("When", esc(p.date))}
      ${row("Where", esc(p.org))}
      ${row("Role", esc(p.role))}
      ${row("Status", esc(p.status))}
      ${row("Tools", (p.tools || []).length ? `<div class="tags">${p.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : "")}
      ${row("Links", links)}
    </dl></div></div>`;

  const prev = projects[i - 1], next = projects[i + 1];
  $("#pager").innerHTML =
    (prev ? `<a href="project.html?p=${encodeURIComponent(prev.slug)}"><span>← PREVIOUS</span><strong>${esc(prev.title)}</strong></a>` : "") +
    (next ? `<a class="next" href="project.html?p=${encodeURIComponent(next.slug)}"><span>NEXT →</span><strong>${esc(next.title)}</strong></a>` : "");

  observeReveals();
}
