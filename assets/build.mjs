// Generates the README images in light and dark: node assets/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = dirname(fileURLToPath(import.meta.url));

// Same palette as chanuar.com
const themes = {
  dark: {
    bg: '#131319', surface: '#23232d', surface2: '#2c2b37', line: '#42414c',
    text: '#f2efea', muted: '#bfbac6', faint: '#8a8594', accent: '#b9b1ff',
    paper: '#f2efea', photo: '#2c2b37', photoInk: '#4a4858',
  },
  light: {
    bg: '#f6f4f0', surface: '#ebe8e2', surface2: '#e0dcd4', line: '#cfcbd6',
    text: '#17161d', muted: '#5d5966', faint: '#8d8996', accent: '#5b4fd1',
    paper: '#ffffff', photo: '#d9d4cc', photoInk: '#b9b3a9',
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

const W = 480, H = 296, PAD = 20;
const V = { x: PAD, y: PAD, w: W - PAD * 2, h: 172 }; // visual area

function card(T, { id, name, desc, stack, visual }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t-${id} d-${id}">
  <title id="t-${id}">${name}</title>
  <desc id="d-${id}">${desc}</desc>
  <defs><clipPath id="clip-${id}"><rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="10"/></clipPath></defs>
  <rect width="${W}" height="${H}" rx="14" fill="${T.bg}"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="none" stroke="${T.line}"/>
  <rect x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="10" fill="${T.surface}"/>
  <g clip-path="url(#clip-${id})">
${visual}
  </g>
  <text x="${PAD}" y="228" font-family="${SANS}" font-size="20" font-weight="600" fill="${T.text}">${name}</text>
  <text x="${PAD}" y="252" font-family="${SANS}" font-size="14" fill="${T.muted}">${desc}</text>
  <text x="${PAD}" y="276" font-family="${MONO}" font-size="12" fill="${T.faint}">${stack}</text>
</svg>
`;
}

// Skinfolio: a collection grid, owned vs missing, with rarity marks
function skinfolio(T) {
  const cols = 9, rows = 3, tw = 38, th = 44, gap = 8;
  const x0 = V.x + (V.w - (cols * tw + (cols - 1) * gap)) / 2;
  const y0 = V.y + (V.h - (rows * th + (rows - 1) * gap)) / 2;
  const owned = '110110111011101101110010111';
  const rarity = '201010020100102001000102010'; // 2 legendary, 1 epic, 0 standard
  const selected = 12;
  const tiles = [];
  for (let i = 0; i < cols * rows; i++) {
    const x = x0 + (i % cols) * (tw + gap), y = y0 + Math.floor(i / cols) * (th + gap);
    if (owned[i] === '1') {
      const dot = rarity[i] === '2' ? T.accent : rarity[i] === '1' ? T.text : T.faint;
      tiles.push(`<rect x="${r(x)}" y="${y}" width="${tw}" height="${th}" rx="6" fill="${T.surface2}"/>`);
      tiles.push(`<path d="M${r(x + 4)} ${y + th - 4} l10 -14 l7 8 l5 -6 l12 12 z" fill="${T.photoInk}" opacity=".7"/>`);
      tiles.push(`<circle cx="${r(x + tw - 8)}" cy="${y + 8}" r="3" fill="${dot}"/>`);
    } else {
      tiles.push(`<rect x="${r(x + 0.5)}" y="${y + 0.5}" width="${tw - 1}" height="${th - 1}" rx="5.5" fill="none" stroke="${T.line}" stroke-dasharray="3 3"/>`);
    }
    if (i === selected) tiles.push(`<rect x="${r(x - 2.5)}" y="${y - 2.5}" width="${tw + 5}" height="${th + 5}" rx="8" fill="none" stroke="${T.accent}" stroke-width="1.5"/>`);
  }
  return tiles.map((t) => '    ' + t).join('\n');
}

// MenuBox: picking dishes on the left, the order receipt on the right
function menubox(T) {
  const dishes = [['La clásica', '8,50 €', 1], ['Patatas fritas', '3,00 €', 1], ['Croquetas caseras', '6,20 €', 0]];
  const parts = [];
  dishes.forEach(([n, p, q], i) => {
    const y = V.y + 40 + i * 44;
    parts.push(`<text x="36" y="${y}" font-family="${SANS}" font-size="13" fill="${T.text}">${n}</text>`);
    parts.push(`<text x="36" y="${y + 17}" font-family="${MONO}" font-size="11" fill="${T.faint}">${p}</text>`);
    parts.push(`<rect x="208" y="${y - 14}" width="72" height="26" rx="8" fill="${q ? T.surface2 : 'none'}" stroke="${T.line}"/>`);
    parts.push(`<text x="222" y="${y + 4}" font-family="${MONO}" font-size="13" fill="${T.faint}" text-anchor="middle">−</text>`);
    parts.push(`<text x="244" y="${y + 4}" font-family="${MONO}" font-size="13" fill="${q ? T.text : T.faint}" text-anchor="middle">${q}</text>`);
    parts.push(`<text x="266" y="${y + 4}" font-family="${MONO}" font-size="13" fill="${q ? T.accent : T.faint}" text-anchor="middle">+</text>`);
    if (i < dishes.length - 1) parts.push(`<line x1="36" y1="${y + 26}" x2="280" y2="${y + 26}" stroke="${T.line}" stroke-opacity=".6"/>`);
  });
  // receipt with a torn bottom edge
  const rx = 308, ry = V.y + 16, rw = 136, rh = 136;
  let torn = `M${rx} ${ry} H${rx + rw} V${ry + rh}`;
  for (let x = rx + rw; x > rx; x -= 8) torn += ` L${x - 4} ${ry + rh + 5} L${Math.max(x - 8, rx)} ${ry + rh}`;
  parts.push(`<path d="${torn} Z" fill="${T.paper}" stroke="${T.line}" stroke-opacity=".5"/>`);
  const ink = '#17161d', inkMuted = '#6b6774';
  parts.push(`<text x="${rx + 14}" y="${ry + 24}" font-family="${MONO}" font-size="10" fill="${inkMuted}">PEDIDO · ALEX</text>`);
  [['La clásica', '8,50'], ['Patatas fritas', '3,00']].forEach(([n, p], i) => {
    const y = ry + 50 + i * 20;
    parts.push(`<text x="${rx + 14}" y="${y}" font-family="${SANS}" font-size="11" fill="${ink}">${n}</text>`);
    parts.push(`<text x="${rx + rw - 14}" y="${y}" font-family="${MONO}" font-size="11" fill="${ink}" text-anchor="end">${p}</text>`);
  });
  parts.push(`<line x1="${rx + 14}" y1="${ry + 96}" x2="${rx + rw - 14}" y2="${ry + 96}" stroke="${inkMuted}" stroke-dasharray="2 3"/>`);
  parts.push(`<text x="${rx + 14}" y="${ry + 118}" font-family="${SANS}" font-size="12" font-weight="600" fill="${ink}">Total</text>`);
  parts.push(`<text x="${rx + rw - 14}" y="${ry + 118}" font-family="${MONO}" font-size="12" font-weight="600" fill="${ink}" text-anchor="end">11,50 €</text>`);
  return parts.map((p) => '    ' + p).join('\n');
}

// RTLS: a heatmap of samples on the floor plan, and a playback bar that keeps the signal gap
function rtls(T) {
  const px = 36, py = V.y + 12, pw = 408, ph = 112;
  const route = [[20, 96], [20, 40], [110, 40], [110, 16], [250, 16], [250, 72], [330, 72], [330, 96], [392, 96]];
  const segs = [];
  let total = 0;
  for (let i = 1; i < route.length; i++) {
    const [ax, ay] = route[i - 1], [bx, by] = route[i];
    const len = Math.hypot(bx - ax, by - ay);
    segs.push({ ax, ay, bx, by, len, start: total });
    total += len;
  }
  const nearest = (x, y) => {
    let best = { d: Infinity, t: 0 };
    for (const s of segs) {
      const k = Math.max(0, Math.min(1, ((x - s.ax) * (s.bx - s.ax) + (y - s.ay) * (s.by - s.ay)) / (s.len * s.len)));
      const d = Math.hypot(x - (s.ax + k * (s.bx - s.ax)), y - (s.ay + k * (s.by - s.ay)));
      if (d < best.d) best = { d, t: (s.start + k * s.len) / total };
    }
    return best;
  };
  const at = (t) => {
    const dist = t * total;
    const s = segs.find((s) => dist <= s.start + s.len) ?? segs.at(-1);
    const k = (dist - s.start) / s.len;
    return [s.ax + k * (s.bx - s.ax), s.ay + k * (s.by - s.ay)];
  };
  const gap = [0.55, 0.62], head = 0.7;
  const parts = [`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="6" fill="${T.bg}" stroke="${T.line}"/>`];
  const cell = 8;
  for (let cy = 0; cy < ph / cell - 0.5; cy++) {
    for (let cx = 0; cx < pw / cell; cx++) {
      const x = cx * cell + cell / 2, y = cy * cell + cell / 2;
      const { d, t } = nearest(x, y);
      if (t > gap[0] && t < gap[1]) continue;
      const noise = 0.65 + 0.35 * Math.abs(Math.sin(cx * 12.9898 + cy * 78.233));
      const o = Math.pow(Math.max(0, 1 - d / 15), 1.3) * 0.9 * noise;
      if (o < 0.05) continue;
      parts.push(`<rect x="${px + cx * cell + 1}" y="${py + cy * cell + 1}" width="6" height="6" rx="1.5" fill="${T.accent}" fill-opacity="${r(o * 100) / 100}"/>`);
    }
  }
  parts.push(`<g stroke="${T.line}" stroke-width="2" stroke-linecap="round"><line x1="${px + 64}" y1="${py}" x2="${px + 64}" y2="${py + 28}"/><line x1="${px + 180}" y1="${py + ph}" x2="${px + 180}" y2="${py + 52}"/><line x1="${px + 290}" y1="${py + 44}" x2="${px + pw}" y2="${py + 44}"/></g>`);
  const [hx, hy] = at(head);
  parts.push(`<circle cx="${r(px + hx)}" cy="${r(py + hy)}" r="9" fill="${T.accent}" fill-opacity=".2"/>`);
  parts.push(`<circle cx="${r(px + hx)}" cy="${r(py + hy)}" r="4" fill="${T.text}"/>`);
  // playback bar
  const ty = V.y + 146, x = (t) => r(px + t * pw);
  parts.push(`<line x1="${px}" y1="${ty}" x2="${x(gap[0])}" y2="${ty}" stroke="${T.accent}" stroke-width="3" stroke-linecap="round"/>`);
  parts.push(`<line x1="${x(gap[0])}" y1="${ty}" x2="${x(gap[1])}" y2="${ty}" stroke="${T.faint}" stroke-width="1.5" stroke-dasharray="2 3"/>`);
  parts.push(`<line x1="${x(gap[1])}" y1="${ty}" x2="${x(head)}" y2="${ty}" stroke="${T.accent}" stroke-width="3" stroke-linecap="round"/>`);
  parts.push(`<line x1="${x(head)}" y1="${ty}" x2="${px + pw}" y2="${ty}" stroke="${T.line}" stroke-width="3" stroke-linecap="round"/>`);
  parts.push(`<circle cx="${x(head)}" cy="${ty}" r="6" fill="${T.text}"/>`);
  parts.push(`<text x="${x((gap[0] + gap[1]) / 2)}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}" text-anchor="middle">no signal</text>`);
  parts.push(`<text x="${px}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}">09:12</text>`);
  parts.push(`<text x="${px + pw}" y="${ty + 18}" font-family="${MONO}" font-size="10" fill="${T.faint}" text-anchor="end">09:40</text>`);
  return parts.map((p) => '    ' + p).join('\n');
}

// SanrioGang: a collage of polaroids with tape, one is a video, one a song
function sanriogang(T) {
  const polaroid = (cx, cy, a, inner) => {
    const w = 116, h = 132, x = cx - w / 2, y = cy - h / 2;
    return `<g transform="rotate(${a} ${cx} ${cy})">
      <rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="3" fill="#000" fill-opacity=".18"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${T.paper}" stroke="${T.line}" stroke-opacity=".5"/>
      <rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 38}" fill="${T.photo}"/>
      ${inner(x + 8, y + 8, w - 16, h - 38)}
      <rect x="${cx - 22}" y="${y - 8}" width="44" height="16" fill="${T.accent}" fill-opacity=".35" transform="rotate(${-a * 1.5} ${cx} ${y})"/>
    </g>`;
  };
  const landscape = (x, y, w, h) => `<circle cx="${x + w * 0.7}" cy="${y + h * 0.32}" r="10" fill="${T.photoInk}"/><path d="M${x} ${y + h} L${x + w * 0.35} ${y + h * 0.45} L${x + w * 0.6} ${y + h * 0.75} L${x + w * 0.75} ${y + h * 0.6} L${x + w} ${y + h} Z" fill="${T.photoInk}"/>`;
  const video = (x, y, w, h) => `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="16" fill="${T.paper}" fill-opacity=".9"/><path d="M${x + w / 2 - 5} ${y + h / 2 - 8} L${x + w / 2 + 9} ${y + h / 2} L${x + w / 2 - 5} ${y + h / 2 + 8} Z" fill="#17161d"/>`;
  const song = (x, y, w, h) => {
    const bars = [6, 14, 22, 12, 30, 18, 26, 10, 20, 34, 16, 24, 8, 18, 12];
    const bw = 4, g = (w - 16 - bars.length * bw) / (bars.length - 1);
    return bars.map((b, i) => `<rect x="${r(x + 8 + i * (bw + g))}" y="${r(y + h / 2 - b / 2)}" width="${bw}" height="${b}" rx="2" fill="${T.accent}"/>`).join('');
  };
  const caption = (cx, cy, a, text) => `<text x="${cx}" y="${cy + 54}" font-family="${MONO}" font-size="10" fill="#6b6774" text-anchor="middle" transform="rotate(${a} ${cx} ${cy})">${text}</text>`;
  return [
    polaroid(118, 112, -8, landscape), caption(118, 112, -8, 'fotos'),
    polaroid(240, 104, 4, video), caption(240, 104, 4, 'vídeos'),
    polaroid(362, 114, -3, song), caption(362, 114, -3, 'canciones'),
  ].map((p) => '    ' + p).join('\n');
}

const cards = [
  { id: 'skinfolio', name: 'Skinfolio', desc: 'My League collection, synced from the game client', stack: 'React · TypeScript · Node.js · Supabase', visual: skinfolio },
  { id: 'menubox', name: 'MenuBox', desc: 'Team lunch orders with menus from 14 restaurants', stack: 'React · TypeScript · Python · Playwright', visual: menubox },
  { id: 'rtls', name: 'RTLS', desc: 'Indoor positioning with UWB and route replay', stack: 'Python · MQTT · PostgreSQL · FastAPI · React', visual: rtls },
  { id: 'sanriogang', name: 'SanrioGang Archive', desc: 'Songs, photos and memories of a band, as a collage', stack: 'Design and development', visual: sanriogang },
];

for (const [mode, T] of Object.entries(themes)) {
  writeFileSync(join(out, `header-${mode}.svg`), header(T));
  for (const c of cards) writeFileSync(join(out, `${c.id}-${mode}.svg`), card(T, { ...c, visual: c.visual(T) }));
}
console.log('done');
