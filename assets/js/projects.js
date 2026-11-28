import { $, $$, esc, initPage, loadProjects, cardHTML, observeReveals, wireCardTransitions } from "./core.js";

await initPage("projects");
observeReveals();

const projects = await loadProjects();
const grid = $("#grid");
const filters = $("#filters");

// Filter buttons are built from the tags used in your project files, so new tags show up automatically.
const counts = new Map();
projects.forEach((p) => (p.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
const tags = ["All", ...[...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b))];

let current = new URLSearchParams(location.search).get("tag");
if (!tags.includes(current)) current = "All";

filters.innerHTML =
  tags.map((t) => `<button type="button" class="chip-btn cut-sm" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}<span class="n">${t === "All" ? projects.length : counts.get(t)}</span></button>`).join("") +
  `<span class="result-count" id="count"></span>`;

function render() {
  const shown = current === "All" ? projects : projects.filter((p) => (p.tags || []).includes(current));
  $$(".chip-btn", filters).forEach((b) => b.setAttribute("aria-pressed", b.dataset.tag === current));
  $("#count").textContent = `${shown.length} project${shown.length === 1 ? "" : "s"}`;
  grid.innerHTML = shown.map((p, i) => cardHTML(p, { delay: (i % 3) * 0.06 })).join("");
  observeReveals(grid);
}

filters.addEventListener("click", (e) => {
  const b = e.target.closest(".chip-btn");
  if (!b) return;
  current = b.dataset.tag;
  const url = new URL(location.href);
  current === "All" ? url.searchParams.delete("tag") : url.searchParams.set("tag", current);
  history.replaceState(null, "", url);
  const swap = () => render();
  // Smooth cross-fade between filter results where supported
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(swap);
  else swap();
});

wireCardTransitions(grid);
render();
