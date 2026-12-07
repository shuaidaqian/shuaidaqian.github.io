#!/usr/bin/env node
/**
 * gen-covers.mjs — generate the SVG cover art used by the site.
 * No network, no external fonts; safe to run anywhere.
 *
 *   node tools/gen-covers.mjs
 *
 * Output: assets/img/covers/*.svg and assets/img/covers/projects/*.svg
 * Style: paper ground + hairline grid + ink drawing + one accent color.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "assets/img/covers");
const OUT_P = resolve(OUT, "projects");

const C = {
  paper: "#F2F0E9",
  paper2: "#E9E6DC",
  ink: "#151515",
  muted: "#8B877B",
  line: "#D8D4C6",
  orange: "#FF4A1C",
  blue: "#2B6BF3",
  green: "#0FA36B",
  yellow: "#F2AA00",
};

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const fmt = (n) => (Math.round(n * 100) / 100).toString();
const ink = (color, w = 1, opacity = 1, dash = "") =>
  `stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}${
    opacity !== 1 ? ` stroke-opacity="${opacity}"` : ""
  } stroke-linecap="round" stroke-linejoin="round"`;
const line = (x1, y1, x2, y2, color = C.ink, w = 1, opacity = 1, dash = "") =>
  `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" ${ink(color, w, opacity, dash)}/>`;
const path = (d, color = C.ink, w = 1, opacity = 1, dash = "", fill = "none") =>
  `<path d="${d}" ${ink(color, w, opacity, dash)} fill="${fill}"/>`;
const rect = (x, y, w, h, opts = {}) => {
  const { color = C.ink, sw = 1, opacity = 1, fill = "none", rx = 0, dash = "" } = opts;
  return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${rx}" ${ink(
    color,
    sw,
    opacity,
    dash
  )} fill="${fill}"/>`;
};
const circle = (cx, cy, r, opts = {}) => {
  const { color = C.ink, sw = 1, opacity = 1, fill = "none", dash = "" } = opts;
  return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" ${ink(color, sw, opacity, dash)} fill="${fill}"/>`;
};
const dot = (cx, cy, r, color = C.ink, opacity = 1) =>
  `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${color}" fill-opacity="${opacity}"/>`;
const text = (x, y, str, opts = {}) => {
  const { size = 12, color = C.ink, anchor = "start", opacity = 1, weight = 400, spacing = ".08em" } = opts;
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="'IBM Plex Mono','Courier New',monospace" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${color}" fill-opacity="${opacity}" text-anchor="${anchor}">${str}</text>`;
};

function grid(w, h, step, color = C.line, opacity = 0.55, inset = 0) {
  let s = "";
  for (let x = inset; x <= w - inset; x += step) s += line(x, inset, x, h - inset, color, 1, opacity);
  for (let y = inset; y <= h - inset; y += step) s += line(inset, y, w - inset, y, color, 1, opacity);
  return s;
}
function grain(w, h, seed = 7, opacity = 0.05) {
  const rnd = mulberry32(seed);
  let s = "";
  for (let i = 0; i < 320; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    s += dot(x, y, rnd() * 1.1 + 0.2, C.ink, rnd() * opacity);
  }
  return s;
}
function svg(w, h, body, bg = C.paper) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<rect width="${w}" height="${h}" fill="${bg}"/>
${body}
</svg>`;
}
function write(file, content) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  console.log("write", file.replace(ROOT + "\\", ""));
}

/* ------------------------------- home cards ------------------------------- */
const W = 700;
const H = 900;
/* home cards show their own number/label in HTML, so keep the art clean */
const PLAIN_CARDS = true;

function header(label, idx) {
  if (PLAIN_CARDS) return "";
  return (
    text(52, 74, label, { size: 13, color: C.muted, spacing: ".18em" }) +
    text(52, 104, idx, { size: 13, color: C.ink, spacing: ".14em" }) +
    line(52, 124, 648, 124, C.ink, 1, 0.18)
  );
}
function footer(label) {
  if (PLAIN_CARDS) return "";
  return (
    line(52, 800, 648, 800, C.ink, 1, 0.18) +
    text(52, 834, label, { size: 12, color: C.muted, spacing: ".16em" }) +
    text(648, 834, "STUDIO / 2026", { size: 12, color: C.muted, spacing: ".16em", anchor: "end" })
  );
}

