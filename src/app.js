"use strict";
/* Wood Vinegar app. PACKS (language packs), SOURCES and BUILD are inlined by build.py. */
const APP_URL = "https://stanleywoosweeleong.github.io/woodvinegar/";
const SECTIONS = ["home", "make", "refine", "compounds", "uses", "calc", "safety", "quiz", "glossary", "sources"];
const LANGS = ["en", "zh-Hans", "zh-Hant", "ms"];
const LS = { lang: "wv-lang", theme: "wv-theme", sec: "wv-sec" };
/* Each section remembers where the reader left it, so Previous, Next or the section list
   return to the same spot (for example, back to the Farm uses card after the calculator).
   Cleared when the language changes: the same pixel offset would be a different card. */
const lastY = {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let L = "en", P = PACKS.en, cur = "home";

/* ---------- text helpers ---------- */
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
/* **bold**, *italic*, {3} or {3,7} citations */
function fmt(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\*(.+?)\*/g, "<i>$1</i>")
    .replace(/\[a\]/g, "[<i>a</i>]") // benzo[a]pyrene: the locant is italic by convention
    .replace(/\s*\{([\d,\s]+)\}/g, (m, list) => '<sup class="cite">[' + list.split(",").map(n => n.trim()).filter(Boolean)
      .map(n => `<a href="#src-${n}" data-src="${n}" aria-label="${esc(P.ui.source)} ${n}">${n}</a>`).join(",") + "]</sup>");
}
function get(path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), P); }
const paras = a => (Array.isArray(a) ? a : [a]).map(p => `<p>${fmt(p)}</p>`).join("");
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
const num = n => n.toLocaleString(L === "ms" ? "ms-MY" : L.startsWith("zh") ? "zh-CN" : "en-GB", { maximumFractionDigits: n < 10 ? 1 : 0 });

/* ---------- section renderers ---------- */
const R = {};

R.home = h => `
  <h2>${fmt(h.title)}</h2>
  <p class="lead">${fmt(h.lead)}</p>
  <div class="names">${h.names.map(n => `<span class="pill">${esc(n)}</span>`).join("")}</div>
  <figure class="fig" id="cycleFig">${cycleSVG(h.cycle)}<figcaption>${fmt(h.cycle.caption)}</figcaption></figure>
  <h3>${fmt(h.benefitsTitle)}</h3>
  <div class="grid">${h.benefits.map(b => `<div class="card"><div class="hd"><span class="ico" aria-hidden="true">${b.icon}</span><h3>${fmt(b.t)}</h3></div><p>${fmt(b.d)}</p></div>`).join("")}</div>
  <div class="note warn" style="margin-top:14px">${fmt(h.honest)}</div>
`;

R.make = m => `
  <h2>${fmt(m.title)}</h2>
  <p class="lead">${fmt(m.lead)}</p>
  <figure class="fig">
    <h3>${fmt(m.kilnFig.title)}</h3>
    <div id="kilnSvg"></div>
    <div class="ctl"><label for="kilnT">${fmt(m.kilnFig.label)}: <span class="readout" id="kilnRead"></span></label>
    <div class="playrow"><button type="button" class="btn alt play" id="kilnPlay" aria-pressed="false"></button>
    <input type="range" id="kilnT" min="40" max="250" step="any" value="60"></div></div>
    <div id="kilnStatus" class="status" aria-live="polite"></div>
    <figcaption>${fmt(m.kilnFig.caption)}</figcaption>
  </figure>
  <h3>${fmt(m.stepsTitle)}</h3>
  <ol class="steps">${m.steps.map((s, i) => `<li><h3>${fmt(s.t)}</h3>${paras(s.d)}${i === m.steps.length - 1 ? `<figure class="fig inset">${yieldSVG(m.yieldFig)}<figcaption>${fmt(m.yieldFig.caption)}</figcaption></figure>` : ""}</li>`).join("")}</ol>
  <figure class="fig"><h3>${fmt(m.condFig.title)}</h3>${condSVG(m.condFig)}<figcaption>${fmt(m.condFig.caption)}</figcaption></figure>
  <h3>${fmt(m.kilnsTitle)}</h3>
  <div class="grid">${m.kilns.map((k, i) => `<div class="card"><div class="hd"><span class="pic">${kilnPic(i)}</span><h3>${fmt(k.t)}</h3></div>${paras(k.d)}</div>`).join("")}</div>
  <h3 style="margin-top:16px">${fmt(m.feedTitle)}</h3>
  <p>${fmt(m.feedLead)}</p>
  <div class="tbl kv"><table><thead><tr>${m.feedHead.map(x => `<th>${fmt(x)}</th>`).join("")}</tr></thead>
  <tbody>${m.feeds.map(f => `<tr><td><b>${fmt(f.name)}</b></td><td>${fmt(f.note)}</td></tr>`).join("")}</tbody></table></div>
  <div class="note">${paras(m.bambooNote)}</div>
  <div class="note warn">${fmt(m.avoid)}</div>`;

