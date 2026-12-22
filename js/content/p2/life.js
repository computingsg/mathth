// P2 · Maths in Thai life — original content.
// Topic: weighing in khit (ขีด, 100 g) at the market (ค 2.1 ป.2/4–5).
import { svg, T, INK } from './draw.js';

// Thai market scale: one turn is 1 kg, and each big mark is 1 khit. The needle shows k khit (0 to 10).
function dial(k) {
  const cx = 120, cy = 128, R = 78, at = (v, r) => { const a = v / 10 * 2 * Math.PI; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; };
  let g = `<path d="M62 28 H178 L160 48 H80 Z" fill="#cfd8e6" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="92" fill="#4aa8ff" stroke="${INK}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < 20; i++) { const [x1, y1] = at(i / 2, R - 2), [x2, y2] = at(i / 2, i % 2 ? R - 9 : R - 15); g += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="${i % 2 ? 1.5 : 3}"/>`; }
  for (let i = 0; i < 10; i++) { const [x, y] = at(i, R - 27); g += T(x, y + 6, i, { size: 17 }); }
  const [nx, ny] = at(k, R - 38), [bx, by] = at(k + 5, 12);
  g += `<line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ff6b5b" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
  return svg('0 0 240 228', g, 'ขีด 0–9', 'style="max-width:260px"');
}
// a bar of ten equal parts (1 kg) with the first n shaded
function tenBar(n, { split = n } = {}) {
  let g = '';
  for (let i = 0; i < 10; i++) g += `<rect x="${10 + i * 32}" y="10" width="32" height="40" fill="${i < split ? '#ffc94a' : i < n ? '#ff9d8f' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + T(26 + i * 32, 36, i + 1, { size: 15 });
  g += `<path d="M10 60 v8 H330 v-8" fill="none" stroke="${INK}" stroke-width="2"/>` + T(170, 88, '1 kg = 1,000 g', { size: 16, fill: '#0b7a73' });
  return svg('0 0 340 98', g, '10 × 100 g = 1 kg', 'style="max-width:440px"');
}