/* 01 RESEARCH - scope traces + constellation */
function coverResearch() {
  const rnd = mulberry32(11);
  let s = grid(W, H, 50, C.line, 0.5) + header("RESEARCH", "01 / SIGNAL");
  s += circle(350, 470, 250, { color: C.ink, sw: 1, opacity: 0.16 });
  s += circle(350, 470, 190, { color: C.ink, sw: 1, opacity: 0.1, dash: "3 7" });
  const waves = [
    { base: 470, amp: 46, freq: 1.7, phase: 0.2, color: C.ink, w: 2, op: 0.85, dash: "" },
    { base: 540, amp: 28, freq: 2.6, phase: 1.1, color: C.orange, w: 2.4, op: 1, dash: "" },
    { base: 610, amp: 18, freq: 3.4, phase: 2.4, color: C.muted, w: 1.4, op: 0.9, dash: "5 6" },
  ];
  for (const wv of waves) {
    let d = "";
    for (let x = 52; x <= 648; x += 4) {
      const env = Math.exp(-Math.pow((x - 350) / 260, 2));
      const y =
        wv.base +
        Math.sin((x / 700) * Math.PI * 2 * wv.freq + wv.phase) * wv.amp * env +
        Math.sin((x / 700) * Math.PI * 2 * wv.freq * 2.7 + wv.phase) * wv.amp * 0.22 * env;
      d += (x === 52 ? "M" : "L") + fmt(x) + " " + fmt(y);
    }
    s += path(d, wv.color, wv.w, wv.op, wv.dash);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 52 + i * 74.5;
    s += line(x, 690, x, 700, C.ink, 1, 0.4);
    s += text(x, 722, String(i), { size: 10, color: C.muted, anchor: "middle" });
  }
  for (let i = 0; i < 14; i++) {
    const cx = 90 + rnd() * 520;
    const cy = 160 + rnd() * 160;
    s += dot(cx, cy, 2.2, C.ink, 0.55);
  }
  s += path("M120 240 L190 205 L262 250 L318 196 L402 236 L470 188 L556 232", C.ink, 1, 0.3, "2 5");
  s += footer("RESEARCH NOTES");
  return svg(W, H, s + grain(W, H, 3));
}

/* 02 ENGINEERING - system pipeline */
function coverEngineering() {
  const boxes = [
    { x: 70, y: 230, w: 180, h: 96, label: "INGEST" },
    { x: 70, y: 470, w: 180, h: 96, label: "INDEX" },
    { x: 410, y: 350, w: 210, h: 120, label: "AGENT" },
    { x: 410, y: 610, w: 210, h: 96, label: "EVAL" },
  ];
  let s = grid(W, H, 50, C.line, 0.5) + header("ENGINEERING", "02 / SYSTEM");
  s += rect(40, 180, 620, 560, { color: C.ink, sw: 1, opacity: 0.16, dash: "4 8", rx: 4 });
  for (const b of boxes) {
    s += rect(b.x, b.y, b.w, b.h, { color: C.ink, sw: 1.4, fill: C.paper, rx: 3 });
    s += text(b.x + 16, b.y + 30, b.label, { size: 12, color: C.ink, spacing: ".12em" });
    s += line(b.x + 16, b.y + 44, b.x + b.w - 16, b.y + 44, C.ink, 1, 0.22);
    for (let i = 0; i < 3; i++)
      s += line(b.x + 16, b.y + 62 + i * 12, b.x + b.w - 40 - i * 18, b.y + 62 + i * 12, C.muted, 1, 0.5);
  }
  s += path("M250 278 H330 V410 H410", C.ink, 1.3, 0.75);
  s += path("M250 518 H330 V410", C.ink, 1.3, 0.75);
  s += path("M620 410 H650 V658 H620", C.ink, 1.3, 0.75);
  s += path("M300 410 H410", C.ink, 1.3, 0.75);
  s += path("M401 405.5 L410 410 L401 414.5", C.ink, 1.3, 0.75);
  s += circle(598, 382, 5, { color: C.orange, sw: 0, fill: C.orange });
  s += circle(598, 382, 13, { color: C.orange, sw: 1, opacity: 0.5 });
  for (let i = 0; i <= 20; i++) s += line(70 + i * 29, 780, 70 + i * 29, i % 5 === 0 ? 770 : 776, C.ink, 1, 0.35);
  s += footer("SYSTEMS / INFRA");
  return svg(W, H, s + grain(W, H, 5));
}

/* 03 AGENTS - node graph */
function coverAgents() {
  const rnd = mulberry32(23);
  let s = grid(W, H, 50, C.line, 0.5) + header("AGENTS", "03 / GRAPH");
  const cx = 350;
  const cy = 470;
  const nodes = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.25;
    nodes.push({ x: cx + Math.cos(a) * (150 + rnd() * 90), y: cy + Math.sin(a) * (150 + rnd() * 80), r: 5 + rnd() * 5 });
  }
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    const b = nodes[(i + 3) % nodes.length];
    s += line(a.x, a.y, b.x, b.y, C.ink, 1, 0.25);
    s += line(cx, cy, a.x, a.y, C.ink, 1, 0.18);
  }
  s += circle(cx, cy, 250, { color: C.ink, sw: 1, opacity: 0.14 });
  s += circle(cx, cy, 168, { color: C.ink, sw: 1, opacity: 0.12, dash: "2 8" });
  for (const n of nodes) {
    s += circle(n.x, n.y, n.r, { color: C.ink, sw: 1.4, fill: C.paper });
    s += dot(n.x, n.y, 1.8, C.ink, 0.8);
  }
  s += circle(cx, cy, 62, { color: C.ink, sw: 1.4, fill: C.paper });
  s += circle(cx, cy, 44, { color: C.orange, sw: 1.6, opacity: 0.9 });
  s += dot(cx, cy, 7, C.orange);
  s += text(cx, cy + 90, "ORCHESTRATOR", { size: 10, color: C.muted, anchor: "middle", spacing: ".2em" });
  s += path(`M${cx - 250} ${cy} A 250 250 0 0 1 ${cx + 250} ${cy}`, C.orange, 1.2, 0.5, "3 8");
  s += footer("LLM / TOOLS / MEMORY");
  return svg(W, H, s + grain(W, H, 9));
}