R.refine = r => `
  <h2>${fmt(r.title)}</h2>
  <p class="lead">${fmt(r.lead)}</p>
  <figure class="fig">
    <h3>${fmt(r.jarFig.title)}</h3>
    <div id="jarSvg"></div>
    <div class="ctl"><label for="jarM">${fmt(r.jarFig.label)}: <span class="readout" id="jarRead"></span></label>
    <div class="playrow"><button type="button" class="btn alt play" id="jarPlay" aria-pressed="false"></button>
    <input type="range" id="jarM" min="0" max="6" step="any" value="0"></div></div>
    <div id="jarStatus" class="status" aria-live="polite"></div>
    <figcaption>${fmt(r.jarFig.caption)}</figcaption>
  </figure>
  <h3>${fmt(r.stepsTitle)}</h3>
  <figure class="fig">${flowSVG(r.flowFig)}</figure>
  <ol class="steps">${r.steps.map(s => `<li><h3>${fmt(s.t)}</h3>${paras(s.d)}</li>`).join("")}</ol>
  <h3>${fmt(r.qualityTitle)}</h3>
  <p>${fmt(r.qualityLead)}</p>
  <figure class="fig">${phSVG(r.phFig)}<figcaption>${fmt(r.phFig.caption)}</figcaption></figure>
  <div class="tbl"><table><thead><tr>${r.qualityHead.map(x => `<th>${fmt(x)}</th>`).join("")}</tr></thead>
  <tbody>${r.quality.map(q => `<tr>${q.map((c, i) => `<td>${i ? fmt(c) : "<b>" + fmt(c) + "</b>"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <div class="card"><h3>${fmt(r.checksTitle)}</h3><ul>${r.checks.map(c => `<li>${fmt(c)}</li>`).join("")}</ul></div>`;

R.compounds = c => `
  <h2>${fmt(c.title)}</h2>
  <p class="lead">${fmt(c.lead)}</p>
  <figure class="fig"><h3>${fmt(c.mixFig.title)}</h3><div id="mixSvg"></div><div class="legend" id="mixLegend"></div><figcaption>${fmt(c.mixFig.caption)}</figcaption></figure>
  <figure class="fig"><h3>${fmt(c.originFig.title)}</h3>${originSVG(c.originFig)}<figcaption>${fmt(c.originFig.caption)}</figcaption></figure>
  <h3>${fmt(c.classesTitle)}</h3>
  <div class="chips" id="cmpChips" role="group" aria-label="${esc(c.classesTitle)}">
    <button type="button" class="chip" data-f="all" aria-pressed="true">${esc(c.filterAll)}</button>
    ${c.classes.map(k => `<button type="button" class="chip" data-f="${k.id}" aria-pressed="false">${esc(k.name)}</button>`).join("")}
  </div>
  <div id="cmpList">${c.classes.map(k => `<div class="card" data-cls="${k.id}">
    <div class="hd"><span class="ico" aria-hidden="true" style="background:${CLS_COL[k.id] || "var(--surface2)"}33">${k.icon}</span><h3>${fmt(k.name)}</h3></div>
    <p class="muted">${fmt(k.share)}</p>
    ${paras(k.does)}
    <div class="tbl kv"><table><thead><tr><th>${esc(c.cmpHead[0])}</th><th>${esc(c.cmpHead[1])}</th></tr></thead><tbody>
    ${k.examples.map(e => `<tr><td><b>${fmt(e.n)}</b></td><td>${fmt(e.role)}</td></tr>`).join("")}</tbody></table></div></div>`).join("")}
  </div>
  <figure class="fig">
    <h3>${fmt(c.doseFig.title)}</h3>
    <div id="doseSvg"></div>
    <div class="ctl"><label for="doseR">${fmt(c.doseFig.label)}: <span class="readout" id="doseRead"></span></label>
    <input type="range" id="doseR" min="0" max="100" step="1" value="62"></div>
    <div id="doseStatus" class="status" aria-live="polite"></div>
    <figcaption>${fmt(c.doseFig.caption)}</figcaption>
  </figure>`;

R.uses = u => `
  <h2>${fmt(u.title)}</h2>
  <p class="lead">${fmt(u.lead)}</p>
  <div class="note">${fmt(u.ratioNote)}</div>
  <figure class="fig" id="useMap">${useMapSVG(u.mapFig)}<figcaption>${fmt(u.mapFig.caption)}</figcaption></figure>
  <div class="chips" id="useChips" role="group" aria-label="${esc(u.filterLabel)}">
    <button type="button" class="chip" data-f="all" aria-pressed="true">${esc(u.cats.all)}</button>
    ${Object.keys(u.cats).filter(k => k !== "all").map(k => `<button type="button" class="chip" data-f="${k}" aria-pressed="false">${esc(u.cats[k])}</button>`).join("")}
  </div>
  <div id="useList">${u.items.map((it, i) => `<div class="card" data-cat="${it.cat}">
    <div class="hd"><span class="ico" aria-hidden="true">${it.icon}</span><h3>${fmt(it.t)}</h3></div>
    <p><span class="muted">${esc(u.rateLabel)}:</span> <span class="rate">${fmt(it.rate)}</span></p>
    ${it.fig === "calcium" ? `<figure class="fig inset">${calSVG(u.calFig)}<figcaption>${fmt(u.calFig.caption)}</figcaption></figure>` : ""}
    ${Array.isArray(it.how) ? `<p><b>${esc(u.howLabel)}:</b></p><ol class="steps-ol">${it.how.map(x => `<li>${fmt(x)}</li>`).join("")}</ol>` : `<p><b>${esc(u.howLabel)}:</b> ${fmt(it.how)}</p>`}
    ${it.often ? `<p><b>${esc(u.oftenLabel)}:</b> ${fmt(it.often)}</p>` : ""}
    <p><b>${esc(u.whyLabel)}:</b> ${fmt(it.why)}</p>
    ${it.caution ? `<p class="muted"><b>${esc(u.cautionLabel)}:</b> ${fmt(it.caution)}</p>` : ""}
    ${it.calc ? `<button type="button" class="btn alt" data-calc="${i}">${esc(u.toCalc)}</button>` : ""}
  </div>`).join("")}</div>
  <h3>${fmt(u.evidenceTitle)}</h3>
  <p>${fmt(u.evidenceLead)}</p>
  <div class="tbl"><table><thead><tr>${u.evidenceHead.map(x => `<th>${fmt(x)}</th>`).join("")}</tr></thead>
  <tbody>${u.evidence.map(e => `<tr>${e.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
  <h3 id="local">${fmt(u.local.title)}</h3>
  <p>${fmt(u.local.lead)}</p>
  <div class="grid g2">${u.local.items.map(k => `<div class="card"><div class="hd"><span class="ico" aria-hidden="true">${k.icon}</span><h3>${fmt(k.t)}</h3></div>
    <p class="dose"><span class="muted">${esc(u.rateLabel)}:</span> <span class="rate">${fmt(k.rate)}</span></p>
    <p>${fmt(k.d)}</p></div>`).join("")}</div>
  <div class="note">${fmt(u.local.gap)}</div>
  <h3>${fmt(u.comboTitle)}</h3>
  <div class="grid">${u.combos.map(k => `<div class="card"><h3>${fmt(k.t)}</h3>${paras(k.d)}</div>`).join("")}</div>
  <h3 id="charAsh">${fmt(u.charAsh.title)}</h3>
  <p>${fmt(u.charAsh.lead)}</p>
  <figure class="fig">${charAshSVG(u.charAsh.fig)}<figcaption>${fmt(u.charAsh.fig.caption)}</figcaption></figure>
  <div class="grid g2">${u.charAsh.items.map(k => `<div class="card"><div class="hd"><span class="ico" aria-hidden="true">${k.icon}</span><h3>${fmt(k.t)}</h3></div>
    <p class="dose"><span class="muted">${esc(u.rateLabel)}:</span> <span class="rate">${fmt(k.rate)}</span></p>
    <ul class="pts">${k.points.map(x => `<li>${fmt(x)}</li>`).join("")}</ul></div>`).join("")}</div>
  <div class="note warn">${fmt(u.charAsh.rule)}</div>`;

R.calc = c => `
  <h2>${fmt(c.title)}</h2>
  <p class="lead">${fmt(c.lead)}</p>
  <div class="card">
    <div class="field"><label for="cUse">${esc(c.useLabel)}</label>
      <select id="cUse">${c.uses.map((u, i) => `<option value="${i}">${esc(u.t)}</option>`).join("")}</select></div>
    <div class="field"><label for="cRatio">${esc(c.ratioLabel)}</label>
      <input type="number" id="cRatio" min="1" max="5000" step="1" inputmode="numeric"></div>
    <div class="field"><label for="cTank">${esc(c.tankLabel)}</label>
      <select id="cTank">${c.tanks.map((t, i) => `<option value="${i}">${esc(t)}</option>`).join("")}</select></div>
    <div class="field" id="cLitresWrap"><label for="cLitres">${esc(c.litresLabel)}</label>
      <input type="number" id="cLitres" min="0.1" max="100000" step="0.1" inputmode="decimal" value="16"></div>
  </div>
  <div class="card" aria-live="polite">
    <div class="row" style="align-items:center">
      <div id="tankSvg"></div>
      <div><div class="muted">${esc(c.addLabel)}</div><div class="big" id="cOut"></div><div id="cOut2"></div><div class="muted" id="cOut3"></div></div>
    </div>
    <p class="status bad" id="cWarn" hidden></p>
  </div>
  <div class="note" id="cTip"></div>
  <div class="note warn">${fmt(c.warn)}</div>`;

R.safety = s => `
  <h2>${fmt(s.title)}</h2>
  <p class="lead">${fmt(s.lead)}</p>
  <figure class="fig">${safetySVG(s.fig)}<figcaption>${fmt(s.fig.caption)}</figcaption></figure>
  <div class="grid">
    <div class="card"><h3>✅ ${fmt(s.doTitle)}</h3><ul>${s.dos.map(x => `<li>${fmt(x)}</li>`).join("")}</ul></div>
    <div class="card"><h3>⛔ ${fmt(s.dontTitle)}</h3><ul>${s.donts.map(x => `<li>${fmt(x)}</li>`).join("")}</ul></div>
  </div>
  <div class="card" style="margin-top:12px"><h3>${fmt(s.riskTitle)}</h3>${s.risks.map(x => `<details><summary>${fmt(x.t)}</summary>${paras(x.d)}</details>`).join("")}</div>
  <div class="card"><h3>${fmt(s.buyTitle)}</h3><ul>${s.buy.map(x => `<li>${fmt(x)}</li>`).join("")}</ul></div>
  <div class="note">${fmt(s.limits)}</div>`;

R.quiz = q => `
  <h2>${fmt(q.title)}</h2>
  <p class="lead">${fmt(q.lead)}</p>
  <div class="card" id="quizBox"></div>`;

R.glossary = g => `
  <h2>${fmt(g.title)}</h2>
  <p class="lead">${fmt(g.lead)}</p>
  <div class="card">${g.items.map(x => `<details><summary>${fmt(x.t)}</summary><p>${fmt(x.d)}</p></details>`).join("")}</div>`;

R.sources = s => `
  <h2>${fmt(s.title)}</h2>
  <p class="lead">${fmt(s.lead)}</p>
  <ol class="src">${SOURCES.map((x, i) => `<li id="src-${i + 1}" lang="en">${esc(x.c)}${x.u ? ` <a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.u.replace(/^https?:\/\/(dx\.)?/, ""))}</a>` : ""}</li>`).join("")}</ol>
  <p class="foot">${esc(BUILD.date)} · <span class="wb-more" data-t="ui.moreApps">${esc(P.ui.moreApps)}</span>${L.startsWith("zh") ? "" : " "}<a class="wb-link" href="https://woobrothers.my/" translate="no">Woo Brothers · woobrothers.my</a></p>`;

/* ---------- pictures (drawn in code: offline, themed, translated) ---------- */
const CLS_COL = { acids: "#D9902B", phenols: "#8A4B12", ketones: "#2B5B84", furans: "#6B8E23", alcohols: "#7A5AA6", sugars: "#B0526B", tar: "#333333" };
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* ---- Small teaching pictures (drawn here so they work offline and follow the theme) ---- */
// a label too wide for its box goes on two lines, split at the space (or 、) nearest the middle
function wrap2(t, max = 14) {
  const wide = [...t].reduce((n, ch) => n + (/[　-鿿]/.test(ch) ? 2 : 1), 0);
  if (wide <= max) return [t];
  const cuts = [...t.matchAll(/[ 、，]/g)].map(m => m.index);
  if (!cuts.length) { const h = Math.ceil(t.length / 2); return /[\u3000-\u9fff]/.test(t) ? [t.slice(0, h), t.slice(h)] : [t]; } // Chinese can break anywhere
  const at = cuts.reduce((a, b) => Math.abs(b - t.length / 2) < Math.abs(a - t.length / 2) ? b : a);
  return [t.slice(0, at + (t[at] === " " ? 0 : 1)).trim(), t.slice(at + 1).trim()];
}
// rough width of a label (Chinese characters are about 1 em, Latin letters about .55 em), to keep it inside a picture
const textW = (t, size) => [...t].reduce((n, ch) => n + (/[\u3000-\u9fff]/.test(ch) ? 1 : .55), 0) * size;
// a centred label of one or two lines; y is the first baseline
const lbl = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 16}" font-weight="${o.w || 600}" text-anchor="${o.a || "middle"}" fill="${o.fill || "var(--ink)"}">${wrap2(t, o.max || 14).map((s, i) => `<tspan x="${x}" dy="${i ? Math.round((o.size || 16) * 1.2) : 0}">${esc(s)}</tspan>`).join("")}</text>`;
// four numbered panels in a 2 × 2 grid (calcium steps, safety)
function panels4(draw, labels, numbered) {
  return [0, 1, 2, 3].map(i => {
    const x = 5 + (i % 2) * 180, y = 5 + Math.floor(i / 2) * 184;
    return `<g transform="translate(${x} ${y})"><rect width="170" height="176" rx="14" fill="var(--surface2)" stroke="var(--line)"/>
      ${numbered ? `<circle cx="20" cy="20" r="14" fill="var(--accent)"/><text x="20" y="25.8" font-size="16" font-weight="800" text-anchor="middle" fill="var(--accent-ink)">${i + 1}</text>` : ""}
      ${draw[i]}${lbl(85, wrap2(labels[i], 17).length > 1 ? 140 : 150, labels[i], { max: 17 })}</g>`;
  }).join("");
}

/* How it is made, step 5: a green bamboo pole on the flue as a condenser */
function condSVG(f) {
  const c = 0.970, s = 0.242, P = d => [104 + d * c, 74 + d * s];   // points along the pole (rotated 14°)
  const holes = [118, 134].map(d => P(d));
  const drips = holes.map(([x, y], i) => `<path class="drip" style="animation-delay:${i * .8}s" d="M${x} ${y + 12} q-4 7 0 10 q4 -3 0 -10z" fill="#C98A3A"/>`).join("");
  const [jx, jy] = P(155);
  return `<svg viewBox="0 0 360 242" role="img" aria-label="${esc(f.caption)}">
    <path d="M8 212 Q8 128 66 128 Q124 128 124 212 Z" fill="#9A5428"/>
    ${lbl(66, 196, f.kiln, { fill: "#FFF3DC" })}
    <rect x="94" y="66" width="20" height="74" fill="#5A3A22"/>
    <circle class="anim-smoke" cx="104" cy="58" r="10" fill="#E8E3D6" opacity=".8"/>
    <g transform="translate(104 74) rotate(14)">
      <rect x="0" y="-10" width="240" height="20" rx="10" fill="#6FA04A"/>
      <rect x="0" y="-10" width="240" height="6" rx="3" fill="#8DBE63"/>
      ${[75, 155].map(d => `<rect x="${d - 3}" y="-11" width="6" height="22" rx="2" fill="#4E7F33"/>`).join("")}
      ${[118, 134].map(d => `<circle cx="${d}" cy="4" r="4" fill="#2E3B1F"/>`).join("")}
    </g>
    ${drips}
    <path d="M208 168 h56 v40 a6 6 0 0 1 -6 6 h-44 a6 6 0 0 1 -6 -6z" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/>
    <rect x="211" y="196" width="50" height="15" rx="3" fill="#C98A3A"/>
    ${lbl(236, 232, f.collector, { w: 500, size: 16 })}
    ${lbl(214, 46, f.pole, { max: 22 })}
    <path d="M${jx} ${jy - 13} L${jx + 14} ${jy - 30}" stroke="var(--muted)" stroke-width="1.5"/>
    ${lbl(jx + 18, jy - 34, f.joint, { a: "start", w: 500, size: 16 })}
    <path d="M${holes[0][0] - 5} ${holes[0][1] + 8} L160 136" stroke="var(--muted)" stroke-width="1.5"/>
    ${lbl(152, 154, f.holes, { w: 500, size: 16, max: 12 })}
  </svg>`;
}

/* Farm uses, charcoal and ash: the same bamboo, burnt two ways */
function charAshSVG(f) {
  const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--accent)" stroke-width="3" marker-end="url(#ah2)"/>`;
  const chunk = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 -12 L14 -16 L24 4 L6 16 L-22 10z" fill="#2B2622"/>${[[-8, -3], [4, 4], [12, -6], [-12, 5]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.4" fill="#5C534B"/>`).join("")}</g>`;
  return `<svg viewBox="0 0 360 262" role="img" aria-label="${esc(f.caption)}">
    <defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    <rect x="112" y="10" width="136" height="24" rx="10" fill="#7FAE54"/>
    ${[150, 210].map(x => `<rect x="${x - 3}" y="9" width="6" height="26" rx="2" fill="#4E7F33"/>`).join("")}
    ${lbl(180, 58, f.bamboo)}
    ${arrow(166, 66, 124, 116)}${arrow(194, 66, 236, 116)}
    ${lbl(60, 84, f.kiln, { w: 500, size: 16, max: 11 })}
    ${lbl(300, 84, f.open, { w: 500, size: 16, max: 11 })}
    ${chunk(70, 150, -8)}${chunk(110, 158, 12)}${chunk(88, 176, -20)}
    <path d="M222 190 Q232 146 270 140 Q308 146 318 190 Z" fill="#B9B3AA"/>
    ${[[248, 168], [266, 156], [286, 172], [300, 182], [258, 182], [276, 178]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="#E8E4DD"/>`).join("")}
    ${lbl(90, 214, f.charcoal, { w: 800, size: 17, max: 18 })}${lbl(270, 214, f.ash, { w: 800, size: 17, max: 18 })}
    ${lbl(90, 236, f.charcoalNote, { w: 500, size: 16, max: 16, fill: "var(--muted)" })}
    ${lbl(270, 236, f.ashNote, { w: 500, size: 16, max: 16, fill: "var(--muted)" })}
  </svg>`;
}

/* Farm uses, liquid calcium: the method in four pictures */
function calSVG(f) {
  const tank = `<rect x="40" y="34" width="54" height="72" rx="6" fill="#D9A55B" stroke="#6B4A2A" stroke-width="2"/>
    <rect x="41" y="35" width="52" height="7" fill="#5E4426"/><rect x="41" y="88" width="52" height="17" rx="4" fill="#1F1A16"/>
    <path d="M70 66 C72 50 102 40 118 58 L118 92" stroke="#4A6A8A" stroke-width="3.5" fill="none"/>
    <rect x="106" y="88" width="26" height="20" rx="4" fill="#E7B86A" stroke="#6B4A2A" stroke-width="1.5"/>`;
  const shells = `<path d="M38 104 Q85 132 132 104 Z" fill="#B88A5E"/>
    ${[[56, 80, 0], [78, 72, 30], [100, 82, -20], [70, 94, 60], [92, 96, 10], [114, 94, -40], [84, 86, 80]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M-9 -5 L8 -7 L10 4 L-6 7z" fill="#F3EBDD" stroke="#C9B99E" stroke-width="1"/>`).join("")}`;
  const jar = `<path d="M50 40 h70 v64 a8 8 0 0 1 -8 8 h-54 a8 8 0 0 1 -8 -8z" fill="var(--surface)" stroke="var(--muted)" stroke-width="2"/>
    <path d="M51 66 h68 v38 a7 7 0 0 1 -7 7 h-54 a7 7 0 0 1 -7 -7z" fill="#D9A55B" opacity=".85"/>
    <path d="M46 40 Q85 30 124 40" stroke="#C9B99E" stroke-width="6" fill="none"/>
    ${[[62, 104], [76, 106], [92, 104], [106, 106]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M-6 -3 L6 -4 L7 3 L-5 4z" fill="#F3EBDD"/>`).join("")}
    ${[[70, 92, 3], [88, 84, 4], [100, 74, 3], [80, 76, 2.5]].map(([x, y, r], i) => `<circle class="anim-smoke" style="animation-delay:${i * .6}s" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#FFF3DC" stroke-width="1.5"/>`).join("")}`;
  const spray = `<rect x="54" y="52" width="40" height="56" rx="10" fill="#4A7FB0"/><rect x="62" y="40" width="24" height="14" rx="3" fill="#2F5878"/>
    <path d="M86 46 h22 l6 -4" stroke="#2F5878" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[124, 34], [132, 42], [126, 50], [138, 32], [140, 48], [132, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#7FB2D9"/>`).join("")}
    <path d="M104 96 q6 -12 14 -6 q-2 -10 8 -12 q4 8 -2 14 q8 2 4 10z" fill="#6FA04A"/>`;
  return `<svg viewBox="0 0 360 370" role="img" aria-label="${esc(f.caption)}">${panels4([tank, shells, jar, spray], f.steps, true)}</svg>`;
}

/* Safety: gloves, eye protection, storage and the one mix to avoid */
function safetySVG(f) {
  const glove = `<g transform="translate(85 72)" fill="#E07B39">${[-21, -8, 5, 18].map((x, i) => `<rect x="${x - 5}" y="${-44 + (i === 0 || i === 3 ? 8 : 0)}" width="11" height="40" rx="5.5"/>`).join("")}
    <rect x="-27" y="-14" width="56" height="46" rx="14"/><rect x="-39" y="-12" width="12" height="34" rx="6" transform="rotate(-28 -33 20)"/>
    <rect x="-24" y="28" width="50" height="14" rx="3" fill="#B85E27"/></g>`;
  const goggles = `<g transform="translate(85 74)"><path d="M-64 -4 Q-85 -2 -80 10 M64 -4 Q85 -2 80 10" stroke="#555" stroke-width="5" fill="none"/>
    <rect x="-64" y="-22" width="58" height="40" rx="16" fill="#9FD0E8" stroke="#2F3B45" stroke-width="5"/>
    <rect x="6" y="-22" width="58" height="40" rx="16" fill="#9FD0E8" stroke="#2F3B45" stroke-width="5"/>
    <path d="M-6 -6 Q0 -12 6 -6" stroke="#2F3B45" stroke-width="5" fill="none"/><path d="M-52 -12 l12 0 M18 -12 l12 0" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  const bottle = `<rect x="22" y="94" width="126" height="8" rx="2" fill="#8B5A2B"/>
    <rect x="62" y="26" width="16" height="12" rx="2" fill="#3A3A3A"/><path d="M58 38 h24 v8 l10 10 v38 h-44 v-38 l10 -10z" fill="#C98A3A" stroke="#6B4A2A" stroke-width="1.5"/>
    <rect x="52" y="62" width="36" height="20" rx="3" fill="#FFF8EA"/><path d="M58 70 h24 M58 76 h16" stroke="#8B5A2B" stroke-width="2.5"/>
    <path d="M118 94 v-46 M108 60 l10 -12 l10 12" stroke="var(--muted)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const nomix = `<path d="M40 44 h18 v8 l6 8 v44 h-30 v-44 l6 -8z" fill="#C98A3A"/><text x="76" y="88" font-size="26" font-weight="800" fill="var(--ink)">+</text>
    <path d="M96 104 v-40 l8 -8 h22 l8 8 v40z" fill="#D8D2C6" stroke="#8C857A" stroke-width="1.5"/>
    <circle cx="85" cy="74" r="50" fill="none" stroke="#C0392B" stroke-width="7"/><path d="M50 109 L120 39" stroke="#C0392B" stroke-width="7"/>`;
  return `<svg viewBox="0 0 360 370" role="img" aria-label="${esc(f.caption)}">${panels4([glove, goggles, bottle, nomix], f.items, false)}</svg>`;
}

/* How it is made: a small drawing for each kiln type (drum, brick, earth, industrial) */
const KILN_PICS = [
  `<rect x="30" y="18" width="34" height="40" rx="3" fill="#5D6B73"/><path d="M30 28h34M30 48h34" stroke="#43505A" stroke-width="2"/><rect x="58" y="8" width="7" height="14" fill="#3B4348"/><path d="M64 12 L90 20" stroke="#6FA04A" stroke-width="5" stroke-linecap="round"/><rect x="18" y="56" width="60" height="4" fill="#8A6A44"/>`,
  `<path d="M14 58 Q14 18 48 18 Q82 18 82 58 Z" fill="#B5523A"/>${[30, 40, 50].map(y => `<path d="M${22 - (50 - y) * .4} ${y}h${52 + (50 - y) * .8}" stroke="#8E3B28" stroke-width="1.5"/>`).join("")}<rect x="70" y="6" width="9" height="24" fill="#7A3324"/><rect x="40" y="44" width="16" height="14" rx="7" fill="#4A2118"/><rect x="8" y="56" width="80" height="4" fill="#8A6A44"/>`,
  `<path d="M8 58 Q20 20 48 20 Q76 20 88 58 Z" fill="#8A6A44"/>${[[34, 30], [56, 26], [70, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#3E2E1E"/><circle class="anim-smoke" cx="${x}" cy="${y - 6}" r="4" fill="#DDD8CC"/>`).join("")}<rect x="4" y="56" width="88" height="4" fill="#6B5034"/>`,
  `<rect x="10" y="24" width="44" height="34" fill="#9B8F80"/><path d="M10 24 l22 -12 l22 12z" fill="#7D7266"/><rect x="58" y="4" width="8" height="54" fill="#6D645A"/><rect x="72" y="30" width="18" height="28" rx="4" fill="#5D7F9E"/><path d="M66 14 H81 V30" stroke="#5D7F9E" stroke-width="4" fill="none"/><rect x="4" y="56" width="90" height="4" fill="#8A6A44"/>`];
const kilnPic = i => `<svg viewBox="0 0 96 64" aria-hidden="true" width="72" height="48">${KILN_PICS[i] || ""}</svg>`;

/* How it is made, step 6: what one small-kiln burn gave, by weight */
function yieldSVG(f) {
  const W = 300, x0 = 50, bar = (y, frac, col) => `<rect x="${x0}" y="${y}" width="${Math.max(3, W * frac)}" height="26" rx="4" fill="${col}" stroke="var(--muted)" stroke-opacity=".5"/>`;
  return `<svg viewBox="0 0 360 214" role="img" aria-label="${esc(f.caption)}">
    <text x="22" y="34" font-size="24" text-anchor="middle">🎋</text>${bar(14, 1, "#7FAE54")}${lbl(x0 + 8, 33, f.input + " · 90 kg", { a: "start", max: 40, fill: "#10283A" })}
    <text x="22" y="86" font-size="24" text-anchor="middle">⬛</text>${bar(66, 22.3 / 90, "#3A332D")}${lbl(x0 + W * 22.3 / 90 + 8, 85, f.charcoal + " · 22.3 kg", { a: "start", max: 40 })}
    <text x="22" y="138" font-size="24" text-anchor="middle">🧪</text>${bar(118, 2.24 / 90, "#C98A3A")}${lbl(x0 + 14, 137, f.vinegar + " · 2.24 L", { a: "start", max: 40 })}
    <path d="M${x0 + W * .3} 150 V160" stroke="var(--accent)" stroke-width="2.5"/><path d="M${x0 + W * .3} 186 V194" stroke="var(--accent)" stroke-width="3"/>
    ${lbl(x0 + W * .3, 176, f.theory + " · 30%", { max: 40, w: 500, size: 16, fill: "var(--muted)" })}
    <path d="M${x0} 190 H${x0 + W}" stroke="var(--line)" stroke-width="2"/>${[0, .25, .5, .75, 1].map(p => `<path d="M${x0 + W * p} 186 v8" stroke="var(--line)" stroke-width="2"/><text x="${x0 + W * p}" y="210" font-size="16" text-anchor="${p === 1 ? "end" : "middle"}" fill="var(--muted)">${p * 100}%</text>`).join("")}
  </svg>`;
}

/* Refining: the five steps at a glance */
function flowSVG(f) {
  const icons = [
    `<rect x="-14" y="-22" width="28" height="40" rx="4" fill="#D9A55B" stroke="#6B4A2A" stroke-width="1.5"/><rect x="-13" y="-21" width="26" height="4" fill="#5E4426"/><rect x="-13" y="8" width="26" height="9" rx="3" fill="#1F1A16"/>`,
    `<rect x="-20" y="-16" width="22" height="32" rx="3" fill="#D9A55B" stroke="#6B4A2A" stroke-width="1.5"/><path d="M-9 0 C-8 -26 18 -26 18 -4 V18" stroke="#4A6A8A" stroke-width="3" fill="none"/><rect x="10" y="10" width="14" height="10" rx="2" fill="#E7B86A"/>`,
    `<path d="M-18 -18 H18 L4 2 V14 H-4 V2 Z" fill="#E8E3D6" stroke="#8C857A" stroke-width="1.5"/><path class="drip" d="M0 18 q-3 5 0 7 q3 -2 0 -7z" fill="#C98A3A"/>`,
    `<path d="M-20 18 V-2 a12 12 0 0 1 24 0 V18z" fill="#B87333"/><path d="M4 -6 L20 -16 V16" stroke="#8C857A" stroke-width="3" fill="none"/><path d="M-14 22 h20" stroke="#E07B39" stroke-width="4"/>`,
    `<rect x="-16" y="-14" width="32" height="32" rx="4" fill="#4A4A4A"/><rect x="-18" y="-20" width="36" height="8" rx="2" fill="#333"/><path d="M-6 -2 l5 5 l9 -10" stroke="#9BD47A" stroke-width="3.5" fill="none" stroke-linecap="round"/>`];
  return `<svg viewBox="0 0 360 132" role="img" aria-label="${esc(f.caption)}">
    ${[0, 1, 2, 3].map(i => `<path d="M${36 + i * 72 + 26} 40 h18" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#ahf)"/>`).join("")}
    <defs><marker id="ahf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    ${icons.map((ic, i) => `<g transform="translate(${36 + i * 72} 40)"><circle r="30" fill="var(--surface2)" stroke="var(--line)"/>${ic}</g>
      <circle cx="${36 + i * 72 - 22}" cy="16" r="12" fill="var(--accent)"/><text x="${36 + i * 72 - 22}" y="21.8" font-size="16" font-weight="800" text-anchor="middle" fill="var(--accent-ink)">${i + 1}</text>
      ${lbl(36 + i * 72, 96, f.steps[i], { max: 8, size: 16 })}`).join("")}
  </svg>`;
}

/* Refining: where wood vinegar sits on the pH scale */
function phSVG(f) {
  const x = p => 20 + p * 320 / 7, cols = ["#C0392B", "#D35400", "#E67E22", "#F1C40F", "#C9D44A", "#8CC152", "#5BB55B"];
  return `<svg viewBox="0 0 360 178" role="img" aria-label="${esc(f.caption)}">
    ${cols.map((c, i) => `<rect x="${x(i)}" y="74" width="${320 / 7 + .5}" height="30" fill="${c}"/>`).join("")}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<text x="${x(i)}" y="124" font-size="16" text-anchor="middle" fill="var(--muted)">${i}</text>`).join("")}
    <path d="M${x(1.5)} 60 V68 H${x(3.7)} V60" stroke="var(--ink)" stroke-width="2.5" fill="none"/>
    ${lbl(x(2.6), 52, f.standard + " 1.5–3.7", { max: 40, size: 16, w: 600 })}
    <rect x="${x(2)}" y="80" width="${x(4) - x(2)}" height="18" rx="9" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M${x(3)} 104 V140" stroke="var(--ink)" stroke-width="2"/>
    ${lbl(x(3), 158, f.typical + " 2–4", { max: 40, size: 16 })}
    ${lbl(x(7) - 4, 158, f.neutral, { a: "end", max: 40, size: 16, w: 500, fill: "var(--muted)" })}
    ${lbl(x(0), 22, "← " + f.acid, { a: "start", max: 40, size: 16, w: 500, fill: "var(--muted)" })}
  </svg>`;
}

/* What is in it: which part of the wood each group comes from */
function originSVG(f) {
  const cols = ["#E9D8A6", "#C9A66B", "#7A4E2D"], ink = ["#3A2A10", "#2A1C08", "#FFF3DC"];
  return `<svg viewBox="0 0 360 236" role="img" aria-label="${esc(f.caption)}">
    <defs><marker id="aho" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
    <circle cx="40" cy="38" r="26" fill="#C9A66B"/><circle cx="40" cy="38" r="18" fill="none" stroke="#8B6B3E" stroke-width="2"/><circle cx="40" cy="38" r="9" fill="none" stroke="#8B6B3E" stroke-width="2"/>
    ${lbl(78, 44, f.wood, { a: "start", max: 30 })}
    ${f.parts.map((p, i) => { const y = 82 + i * 52; return `<rect x="6" y="${y}" width="150" height="42" rx="10" fill="${cols[i]}"/>${lbl(81, y + 27, p, { max: 16, fill: ink[i] })}
      <path d="M160 ${y + 21} H196" stroke="var(--accent)" stroke-width="3" marker-end="url(#aho)"/>
      <rect x="204" y="${y}" width="150" height="42" rx="10" fill="var(--surface2)" stroke="var(--line)"/>${lbl(279, y + (wrap2(f.products[i], 16).length > 1 ? 18 : 27), f.products[i], { max: 16 })}`; }).join("")}
  </svg>`;
}

/* Farm uses: where on the farm each use goes; tap a label to jump to its card */
const MAP_TARGETS = [1, 6, 2, 0, 9, 11];
function useMapSVG(f) {
  const pill = (i, x, y, tx, ty) => {
    const t = f.labels[i], w = [...t].reduce((n, ch) => n + (/[　-鿿]/.test(ch) ? 16 : 8.6), 0) + 22;
    return `<g class="maplink" data-jump="${MAP_TARGETS[i]}" role="button" tabindex="0" aria-label="${esc(t)}">
      <path d="M${x} ${y} L${tx} ${ty}" stroke="var(--accent)" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="4" fill="var(--accent)"/>
      <rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="22" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
      <text x="${x}" y="${y + 6}" font-size="16" font-weight="700" text-anchor="middle" fill="var(--accent)">${esc(t)}</text></g>`;
  };
  const leaf = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 q22 -18 46 -4 q-22 18 -46 4z" fill="#5E9E4A"/>`;
  return `<svg viewBox="0 0 360 300" role="img" aria-label="${esc(f.caption)}">
    <rect x="0" y="206" width="360" height="94" fill="#8A6A44" opacity=".35"/>
    <path d="M180 206 V82" stroke="#3E7A2A" stroke-width="6"/>
    ${leaf(180, 180, -20)}${leaf(180, 150, 200)}${leaf(180, 122, -35)}${leaf(180, 100, 215)}
    <path d="M180 206 q-10 26 -26 40 M180 206 q4 30 -2 52 M180 206 q14 22 30 34" stroke="#C9A66B" stroke-width="3" fill="none"/>
    <ellipse cx="96" cy="232" rx="11" ry="7" fill="#D9B36B" stroke="#8B6B3E"/>
    <text x="116" y="142" font-size="18">🐛</text>
    <path d="M276 206 Q296 164 318 162 Q340 164 352 206 Z" fill="#6B4A2A"/>
    <text x="40" y="200" font-size="34" text-anchor="middle">🐔</text>
    ${pill(0, 280, 66, 220, 112)}${pill(1, 92, 50, 124, 128)}${pill(2, 80, 272, 94, 240)}${pill(3, 262, 270, 200, 236)}${pill(4, 300, 136, 312, 176)}${pill(5, 66, 152, 46, 178)}
  </svg>`;
}

function cycleSVG(c) {
  const box = (x, y, emoji, label) => `<g><rect x="${x}" y="${y}" width="150" height="84" rx="14" fill="var(--surface2)" stroke="var(--line)"/>
    <text x="${x + 75}" y="${y + 34}" font-size="28" text-anchor="middle">${emoji}</text>
    <text x="${x + 75}" y="${y + (wrap2(label).length > 1 ? 58 : 66)}" font-size="16" font-weight="700" text-anchor="middle" fill="var(--ink)">${wrap2(label).map((t, i) => `<tspan x="${x + 75}" dy="${i ? 18 : 0}">${esc(t)}</tspan>`).join("")}</text></g>`;
  const arr = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--accent)" stroke-width="3" marker-end="url(#ah)"/>`;
  return `<svg viewBox="0 0 360 330" role="img" aria-label="${esc(c.caption)}" style="max-width:460px;margin:0 auto">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>
  ${box(10, 6, "🪵", c.wood)}${arr(162, 48, 196, 48)}${box(200, 6, "🔥", c.kiln)}
  ${arr(275, 92, 275, 118)}${arr(240, 92, 90, 118)}
  ${box(10, 122, "⬛", c.charcoal)}${box(200, 122, "💨", c.smoke)}
  ${arr(275, 208, 275, 234)}
  ${box(200, 238, "🧪", c.vinegar)}${arr(198, 280, 164, 280)}${box(10, 238, "🌱", c.farm)}
  </svg>`;
}

/* Kiln: smoke colour and the collection verdict follow the chimney (flue gas) temperature */
const KILN = [ // upper bound of the chimney-outlet temperature in °C, smoke colour, class  {1,2,3}
  { max: 80, col: "#F2F2EE", cls: "mid" },
  { max: 150, col: "#D9B26A", cls: "ok" },
  { max: 999, col: "#9AA3AE", cls: "bad" }];
function drawKiln() {
  const el = $("#kilnSvg"); if (!el) return;
  const t = Math.round(+$("#kilnT").value / 5) * 5, f = P.make.kilnFig; // the slider moves smoothly; readout in 5 °C steps
  const z = KILN.findIndex(k => t < k.max), Z = KILN[z], on = Z.cls === "ok", lit = t > 60;
  const fl = Math.min(1.6, .6 + (t - 40) / 210); // the fire grows as the kiln heats
  const key = z + "|" + lit + "|" + L;
  if (el.dataset.key !== key) { // rebuild only when the stage changes, so the smoke and drip keep moving
    el.dataset.key = key;
    const smokeOp = z === 2 ? .55 : .9;
    const puffs = [0, 1, 2].map(i => `<circle class="anim-smoke" style="animation-delay:${i * 1.05}s" cx="${118 + i * 5}" cy="${52 - i * 4}" r="${13 + i * 3}" fill="${Z.col}" stroke="#8A8A80" stroke-width="1" opacity="${smokeOp}"/>`).join("");
    const fillH = on ? 34 : 6;
    el.innerHTML = `<svg viewBox="0 0 480 250" role="img" aria-label="${esc(f.title)}">
    <rect x="0" y="222" width="480" height="28" fill="#8A6A44" opacity=".35"/>
    <path d="M30 222V150a90 70 0 0 1 180 0v72z" fill="#9C5B2E" stroke="#5A3210" stroke-width="3"/>
    <path d="M60 222v-38a20 20 0 0 1 40 0v38z" fill="${lit ? "#F28C28" : "#5A3210"}"/>
    <path class="kflame" d="M66 222c4-16 10-20 14-30 4 10 10 14 14 30z" fill="#FFD25A" opacity="${lit ? 1 : 0}"/>
    <rect x="108" y="64" width="24" height="56" fill="#6E4A2A" stroke="#3E2610" stroke-width="2"/>
    ${puffs}
    <path d="M132 86 L380 180" stroke="#C9A36B" stroke-width="14" stroke-linecap="round"/>
    <path d="M132 86 L380 180" stroke="#2F6B2A" stroke-width="3" stroke-dasharray="6 10" opacity=".8"/>
    <path d="M216 122 q11 -5 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 V216 H216z" fill="#4C93C4" opacity=".55"/>
    <path d="M216 110 V214 a6 6 0 0 0 6 6 H342 a6 6 0 0 0 6 -6 V110" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
    ${lbl(282, 78, f.condenser, { size: 21, max: 14 })}
    <circle cx="383" cy="190" r="4" fill="#C98A2B" class="${on ? "drip" : ""}" opacity="${on ? 1 : 0}"/>
    <rect x="360" y="194" width="56" height="28" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
    <rect x="363" y="${219 - fillH * .6}" width="50" height="${fillH * .6}" rx="4" fill="#B86A1E" opacity=".85"/>
    <text x="${Math.min(388, 474 - textW(f.jar, 21) / 2)}" y="244" font-size="21" font-weight="600" text-anchor="middle" fill="var(--ink)">${esc(f.jar)}</text>
    <text x="150" y="224" font-size="21" text-anchor="middle" fill="#fff" font-weight="700">${esc(f.kiln)}</text>
    <g transform="translate(392 26)"><rect width="80" height="38" rx="8" fill="var(--surface)" stroke="var(--line)"/>
    <text class="ktemp" x="40" y="26" font-size="23" font-weight="800" text-anchor="middle" fill="var(--accent)"></text></g>
    <path d="M400 47 L140 60" stroke="var(--muted)" stroke-dasharray="3 4"/>
  </svg>`;
    const st = $("#kilnStatus"); st.className = "status " + Z.cls;
    st.innerHTML = `<b>${fmt(f.zones[z].name)}</b> — ${fmt(f.zones[z].d)}`;
  }
  $(".ktemp", el).textContent = t + " °C";
  $(".kflame", el).setAttribute("transform", `translate(80 222) scale(${fl.toFixed(3)}) translate(-80 -222)`);
  $("#kilnRead").textContent = t + " °C";
  $("#kilnT").setAttribute("aria-valuetext", t + " °C");
  playBtn("kiln");
}

/* Settling jar: three layers appear over the months */
/* Sliders that can play by themselves (kiln, settling jar): Play runs the slider forward; touching it,
   leaving the page or changing language stops it. Each plays once by itself the first time it comes into
   view if the reader has not touched it. With reduced motion, Play jumps to the end and nothing plays by itself. */
const PLAY = {
  kiln: { sl: "#kilnT", btn: "#kilnPlay", fig: "#kilnSvg", sec: "make", rate: 30, draw: () => drawKiln() }, // 30 °C a second
  jar: { sl: "#jarM", btn: "#jarPlay", fig: "#jarSvg", sec: "refine", rate: 1, draw: () => drawJar() } // a month a second
};
const anim = {}, seen = {}, touched = {};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function stopPlay(k) { if (!anim[k]) return; cancelAnimationFrame(anim[k]); anim[k] = null; if ($(PLAY[k].sl)) PLAY[k].draw(); }
const stopAll = () => Object.keys(PLAY).forEach(stopPlay);
function startPlay(k, fromMin) {
  const o = PLAY[k], sl = $(o.sl); if (!sl) return;
  if (anim[k]) { stopPlay(k); return; }
  const min = +sl.min, max = +sl.max; let from = +sl.value; if (fromMin || from >= max) from = min;
  if (reduced()) { sl.value = max; o.draw(); return; }
  const t0 = performance.now();
  const tick = now => {
    const v = Math.min(max, from + (now - t0) / 1000 * o.rate);
    sl.value = v;
    if (v >= max) { anim[k] = null; o.draw(); return; }
    anim[k] = requestAnimationFrame(tick); o.draw();
  };
  anim[k] = requestAnimationFrame(tick); o.draw();
}
const playIcon = on => `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">${on ? '<rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/>' : '<path d="M4 2.2v11.6a.8.8 0 0 0 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8A.8.8 0 0 0 4 2.2z"/>'}</svg> ${esc(on ? P.ui.pause : P.ui.play)}`;
function playBtn(k) { const b = $(PLAY[k].btn); if (!b) return; const on = !!anim[k]; if (b.dataset.on !== String(on)) { b.innerHTML = playIcon(on); b.dataset.on = on; } b.setAttribute("aria-pressed", on); }
function wirePlay() {
  for (const k in PLAY) {
    const o = PLAY[k], sl = $(o.sl);
    sl.oninput = () => { touched[k] = true; stopPlay(k); o.draw(); };
    sl.onpointerdown = () => { touched[k] = true; stopPlay(k); };
    $(o.btn).onclick = () => { touched[k] = true; startPlay(k); };
    if (seen[k] || !("IntersectionObserver" in window) || reduced()) continue;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || seen[k]) return;
      seen[k] = true; io.disconnect();
      setTimeout(() => { if (cur === o.sec && !anim[k] && !touched[k]) startPlay(k, true); }, 400);
    }), { threshold: .6 });
    io.observe($(o.fig));
  }
}
document.addEventListener("visibilitychange", () => { if (document.hidden) stopAll(); });
function drawJar() {
  const el = $("#jarSvg"); if (!el) return;
  const m = +$("#jarM").value, f = P.refine.jarFig, k = Math.min(m / 3, 1);
  const top = 40, bot = 220, H = bot - top;
  const oilH = 14 * k, tarH = 30 * k, midTop = top + oilH, midH = H - oilH - tarH;
  const murk = 0.85 - 0.6 * k;
  const lab = (y, txt, show) => show ? `<path d="M232 ${y} H246" stroke="var(--muted)"/>${lbl(252, y + 7 - (wrap2(txt, 15).length - 1) * 11, txt, { a: "start", size: 19, w: 600, max: 15 })}` : "";
  el.innerHTML = `<svg viewBox="0 0 440 250" role="img" aria-label="${esc(f.title)}">
    <rect x="120" y="18" width="80" height="20" rx="4" fill="#5A3210"/>
    <rect x="100" y="${top}" width="120" height="${H}" rx="14" fill="none" stroke="var(--ink)" stroke-width="3"/>
    <clipPath id="jc"><rect x="102" y="${top + 2}" width="116" height="${H - 4}" rx="12"/></clipPath>
    <g clip-path="url(#jc)">
      <rect x="100" y="${midTop}" width="120" height="${midH}" fill="#C27A2C"/>
      <rect x="100" y="${midTop}" width="120" height="${midH}" fill="#3A2210" opacity="${murk}"/>
      ${[...Array(14)].map((_, i) => { // tar specks sink at slightly different speeds and end in the tar layer
        const y0 = top + 12 + (i * 53) % (H - 20), kk = Math.min(1, k * (1 + (i % 3) * .35));
        return `<circle cx="${112 + (i * 37) % 100}" cy="${y0 + (bot - 6 - y0) * kk}" r="2.5" fill="#1B0F06" opacity=".8"/>`; }).join("")}
      ${[...Array(6)].map((_, i) => { // oil droplets rise to the film on top
        const y0 = top + 50 + (i * 29) % 110, kk = Math.min(1, k * (1.2 + (i % 2) * .4));
        return `<circle cx="${116 + (i * 17) % 88}" cy="${y0 - (y0 - top - 4) * kk}" r="3" fill="#E6C25A" opacity="${kk < 1 ? .9 : 0}"/>`; }).join("")}
      <rect x="100" y="${top}" width="120" height="${oilH}" fill="#E6C25A" opacity=".95"/>
      <rect x="100" y="${bot - tarH}" width="120" height="${tarH}" fill="#140B05"/>
    </g>
    ${lab(top + oilH / 2, f.layers.oil, k > .3)}
    ${lab(midTop + midH / 2, k > .3 ? f.layers.vinegar : f.layers.crude, true)}
    ${lab(bot - tarH / 2, f.layers.tar, k > .3)}
    <text x="40" y="${bot}" font-size="30" text-anchor="middle">${m >= 3 ? "✅" : "⏳"}</text>
  </svg>`;
  const shown = Math.round(m * 2) / 2; // the slider moves smoothly; the readout goes in half months
  $("#jarRead").textContent = shown === 0 ? f.fresh : fill(f.months, { n: num(shown) });
  $("#jarM").setAttribute("aria-valuetext", $("#jarRead").textContent);
  playBtn("jar");
  const i = m < 1 ? 0 : m < 3 ? 1 : 2, st = $("#jarStatus");
  st.className = "status " + ["bad", "mid", "ok"][i];
  st.innerHTML = fmt(f.states[i]);
}