const L6 = {
  id: 'p2L6',
  title: 'Maths in Life: Weighing in Khit at the Market',
  intro: 'At a Thai market, people often buy food by the <b>khit</b>. One khit is <b>100 g</b>. Ten khit make <b>1 kg</b>. So "three khit of chillies" means 300 g, and half a kilogram is 5 khit.',
  skills: ['Use khit, grams and kilograms', 'Read a market scale', 'Solve market problems'],
  img: { src: 'img/p2/l6-banner.webp', alt: 'Sellers in straw hats offer mangoes, longans and coconuts from wooden boats at a floating market in Samut Songkhram.' },
  art: () => dial(5),
  explore: {
    title: 'Half a Kilogram of Shallots',
    setup: 'Yai (Grandma) sends Boonmee to the market in Khon Kaen for <b>half a kilogram</b> of shallots. The seller puts some in the pan. The needle points to <b>3</b>. "How many more khit do you need?" she asks.',
    img: { src: 'img/p2/l6-explore.webp', alt: 'Boonmee watches a market seller weigh vegetables on a hanging scale, with baskets of chillies, limes and long beans around them.' },
    art: () => dial(3),
    steps: [
      { who: 'arjun', mood: 'think', text: 'The needle points to 3. Is that 3 kilograms?', art: () => dial(3) },
      { who: 'leo', mood: 'teach', text: 'No, one full turn of this scale is 1 kg. Each number is <b>1 khit</b>, so 3 means <b>3 khit = 300 g</b>.' },
      { who: 'chloe', text: '10 khit make 1 kg. Half of 10 is 5, so half a kilogram is <b>5 khit</b>.', art: () => tenBar(5) },
      { who: 'arjun', text: 'I have 3 khit and I need 5. 5 − 3 = <b>2 khit</b> more, please!', art: () => tenBar(5, { split: 3 }) },
      { who: 'leo', mood: 'happy', text: 'Now the needle points to 5. That is 500 g, exactly half a kilogram.', art: () => dial(5) },
    ],
  },
  keys: [
    { title: '1 khit = 100 g', text: '4 khit = 400 g. 9 khit = 900 g.' },
    { title: '10 khit = 1 kg', text: 'Half a kilogram is 5 khit, or 500 g.' },
    { title: 'Swap ten for one', text: '13 khit = 10 khit + 3 khit = 1 kg 3 khit.' },
    { title: 'Same unit first', text: 'Change both amounts to khit before you compare or subtract.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'One full turn of this scale is 1 kg. How much do the limes weigh?', art: dial(7), template: '{0} khit', blanks: [{ answer: 7 }],
      hint: 'Each number on the scale is 1 khit.', solution: ['The needle points to 7.', 'The limes weigh <b>7 khit</b>, or 700 g.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fatimah buys <b>4 khit</b> of prawns. How many grams is that?', template: '{0} g', blanks: [{ answer: 400 }],
      hint: '1 khit is 100 g.', solution: ['100 g + 100 g + 100 g + 100 g = <b>400 g</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A pineapple weighs <b>1 kg 2 khit</b>. How many khit is that altogether?', template: '{0} khit', blanks: [{ answer: 12 }],
      hint: '1 kg is 10 khit.', solution: ['1 kg = 10 khit.', '10 khit + 2 khit = <b>12 khit</b>.'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Fill in &gt;, &lt; or =.', pairs: [['6 khit', '500 g', '>'], ['1 kg', '10 khit', '='], ['9 khit', '1 kg', '<']],
      hint: 'Change everything to grams.', solution: ['6 khit = 600 g, which is more than 500 g.', '10 khit = 1,000 g = 1 kg.', '9 khit = 900 g, which is less than 1 kg.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Chillies cost <b>฿12</b> for 1 khit. Boonmee buys <b>3 khit</b>. How much does he pay?', template: '฿{0}', blanks: [{ answer: 36 }],
      hint: '3 × 12.', solution: ['3 × ฿12 = ฿30 + ฿6 = <b>฿36</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tawan buys <b>8 khit</b> of longans and <b>5 khit</b> of mangosteens. How much fruit does he have altogether?', template: '{0} kg {1} khit', blanks: [{ answer: 1 }, { answer: 3 }],
      hint: 'Add first. Then swap 10 khit for 1 kg.', solution: ['8 khit + 5 khit = 13 khit.', '13 khit = 10 khit + 3 khit = <b>1 kg 3 khit</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Ami picks <b>1 kg 5 khit</b> of strawberries in Chiang Rai. She gives <b>7 khit</b> to her grandmother. How many khit are left?', template: '{0} khit', blanks: [{ answer: 8 }],
      hint: 'Change 1 kg 5 khit to khit first.', solution: ['1 kg 5 khit = 15 khit.', '15 khit − 7 khit = <b>8 khit</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Stall A sells tamarind at <b>฿9 for 1 khit</b>. Stall B sells the same tamarind at <b>฿80 for 1 kg</b>. Yai wants 1 kg. Which stall is cheaper, and by how much?', options: ['Stall A, by ฿71', 'Stall A, by ฿10', 'Stall B, by ฿10', 'They cost the same'], answer: 2,
      hint: 'How much do 10 khit cost at Stall A?', solution: ['At Stall A, 1 kg is 10 khit: 10 × ฿9 = ฿90.', 'At Stall B, 1 kg is ฿80.', '฿90 − ฿80 = ฿10, so <b>Stall B is cheaper by ฿10</b>.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 2</b>, Measurement and Geometry (ค 2.1 ป.2/4–5, weighing and solving problems in kilograms and grams, or <b>kilograms and ขีด</b>). Prices in questions 5 and 8 look ahead to the Prathom 3 money indicator (ค 2.1 ป.3/1).<br><b>Watch for:</b> reading "3" on the scale as 3 kg, and comparing 9 with 1 without looking at the units (9 khit is less than 1 kg).<br><b>Try together:</b> at the market, ask your child to order in khit, read the needle and work out how many more khit make 1 kg.',
};

export default { p2L6: L6 };
