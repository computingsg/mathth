// P4 · Maths in Thai life — original content.
// Topic: Thai land units (ค 2.1 ป.4/3 area of rectangles): 1 rai = 4 ngan, 1 ngan = 100 square wah, 1 square wah = 4 m².
import { svg, T, INK } from './p5/draw.js';
import { isTh } from '../i18n.js?v=20261224b';

const M = isTh ? 'ม.' : 'm';
const lab = (n, en, th) => `${n} ${isTh ? th : en}`;
// one rai as a 40 m square: four ngan, one of them cut into 100 square wah (to scale)
function rai() {
  const x0 = 46, y0 = 12, s = 6, S = 40 * s, h = S / 2, C = ['#bfe8c9', '#d9f3ef', '#fff4d1', '#ffe1dc'];
  let g = '';
  C.forEach((c, i) => { g += `<rect x="${x0 + (i % 2) * h}" y="${y0 + (i > 1 ? h : 0)}" width="${h}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`; });
  for (let k = 1; k < 10; k++) g += `<path d="M${x0 + h + k * 12} ${y0 + h} v${h} M${x0 + h} ${y0 + h + k * 12} h${h}" stroke="${INK}" stroke-width=".9" opacity=".55"/>`;
  g += T(x0 + h / 2, y0 + h / 2 + 6, lab(1, 'ngan', 'งาน'), { size: 18 }) + T(x0 + h * 1.5, y0 + h / 2 + 6, lab(1, 'ngan', 'งาน'), { size: 18 }) + T(x0 + h / 2, y0 + h * 1.5 + 6, lab(1, 'ngan', 'งาน'), { size: 18 });
  g += `<rect x="${x0 + h}" y="${y0 + h}" width="12" height="12" fill="#ff6b5b" stroke="${INK}" stroke-width="1.5"/>`;
  g += `<path d="M${x0} ${y0 + S + 10} v8 h${S} v-8 M${x0 - 10} ${y0} h-8 v${S} h8" fill="none" stroke="${INK}" stroke-width="2"/>` + T(x0 + S / 2, y0 + S + 36, `40 ${M}`, { size: 17 })
    + `<g transform="translate(20 ${y0 + S / 2}) rotate(-90)">${T(0, 0, `40 ${M}`, { size: 17 })}</g>`;
  return svg('0 0 300 296', g, lab(1, 'rai = 4 ngan = 400 square wah = 1,600 m²', 'ไร่ = 4 งาน = 400 ตารางวา = 1,600 ตร.ม.'), 'style="max-width:380px"');
}
// a field drawn to scale, optionally cut into 40 m × 40 m squares
function field(w, h, { cut = false } = {}) {
  const s = 250 / Math.max(w, h * 1.4), W = w * s, H = h * s, x = 20, y = 12;
  let g = `<rect x="${x}" y="${y}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="#bfe8c9" stroke="${INK}" stroke-width="3"/>`;
  if (cut) for (let k = 40; k < w; k += 40) g += `<line x1="${x + k * s}" y1="${y}" x2="${x + k * s}" y2="${y + H}" stroke="#ff6b5b" stroke-width="3" stroke-dasharray="7 5"/>`;
  if (cut) for (let k = 20; k < w; k += 40) g += T(x + k * s, y + H / 2 + 6, lab(1, 'rai', 'ไร่'), { size: 18 });
  g += T(x + W / 2, y + H + 22, `${w} ${M}`, { size: 16 }) + T(x + W + 8, y + H / 2 + 6, `${h} ${M}`, { size: 16, anchor: 'start' });
  return svg(`0 0 ${(W + 90).toFixed(0)} ${(H + 46).toFixed(0)}`, g, `${w} ${M} × ${h} ${M}`, 'style="max-width:380px"');
}

