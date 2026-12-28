// Shared drawings for the "Data and Charts" pages: pictographs, tallies, tables, bar charts and pie charts.
// Every chart is drawn from the same numbers that tools/verify/stats.py reads, so a picture cannot disagree with its answer.
import { dataTable } from '../datatable.js?v=20261229a';
import { svg, T, INK } from './p5/draw.js';
import { isTh } from '../i18n.js?v=20261229a';

export const L = (en, th) => (isTh ? th : en);
export const COL = ['#3dbb6b', '#ffc94a', '#ff6b5b', '#4aa8ff', '#b79bff', '#0f9d94'];
const S = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;

// small pictures, each drawn inside a 24 × 24 box centred on 0,0
export const ICON = {
  mango: `<path d="M-9 4 C-10 -6 0 -11 7 -7 C12 -3 9 8 0 9 C-5 10 -9 8 -9 4z" fill="#ffc94a" ${S}/><path d="M7 -7 l3 -4" ${S}/>`,
  rambutan: `<path d="M0 -11 V11 M-11 0 H11 M-8 -8 L8 8 M8 -8 L-8 8" stroke="#6fae3a" stroke-width="2"/><circle r="8" fill="#f0503f" ${S}/>`,
  mangosteen: `<circle cy="2" r="9" fill="#7a3f8c" ${S}/><path d="M-7 -6 Q0 -2 7 -6 Q4 -12 0 -10 Q-4 -12 -7 -6z" fill="#6fae3a" ${S}/>`,
  banana: `<path d="M-10 -5 C-7 7 4 10 11 3 C4 4 -4 1 -6 -8z" fill="#ffe27a" ${S}/>`,
  sun: `<path d="M0 -12 V12 M-12 0 H12 M-8 -8 L8 8 M8 -8 L-8 8" stroke="#f2a516" stroke-width="2.5"/><circle r="7" fill="#ffc94a" ${S}/>`,
  rain: `<path d="M-6 6 l-2 5 M0 6 l-2 5 M6 6 l-2 5" stroke="#2f7fd6" stroke-width="2.5" stroke-linecap="round"/><path d="M-8 4 a5 5 0 0 1 0 -9 a7 7 0 0 1 13 -1 a5 5 0 0 1 3 10z" fill="#9fc4e8" ${S}/>`,
  cloud: `<path d="M-8 7 a5 5 0 0 1 0 -9 a7 7 0 0 1 13 -1 a5 5 0 0 1 3 10z" fill="#e9eef5" ${S}/>`,
  face: `<circle r="10" fill="#ffd9a8" ${S}/><circle cx="-3.5" cy="-2" r="1.4" fill="${INK}"/><circle cx="3.5" cy="-2" r="1.4" fill="${INK}"/><path d="M-4 3 Q0 7 4 3" fill="none" ${S}/>`,
  lotus: `<path d="M0 -11 C6 -4 6 4 0 9 C-6 4 -6 -4 0 -11z" fill="#ff8fb1" ${S}/><path d="M-11 -4 C-4 -4 0 2 0 9 C-7 9 -11 4 -11 -4z M11 -4 C4 -4 0 2 0 9 C7 9 11 4 11 -4z" fill="#ffc2d4" ${S}/>`,
  star: `<path d="M0 -11 l3.3 7 l7.7 .8 l-5.8 5 l1.7 7.4 l-6.9 -4 l-6.9 4 l1.7 -7.4 l-5.8 -5 l7.7 -.8z" fill="#ffc94a" ${S}/>`,
  box: `<rect x="-10" y="-8" width="20" height="16" rx="3" fill="#d99a5b" ${S}/><path d="M-10 -2 H10" ${S}/>`,
  wheel: `<circle r="10" fill="#bcd7f2" ${S}/><circle r="3" fill="#fff" ${S}/>`,
  book: `<path d="M0 -7 C-4 -10 -9 -9 -11 -8 V7 C-8 6 -4 6 0 9 C4 6 8 6 11 7 V-8 C9 -9 4 -10 0 -7z" fill="#8fd8cf" ${S}/><path d="M0 -7 V9" ${S}/>`,
};

// rows: [name, how many pictures (halves allowed) or null for a hidden row]
// data: false leaves out the table under the drawing (a half-finished graph, for example)
export function picto(rows, { icon, key = '', label, left = 112, data = true } = {}) {
  const most = Math.max(...rows.map(r => Math.ceil(r[1] || 0)), 5), W = left + most * 27 + 12, H = rows.length * 38 + (key ? 46 : 10);
  let g = '';
  rows.forEach(([name, n], i) => {
    const y = 6 + i * 38, ic = ICON[Array.isArray(icon) ? icon[i] : icon];
    g += `<rect x="4" y="${y}" width="${W - 8}" height="34" rx="8" fill="${i % 2 ? '#fff' : '#eef6fb'}"/>` + T(12, y + 23, name, { size: 16, anchor: 'start' });
    if (n === null) { g += T(left + 14, y + 24, '?', { size: 21, fill: '#c5392a' }); return; }
    for (let k = 0; k < Math.floor(n); k++) g += `<g transform="translate(${left + 13 + k * 27} ${y + 17})">${ic}</g>`;
    if (n % 1) g += `<svg aria-hidden="true" x="${left + Math.floor(n) * 27}" y="${y + 3}" width="13" height="28" viewBox="-13 -14 13 28">${ic}</svg>`;
  });
  g += `<path d="M${left - 4} 6 V${rows.length * 38 + 2}" stroke="${INK}" stroke-width="2.5"/>`;
  if (key) g += `<g transform="translate(24 ${H - 20})">${ICON[Array.isArray(icon) ? icon[0] : icon]}</g>` + T(42, H - 14, '= ' + key, { size: 17, anchor: 'start', fill: '#0b7a73' });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(500, Math.round(W * 1.3))}px"`)
    + (data ? dataTable(['', L('Pictures', 'จำนวนรูป')], rows, key && L(`1 picture = ${key}.`, `1 รูป = ${key}`)) : '');
}