/* Composition bar (typical refined wood vinegar; numbers from the cited reviews, set in the pack) */
function drawMix() {
  const el = $("#mixSvg"); if (!el) return;
  const f = P.compounds.mixFig, W = 400, water = f.parts[0], rest = f.parts[1];
  const cols = ["#8A4B12", "#D9902B", "#2B5B84", "#9A8F80"];
  const ww = W * water.pct / 100;
  let x = 0;
  const zoom = f.zoom.map((p, i) => { const w = W * p.pct / 100, r = `<rect x="${x}" y="120" width="${w}" height="54" fill="${cols[i]}"/>` + ""; x += w; return r; }).join("");
  el.innerHTML = `<svg viewBox="0 0 400 ${wrap2(f.zoomLabel, 36).length > 1 ? 228 : 206}" role="img" aria-label="${esc(f.title)}">
    <rect x="0" y="10" width="${ww}" height="56" fill="#7FB2D9"/><rect x="${ww}" y="10" width="${W - ww}" height="56" fill="#B86A1E"/>
    <text x="${ww / 2}" y="45" font-size="18" text-anchor="middle" font-weight="800" fill="#10283A">${esc(water.name)} ~${water.pct}%</text>
    <text x="${ww + (W - ww) / 2}" y="45" font-size="18" text-anchor="middle" font-weight="800" fill="#fff">~${rest.pct}%</text>
    <path d="M${ww} 66 L400 66 L400 120 L0 120 Z" fill="#B86A1E" fill-opacity=".16"/>
    <path d="M${ww} 66 L1.5 120 M398.5 66 L398.5 120" stroke="#B86A1E" stroke-width="3" fill="none"/>
    ${lbl(200, 198, f.zoomLabel, { size: 18, max: 36 })}
    ${zoom}</svg>`;
  $("#mixLegend").innerHTML = f.zoom.map((p, i) => `<span><i style="background:${cols[i]}"></i>${esc(p.name)} ${num(p.pct)}%</span>`).join("");
}

