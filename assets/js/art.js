// Generated cover graphics for projects that don't have a photo yet.
// Pick one in a project file with   art: pcb   (options listed in README.md).
// Once you have a real photo, add   cover: images/your-photo.jpg   and it replaces the graphic.

const C = { night: "#050A22", line: "#2F5DB0", sky: "#38BDF8", cyan: "#6FD0FF", ice: "#E0F2FE", orange: "#FF8A1F", amber: "#FFC23D", pink: "#E879F9", label: "#7FA6E6", chip: "#0B1A48" };
const MONO = "JetBrains Mono, ui-monospace, monospace";

function frame(u, inner, { label, a = "#1D4ED8", b = "#7C3AED", ax = 470, ay = 150, bx = 620, by = 250 }) {
  return `<svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="s${u}" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1400" height="920"><feGaussianBlur stdDeviation="4"/></filter>
    <pattern id="g${u}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(157,187,245,.08)"/></pattern>
    <radialGradient id="ga${u}"><stop offset="0" stop-color="${a}" stop-opacity=".95"/><stop offset=".55" stop-color="${a}" stop-opacity=".45"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
    <radialGradient id="gb${u}"><stop offset="0" stop-color="${b}" stop-opacity=".85"/><stop offset=".55" stop-color="${b}" stop-opacity=".35"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="320" fill="${C.night}"/>
  <ellipse cx="${ax}" cy="${ay}" rx="330" ry="160" fill="url(#ga${u})"/>
  <ellipse cx="${bx}" cy="${by}" rx="210" ry="110" fill="url(#gb${u})"/>
  <rect width="800" height="320" fill="url(#g${u})"/>
  ${inner}
  <text x="136" y="272" font-family="${MONO}" font-size="11" letter-spacing="1.5" fill="${C.label}">${label}</text>
</svg>`;
}