const L3 = {
  id: 'L3',
  title: 'Maths in Life: How Big Is a Rai?',
  intro: 'Thai farmers measure land in <b>rai</b>, <b>ngan</b> and <b>square wah</b>. 1 rai = 4 ngan, and 1 ngan = 100 square wah. One wah is 2 m, so a square wah is 2 m × 2 m = 4 m². A rai is <b>1,600 m²</b>, the same as a square 40 m long and 40 m wide.',
  skills: ['Change rai, ngan and square wah', 'Find areas of rectangles', 'Solve land problems'],
  img: { src: 'img/p4/l3-banner.webp', alt: 'A patchwork of green and golden rice fields in north-eastern Thailand at harvest time, seen from above' },
  art: () => rai(),
  explore: {
    title: 'Grandpa\'s Rice Field',
    setup: 'Boonmee helps Ta (Grandpa) measure a rice field near Khon Kaen with a long rope. The field is a rectangle <b>80 m long and 40 m wide</b>. "How many rai is it?" asks Ta.',
    img: { src: 'img/p4/l3-explore.webp', alt: 'Boonmee and his grandfather hold a rope along the bank of a rice field while a buffalo grazes nearby' },
    art: () => field(80, 40),
    steps: [
      { who: 'arjun', text: 'Area of a rectangle = length × width. 80 × 40 = <b>3,200 m²</b>.', art: () => field(80, 40) },
      { who: 'leo', mood: 'teach', text: 'Now change it to rai. One rai is <b>1,600 m²</b>, a 40 m by 40 m square.', art: () => rai() },
      { who: 'chloe', text: '3,200 ÷ 1,600 = 2. The field is <b>2 rai</b>!' },
      { who: 'arjun', mood: 'happy', text: 'I can see it too. The field cuts into two 40 m squares.', art: () => field(80, 40, { cut: true }) },
      { who: 'leo', mood: 'happy', text: 'A drawing and a sum that agree make a strong answer. A rai can be any shape, as long as its area is 1,600 m².' },
    ],
  },
  keys: [
    { title: 'Rai and ngan', text: '1 rai = 4 ngan. 1 ngan = 400 m².' },
    { title: 'Square wah', text: '1 ngan = 100 square wah. 1 square wah = 4 m².' },
    { title: '1 rai = 1,600 m²', text: 'A 40 m × 40 m square is one rai, and so is an 80 m × 20 m strip.' },
    { title: 'Groups of 4, not 10', text: '4 ngan make 1 rai, so 5 ngan = 1 rai 1 ngan.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Ta has a <b>3 rai</b> field. How many ngan is that?', template: '{0} ngan', blanks: [{ answer: 12 }],
      hint: '1 rai is 4 ngan.', solution: ['3 × 4 = <b>12 ngan</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A house is built on <b>50 square wah</b> of land. How many square metres is that?', template: '{0} m²', blanks: [{ answer: 200 }],
      hint: '1 square wah is 2 m × 2 m.', solution: ['1 square wah = 4 m².', '50 × 4 = <b>200 m²</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which rectangle of land is exactly <b>1 rai</b>?', options: ['100 m by 10 m', '50 m by 30 m', '80 m by 20 m', '60 m by 40 m'], answer: 2,
      hint: 'Find the area that is 1,600 m².', solution: ['The areas are 1,000 m², 1,500 m², 1,600 m² and 2,400 m².', 'So <b>80 m by 20 m</b> is exactly 1 rai.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A vegetable field is <b>60 m long and 40 m wide</b>. Write its area in rai and ngan.', art: field(60, 40), template: '{0} rai {1} ngan', blanks: [{ answer: 1 }, { answer: 2 }],
      hint: 'Find the area in m² first. 1 ngan is 400 m².', solution: ['60 × 40 = 2,400 m².', '2,400 = 1,600 + 800, and 800 m² = 2 ngan.', 'The field is <b>1 rai 2 ngan</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Kham has two orchards in Lampang: <b>1 rai 3 ngan</b> of longans and <b>2 rai 2 ngan</b> of mangoes. How much land is that altogether?', template: '{0} rai {1} ngan', blanks: [{ answer: 4 }, { answer: 1 }],
      hint: '4 ngan make 1 rai.', solution: ['1 rai + 2 rai = 3 rai. 3 ngan + 2 ngan = 5 ngan.', '5 ngan = 1 rai 1 ngan.', '3 rai + 1 rai 1 ngan = <b>4 rai 1 ngan</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Khun Somchai has <b>1 rai</b> of land. He uses <b>1 ngan 50 square wah</b> for a fish pond. How many <b>square wah</b> are left?', template: '{0} square wah', blanks: [{ answer: 250 }],
      hint: 'Change everything to square wah.', solution: ['1 rai = 4 × 100 = 400 square wah.', 'The pond is 100 + 50 = 150 square wah.', '400 − 150 = <b>250 square wah</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A rice field is <b>120 m long and 40 m wide</b>. Each rai gives <b>450 kg</b> of rice grain. How much grain does the whole field give?', art: field(120, 40), template: '{0} kg', blanks: [{ answer: 1350 }],
      hint: 'How many rai is the field?', solution: ['120 × 40 = 4,800 m².', '4,800 ÷ 1,600 = 3 rai.', '3 × 450 = <b>1,350 kg</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A rectangular field has an area of exactly <b>2 rai</b>. It is <b>32 m</b> wide. Ta wants to put a fence all the way round. How long is the field, and how much fence does he need?', template: 'Length {0} m, fence {1} m', blanks: [{ answer: 100 }, { answer: 264 }],
      hint: '2 rai is 3,200 m². Length = area ÷ width.', solution: ['Area = 2 × 1,600 = 3,200 m².', 'Length = 3,200 ÷ 32 = <b>100 m</b>.', 'Fence = 2 × (100 + 32) = <b>264 m</b>.'] },
  ],
  adult: '<b>Thai curriculum:</b> <b>Prathom 4</b>, Measurement and Geometry (ค 2.1 ป.4/3, perimeter and area of rectangles), with multi-step whole-number work (ค 1.1 ป.4/11). The area units rai, ngan and square wah are used every day in Thailand on land papers and in property advertisements. 450 kg of grain for each rai is a rounded figure for the question, and real harvests vary with the place and the year.<br><b>Watch for:</b> trading 10 ngan for 1 rai instead of 4, and mixing up wah (a length, 2 m) with square wah (an area, 4 m²).<br><b>Try together:</b> pace out a 40 m by 40 m square on a school field to feel how big one rai is, then look for the size of a house plot in an advertisement and change it to square metres.',
};

export default { L3 };