/* Dose and response: the same liquid helps when weak and burns when strong */
const DOSE_STOPS = [5, 9, 16, 20, 33, 50, 100, 200, 300, 400, 600, 900, 1000, 2000, 3000];
function doseRatio(v) { // slider 0..100 → 1:5 … 1:3000 on a log scale, snapped to round numbers
  const r = Math.exp(Math.log(5) + (Math.log(3000) - Math.log(5)) * v / 100);
  return DOSE_STOPS.reduce((a, b) => Math.abs(Math.log(b / r)) < Math.abs(Math.log(a / r)) ? b : a);
}
function drawDose() {
  const el = $("#doseSvg"); if (!el) return;
  const r = doseRatio(+$("#doseR").value), f = P.compounds.doseFig;
  const z = r <= 16 ? 0 : r <= 50 ? 1 : r <= 1000 ? 2 : 3; // >6% harms crops, 2–5% harms soil life, trials 1:100–1:900 {13,23,14,16}
  const leaf = ["#8B6B2E", "#A7A23A", "#2F8B2A", "#5E9E4A"][z], h = [40, 62, 100, 80][z], burn = z === 0;
  const lv = (y, s) => `<path d="M160 ${y} q${-34 * s} ${-10 * s} ${-44 * s} ${-26 * s} q${26 * s} ${-2 * s} ${44 * s} ${26 * s}z" fill="${leaf}"/><path d="M160 ${y} q${34 * s} ${-10 * s} ${44 * s} ${-26 * s} q${-26 * s} ${-2 * s} ${-44 * s} ${26 * s}z" fill="${leaf}"/>`;
  el.innerHTML = `<svg viewBox="0 0 480 220" role="img" aria-label="${esc(f.title)}">
    <rect x="0" y="190" width="480" height="30" fill="#8A6A44" opacity=".35"/>
    <path d="M160 190 V${190 - h - 30}" stroke="${burn ? "#6B4A20" : "#3E7A2A"}" stroke-width="5"/>
    ${lv(190 - h * .35, .8)}${lv(190 - h * .75, 1)}${lv(190 - h - 25, .7)}
    ${burn ? `<text x="160" y="${150 - h}" font-size="26" text-anchor="middle">🔥</text>` : ""}
    ${z === 2 ? `<text x="200" y="${150 - h}" font-size="22">✨</text>` : ""}
    <g transform="translate(270 40)">
      <rect width="196" height="160" rx="12" fill="var(--surface2)" stroke="var(--line)"/>
      ${lbl(98, 34, f.mix, { size: 21, w: 500, max: 30, fill: "var(--muted)" })}
      <text x="98" y="80" text-anchor="middle" font-size="34" font-weight="800" fill="var(--accent)">1 : ${r}</text>
      ${lbl(98, 116, fill(f.per16, { ml: num(16000 / r) }), { size: 21, w: 500, max: 15, fill: "var(--muted)" })}
    </g></svg>`;
  $("#doseRead").textContent = "1 : " + r;
  const st = $("#doseStatus"); st.className = "status " + ["bad", "bad", "ok", "mid"][z];
  st.innerHTML = `<b>${fmt(f.zones[z].name)}</b> — ${fmt(f.zones[z].d)}`;
}

