// Generates the README images in light and dark: node assets/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = dirname(fileURLToPath(import.meta.url));

// Same palette as chanuar.com
const themes = {
  dark: {
    bg: '#131319', surface: '#23232d', surface2: '#2c2b37', line: '#42414c',
    text: '#f2efea', muted: '#bfbac6', faint: '#8a8594', accent: '#b9b1ff',

  },
  light: {
    bg: '#f6f4f0', surface: '#ebe8e2', surface2: '#e0dcd4', line: '#cfcbd6',
    text: '#17161d', muted: '#5d5966', faint: '#8d8996', accent: '#5b4fd1',

  },
};

const SANS = "'Space Grotesk', 'Segoe UI', -apple-system, Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, 'Cascadia Code', 'SFMono-Regular', Consolas, monospace";
const r = (n) => Math.round(n * 10) / 10;

// ---------- header ----------

function header(T) {
  const keyTimes = '0;.1159;.2319;.3043;.5;.5942;.6812;.7754;1';
  const xs = '665;665;745;745;880;880;820;820;665';
  const ys = '205;125;125;75;75;140;140;205;205';
  const follow = (ax, ay) => `<line x1="${ax}" y1="${ay}"><animate attributeName="x2" dur="14s" repeatCount="indefinite" values="${xs}" keyTimes="${keyTimes}"/><animate attributeName="y2" dur="14s" repeatCount="indefinite" values="${ys}" keyTimes="${keyTimes}"/></line>`;
  const tag = (rad, fill, op) => `<circle r="${rad}" fill="${fill}" fill-opacity="${op}"><animate attributeName="cx" dur="14s" repeatCount="indefinite" values="${xs}" keyTimes="${keyTimes}"/><animate attributeName="cy" dur="14s" repeatCount="indefinite" values="${ys}" keyTimes="${keyTimes}"/></circle>`;
  const anchors = [[640, 55], [900, 55], [640, 225], [900, 225]];
  const ring = ([x, y], i) => `<circle cx="${x}" cy="${y}" r="4"><animate attributeName="r" values="4;22" dur="2.4s" begin="${i * 0.6}s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".5;0" dur="2.4s" begin="${i * 0.6}s" repeatCount="indefinite"/></circle>`;
  const anchor = ([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" transform="rotate(45 ${x} ${y})"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 280" width="960" height="280" role="img" aria-labelledby="title desc">
  <title id="title">Carlos Chanuar, full-stack developer</title>
  <desc id="desc">A small floor plan where four UWB anchors track a moving tag.</desc>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    .rise { opacity: 0; animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
    .d1 { animation-delay: .1s; } .d2 { animation-delay: .2s; } .d3 { animation-delay: .3s; } .d4 { animation-delay: .4s; }
    @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .underline { stroke-dasharray: 140; stroke-dashoffset: 140; animation: draw 1s .5s ease-out forwards; }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    .plan { opacity: 0; animation: fade 1s .4s ease forwards; }
    @keyframes fade { to { opacity: 1; } }
  </style>

  <rect width="960" height="280" rx="16" fill="${T.bg}"/>
  <rect x=".5" y=".5" width="959" height="279" rx="15.5" fill="none" stroke="${T.line}"/>

  <text x="48" y="80" class="mono rise d1" font-size="14" fill="${T.muted}">chanuar.com</text>
  <text x="46" y="140" class="sans rise d2" font-size="52" font-weight="600" fill="${T.text}" letter-spacing="-1">Carlos Chanuar</text>
  <line x1="48" y1="156" x2="188" y2="156" stroke="${T.accent}" stroke-width="3" stroke-linecap="round" class="underline"/>
  <text x="48" y="196" class="sans rise d3" font-size="22" font-weight="500" fill="${T.accent}">Full-stack developer</text>
  <text x="48" y="228" class="sans rise d4" font-size="16" fill="${T.muted}">Internal tools, data and AI agents at Bitbox / IKEA</text>

  <g class="plan">
    <rect x="628" y="44" width="284" height="192" rx="8" fill="${T.surface}" stroke="${T.line}"/>
    <g stroke="${T.line}" stroke-width="2" stroke-linecap="round">
      <line x1="710" y1="44" x2="710" y2="100"/>
      <line x1="700" y1="164" x2="788" y2="164"/>
      <line x1="852" y1="164" x2="852" y2="236"/>
      <line x1="788" y1="104" x2="860" y2="104"/>
      <line x1="900" y1="104" x2="912" y2="104"/>
    </g>
    <path d="M665 205 V125 H745 V75 H880 V140 H820 V205 Z" fill="none" stroke="${T.accent}" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="3 5"/>
    <g stroke="${T.accent}" stroke-opacity=".35" stroke-width="1" stroke-dasharray="2 4">
      ${anchors.map(([x, y]) => follow(x, y)).join('\n      ')}
    </g>
    <g fill="none" stroke="${T.accent}">
      ${anchors.map(ring).join('\n      ')}
    </g>
    <g fill="${T.text}">
      ${anchors.map(anchor).join('\n      ')}
    </g>
    ${tag(11, T.accent, 0.18)}
    ${tag(4.5, T.accent, 1)}
    <text x="628" y="260" class="mono" font-size="11" fill="${T.muted}">tag 01 · 4 anchors · uwb</text>
    <text x="912" y="260" class="mono" font-size="11" fill="${T.faint}" text-anchor="end">replay</text>
  </g>
</svg>
`;
}

// ---------- project cards ----------
// Each card frames a real screenshot from assets/shots (1440x960), cropped to the visual area,
// or a drawn visual when the screenshot isn't good enough yet.

const W = 480, H = 324, PAD = 20;
const V = { x: PAD, y: PAD, w: W - PAD * 2, h: 200 };

function shot(file, crop) {
  const data = readFileSync(join(out, 'shots', file)).toString('base64');
  const s = V.w / crop.w;
  return `<image href="data:image/jpeg;base64,${data}" x="${r(V.x - crop.x * s)}" y="${r(V.y - crop.y * s)}" width="${r(1440 * s)}" height="${r(960 * s)}" preserveAspectRatio="none"/>`;
}

// RTLS: drawn instead of screenshotted until the demo data looks like a real walk.
// Rooms follow the real pharmacy plan; heat shows where the tag dwells.
function rtls(T) {
  const px = 36, py = V.y + 14, pw = 408, ph = 132;
  const walls = [204, 277, 326];
  const rooms = [['atención', 0], ['rebotica', 204], ['oficina', 277], ['almacén', 326]];
  const route = [[10, 84], [56, 84], [56, 36], [150, 36], [150, 84], [240, 84], [240, 38], [240, 84], [366, 84], [366, 34], [366, 108]];
  const dwell = [[56, 36, 1], [150, 36, 0.6], [240, 38, 0.8], [366, 34, 0.7], [366, 108, 0.9]];
  const gap = [0.5, 0.57], head = 0.78;

  const segs = [];
  let total = 0;
  for (let i = 1; i < route.length; i++) {
    const [ax, ay] = route[i - 1], [bx, by] = route[i];
    const len = Math.hypot(bx - ax, by - ay);
    segs.push({ ax, ay, bx, by, len, start: total });
    total += len;
  }
  const at = (t) => {
    const d = t * total, s = segs.find((s) => d <= s.start + s.len) ?? segs.at(-1), k = (d - s.start) / s.len;
    return [s.ax + k * (s.bx - s.ax), s.ay + k * (s.by - s.ay)];
  };
  const trail = (t0, t1) => {
    const pts = [at(t0)];
    for (const s of segs) if (s.start / total > t0 && s.start / total < t1) pts.push([s.ax, s.ay]);
    pts.push(at(t1));
    return 'M' + pts.map(([x, y]) => `${r(px + x)} ${r(py + y)}`).join(' L');
  };

  const p = [`<rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" fill="${T.surface}"/>`];
  p.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="6" fill="${T.bg}" stroke="${T.line}"/>`);

  // heat: dwell spots plus a light trail, one hue graded by density
  const cell = 8;
  for (let cy = 0; cy < Math.floor(ph / cell); cy++) {
    for (let cx = 0; cx < Math.floor(pw / cell); cx++) {
      const x = cx * cell + cell / 2, y = cy * cell + cell / 2;
      let v = 0;
      for (const [dx, dy, w] of dwell) v += w * Math.exp(-((x - dx) ** 2 + (y - dy) ** 2) / (2 * 13 ** 2));
      if (v < 0.07) continue;
      p.push(`<rect x="${px + cx * cell + 1}" y="${py + cy * cell + 1}" width="6" height="6" rx="1.5" fill="${T.accent}" fill-opacity="${r(Math.min(0.85, v) * 100) / 100}"/>`);
    }
  }

  // walls with door gaps, room labels
  const wallLines = walls.map((x) => `<line x1="${px + x}" y1="${py}" x2="${px + x}" y2="${py + 70}"/><line x1="${px + x}" y1="${py + 98}" x2="${px + x}" y2="${py + ph}"/>`).join('');
  p.push(`<g stroke="${T.line}" stroke-width="2" stroke-linecap="round">${wallLines}</g>`);
  for (const [label, x] of rooms) p.push(`<text x="${px + x + 8}" y="${py + 14}" font-family="${MONO}" font-size="9" fill="${T.faint}">${label}</text>`);

  // anchors
  for (const [x, y] of [[0, 0], [0, ph], [204, 0], [204, ph], [pw, 0], [pw, ph]]) {
    const ax = px + Math.min(Math.max(x, 6), pw - 6), ay = py + Math.min(Math.max(y, 6), ph - 6);
    p.push(`<rect x="${ax - 3}" y="${ay - 3}" width="6" height="6" transform="rotate(45 ${ax} ${ay})" fill="none" stroke="${T.muted}"/>`);
  }

  // route: walked, lost signal, still to play
  p.push(`<path d="${trail(0, gap[0])}" fill="none" stroke="${T.text}" stroke-opacity=".75" stroke-width="1.5" stroke-linejoin="round"/>`);
  p.push(`<path d="${trail(gap[0], gap[1])}" fill="none" stroke="${T.faint}" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  p.push(`<path d="${trail(gap[1], head)}" fill="none" stroke="${T.text}" stroke-opacity=".75" stroke-width="1.5" stroke-linejoin="round"/>`);
  p.push(`<path d="${trail(head, 1)}" fill="none" stroke="${T.line}" stroke-width="1.5" stroke-dasharray="3 4"/>`);
  const [hx, hy] = at(head);
  p.push(`<circle cx="${r(px + hx)}" cy="${r(py + hy)}" r="9" fill="${T.accent}" fill-opacity=".25"/>`);
  p.push(`<circle cx="${r(px + hx)}" cy="${r(py + hy)}" r="4" fill="${T.text}"/>`);

  // playback bar
  const ty = V.y + 172, x = (t) => r(px + t * pw);
  p.push(`<line x1="${px}" y1="${ty}" x2="${x(gap[0])}" y2="${ty}" stroke="${T.accent}" stroke-width="3" stroke-linecap="round"/>`);
  p.push(`<line x1="${x(gap[0])}" y1="${ty}" x2="${x(gap[1])}" y2="${ty}" stroke="${T.faint}" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  p.push(`<line x1="${x(gap[1])}" y1="${ty}" x2="${x(head)}" y2="${ty}" stroke="${T.accent}" stroke-width="3" stroke-linecap="round"/>`);
  p.push(`<line x1="${x(head)}" y1="${ty}" x2="${px + pw}" y2="${ty}" stroke="${T.line}" stroke-width="3" stroke-linecap="round"/>`);
  p.push(`<circle cx="${x(head)}" cy="${ty}" r="6" fill="${T.text}"/>`);
  p.push(`<text x="${x((gap[0] + gap[1]) / 2)}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}" text-anchor="middle">no signal</text>`);
  p.push(`<text x="${px}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}">09:00</text>`);
  p.push(`<text x="${px + pw}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}" text-anchor="end">09:05</text>`);
  return p.join('');
}

function card(T, { id, name, desc, stack, file, crop, visual }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t-${id} d-${id}">
  <title id="t-${id}">${name}</title>
  <desc id="d-${id}">${desc}</desc>
  <defs><clipPath id="clip-${id}"><rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="8"/></clipPath></defs>
  <rect width="${W}" height="${H}" rx="14" fill="${T.bg}"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="none" stroke="${T.line}"/>
  <g clip-path="url(#clip-${id})">${visual ? visual(T) : shot(file, crop)}</g>
  <rect x="${V.x + 0.5}" y="${V.y + 0.5}" width="${V.w - 1}" height="${V.h - 1}" rx="7.5" fill="none" stroke="${T.text}" stroke-opacity=".1"/>
  <text x="${PAD}" y="${V.y + V.h + 36}" font-family="${SANS}" font-size="20" font-weight="600" fill="${T.text}">${name}</text>
  <text x="${PAD}" y="${V.y + V.h + 60}" font-family="${SANS}" font-size="14" fill="${T.muted}">${desc}</text>
  <text x="${PAD}" y="${V.y + V.h + 84}" font-family="${MONO}" font-size="12" fill="${T.faint}">${stack}</text>
</svg>
`;
}

// crop: the region of the 1440x960 screenshot to show, at the visual's 2.2:1 ratio
const ratio = V.w / V.h;
const crop = (x, y, w) => ({ x, y, w, h: w / ratio });

const cards = [
  { id: 'skinfolio', name: 'Skinfolio', desc: 'My League collection, synced from the game client', stack: 'React · TypeScript · Node.js · Supabase', file: 'skinfolio.jpg', crop: crop(136, 166, 840) },
  { id: 'menubox', name: 'MenuBox', desc: 'Team lunch orders with menus from 14 restaurants', stack: 'React · TypeScript · Python · Playwright', file: 'menubox.jpg', crop: crop(60, 140, 1320) },
  { id: 'rtls', name: 'RTLS', desc: 'Indoor positioning with UWB and route replay', stack: 'Python · MQTT · PostgreSQL · FastAPI · React', visual: rtls },
  { id: 'sanriogang', name: 'SanrioGang Archive', desc: 'Songs, photos and memories of a band, as a collage', stack: 'Design and development', file: 'sanriogang.jpg', crop: crop(0, 30, 1440) },
];

for (const [mode, T] of Object.entries(themes)) {
  writeFileSync(join(out, `header-${mode}.svg`), header(T));
  for (const c of cards) writeFileSync(join(out, `${c.id}-${mode}.svg`), card(T, c));
}
console.log('done');