// rows: [name, count]; bundles of five
export function tally(rows, { label } = {}) {
  let g = '', most = 0;
  rows.forEach(([name, n], i) => {
    const y = 8 + i * 40; let x = 120; g += T(10, y + 24, name, { size: 16, anchor: 'start' });
    for (let k = 1; k <= n; k++) {
      if (k % 5) { g += `<path d="M${x} ${y + 5} V${y + 29}" ${S} stroke-width="3"/>`; x += 8; } else { g += `<path d="M${x - 36} ${y + 27} L${x + 1} ${y + 7}" ${S} stroke-width="3"/>`; x += 12; }
    }
    most = Math.max(most, x);
  });
  return svg(`0 0 ${most + 8} ${rows.length * 40 + 8}`, g, label, 'style="max-width:480px"');
}

export const table = (head, rows) => `<table class="tbl"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;

// rows: [name, value] or [name, [value, value]]; null = no bar yet. from/to/step describe the scale.
export function bars(rows, { from = 0, to, step, axis = '', label, series = null, values = false, minor = 0, fills = COL, data = true } = {}) {
  const X0 = 48, W = 380, top = 34, base = 234, Y = v => base - (v - from) / (to - from) * (base - top), slot = (W - X0 - 8) / rows.length;
  let g = T(6, 18, axis, { size: 15, anchor: 'start', fill: '#0b7a73' });
  if (minor) for (let v = from; v <= to; v += minor) g += `<path d="M${X0} ${Y(v)} H${W - 8}" stroke="#e8edf4" stroke-width="1"/>`;
  for (let v = from; v <= to; v += step) g += `<path d="M${X0 - 5} ${Y(v)} H${W - 8}" stroke="#c3cedd" stroke-width="1.5"/>` + T(X0 - 8, Y(v) + 5, v, { size: 15, anchor: 'end' });
  rows.forEach(([name, v], i) => {
    const vs = Array.isArray(v) ? v : [v], bw = Math.min(46, slot * .72) / vs.length, x = X0 + slot * (i + .5) - bw * vs.length / 2;
    vs.forEach((q, k) => {
      if (q === null) return;
      g += `<rect x="${(x + k * bw).toFixed(1)}" y="${Y(q).toFixed(1)}" width="${bw.toFixed(1)}" height="${(base - Y(q)).toFixed(1)}" fill="${fills[(series ? k : i) % fills.length]}" stroke="${INK}" stroke-width="2"/>`;
      if (values) g += T(x + (k + .5) * bw, Y(q) - 6, q, { size: 15 });
    });
    g += T(X0 + slot * (i + .5), base + 21, name, { size: 15 });
  });
  g += `<path d="M${X0} ${top - 6} V${base} H${W - 8}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  if (series) series.forEach((s, k) => { g += `<rect x="${X0 + 20 + k * 150}" y="${base + 34}" width="18" height="18" rx="4" fill="${COL[k]}" ${S}/>` + T(X0 + 44 + k * 150, base + 49, s, { size: 15, anchor: 'start' }); });
  return svg(`0 0 ${W} ${series ? 292 : 262}`, g, label, 'style="max-width:480px"')
    + (data ? dataTable(series ? [axis, ...series] : ['', axis], rows.map(([n, v]) => [n, ...[v].flat()]), from ? L(`The scale starts at ${from}.`, `แกนเริ่มที่ ${from}`) : '') : '');
}

// parts: [name, percent]; hide: index whose value shows as "?"
export function pie(parts, { hide = -1, label } = {}) {
  const cx = 150, cy = 116, r = 102; let a = 0, g = '';
  const at = v => { const t = v / 50 * Math.PI; return `${(cx + r * Math.sin(t)).toFixed(1)} ${(cy - r * Math.cos(t)).toFixed(1)}`; };
  parts.forEach(([, v], i) => { g += `<path d="M${cx} ${cy} L${at(a)} A${r} ${r} 0 ${v > 50 ? 1 : 0} 1 ${at(a + v)} Z" fill="${COL[i]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; a += v; });
  parts.forEach(([n, v], i) => { const y = 244 + i * 27; g += `<rect x="48" y="${y - 14}" width="19" height="19" rx="5" fill="${COL[i]}" ${S}/>` + T(76, y + 2, `${n}: ${i === hide ? '?' : v}%`, { size: 17, anchor: 'start' }); });
  return svg(`0 0 300 ${236 + parts.length * 27}`, g, label, 'style="max-width:340px"')
    + dataTable(['', L('Percent', 'ร้อยละ')], parts.map(([n, v], i) => [n, i === hide ? null : v + '%']));
}