/* Calculator */
const TANK_L = [16, 20, 200, 1000, 0];
function calc() {
  const c = P.calc, u = c.uses[+$("#cUse").value];
  const ti = +$("#cTank").value, custom = TANK_L[ti] === 0;
  $("#cLitresWrap").hidden = !custom;
  // An empty, zero, negative or impossible entry gives no amount at all (never a guess such as 1:1)
  const rIn = $("#cRatio").value.trim(), lIn = $("#cLitres").value.trim();
  const ratio = Number(rIn), okR = rIn !== "" && Number.isFinite(ratio) && ratio >= 1 && ratio <= 100000;
  const litres = custom ? Number(lIn) : TANK_L[ti], okL = !custom || (lIn !== "" && Number.isFinite(litres) && litres > 0 && litres <= 100000);
  $("#cWarn").hidden = !(okR && okL && ratio < 16); // stronger than about 6% harms crops {13}
  $("#cWarn").innerHTML = fmt(c.strong);
  if (!okR || !okL) {
    $("#cOut").textContent = "—";
    $("#cOut2").innerHTML = esc(!okR ? c.needRatio : c.needLitres);
    $("#cOut3").innerHTML = ""; $("#cTip").hidden = true; $("#cTip").innerHTML = "";
    $("#tankSvg").innerHTML = "";
    return;
  }
  const ml = litres * 1000 / ratio;
  $("#cOut").textContent = ml >= 1000 ? num(ml / 1000) + " " + c.lUnit : num(ml) + " " + c.mlUnit;
  $("#cOut2").innerHTML = fmt(fill(c.resultLine, { v: ml >= 1000 ? num(ml / 1000) + " " + c.lUnit : num(ml) + " " + c.mlUnit, w: num(litres) + " " + c.lUnit, r: ratio }));
  $("#cOut3").innerHTML = fmt(u.note || "");
  const vs = ml >= 1000 ? num(ml / 1000) + " " + c.lUnit : num(ml) + " " + c.mlUnit;
  let tk = ml < 2.5 ? "tiny" : ml < 15 ? "tsp" : ml <= 150 ? "tbsp" : "jug";
  const n = tk === "tsp" ? Math.round(ml / 5 * 2) / 2 : Math.round(ml / 15 * 2) / 2;
  if (n === 1 && (tk === "tsp" || tk === "tbsp")) tk += "1";
  $("#cTip").hidden = !(ml > 0);
  $("#cTip").innerHTML = ml > 0 ? fmt(fill(c.tip[tk], { v: vs, n: num(n) })) : "";
  const pct = Math.min(20 / ratio, .5); // the vinegar band, exaggerated 20× so a small dose is still visible
  const fillY = 30 + 120 * (1 - Math.min(litres / Math.max(litres, 16), 1) * .85);
  $("#tankSvg").innerHTML = `<svg viewBox="0 0 120 170" role="img" aria-label="${esc(c.tankLabel)}">
    <rect x="20" y="20" width="80" height="140" rx="14" fill="none" stroke="var(--ink)" stroke-width="3"/>
    <rect x="23" y="${fillY}" width="74" height="${157 - fillY}" rx="11" fill="#7FB2D9" opacity=".75"/>
    <rect x="23" y="${157 - Math.max(4, 127 * pct)}" width="74" height="${Math.max(4, 127 * pct)}" rx="6" fill="#C27A2C"/>
    <rect x="45" y="8" width="30" height="14" rx="3" fill="var(--muted)"/></svg>`;
}
function setUse(i) {
  const u = P.calc.uses[i]; $("#cUse").value = i; $("#cRatio").value = u.ratio; calc();
}