/* 04 VISION - detection boxes */
function coverVision() {
  const rnd = mulberry32(37);
  let s = grid(W, H, 50, C.line, 0.5) + header("VISION", "04 / PIXELS");
  for (let i = -6; i <= 6; i++) s += line(350 + i * 24, 900, 350 + i * 150, 250, C.ink, 1, 0.14);
  for (let i = 0; i < 9; i++) s += line(40, 250 + Math.pow(i / 9, 1.8) * 560, 660, 250 + Math.pow(i / 9, 1.8) * 560, C.ink, 1, 0.12);
  const blob = (x, y, r, color, op) => {
    let d = "";
    for (let k = 0; k <= 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const rr = r * (0.78 + 0.22 * Math.sin(a * 3 + r) + 0.12 * Math.cos(a * 5));
      d += (k === 0 ? "M" : "L") + fmt(x + Math.cos(a) * rr) + " " + fmt(y + Math.sin(a) * rr * 0.82);
    }
    return path(d + "Z", color, 1.6, op);
  };
  s += blob(230, 400, 92, C.ink, 0.55);
  s += blob(455, 560, 120, C.ink, 0.4);
  s += blob(470, 330, 62, C.orange, 0.9);
  const box = (x, y, w, h, color, label) => {
    const l = 14;
    return (
      path(`M${x} ${y + l} V${y} H${x + l}`, color, 1.6) +
      path(`M${x + w - l} ${y} H${x + w} V${y + l}`, color, 1.6) +
      path(`M${x + w} ${y + h - l} V${y + h} H${x + w - l}`, color, 1.6) +
      path(`M${x + l} ${y + h} H${x} V${y + h - l}`, color, 1.6) +
      text(x, y - 8, label, { size: 10, color, spacing: ".14em" })
    );
  };
  s += box(150, 320, 175, 150, C.ink, "PIPE / 0.94");
  s += box(300, 505, 205, 150, C.orange, "VALVE / 0.88");
  s += box(430, 255, 110, 110, C.blue, "TAG / 0.71");
  for (let i = 0; i < 4; i++) {
    const x = 120 + rnd() * 460;
    const y = 200 + rnd() * 420;
    s += line(x - 8, y, x + 8, y, C.ink, 1, 0.5) + line(x, y - 8, x, y + 8, C.ink, 1, 0.5);
  }
  s += footer("OCR / DETECTION");
  return svg(W, H, s + grain(W, H, 13));
}

/* 05 NOTES - type specimen */
function coverNotes() {
  let s = grid(W, H, 50, C.line, 0.5) + header("NOTES", "05 / TYPE");
  s += rect(70, 200, 560, 520, { color: C.ink, sw: 1, opacity: 0.2 });
  s += `<text x="96" y="560" font-family="Georgia,'Times New Roman',serif" font-size="300" fill="${C.ink}">Aa</text>`;
  for (let i = 0; i < 9; i++)
    s += line(96, 600 + i * 14, 96 + (i % 3 === 2 ? 300 : 520), 600 + i * 14, C.muted, 1, 0.45);
  for (let y = 220; y < 720; y += 40) s += line(70, y, 630, y, C.ink, 1, 0.06);
  s += circle(560, 258, 26, { color: C.yellow, sw: 0, fill: C.yellow });
  s += text(560, 264, "05", { size: 14, color: C.ink, anchor: "middle", weight: 500 });
  s += text(96, 760, "GROTESK / 01 - 09", { size: 12, color: C.muted, spacing: ".16em" });
  s += footer("WRITING / LOG");
  return svg(W, H, s + grain(W, H, 17));
}

