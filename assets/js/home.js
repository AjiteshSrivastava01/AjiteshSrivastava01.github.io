import { $, esc, inline, initPage, loadProjects, cardHTML, resumeMenu, observeReveals, wireCardTransitions } from "./core.js";

const site = await initPage("home");
const h = site.hero || {};

/* ---- hero ---- */
const badge = $("#hero-badge");
if (h.badge) { badge.hidden = false; badge.lastElementChild.textContent = h.badge; }

$("#hero-title").innerHTML =
  `${esc(h.line1)}<br><span class="glow-a">${esc(h.glowA)}</span> ${esc(h.line2)}<br><span class="glow-b">${esc(h.glowB)}</span><span class="caret" aria-hidden="true"></span>`;
$("#hero-tagline").textContent = h.tagline || "";
$("#hero-intro").innerHTML = inline(h.intro);
$("#hero-ctas").innerHTML = `
  <a class="btn btn-primary" href="#work">See my projects
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
  ${resumeMenu(site, { label: "Resume: HW / SW", cls: "btn btn-ghost-dark cut-sm", left: true })}`;

for (const [id, data] of [["#card-now", h.nowBuilding], ["#card-role", h.latestRole]]) {
  if (!data) continue;
  const el = $(id);
  el.hidden = false;
  el.querySelector(".k").textContent = `▸ ${data.label}`;
  el.querySelector(".t").textContent = data.title;
  el.querySelector(".d").textContent = data.detail;
}

/* ---- experience ---- */
const dots = { orange: "#FF8A1F", blue: "#2563EB", magenta: "#C026D3", cyan: "#38BDF8", violet: "#7C3AED" };
$("#timeline").innerHTML = (site.experience || []).map((job, i) => `
  <article class="job" data-reveal style="--d:${i * 0.07}s;--dot:${dots[job.dot] || dots.blue}">
    <div class="job-head">
      <h3>${esc(job.company)} <span>· ${esc(job.role)}</span></h3>
      <span class="when">${esc(job.when)}</span>
    </div>
    <ul>${(job.points || []).map((pt) => `<li>${inline(pt)}</li>`).join("")}</ul>
  </article>`).join("");

/* ---- skills ---- */
$("#skills-grid").innerHTML = (site.skills || []).map((g, i) => `
  <div class="skill cut" data-reveal style="--d:${i * 0.06}s"><div class="in cut">
    <h3>${esc(g.group)}</h3>
    <ul>${g.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </div></div>`).join("");

/* ---- contact ---- */
const c = site.contact || {};
$("#contact-title").textContent = c.heading || "Let's build something.";
$("#contact-text").textContent = c.text || "";
$("#contact-email").innerHTML = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
$("#contact-actions").innerHTML = `
  <a class="btn btn-orange" href="mailto:${esc(site.email)}">Email me</a>
  ${(site.links || []).map((l) => `<a class="btn btn-ghost-dark cut-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
  ${(site.resumes || []).map((r) => `<a class="btn btn-ghost-dark cut-sm" href="${esc(r.file)}" target="_blank" rel="noopener">${esc(r.label)}</a>`).join("")}`;

observeReveals();

/* ---- featured projects ---- */
try {
  const projects = await loadProjects();
  const featured = projects.filter((p) => p.featured === true);
  const list = (featured.length ? featured : projects).slice(0, 6);
  $("#featured").innerHTML = list.map((p, i) => cardHTML(p, { wide: i === 0, delay: (i % 3) * 0.08 })).join("");
  wireCardTransitions($("#featured"));
  observeReveals($("#featured"));
} catch (err) {
  console.error(err);
  $("#featured").innerHTML = `<p>Projects couldn't load. Check <code>content/projects/projects.json</code>.</p>`;
}

// Content above changes height after loading, so re-jump to #section links from other pages
if (location.hash && location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