/* Quiz */
let QZ = { i: 0, score: 0, picked: null }; // picked: the answer given to the current question, kept across a language change
function drawQuiz() {
  const box = $("#quizBox"); if (!box) return;
  const q = P.quiz, items = q.items;
  if (QZ.i >= items.length) {
    box.innerHTML = `<h3>${fmt(fill(q.score, { s: QZ.score, n: items.length }))}</h3><p>${"⭐".repeat(QZ.score)}</p><button type="button" class="btn" id="qAgain">${esc(q.again)}</button>`;
    $("#qAgain").onclick = () => { QZ = { i: 0, score: 0, picked: null }; drawQuiz(); }; return;
  }
  const it = items[QZ.i];
  box.innerHTML = `<p class="muted">${esc(fill(q.progress, { i: QZ.i + 1, n: items.length }))}</p><h3>${fmt(it.q)}</h3>
    ${it.opts.map((o, j) => `<button type="button" class="qopt" data-j="${j}">${fmt(o)}</button>`).join("")}
    <div id="qWhy" aria-live="polite"></div>`;
  const show = (j, focus) => {
    const right = j === it.a, opts = $$(".qopt", box);
    opts[it.a].classList.add("right"); if (!right) opts[j].classList.add("wrong");
    $("#qWhy").innerHTML = `<p class="status ${right ? "ok" : "bad"}">${esc(right ? q.right : q.wrong)}</p><p>${fmt(it.why)}</p><button type="button" class="btn" id="qNext">${esc(q.next)}</button>`;
    $("#qNext").onclick = () => { QZ.i++; QZ.picked = null; drawQuiz(); };
    if (focus) $("#qNext").focus();
  };
  $$(".qopt", box).forEach(b => b.onclick = () => {
    if (QZ.picked !== null) return; // one answer per question, also after a language change
    QZ.picked = +b.dataset.j; if (QZ.picked === it.a) QZ.score++;
    show(QZ.picked, true);
  });
  if (QZ.picked !== null) show(QZ.picked, false);
}