/* 06 ABOUT - halftone portrait */
function coverAbout() {
  let s = grid(W, H, 50, C.line, 0.5) + header("ABOUT", "06 / PERSON");
  const cx = 350;
  const cy = 470;
  const inHead = (x, y) => {
    const hx = (x - cx) / 150;
    const hy = (y - 360) / 190;
    const head = hx * hx + hy * hy < 1;
    const neck = Math.abs(x - cx) < 52 && y > 500 && y < 640;
    const shoulder = ((x - cx) / 270) ** 2 + ((y - 730) / 150) ** 2 < 1 && y > 610;
    return head || neck || shoulder;
  };
  for (let y = 200; y <= 820; y += 12) {
    for (let x = 80; x <= 620; x += 12) {
      if (!inHead(x, y)) continue;
      const edge = Math.min(1, Math.abs(y - 360) / 240 + Math.abs(x - cx) / 200);
      s += dot(x, y, 1.2 + (1 - edge) * 2.6, C.ink, 0.72);
    }
  }
  s += circle(cx, 360, 190, { color: C.ink, sw: 1, opacity: 0.25 });
  s += path(`M120 830 H580`, C.ink, 1, 0.3);
  s += text(120, 860, "PORTRAIT / 2026", { size: 11, color: C.muted, spacing: ".16em" });
  s += footer("BIO / CONTACT");
  return svg(W, H, s + grain(W, H, 21));
}

/* 07 TRAINING - loss curves + token grid */
function coverTraining() {
  const rnd = mulberry32(71);
  let s = grid(W, H, 50, C.line, 0.5);
  // axes
  const x0 = 70, y0 = 620, x1 = 630, y1 = 200;
  s += path(`M${x0} ${y1} V${y0} H${x1}`, C.ink, 1.2, 0.55);
  // loss curves
  const curves = [
    { color: C.ink, w: 2.2, k: 0.34, dash: "" },
    { color: C.orange, w: 2.4, k: 0.46, dash: "" },
    { color: C.muted, w: 1.2, k: 0.24, dash: "4 6" },
  ];
  for (const cv of curves) {
    let d = "";
    for (let x = 0; x <= 1.001; x += 0.02) {
      const y = y0 - (y0 - y1) * Math.exp(-cv.k * x * 4.2) * (0.94 + 0.06 * Math.sin(x * 22));
      d += (x === 0 ? "M" : "L") + fmt(x0 + x * (x1 - x0)) + " " + fmt(y);
    }
    s += path(d, cv.color, cv.w, 1, cv.dash);
  }
  // step ticks
  for (let i = 0; i <= 8; i++) {
    const x = x0 + (i / 8) * (x1 - x0);
    s += line(x, y0, x, y0 + 6, C.ink, 1, 0.4);
    s += text(x, y0 + 26, String(i * 500), { size: 9, color: C.muted, anchor: "middle" });
  }
  s += text(x0 - 6, y1 - 26, "LOSS", { size: 10, color: C.muted, spacing: ".14em" });
  // token / sample grid
  const gx = 470, gy = 250;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const filled = rnd() > 0.45;
      s += rect(gx + c * 34, gy + r * 34, 26, 26, {
        color: filled ? C.orange : C.ink,
        sw: 1,
        opacity: filled ? 0.9 : 0.25,
        fill: filled ? C.orange : "none",
      });
    }
  }
  s += text(gx, gy - 14, "GROUP SAMPLING", { size: 9, color: C.muted, spacing: ".14em" });
  // lr schedule
  s += path("M70 720 H630", C.line, 1, 1);
  s += path("M70 720 Q220 700 300 730 T630 724", C.ink, 1.2, 0.5);
  s += text(70, 750, "LR SCHEDULE / WARMUP + COSINE", { size: 9, color: C.muted, spacing: ".12em" });
  return svg(W, H, s + grain(W, H, 77));
}

/* ----------------------------- project covers ---------------------------- */
const PW = 1200;
const PH = 800;
function pHeader(label, meta) {
  return (
    text(64, 84, label, { size: 13, color: C.muted, spacing: ".2em" }) +
    text(1136, 84, meta, { size: 12, color: C.muted, spacing: ".16em", anchor: "end" }) +
    line(64, 108, 1136, 108, C.ink, 1, 0.2)
  );
}
function pFooter(label) {
  return (
    line(64, 716, 1136, 716, C.ink, 1, 0.2) +
    text(64, 752, label, { size: 12, color: C.muted, spacing: ".16em" }) +
    text(1136, 752, "STUDIO / 2026", { size: 12, color: C.muted, spacing: ".16em", anchor: "end" })
  );
}