const glowLine = (u, d, color, w = 2.5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w * 3}" filter="url(#s${u})" opacity=".8"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;

function sine(x0, x1, y, amp, periods, steps = 80) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const v = y - amp * Math.sin((i / steps) * periods * Math.PI * 2);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${v.toFixed(1)} `;
  }
  return d;
}
const chamfer = (x, y, w, h, c = 12) => `M${x} ${y} H${x + w - c} L${x + w} ${y + c} V${y + h} H${x + c} L${x} ${y + h - c} Z`;

const kinds = {
  pcb(u) {
    return frame(u, `
      <g fill="none" stroke="${C.line}" stroke-width="2">
        <path d="M120 100 H280 L310 130 H400"/><path d="M120 160 H400"/><path d="M120 220 H260 L290 190 H400"/>
        <path d="M500 160 H560"/><path d="M640 160 H690"/><path d="M450 40 V110"/><path d="M450 210 V270"/>
      </g>
      <path class="trace" d="M120 160 H400" fill="none" stroke="${C.sky}" stroke-width="2.5"/>
      <path class="trace d2" d="M120 100 H280 L310 130 H400" fill="none" stroke="${C.orange}" stroke-width="2.5"/>
      <path class="trace d3" d="M120 220 H260 L290 190 H400" fill="none" stroke="${C.pink}" stroke-width="2.5"/>
      <g fill="${C.sky}"><circle cx="120" cy="100" r="4"/><circle cx="120" cy="160" r="4"/><circle cx="120" cy="220" r="4"/><circle cx="690" cy="160" r="4"/></g>
      <path d="${chamfer(400, 110, 100, 100, 15)}" fill="${C.chip}" stroke="${C.cyan}" stroke-width="1.5"/>
      <text x="450" y="165" text-anchor="middle" font-family="${MONO}" font-size="14" fill="${C.ice}">U1</text>
      <circle cx="600" cy="160" r="40" fill="none" stroke="${C.cyan}" stroke-width="1.5" stroke-dasharray="6 6"/>
      <text x="600" y="165" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${C.ice}">L1</text>`,
      { label: "FIG // PCB LAYOUT" });
  },

  pipeline(u, p) {
    const labels = (p.artLabels && p.artLabels.length ? p.artLabels : ["IN", "STAGE 1", "STAGE 2", "OUT"]).slice(0, 4);
    const n = labels.length, w = 104, gap = (528 - n * w) / Math.max(n - 1, 1);
    let boxes = "", arrows = "";
    labels.forEach((t, i) => {
      const x = 136 + i * (w + gap), last = i === n - 1;
      boxes += `<path d="${chamfer(x, 132, w, 56, 10)}" fill="${last ? C.orange : "rgba(14,30,77,.9)"}" stroke="${last ? C.orange : C.cyan}" stroke-width="1.5"/>
        <text x="${x + w / 2}" y="165" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${last ? C.night : C.ice}">${String(t).slice(0, 12)}</text>`;
      if (!last) arrows += `<path d="M${x + w + 4} 160 H${x + w + gap - 6}" stroke="${C.sky}" stroke-width="2"/><path d="M${x + w + gap - 12} 154 L${x + w + gap - 5} 160 L${x + w + gap - 12} 166" fill="none" stroke="${C.sky}" stroke-width="2"/>`;
    });
    let bits = "";
    for (let i = 0; i < 26; i++) {
      const on = [1, 2, 5, 8, 9, 13, 17, 18, 19, 22, 26].includes(i);
      bits += `<rect x="${140 + i * 20}" y="78" width="12" height="12" fill="${on ? C.sky : "rgba(157,187,245,.18)"}"${on ? ` filter="url(#s${u})"` : ""}/><rect x="${140 + i * 20}" y="78" width="12" height="12" fill="${on ? C.sky : "none"}"/>`;
    }
    const square = "M136 250 H170 V222 H230 V250 H300 V222 H330 V250 H410 V222 H480 V250 H520 V222 H600 V250 H680";
    return frame(u, `${bits}${arrows}${boxes}${glowLine(u, square, C.pink, 2)}<path class="spark" d="${square}" fill="none" stroke="#fff" stroke-width="3"/>`,
      { label: "RTL // DATAPATH", ax: 400, ay: 160 });
  },

  analog(u) {
    return frame(u, `
      ${glowLine(u, sine(120, 340, 160, 16, 2.5), C.sky, 2)}
      ${glowLine(u, sine(490, 690, 160, 52, 2), C.orange, 2.5)}
      <path d="M360 95 V225 L478 160 Z" fill="${C.chip}" stroke="${C.cyan}" stroke-width="1.5"/>
      <text x="374" y="134" font-family="${MONO}" font-size="16" fill="${C.ice}">−</text>
      <text x="374" y="198" font-family="${MONO}" font-size="16" fill="${C.ice}">+</text>
      <path d="M340 128 H360 M340 192 H360 M478 160 H490" stroke="${C.cyan}" stroke-width="1.5"/>
      <path d="M350 128 V64 H392 l6 -10 l10 20 l10 -20 l10 20 l10 -20 l10 20 l6 -10 H500 V160" fill="none" stroke="${C.line}" stroke-width="2"/>
      <circle cx="500" cy="160" r="4" fill="${C.sky}"/>`,
      { label: "FIG // ANALOG AMPLIFIER", ax: 420, ay: 160, b: "#C2410C", bx: 600 });
  },

  wing(u) {
    const foil = "M130 170 C 190 104, 400 96, 680 158 C 420 194, 220 206, 130 170 Z";
    let mesh = "";
    for (let x = 150; x < 680; x += 26) mesh += `<path d="M${x} 90 V215"/>`;
    let arrows = "";
    [250, 350, 450, 550].forEach((x) => (arrows += `<path d="M${x} 38 V92" stroke="${C.orange}" stroke-width="2"/><path d="M${x - 7} 82 L${x} 94 L${x + 7} 82" fill="none" stroke="${C.orange}" stroke-width="2"/>`));
    return frame(u, `
      <defs>
        <clipPath id="f${u}"><path d="${foil}"/></clipPath>
        <linearGradient id="h${u}" x1="0" x2="1"><stop offset="0" stop-color="#FF8A1F"/><stop offset=".2" stop-color="#FFC23D"/><stop offset=".45" stop-color="#38BDF8"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient>
      </defs>
      <g clip-path="url(#f${u})"><rect x="120" y="80" width="580" height="140" fill="url(#h${u})" opacity=".85"/><g stroke="rgba(5,10,34,.45)" stroke-width="1">${mesh}</g></g>
      <path d="${foil}" fill="none" stroke="${C.ice}" stroke-width="1.5"/>
      <path d="M116 120 V220" stroke="${C.ice}" stroke-width="2"/>
      <g stroke="${C.label}" stroke-width="1.2">${[124, 140, 156, 172, 188, 204].map((y) => `<path d="M104 ${y + 12} L116 ${y}"/>`).join("")}</g>
      ${arrows}
      <text x="560" y="246" font-family="${MONO}" font-size="11" fill="${C.label}">σ max ← root</text>`,
      { label: "FEA // STRESS CONTOUR", ax: 420, ay: 170 });
  },

  detect(u) {
    const box = (x, y, w, h, color, tag) => {
      const c = 14;
      return `<g fill="none" stroke="${color}" stroke-width="2.5">
          <path d="M${x} ${y + c} V${y} H${x + c}"/><path d="M${x + w - c} ${y} H${x + w} V${y + c}"/>
          <path d="M${x} ${y + h - c} V${y + h} H${x + c}"/><path d="M${x + w - c} ${y + h} H${x + w} V${y + h - c}"/></g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity=".08"/>
        <rect x="${x}" y="${y - 20}" width="${tag.length * 8 + 14}" height="18" fill="${color}"/>
        <text x="${x + 7}" y="${y - 7}" font-family="${MONO}" font-size="11" fill="${C.night}">${tag}</text>`;
    };
    const car = (x, y, w) => `<path d="M${x} ${y} h${w} v-${w * 0.22} l-${w * 0.18} -${w * 0.16} h-${w * 0.5} l-${w * 0.16} ${w * 0.16} z" fill="rgba(157,187,245,.25)"/><circle cx="${x + w * 0.22}" cy="${y}" r="${w * 0.08}" fill="rgba(157,187,245,.4)"/><circle cx="${x + w * 0.78}" cy="${y}" r="${w * 0.08}" fill="rgba(157,187,245,.4)"/>`;
    return frame(u, `
      <g stroke="rgba(157,187,245,.35)" stroke-width="1.5" fill="none">
        <path d="M120 96 H680"/><path d="M180 280 L400 96"/><path d="M620 280 L400 96"/>
      </g>
      <path d="M400 110 V280" stroke="rgba(255,194,61,.5)" stroke-width="2" stroke-dasharray="14 12"/>
      ${car(190, 232, 110)}${car(440, 176, 70)}${car(560, 250, 120)}
      ${box(176, 186, 138, 60, C.sky, "car")}
      ${box(430, 140, 90, 46, C.orange, "car")}
      ${box(548, 200, 144, 64, C.pink, "car")}`,
      { label: "VISION // OBJECT DETECTION", ax: 400, ay: 120 });
  },

  mesh(u) {
    const cx = 400, cy = 160, r = 108;
    let lines = "";
    for (const phi of [-60, -30, 0, 30, 60]) {
      const t = (phi * Math.PI) / 180, rx = r * Math.cos(t);
      lines += `<ellipse cx="${cx}" cy="${(cy + r * Math.sin(t)).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.22).toFixed(1)}"/>`;
    }
    for (const th of [0, 30, 60, 90, 120, 150]) {
      lines += `<ellipse cx="${cx}" cy="${cy}" rx="${Math.abs(r * Math.cos((th * Math.PI) / 180)).toFixed(1)}" ry="${r}"/>`;
    }
    return frame(u, `
      <defs>
        <clipPath id="c${u}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
        <radialGradient id="r${u}" cx=".35" cy=".35" r=".6"><stop offset="0" stop-color="#FF8A1F" stop-opacity=".95"/><stop offset=".4" stop-color="#C026D3" stop-opacity=".6"/><stop offset="1" stop-color="#1D4ED8" stop-opacity=".1"/></radialGradient>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#r${u})"/>
      <g clip-path="url(#c${u})" fill="none" stroke="rgba(224,242,254,.45)" stroke-width="1">${lines}</g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ice}" stroke-width="1.5"/>
      <g font-family="${MONO}" font-size="11" fill="${C.label}">
        <path d="M352 118 L250 80 H150" stroke="${C.cyan}" fill="none"/><text x="150" y="72">float4 data</text>
        <path d="M470 210 L560 250 H660" stroke="${C.cyan}" fill="none"/><text x="572" y="270">HLSL · Unity</text>
      </g>
      <circle cx="352" cy="118" r="4" fill="${C.orange}"/><circle cx="470" cy="210" r="4" fill="${C.sky}"/>`,
      { label: "GPU // SHADER VISUALIZATION", ax: 400, ay: 160 });
  },

  chess(u) {
    const x0 = 450, y0 = 56, s = 26;
    let cells = "";
    const hot = { "2,5": C.sky, "4,4": C.sky, "1,2": C.sky, "3,1": C.orange };
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const color = hot[`${c},${r}`];
      if (color) cells += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${color}" opacity=".85"/>`;
      else if ((r + c) % 2) cells += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="rgba(157,187,245,.13)"/>`;
    }
    const hex = ["0x0000000000FF0000", "0x00000000000000FF", "0x0042000000004200", "0x1000000000000010", "0xFFFF00000000FFFF"];
    return frame(u, `
      ${cells}
      <rect x="${x0}" y="${y0}" width="${s * 8}" height="${s * 8}" fill="none" stroke="${C.cyan}" stroke-width="1.5"/>
      <path d="M${x0 + 3.5 * s} ${y0 + 1.5 * s} V${y0 + 3.5 * s} H${x0 + 4.5 * s}" fill="none" stroke="${C.orange}" stroke-width="3"/>
      <text x="${x0 + 3.5 * s}" y="${y0 + 1.5 * s + 6}" text-anchor="middle" font-size="18" fill="${C.night}">♞</text>
      <g font-family="${MONO}" font-size="13">${hex.map((h, i) => `<text x="120" y="${100 + i * 30}" fill="${i === 2 ? C.sky : C.label}">${h}</text>`).join("")}</g>
      <path d="M290 160 H${x0 - 16}" stroke="${C.sky}" stroke-width="1.5" stroke-dasharray="4 6"/>`,
      { label: "BITBOARD // MOVE GENERATION", ax: 540, ay: 160 });
  },

  data(u) {
    let doc = "";
    [104, 120, 136, 152, 168, 184, 200].forEach((y, i) => (doc += `<path d="M142 ${y} H${i % 3 === 2 ? 196 : 218}" stroke="rgba(157,187,245,.45)" stroke-width="3"/>`));
    let rows = "";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
      const lit = (r === 1 && c === 2) || (r === 3 && c === 0) || (r === 2 && c === 3);
      rows += `<rect x="${440 + c * 60}" y="${92 + r * 30}" width="56" height="26" fill="${r === 0 ? "rgba(56,189,248,.5)" : lit ? "rgba(255,138,31,.75)" : "rgba(157,187,245,.12)"}"/>`;
    }
    const flow = "M250 160 H420";
    return frame(u, `
      <path d="${chamfer(126, 76, 108, 150, 18)}" fill="${C.chip}" stroke="${C.cyan}" stroke-width="1.5"/>
      ${doc}
      <text x="180" y="248" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.label}">PDF · XLSX</text>
      ${glowLine(u, flow, C.sky, 2)}<path class="spark s2" d="${flow}" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M410 152 L422 160 L410 168" fill="none" stroke="${C.sky}" stroke-width="2"/>
      <text x="335" y="146" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.ice}">clean · transform</text>
      ${rows}
      <text x="560" y="256" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.label}">CSV → SQL</text>`,
      { label: "ETL // DATA PIPELINE", ax: 380, ay: 160 });
  },
};

// Picks a graphic from the project's `art:` field, or guesses from its tags.
export function projectArt(p, uid) {
  let kind = p.art;
  if (!kinds[kind]) {
    const t = (p.tags || []).map((x) => x.toLowerCase());
    kind = t.includes("fpga") ? "pipeline" : t.includes("aerospace") ? "wing" : t.includes("ml") ? "detect"
      : t.includes("hardware") ? "pcb" : t.includes("graphics") ? "mesh" : "data";
  }
  return kinds[kind](`a${uid}`, p);
}

export const artKinds = Object.keys(kinds);