/* ---------- page, navigation ---------- */
let calcState = null;
function render() {
  for (const k in anim) { cancelAnimationFrame(anim[k]); anim[k] = null; }
  if ($("#cUse")) calcState = { use: $("#cUse").value, ratio: $("#cRatio").value, tank: $("#cTank").value, litres: $("#cLitres").value };
  document.documentElement.lang = L;
  document.title = P.ui.appName + " · " + P.ui.tagline;
  $$("[data-t]").forEach(e => { const v = get(e.dataset.t); if (v != null) e.textContent = v; });
  const wb = $(".wb-more"); if (wb && wb.nextSibling && wb.nextSibling.nodeType === 3) wb.nextSibling.textContent = L.startsWith("zh") ? "" : " ";
  $("#tabs").innerHTML = SECTIONS.map(s => `<li><button type="button" data-sec="${s}">${esc(P.ui.tabs[s])}</button></li>`).join("");
  $("#menuList").innerHTML = SECTIONS.map(s => (s === REF[0] ? `<li role="separator"><hr></li>` : "") + `<li><button type="button" data-sec="${s}"><span class="n">${NUMBERED.includes(s) ? NUMBERED.indexOf(s) + 1 : ""}</span>${esc(P.ui.tabs[s])}</button></li>`).join("");
  for (const k in lastY) delete lastY[k];
  $("#main").innerHTML = SECTIONS.map(s => `<section class="sec" id="sec-${s}" data-s="${s}" hidden>${R[s](P[s])}</section>`).join("");
  // phones show tables as stacked lists: each cell carries its column name, shown when a table has 3+ columns
  $$(".tbl table").forEach(t => {
    const h = [...t.querySelectorAll("thead th")].map(th => th.textContent.trim());
    t.parentNode.classList.toggle("lab", h.length > 2);
    t.querySelectorAll("tbody tr").forEach(r => [...r.cells].forEach((c, i) => { c.dataset.l = h[i] || ""; if (i && c.children.length === 1 && c.firstElementChild.matches("sup.cite") && !c.textContent.replace(c.firstElementChild.textContent, "").trim()) c.classList.add("src-only"); }));
  });
  wire();
  show(cur);
}
function wire() {
  $("#doseR").oninput = drawDose;
  wirePlay();
  drawKiln(); drawJar(); drawMix(); drawDose();
  const filt = (chips, list, attr) => $$(".chip", chips).forEach(b => b.onclick = () => {
    $$(".chip", chips).forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(`[${attr}]`, list).forEach(c => c.hidden = b.dataset.f !== "all" && c.getAttribute(attr) !== b.dataset.f);
  });
  filt($("#cmpChips"), $("#cmpList"), "data-cls");
  filt($("#useChips"), $("#useList"), "data-cat");
  ["cUse"].forEach(id => $("#" + id).onchange = e => setUse(+e.target.value));
  ["cTank", "cLitres"].forEach(id => $("#" + id).oninput = calc);
  $("#cRatio").oninput = () => {
    const u = +$("#cUse").value;
    if (u && +$("#cRatio").value !== P.calc.uses[u].ratio) $("#cUse").value = 0;
    calc();
  };
  $("#cTank").onchange = calc;
  if (calcState) { $("#cUse").value = calcState.use; $("#cRatio").value = calcState.ratio; $("#cTank").value = calcState.tank; $("#cLitres").value = calcState.litres; calc(); }
  else setUse(2);
  $$("[data-calc]").forEach(b => b.onclick = () => {
    const it = P.uses.items[+b.dataset.calc]; go("calc", { top: true }); setUse(it.calc);
  });
  // the farm map: a label jumps to its card (showing all cards first)
  $$("#useMap [data-jump]").forEach(g => {
    const jump = () => {
      const all = $('#useChips [data-f="all"]'); if (all && all.getAttribute("aria-pressed") !== "true") all.click();
      const card = $$("#useList .card")[+g.dataset.jump]; if (!card) return;
      scrollTo(0, card.getBoundingClientRect().top + scrollY - 76);
      card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
    };
    g.onclick = jump; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); jump(); } };
  });
  drawQuiz(); // a language change keeps the quiz where it was
}
/* Sections 1–8 are numbered; the glossary and sources are reference pages after a divider (as in Soil Recovery). */
const REF = ["glossary", "sources"], NUMBERED = SECTIONS.filter(x => !REF.includes(x));
const secLabel = s => (NUMBERED.includes(s) ? NUMBERED.indexOf(s) + 1 + ". " : "") + P.ui.tabs[s];
function show(s) {
  if (!SECTIONS.includes(s)) s = "home";
  for (const k in PLAY) if (PLAY[k].sec !== s) stopPlay(k);
  cur = s; try { localStorage.setItem(LS.sec, s); } catch (e) { }
  $$(".sec").forEach(x => x.hidden = x.dataset.s !== s);
  $$("#tabs button, #menuList button").forEach(b => b.dataset.sec === s ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  const i = SECTIONS.indexOf(s);
  $("#curLbl").textContent = secLabel(s);
  $("#curBtn").setAttribute("aria-label", P.ui.sections + ": " + secLabel(s));
  $("#prog").style.width = (i / (SECTIONS.length - 1) * 100) + "%";
  $("#prevBtn").disabled = i === 0; $("#nextBtn").disabled = i === SECTIONS.length - 1;
  const tb = $(`#tabs button[data-sec="${s}"]`), strip = $(".tabs");
  if (tb && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: tb.offsetLeft - 16, behavior: "smooth" });
}