function coverRl4eq() {
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("RL4EQ", "RESEARCH / 2026");
  const x0 = 110,
    y0 = 620,
    x1 = 720,
    y1 = 170;
  s += path(`M${x0} ${y1} V${y0} H${x1}`, C.ink, 1.2, 0.8);
  for (let i = 0; i <= 6; i++) {
    const y = y0 - (i / 6) * (y0 - y1);
    s += line(x0 - 6, y, x0, y, C.ink, 1, 0.5);
    s += text(x0 - 12, y + 4, ["1", "1e-1", "1e-2", "1e-3", "1e-4", "1e-5", "1e-6"][i], {
      size: 10,
      color: C.muted,
      anchor: "end",
    });
  }
  for (let i = 0; i <= 6; i++) {
    const x = x0 + (i / 6) * (x1 - x0);
    s += line(x, y0, x, y0 + 6, C.ink, 1, 0.5);
    s += text(x, y0 + 26, String(i * 2), { size: 10, color: C.muted, anchor: "middle" });
  }
  s += text(x1 - 10, y0 + 52, "SNR (dB)", { size: 11, color: C.muted, anchor: "end", spacing: ".14em" });
  s += text(x0 - 4, y1 - 50, "BER", { size: 11, color: C.muted, spacing: ".14em" });
  const curve = (pts, color, w = 2.2) => {
    let d = "";
    pts.forEach((p, i) => {
      const x = x0 + (p[0] / 12) * (x1 - x0);
      const y = y0 - (p[1] / 6) * (y0 - y1);
      d += (i === 0 ? "M" : "L") + fmt(x) + " " + fmt(y);
    });
    return path(d, color, w, 1);
  };
  s += curve([[0, 0.6], [2, 1.5], [4, 2.6], [6, 3.6], [8, 4.4], [10, 5.0], [12, 5.4]], C.ink, 2.2);
  s += curve([[0, 0.2], [2, 0.9], [4, 1.8], [6, 2.9], [8, 3.9], [10, 4.6], [12, 5.1]], C.orange, 2.6);
  s += line(760, 190, 800, 190, C.ink, 2.2) + text(810, 194, "A2C-KPG", { size: 11, color: C.ink });
  s += line(760, 216, 800, 216, C.orange, 2.6) + text(810, 220, "PPO + GAE", { size: 11, color: C.ink });
  const rnd = mulberry32(41);
  const cx = 960,
    cy = 420,
    r = 150;
  s += rect(cx - 190, cy - 210, 380, 400, { color: C.ink, sw: 1, opacity: 0.25 });
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = Math.sqrt(rnd()) * r;
    s += dot(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.92, 1.6, C.ink, 0.55);
  }
  s += dot(cx - 74, cy - 74, 5, C.orange) + dot(cx + 74, cy - 74, 5, C.orange);
  s += dot(cx - 74, cy + 74, 5, C.orange) + dot(cx + 74, cy + 74, 5, C.orange);
  s += circle(cx, cy, r, { color: C.ink, sw: 1, opacity: 0.18, dash: "4 8" });
  s += text(cx, cy + 250, "QPSK / 16-QAM", { size: 10, color: C.muted, anchor: "middle", spacing: ".18em" });
  s += pFooter("REINFORCEMENT LEARNING / CHANNEL EQUALIZATION");
  return svg(PW, PH, s + grain(PW, PH, 33));
}

function coverDataAgent() {
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("DATA AGENT", "ENGINEERING / NL TO SQL");
  const table = (x, y, w, rows, name, accent = C.ink) => {
    let t = rect(x, y, w, 34 + rows * 26, { color: C.ink, sw: 1.3, fill: C.paper, rx: 2 });
    t += rect(x, y, w, 34, { color: C.ink, sw: 0, fill: C.ink });
    t += text(x + 12, y + 22, name, { size: 11, color: C.paper, spacing: ".14em" });
    for (let i = 0; i < rows; i++) {
      t += line(x + 12, y + 34 + i * 26 + 20, x + w - 12, y + 34 + i * 26 + 20, C.muted, 1, 0.4);
      t += dot(x + 20, y + 34 + i * 26 + 8, 2.4, accent, 0.9);
    }
    return t;
  };
  s += table(90, 200, 230, 4, "ORDERS", C.orange);
  s += table(90, 430, 230, 3, "CUSTOMERS", C.blue);
  s += table(420, 300, 250, 5, "PRODUCTS", C.green);
  s += path("M320 300 C370 300 370 330 420 330", C.ink, 1.4, 0.65, "5 5");
  s += path("M320 480 C370 480 370 420 420 400", C.ink, 1.4, 0.65, "5 5");
  s += text(330, 292, "1 : n", { size: 10, color: C.muted });
  const qx = 760,
    qy = 180,
    qw = 360;
  s += rect(qx, qy, qw, 300, { color: C.ink, sw: 1.4, fill: C.paper2, rx: 3 });
  s += line(qx, qy + 34, qx + qw, qy + 34, C.ink, 1.4);
  s += text(qx + 14, qy + 22, "GENERATED.SQL", { size: 10, color: C.ink, spacing: ".16em" });
  const lines = [
    ["SELECT", " o.id, SUM(p.price) "],
    ["FROM", " orders o "],
    ["JOIN", " products p ON p.id = o.pid "],
    ["WHERE", " o.created_at > '2026-01-01' "],
    ["GROUP BY", " o.id"],
    ["ORDER BY", " 2 DESC LIMIT 10;"],
  ];
  lines.forEach((ln, i) => {
    s += text(qx + 16, qy + 66 + i * 30, ln[0], { size: 11, color: C.orange, spacing: ".06em" });
    s += text(qx + 16 + ln[0].length * 7.2 + 8, qy + 66 + i * 30, ln[1], { size: 11, color: C.ink, spacing: ".04em" });
  });
  s += rect(qx, 520, qw, 120, { color: C.ink, sw: 1.2, fill: C.paper, rx: 3 });
  s += text(qx + 14, 548, "EXECUTION FEEDBACK", { size: 10, color: C.muted, spacing: ".14em" });
  for (let i = 0; i < 3; i++) {
    const ok = i !== 1;
    s += circle(qx + 22, 576 + i * 24, 4, { color: ok ? C.green : C.orange, sw: 0, fill: ok ? C.green : C.orange });
    s += text(qx + 36, 580 + i * 24, ok ? "valid / 12 rows" : "retry / fix join path", {
      size: 10,
      color: C.ink,
      spacing: ".04em",
    });
  }
  s += pFooter("SCHEMA LINKING / SELF-CORRECTION");
  return svg(PW, PH, s + grain(PW, PH, 43));
}

