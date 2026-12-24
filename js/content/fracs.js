// Shared drawings for the "Adding and Subtracting Fractions" pages: bars cut into equal parts.
// Every bar is the same length, because every bar stands for the same whole.
import { svg, T, INK } from './p5/draw.js';
import { isTh } from '../i18n.js?v=20261224b';

export const L = (en, th) => (isTh ? th : en);
export const GREEN = '#3dbb6b', GOLD = '#ffc94a', RED = '#ff6b5b', BLUE = '#4aa8ff';

// rows: { den, parts: [[count, colour, crossed?], …], name?, wholes? }
// Each part colours the next `count` pieces; crossed pieces have been taken away.
export function fbars(rows, { label } = {}) {
  const left = rows.some(r => r.name) ? 92 : 8, W = 300, H = 40, gap = 16;
  let y = 8, g = '';
  rows.forEach(({ den, parts = [], name = '', wholes = 1 }) => {
    if (name) g += T(left - 10, y + 26, name, { size: 17, anchor: 'end' });
    const cells = parts.flatMap(([n, c, x]) => Array(n).fill([c, x]));
    for (let w = 0; w < wholes; w++) {
      const u = W / den;
      for (let i = 0; i < den; i++) {
        const [c, x] = cells[w * den + i] || ['#fff'], px = left + i * u;
        g += `<rect x="${px.toFixed(2)}" y="${y}" width="${u.toFixed(2)}" height="${H}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`;
        if (x) g += `<path d="M${(px + 4).toFixed(2)} ${y + H - 5} L${(px + u - 4).toFixed(2)} ${y + 5}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      }
      g += `<rect x="${left}" y="${y}" width="${W}" height="${H}" rx="3" fill="none" stroke="${INK}" stroke-width="3"/>`;
      y += H + (w < wholes - 1 ? 6 : gap);
    }
  });
  return svg(`0 0 ${left + W + 8} ${y - gap + 8}`, g, label, 'style="max-width:440px"');
}
