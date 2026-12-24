// P6 · Maths in Thai life — original content.
// Topic: reading a pie chart (ค 3.1 ป.6/1) and percentages (ค 1.1 ป.6/12) with Loy Krathong data.
// Data: krathongs collected by the Bangkok Metropolitan Administration after Loy Krathong 2026, as reported by The Nation,
// 25 November 2026: 404,907 in all; natural 337,637 (83.38%), bread 50,984 (12.59%), foam 16,286 (4.02%); foam in 2025: 28,298.
// https://www.nationthailand.com/news/general/40073894
import { svg, T, INK } from './draw.js';
import { isTh } from '../../i18n.js?v=20261224d';

const NAME = isTh ? ['วัสดุธรรมชาติ', 'ขนมปัง', 'โฟม'] : ['Natural materials', 'Bread', 'Foam'];
const COL = ['#3dbb6b', '#ffc94a', '#ff6b5b'];
// pie drawn to scale from the percentages, starting at 12 o'clock; a legend under it carries names (and values unless hidden)
function pie(vals, { names = NAME, hide = -1, unit = '%', total = 100 } = {}) {
  const cx = 150, cy = 118, r = 104; let a = 0, g = '';
  const at = (v, q) => { const t = v / total * 2 * Math.PI; return `${(cx + q * Math.sin(t)).toFixed(1)} ${(cy - q * Math.cos(t)).toFixed(1)}`; };
  vals.forEach((v, i) => {
    g += `<path d="M${cx} ${cy} L${at(a, r)} A${r} ${r} 0 ${v * 2 > total ? 1 : 0} 1 ${at(a + v, r)} Z" fill="${COL[i]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    a += v;
  });
  vals.forEach((v, i) => {
    const y = 246 + i * 28;
    g += `<rect x="42" y="${y - 14}" width="20" height="20" rx="5" fill="${COL[i]}" stroke="${INK}" stroke-width="2"/>` + T(72, y + 2, `${names[i]}: ${i === hide ? '?' : v}${unit}`, { size: 17, anchor: 'start' });
  });
  return svg(`0 0 300 ${238 + vals.length * 28}`, g, names.map((n, i) => `${n} ${i === hide ? '?' : v2(vals[i])}${unit}`).join(', '), 'style="max-width:340px"');
}
const v2 = v => String(v);
// 40 pupils: right angle for paper folding, 72° for natural dye, the rest for krathong making
const CLUB = isTh ? ['ทำกระทง', 'พับกระดาษ', 'ย้อมสี'] : ['Krathong making', 'Paper folding', 'Cloth dyeing'];
function angles() {
  const cx = 150, cy = 118, r = 104, D = [198, 90, 72]; let a = 0, g = '';
  const at = (d, q) => { const t = d * Math.PI / 180; return [(cx + q * Math.sin(t)), (cy - q * Math.cos(t))]; };
  D.forEach((d, i) => { const [x1, y1] = at(a, r), [x2, y2] = at(a + d, r); g += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${COL[i]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; if (i) { const [x, y] = at(a + d / 2, 62); g += T(x, y + 6, d + '°', { size: 19 }); } a += d; });
  CLUB.forEach((n, i) => { const y = 246 + i * 28; g += `<rect x="62" y="${y - 14}" width="20" height="20" rx="5" fill="${COL[i]}" stroke="${INK}" stroke-width="2"/>` + T(92, y + 2, n, { size: 17, anchor: 'start' }); });
  return svg('0 0 300 322', g, `${CLUB[1]} 90°, ${CLUB[2]} 72°`, 'style="max-width:340px"');
}

const L5 = {
  id: 'p6L5',
  title: 'Maths in Life: The Morning After Loy Krathong',
  intro: 'On the full-moon night of Loy Krathong, people float krathongs on the water. The next morning, crews collect them and count what they are made of. A <b>pie chart</b> shows how a whole is shared out: the full circle is <b>100%</b>, and a bigger slice means a bigger share.',
  skills: ['Read a pie chart', 'Find a percentage of an amount', 'Compare shares with amounts'],
  img: { src: 'img/p6/l5-banner.webp', alt: 'Fatimah watches as Tawan, Boonmee and Ami float banana-leaf krathongs with candles on a river under a full moon' },
  art: () => pie([83, 13, 4]),
  explore: {
    title: 'What Were the Krathongs Made Of?',
    setup: 'After Loy Krathong in November 2026 (B.E. 2569), crews in Bangkok collected about <b>400,000</b> krathongs. The pie chart shows what they were made of, to the nearest 1%. About how many were made of <b>foam</b>?',
    img: { src: 'img/p6/l5-explore.webp', alt: 'City workers scoop used krathongs from the river at sunrise while Ami and Fatimah take notes on the pier' },
    art: () => pie([83, 13, 4]),
    steps: [
      { who: 'chloe', mood: 'think', text: 'The green slice is huge. Most krathongs are made of natural materials, such as banana stem and leaves.' },
      { who: 'leo', mood: 'teach', text: 'Check the whole first: 83% + 13% + 4% = <b>100%</b>. Good, nothing is missing.', art: () => pie([83, 13, 4]) },
      { who: 'aisyah', text: 'Foam is only 4%. One hundredth of 400,000 is 4,000, so 4% is 4 × 4,000 = <b>16,000</b>.' },
      { who: 'chloe', text: 'A tiny slice can still be a big number. That is 16,000 pieces of foam that will not rot away!' },
      { who: 'leo', mood: 'happy', text: 'The real count was 16,286, so your estimate is very close. Rounding first made the sum easy.' },
    ],
  },
  keys: [
    { title: 'The whole is 100%', text: 'All the slices together make 100%, or 360°.' },
    { title: 'Slice to amount', text: '1% is the total ÷ 100. Then multiply by the percentage.' },
    { title: 'Angle to amount', text: 'A 90° slice is [[f:1/4]] of the circle. A 72° slice is [[f:72/360]] = [[f:1/5]].' },
    { title: 'Share or amount?', text: 'A small share of a big total can still be a large amount.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At a village pier in Sukhothai, the krathongs were natural, bread or foam. What percentage were <b>foam</b>?', art: pie([75, 18, 7], { hide: 2 }), template: '{0}%', blanks: [{ answer: 7 }],
      hint: 'All the slices make 100%.', solution: ['75% + 18% = 93%.', '100% − 93% = <b>7%</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'About <b>400,000</b> krathongs were collected in Bangkok, and <b>83%</b> were made of natural materials. About how many is that?', art: pie([83, 13, 4]), template: '{0} krathongs', blanks: [{ answer: 332000 }],
      hint: '1% of 400,000 is 4,000.', solution: ['1% of 400,000 = 4,000.', '83 × 4,000 = <b>332,000</b>. (The real count was 337,637.)'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Use the same total of <b>400,000</b>. About how many <b>more</b> bread krathongs (13%) were there than foam ones (4%)?', art: pie([83, 13, 4]), template: '{0} more', blanks: [{ answer: 36000 }],
      hint: 'You can subtract the percentages first.', solution: ['13% − 4% = 9%.', '9% of 400,000 = 9 × 4,000 = <b>36,000</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A class of <b>40</b> pupils each chose one activity. In the pie chart, paper folding is a <b>90°</b> slice and cloth dyeing is a <b>72°</b> slice. How many pupils chose <b>krathong making</b>?', art: angles(), template: '{0} pupils', blanks: [{ answer: 22 }],
      hint: 'Find how many pupils 90° and 72° stand for.', solution: ['90° is [[f:1/4]] of 360°: 40 ÷ 4 = 10 pupils.', '72° is [[f:1/5]] of 360°: 40 ÷ 5 = 8 pupils.', '40 − 10 − 8 = <b>22</b> pupils.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A class makes <b>30</b> krathongs. The ratio of banana-leaf krathongs to bread krathongs is <b>4 : 1</b>. How many of each kind do they make?', template: '{0} banana-leaf and {1} bread', blanks: [{ answer: 24 }, { answer: 6 }],
      hint: '4 + 1 = 5 equal parts.', solution: ['30 ÷ 5 = 6 krathongs in each part.', 'Banana leaf: 4 × 6 = <b>24</b>. Bread: 1 × 6 = <b>6</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'In one town, 10% of 2,000 krathongs were foam. In a bigger town, 4% of 10,000 krathongs were foam. Which town had <b>more foam krathongs</b>?', options: ['The first town, because 10% is more than 4%', 'The bigger town', 'They had the same number'], answer: 1,
      hint: 'Work out both amounts.', solution: ['First town: 10% of 2,000 = 200.', 'Bigger town: 4% of 10,000 = 400.', '<b>The bigger town</b> had more, even though its share was smaller.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Bangkok crews collected about <b>28,000</b> foam krathongs in 2025 and about <b>16,000</b> in 2026. By about what percentage did the number of foam krathongs <b>go down</b>?', options: ['About 12%', 'About 43%', 'About 57%', 'About 75%'], answer: 1,
      hint: 'Compare the drop with the 2025 number.', solution: ['The drop is 28,000 − 16,000 = 12,000.', '[[f:12000/28000]] = [[f:3/7]], which is about 0.43.', 'So it went down by <b>about 43%</b>. (57% is what was left.)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At a park pond, <b>600</b> krathongs were collected and <b>85%</b> were natural. The rest were bread and foam in the ratio <b>2 : 1</b>. How many were foam?', template: '{0} foam krathongs', blanks: [{ answer: 30 }],
      hint: 'First find how many were not natural.', solution: ['100% − 85% = 15%, and 15% of 600 = 90 krathongs.', '2 + 1 = 3 parts, so each part is 90 ÷ 3 = 30.', 'Foam is 1 part: <b>30</b> krathongs.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 6</b>, Statistics (ค 3.1 ป.6/1, using data from pie charts), with percentage and ratio problems (ค 1.1 ป.6/11–12).<br><b>About the data:</b> the Bangkok figures were <a href="https://www.nationthailand.com/news/general/40073894">reported by The Nation</a> in November 2026: 404,907 krathongs, of which 337,637 were natural materials, 50,984 bread and 16,286 foam. The page uses rounded numbers. The Sukhothai pier, the two towns, the class and the park pond are made up for practice.<br><b>Watch for:</b> treating a bigger percentage as a bigger amount when the totals are different (question 6).<br><b>Talk about it:</b> which krathong is kindest to the river? Some families share one krathong, use a natural one or float a digital one.',
};

export default { p6L5: L5 };