function coverPocessed() {
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("POCESSED", "VISION / DRAWING OCR");
  s += rect(70, 150, 660, 470, { color: C.ink, sw: 1.4, fill: C.paper, rx: 2 });
  s += text(86, 178, "P&amp;ID / SHEET 03", { size: 10, color: C.muted, spacing: ".16em" });
  s += path("M120 300 H620", C.ink, 2, 0.85);
  s += path("M120 300 V470 H400", C.ink, 2, 0.85);
  s += path("M400 470 V560", C.ink, 2, 0.85);
  s += path("M260 300 V210 H520 V300", C.ink, 2, 0.85);
  const valve = (x, y) => path(`M${x - 16} ${y} L${x} ${y - 15} L${x + 16} ${y} L${x} ${y + 15} Z`, C.ink, 1.6, 1, "", C.paper);
  s += valve(340, 300) + valve(400, 470) + valve(520, 300);
  s += circle(260, 210, 10, { color: C.ink, sw: 1.6, fill: C.paper });
  s += text(500, 220, "V-203", { size: 10, color: C.ink, spacing: ".12em" });
  s += line(340, 300, 300, 360, C.ink, 1, 0.5) + text(250, 380, "GATE VALVE", { size: 9, color: C.muted });
  s += rect(320, 276, 48, 48, { color: C.orange, sw: 1.6 });
  s += rect(388, 448, 44, 44, { color: C.orange, sw: 1.6 });
  s += rect(494, 282, 52, 40, { color: C.blue, sw: 1.4 });
  s += rect(780, 150, 350, 460, { color: C.ink, sw: 1.3, fill: C.paper, rx: 2 });
  s += text(798, 178, "EXCEL / EXPORT", { size: 10, color: C.muted, spacing: ".16em" });
  s += line(780, 196, 1130, 196, C.ink, 1, 0.4);
  const cols = [798, 900, 1000, 1078];
  for (let i = 0; i < 3; i++) s += text(cols[i], 220, ["SYMBOL", "POS", "QTY"][i], { size: 9, color: C.muted });
  for (let r = 0; r < 9; r++)
    for (let i = 0; i < 3; i++)
      s += line(cols[i], 240 + r * 34, cols[i] + [64, 56, 30][i], 240 + r * 34, C.muted, 1, 0.45);
  s += pFooter("TEMPLATE MATCHING / PADDLE OCR");
  return svg(PW, PH, s + grain(PW, PH, 53));
}

function coverGeneric(label, seed, accent) {
  const rnd = mulberry32(seed);
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader(label, "STUDIO / PLACEHOLDER");
  for (let i = 0; i < 5; i++) {
    let d = "";
    const base = 240 + i * 90;
    for (let x = 90; x <= 700; x += 6) {
      const y = base + Math.sin(x / 60 + i) * (12 + i * 5) * (0.4 + rnd() * 0.6);
      d += (x === 90 ? "M" : "L") + fmt(x) + " " + fmt(y);
    }
    s += path(d, i === 2 ? accent : C.ink, i === 2 ? 2 : 1.2, i === 2 ? 1 : 0.4);
  }
  s += rect(780, 190, 340, 330, { color: C.ink, sw: 1.2, fill: C.paper, rx: 2 });
  s += text(800, 220, "TODO / CONTENT", { size: 10, color: C.muted, spacing: ".16em" });
  for (let i = 0; i < 6; i++) s += line(800, 250 + i * 30, 1100 - (i % 2) * 80, 250 + i * 30, C.muted, 1, 0.4);
  s += pFooter("REPLACE THIS COVER");
  return svg(PW, PH, s + grain(PW, PH, seed + 1));
}