/* History: every move between sections is a real step in the browser history, so the phone's Back button
   goes back one section (as in Soil Recovery) and returns to the same place on the page. Each entry
   remembers its section and scroll position; an open dialog is an entry too, so Back closes it first. */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const here = () => ({ sec: cur, y: Math.round(scrollY) });
function go(s, opt = {}) {
  if (!SECTIONS.includes(s)) s = "home";
  if (s === cur && !opt.src && !opt.replace) { scrollTo({ top: 0, behavior: "smooth" }); return; }
  lastY[cur] = Math.round(scrollY);
  const y = opt.src || opt.top || s === cur ? 0 : lastY[s] || 0; // picking the section you are on goes to its top
  const st = { sec: s, y, src: opt.src || null }, url = "#" + (opt.src ? "src-" + opt.src : s);
  if (opt.replace) history.replaceState(st, "", url);
  else { history.replaceState(Object.assign({}, history.state, here(), { dlg: null }), ""); history.pushState(st, "", url); }
  show(s);
  if (opt.src) toSource(opt.src); else scrollTo(0, y);
}
function toSource(n) { // n comes from the address bar: accept a source number only
  const li = /^\d{1,3}$/.test(String(n)) && document.getElementById("src-" + n); if (li) li.scrollIntoView({ block: "center" });
}
addEventListener("popstate", e => {
  let st = e.state;
  if (!st) { const h = location.hash.slice(1); st = h.startsWith("src-") ? { sec: "sources", src: h.slice(4) } : { sec: SECTIONS.includes(h) ? h : "home", y: 0 }; history.replaceState(st, ""); }
  if (openDlg && !st.dlg) {                       // Back with a dialog open: just close it
    if (mustPickLang()) { history.pushState(Object.assign({}, st, { dlg: "langDlg" }), ""); return; }
    hideDlg(); if (st.sec === cur) return;
  }
  if (st.dlg) return;                             // Forward into a closed dialog's entry: ignore
  if (st.sec !== cur) lastY[cur] = Math.round(scrollY);
  show(st.sec);
  if (st.src && !st.y) toSource(st.src); else scrollTo(0, st.y || 0);
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    const inDlg = !!openDlg && !!(history.state && history.state.dlg);
    if (openDlg) hideDlg();
    go(b.dataset.sec, { replace: inDlg }); return;
  }
  const a = e.target.closest("a[data-src]");
  if (a) { e.preventDefault(); go("sources", { src: a.dataset.src }); }
});
/* one step per tap: a quick second tap within half a second is ignored, so no section is skipped */
let tapAt = 0; const tapOk = () => { const t = Date.now(); if (t - tapAt < 500) return false; tapAt = t; return true; };
$("#prevBtn").onclick = () => { const i = SECTIONS.indexOf(cur); if (i > 0 && tapOk()) go(SECTIONS[i - 1]); };
$("#nextBtn").onclick = () => { const i = SECTIONS.indexOf(cur); if (i < SECTIONS.length - 1 && tapOk()) go(SECTIONS[i + 1]); };
$("#brand").onclick = e => { e.preventDefault(); go("home", { top: true }); };

/* ---------- dialogs ---------- */
let openDlg = null, back = null;
const pageParts = () => [$(".top"), $(".tabs"), $("main"), $(".bnav")];
let langPicked = false; // a choice made this visit counts even if the phone refuses to save it
const mustPickLang = () => { if (!openDlg || openDlg.id !== "langDlg" || langPicked) return false; try { return !localStorage.getItem(LS.lang); } catch (e) { return false; } };
function openD(d, focus) {
  if (openDlg) hideDlg();
  else { history.replaceState(Object.assign({}, history.state, here()), ""); history.pushState(Object.assign({}, here(), { dlg: d.id }), ""); }
  history.replaceState(Object.assign({}, history.state, { dlg: d.id }), "");
  back = document.activeElement; openDlg = d; pageParts().forEach(e => e.inert = true); d.hidden = false;
  $(".sheet-x", d).hidden = mustPickLang(); // the first-launch language choice cannot be skipped
  d.classList.toggle("full", d.id === "langDlg"); // the language choice always fills the screen, so the page behind does not distract
  setTimeout(() => (focus || $(".sheet-x", d)).focus(), 30);
}
function hideDlg() { if (!openDlg) return; openDlg.hidden = true; openDlg = null; pageParts().forEach(e => e.inert = false); if (back && back.focus) back.focus({ preventScroll: true }); }
/* closing by ×, backdrop or Escape steps back over the dialog's history entry */
function closeDlg() { if (!openDlg || mustPickLang()) return; if (history.state && history.state.dlg) history.back(); else hideDlg(); }
$$(".sheet").forEach(d => d.addEventListener("click", e => { if (e.target === d) closeDlg(); }));
$$(".sheet-x").forEach(b => b.onclick = closeDlg);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDlg(); });
$("#curBtn").onclick = () => openD($("#menuDlg"), $(`#menuList button[data-sec="${cur}"]`));

/* share box (Woo Brothers standard) */
const shareUrl = $("#shareUrl"), shareStatus = $("#shareStatus");
shareUrl.textContent = APP_URL;
function say(m, err) { shareStatus.classList.toggle("err", !!err); shareStatus.textContent = m; }
$("#shareBtn").onclick = () => {
  $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(P.ui.shareMsg + " " + APP_URL);
  let native = false; try { native = !!navigator.share && window.top === window; } catch (e) { }
  $("#shareMore").hidden = !native; say(""); openD($("#shareDlg"));
};
$("#shareCopy").onclick = () => {
  const fallback = () => {
    shareUrl.focus(); const r = document.createRange(); r.selectNodeContents(shareUrl); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { } say(ok ? P.ui.copied : P.ui.nocopy, !ok);
  };
  try { navigator.clipboard.writeText(APP_URL).then(() => say(P.ui.copied), fallback); } catch (e) { fallback(); }
};
$("#shareMore").onclick = () => navigator.share({ title: document.title, text: P.ui.shareMsg, url: APP_URL }).catch(() => { });

/* language */
function setLang(l, save) {
  L = LANGS.includes(l) ? l : "en"; P = PACKS[L];
  if (save) { langPicked = true; try { localStorage.setItem(LS.lang, L); } catch (e) { } }
  $$("#langPick button").forEach(b => b.setAttribute("aria-pressed", b.dataset.pick === L));
  render();
}
$("#langBtn").onclick = () => openD($("#langDlg"), $(`#langPick [data-pick="${L}"]`));
$$("#langPick button").forEach(b => b.onclick = () => { setLang(b.dataset.pick, true); closeDlg(); });

/* theme: follows the phone until the reader picks one */
let themePick = null; // kept here too, so the button works even when the phone refuses to save
function applyTheme() {
  let t = themePick; try { t = localStorage.getItem(LS.theme) || t; } catch (e) { }
  if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
}
$("#themeBtn").onclick = () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  themePick = t; try { localStorage.setItem(LS.theme, t); } catch (e) { } applyTheme();
};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);

/* ---------- start ---------- */
applyTheme();
let saved = null; try { saved = localStorage.getItem(LS.lang); } catch (e) { }
const fromHash = location.hash.slice(1);
cur = SECTIONS.includes(fromHash) ? fromHash : fromHash.startsWith("src-") ? "sources" : ((() => { try { return localStorage.getItem(LS.sec); } catch (e) { return null; } })() || "home");
if (saved) setLang(saved, false);
else {
  const nav = (navigator.language || "en").toLowerCase();
  setLang(nav.startsWith("zh") ? (/(tw|hk|mo|hant)/.test(nav) ? "zh-Hant" : "zh-Hans") : nav.startsWith("ms") ? "ms" : "en", false);
  openD($("#langDlg"), $(`#langPick [data-pick="${L}"]`));
}
history.replaceState(Object.assign({}, history.state, { sec: cur, y: 0 }, fromHash.startsWith("src-") ? { src: fromHash.slice(4) } : {}),
  "", "#" + (fromHash.startsWith("src-") ? fromHash : cur));
if (fromHash.startsWith("src-")) setTimeout(() => toSource(fromHash.slice(4)), 50);

/* ---------- offline + updates (self-updating service worker, see sw.js) ---------- */
if ("serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").then(reg => {
    // Each check asks the server about every app file, so it runs when the app opens and then at most once
    // an hour when the reader comes back to it: switching apps often must not keep waking the phone's radio.
    const HOUR = 36e5; let askedAt = 0;
    const ask = () => { const w = reg.active || navigator.serviceWorker.controller; if (w) { askedAt = Date.now(); w.postMessage("check"); } };
    navigator.serviceWorker.ready.then(ask);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Date.now() - askedAt >= HOUR) ask(); });
  }).catch(e => console.warn("Offline use is not available:", e)); // the app still works online
  navigator.serviceWorker.addEventListener("message", e => { if (e.data === "updated") $("#toast").hidden = false; });
  $("#toastGo").onclick = () => location.reload();
  $("#toastX").onclick = () => { $("#toast").hidden = true; };
}