/* ------------------------------- portrait -------------------------------- */
/* transparent halftone portrait used as the home hero figure */
function portrait() {
  const w = 700;
  const h = 900;
  const cx = 350;
  const inHead = (x, y) => {
    const hx = (x - cx) / 142;
    const hy = (y - 300) / 178;
    const head = hx * hx + hy * hy < 1;
    const neck = Math.abs(x - cx) < 54 && y > 430 && y < 650;
    const shoulder = y >= 650 && Math.abs(x - cx) < 54 + Math.min(320, (y - 650) * 1.55);
    return head || neck || shoulder;
  };
  let s = "";
  for (let y = 100; y <= 900; y += 8) {
    for (let x = 40; x <= 660; x += 8) {
      if (!inHead(x, y)) continue;
      const edge =
        Math.min(1, Math.abs(y - 300) / 230 + Math.abs(x - cx) / 180) *
        (0.65 + 0.35 * Math.sin((x + y) * 0.014));
      s += dot(x, y, 0.7 + (1 - edge) * 2.1, C.ink, 0.7);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="半调人像">
${s}
</svg>`;
}

/* KWAI PICKER - product grid -> funnel -> radar */
function coverKwai() {
  const rnd = mulberry32(83);
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("KWAI PICKER", "ENGINEERING / E-COMMERCE AI");
  // product grid
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const x = 70 + c * 78, y = 170 + r * 104;
      const hot = r === 1 && c === 2;
      s += rect(x, y, 66, 90, { color: hot ? C.orange : C.ink, sw: hot ? 1.8 : 1, opacity: hot ? 1 : 0.32, fill: C.paper, rx: 2 });
      s += line(x + 8, y + 58, x + 58, y + 58, C.ink, 1, 0.18);
      s += line(x + 8, y + 70, x + 42, y + 70, C.ink, 1, 0.18);
      s += circle(x + 33, y + 28, 12 + rnd() * 6, { color: C.ink, sw: 1, opacity: 0.25 });
    }
  }
  s += text(70, 148, "CATALOG / 1M+ SKU", { size: 9, color: C.muted, spacing: ".14em" });
  // funnel
  const fx = 470, fy = 170;
  s += path(`M${fx} ${fy} H${fx + 200} L${fx + 128} ${fy + 170} H${fx + 72} Z`, C.ink, 1.4, 0.7);
  s += path(`M${fx + 72} ${fy + 170} H${fx + 128} L${fx + 114} ${fy + 250} H${fx + 86} Z`, C.ink, 1.4, 0.4, "4 6");
  s += text(fx + 100, fy - 12, "SCORE / 6D", { size: 9, color: C.muted, spacing: ".14em", anchor: "middle" });
  s += text(fx + 100, fy + 290, "TOP-K", { size: 9, color: C.orange, spacing: ".16em", anchor: "middle" });
  // radar
  const cx = 900, cy = 380, R = 190;
  const axes = 6;
  for (let i = 0; i < axes; i++) {
    const a = (i / axes) * Math.PI * 2 - Math.PI / 2;
    s += line(cx, cy, cx + Math.cos(a) * R, cy + Math.sin(a) * R, C.ink, 1, 0.2);
  }
  for (let ring = 1; ring <= 3; ring++) {
    let d = "";
    for (let i = 0; i <= axes; i++) {
      const a = (i / axes) * Math.PI * 2 - Math.PI / 2;
      d += (i === 0 ? "M" : "L") + fmt(cx + Math.cos(a) * R * (ring / 3)) + " " + fmt(cy + Math.sin(a) * R * (ring / 3));
    }
    s += path(d, C.ink, 1, 0.14);
  }
  let poly = "";
  for (let i = 0; i < axes; i++) {
    const a = (i / axes) * Math.PI * 2 - Math.PI / 2;
    const v = 0.45 + 0.42 * rnd();
    poly += (i === 0 ? "M" : "L") + fmt(cx + Math.cos(a) * R * v) + " " + fmt(cy + Math.sin(a) * R * v);
  }
  s += path(poly + "Z", C.orange, 1.6, 0.9, "", "rgba(255,74,28,0.10)");
  s += text(900, 640, "SIX-DIMENSION SCORING", { size: 9, color: C.muted, spacing: ".16em", anchor: "middle" });
  s += pFooter("DATA QUERY / SCORING / ANALYSIS");
  return svg(PW, PH, s + grain(PW, PH, 87));
}

/* MEDIX - multi-agent graph */
function coverMedix() {
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("MEDIX", "AGENTS / MULTI-AGENT");
  const cx = 620, cy = 400;
  const roles = [
    { x: 300, y: 230, t: "TRIAGE" },
    { x: 300, y: 570, t: "RETRIEVE" },
    { x: 940, y: 230, t: "VERIFY" },
    { x: 940, y: 570, t: "ANSWER" },
  ];
  s += circle(cx, cy, 76, { color: C.ink, sw: 1.6, fill: C.paper });
  s += text(cx, cy - 4, "LEAD", { size: 12, color: C.ink, anchor: "middle", weight: 500, spacing: ".18em" });
  s += text(cx, cy + 18, "AGENT", { size: 9, color: C.muted, anchor: "middle", spacing: ".18em" });
  for (const r of roles) {
    s += line(cx, cy, r.x, r.y, C.ink, 1, 0.35, "3 5");
    s += circle(r.x, r.y, 52, { color: C.ink, sw: 1.3, fill: C.paper });
    s += text(r.x, r.y + 4, r.t, { size: 9, color: C.ink, anchor: "middle", spacing: ".1em" });
  }
  // shared context band
  s += rect(300, 690, 640, 58, { color: C.ink, sw: 1.2, opacity: 0.7, rx: 3 });
  s += text(320, 714, "SHARED CONTEXT", { size: 9, color: C.muted, spacing: ".14em" });
  s += text(320, 734, "messages · state · citations", { size: 9, color: C.ink, spacing: ".04em" });
  // medical cross
  s += rect(600, 120, 40, 12, { color: C.green, sw: 0, fill: C.green });
  s += rect(614, 106, 12, 40, { color: C.green, sw: 0, fill: C.green });
  s += pFooter("REACT / SHARED CONTEXT / RAG");
  return svg(PW, PH, s + grain(PW, PH, 91));
}

/* GRPO - group sampling + reward */
function coverGrpo() {
  const rnd = mulberry32(97);
  let s = grid(PW, PH, 50, C.line, 0.45) + pHeader("GRPO / NL2SQL", "TRAINING / POST-TRAIN");
  // prompt
  s += rect(70, 330, 210, 120, { color: C.ink, sw: 1.4, fill: C.paper, rx: 2 });
  s += text(86, 356, "PROMPT", { size: 9, color: C.muted, spacing: ".14em" });
  for (let i = 0; i < 3; i++) s += line(86, 378 + i * 18, 260 - i * 24, 378 + i * 18, C.ink, 1, 0.3);
  // branches
  const scores = [0.62, 0.48, 0.71, 0.35];
  scores.forEach((v, i) => {
    const y = 170 + i * 130;
    const x = 380;
    s += path(`M280 390 C330 390 330 ${y + 30} ${x} ${y + 30}`, C.ink, 1.2, 0.4);
    s += rect(x, y, 250, 60, { color: C.ink, sw: 1.2, fill: C.paper, rx: 2 });
    s += text(x + 12, y + 22, "SQL " + (i + 1), { size: 9, color: C.muted, spacing: ".12em" });
    s += line(x + 12, y + 40, x + 200 - i * 20, y + 40, C.ink, 1, 0.3);
    s += text(x + 236, y + 36, v.toFixed(2), { size: 11, color: v > 0.6 ? C.orange : C.ink, anchor: "end", weight: 500 });
    s += rect(x + 250 + 18, y + 22, Math.round(v * 150), 16, { color: C.ink, sw: 0, fill: v > 0.6 ? C.orange : C.ink, opacity: v > 0.6 ? 0.9 : 0.22 });
  });
  // group baseline
  s += line(380, 150, 700, 150, C.ink, 1, 0.3, "4 5");
  s += text(710, 154, "GROUP BASELINE", { size: 9, color: C.muted, spacing: ".12em" });
  // reward curve
  const x0 = 830, y0 = 600, x1 = 1130, y1 = 210;
  s += path(`M${x0} ${y1} V${y0} H${x1}`, C.ink, 1.2, 0.5);
  let d = "";
  for (let i = 0; i <= 30; i++) {
    const x = i / 30;
    const y = y0 - (y0 - y1) * (1 - Math.exp(-3.2 * x)) * (0.8 + 0.2 * rnd());
    d += (i === 0 ? "M" : "L") + fmt(x0 + x * (x1 - x0)) + " " + fmt(y);
  }
  s += path(d, C.orange, 2.2, 1);
  s += text(x0, y1 - 16, "REWARD", { size: 9, color: C.muted, spacing: ".14em" });
  // KL clip
  s += text(830, 660, "KL 0.1 / CLIP 0.8—1.2", { size: 9, color: C.muted, spacing: ".12em" });
  s += pFooter("GROUP RELATIVE POLICY OPTIMIZATION");
  return svg(PW, PH, s + grain(PW, PH, 99));
}

write(resolve(OUT, "research.svg"), coverResearch());
write(resolve(OUT, "training.svg"), coverTraining());
write(resolve(OUT, "engineering.svg"), coverEngineering());
write(resolve(OUT, "agents.svg"), coverAgents());
write(resolve(OUT, "vision.svg"), coverVision());
write(resolve(OUT, "notes.svg"), coverNotes());
write(resolve(OUT, "about.svg"), coverAbout());

write(resolve(OUT_P, "kwai.svg"), coverKwai());
write(resolve(OUT_P, "medix.svg"), coverMedix());
write(resolve(OUT_P, "grpo.svg"), coverGrpo());
write(resolve(OUT_P, "rl4eq.svg"), coverRl4eq());
write(resolve(OUT_P, "data-agent.svg"), coverDataAgent());
write(resolve(OUT_P, "pocessed.svg"), coverPocessed());
write(resolve(OUT_P, "generic-a.svg"), coverGeneric("PROJECT 04", 61, C.blue));
write(resolve(OUT_P, "generic-b.svg"), coverGeneric("PROJECT 05", 71, C.green));

console.log("done");
