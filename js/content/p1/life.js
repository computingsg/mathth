// P1 · Maths in Thai life — original content.
// Topic: Thai numerals ๐ to ๙ (ค 1.1 ป.1/1). The Thai digits are the lesson here, so they appear in both languages.
import { svg, T, INK } from './draw.js';

export const TD = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);
const TF = 'Noto Sans Thai Looped, Leelawadee UI, Thonburi, sans-serif';
const COL = ['#fff4d1', '#d9f3ef', '#ffe1dc', '#e4defc', '#dcefff'];

// ten cards: the Thai digit above, the everyday digit below
function cards(from = 0, to = 9) {
  let g = '';
  for (let n = from; n <= to; n++) {
    const i = n - from, x = 8 + (i % 5) * 66, y = 8 + Math.floor(i / 5) * 92;
    g += `<rect x="${x}" y="${y}" width="58" height="82" rx="10" fill="${COL[i % 5]}" stroke="${INK}" stroke-width="2.5"/>`
      + T(x + 29, y + 42, TD(n), { size: 34, font: TF }) + T(x + 29, y + 72, n, { size: 22, fill: '#0b7a73' });
  }
  return svg(`0 0 338 ${to - from > 4 ? 190 : 98}`, g, `${TD(from)} – ${TD(to)} = ${from} – ${to}`, 'style="max-width:440px"');
}
// a hanging wooden shop board with one number in Thai digits
function board(n, { answer = false } = {}) {
  const g = `<path d="M70 6 V26 M190 6 V26" stroke="${INK}" stroke-width="3"/><rect x="20" y="26" width="220" height="82" rx="12" fill="#b9783f" stroke="${INK}" stroke-width="3"/>
    <rect x="30" y="36" width="200" height="62" rx="8" fill="#d99a5b"/>` + T(130, 84, TD(n), { size: 46, font: TF, fill: '#fff7e0' })
    + (answer ? T(130, 136, n, { size: 26, fill: '#0b7a73' }) : '');
  return svg(`0 0 260 ${answer ? 146 : 116}`, g, TD(n), 'style="max-width:300px"');
}

const L5 = {
  id: 'p1L5',
  title: 'Maths in Life: Thai Numerals Around Us',
  intro: 'Thailand has its own ten number signs: <b>๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙</b>. They stand for 0 to 9. Tens and ones work in just the same way, so ๒๕ is 2 tens and 5 ones: 25. Look for them on banknotes, school certificates, official letters and old shop boards.',
  skills: ['Read Thai numerals', 'Match ๐–๙ with 0–9', 'Compare and order numbers'],
  img: { src: 'img/p1/l5-banner.webp', alt: 'Prathom 1 pupils trace shapes in trays of sand with their teacher in a sunny Thai classroom.' },
  art: () => cards(),
  explore: {
    title: 'The Old Noodle Shop',
    setup: 'Fatimah and Tawan visit a boat-noodle shop by a canal in Ayutthaya. A wooden board says how many years the shop has been open: <b>๗๒</b> years. How old is the shop?',
    img: { src: 'img/p1/l5-explore.webp', alt: 'Fatimah and Tawan look up at the wooden board of an old noodle shop beside a canal, with noodle boats at the pier.' },
    art: () => board(72),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I see two signs: ๗ and ๒. Which numbers are they?', art: () => board(72) },
      { who: 'leo', mood: 'teach', text: 'Use the cards. <b>๗ is 7</b> and <b>๒ is 2</b>.', art: () => cards() },
      { who: 'weiming', text: 'The ๗ comes first, so it is in the tens place: 7 tens. The ๒ is 2 ones.' },
      { who: 'aisyah', mood: 'happy', text: '7 tens and 2 ones make <b>72</b>. The shop has been open for 72 years!', art: () => board(72, { answer: true }) },
      { who: 'leo', mood: 'happy', text: 'New signs, same idea. The <b>place</b> of each digit still tells you what it is worth.' },
    ],
  },
  keys: [
    { title: 'Ten signs', text: '๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙ stand for 0 1 2 3 4 5 6 7 8 9.' },
    { title: 'Same places', text: '๒๕ has ๒ tens and ๕ ones, so it is 25.' },
    { title: 'Look-alikes', text: '๔ is 4 and ๕ is 5. The ๕ has an extra dent at the top.' },
    { title: 'Compare', text: 'Look at the tens first, just as you do with 0 to 9.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which sign means <b>5</b>?', options: ['๔', '๕', '๖', '๘'], answer: 1,
      hint: '๔ and ๕ look alike. The one for 5 has an extra dent at the top.', solution: ['๔ is 4, ๕ is 5, ๖ is 6 and ๘ is 8.', 'So the answer is <b>๕</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'This is the board outside a sweet shop. What number is it?', art: board(38), options: ['83', '38', '36', '28'], answer: 1,
      hint: 'The first sign is in the tens place.', solution: ['๓ is 3, so there are 3 tens. ๘ is 8, so there are 8 ones.', '๓๘ is <b>38</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Fill in &gt;, &lt; or =.', pairs: [['๔๗', '๗๔', '<'], ['๙๐', '๘๙', '>'], ['๖๖', '66', '=']],
      hint: 'Change each one to 0–9 digits. Then compare the tens.', solution: ['๔๗ = 47 and ๗๔ = 74, so ๔๗ &lt; ๗๔.', '๙๐ = 90 and ๘๙ = 89, so ๙๐ &gt; ๘๙.', '๖๖ = 66.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Add: <b>๒๕ + ๑๓</b>', template: '{0}', blanks: [{ answer: 38 }],
      hint: '๒๕ is 25 and ๑๓ is 13.', solution: ['25 + 13: 2 tens + 1 ten = 3 tens, 5 ones + 3 ones = 8 ones.', '25 + 13 = <b>38</b> (๓๘).'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which number is missing?<br><b>๑๐, ๒๐, ๓๐, ▢, ๕๐</b>', options: ['๓๑', '๖๐', '๔๐', '๔๕'], answer: 2,
      hint: 'Read it aloud: ten, twenty, thirty, …', solution: ['The numbers are 10, 20, 30, ▢, 50. They go up in tens.', 'The missing number is 40, which is <b>๔๐</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three old boats have the numbers ๓๑, ๑๓ and ๓๐. Which list goes from <b>smallest to biggest</b>?', options: ['๓๑, ๓๐, ๑๓', '๑๓, ๓๑, ๓๐', '๑๓, ๓๐, ๓๑'], answer: 2,
      hint: 'The numbers are 31, 13 and 30.', solution: ['13 has only 1 ten, so it is the smallest.', '30 and 31 both have 3 tens. 30 has fewer ones.', 'The order is <b>๑๓, ๓๐, ๓๑</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The wooden houses along the canal are numbered in order. Boonmee walks past every house from number <b>๘</b> to number <b>๑๒</b>, counting both. How many houses is that?', template: '{0} houses', blanks: [{ answer: 5 }],
      hint: 'Write the numbers from 8 to 12 and count them.', solution: ['The houses are 8, 9, 10, 11 and 12.', 'That is <b>5</b> houses, not 4: count both ends.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Ami has two cards, <b>๔</b> and <b>๖</b>. She uses both cards to make the biggest number she can, then the smallest. What is the <b>difference</b> between the two numbers?', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'For the biggest number, put the bigger digit in the tens place.', solution: ['The biggest number is ๖๔ = 64. The smallest is ๔๖ = 46.', '64 − 46 = <b>18</b>.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 1</b>, Number and Algebra (ค 1.1 ป.1/1, reading and writing whole numbers to 100 in Hindu-Arabic numerals, <b>Thai numerals</b> and words). Every question on this page uses numbers to 100.<br><b>Watch for:</b> mixing up ๔ and ๕, ๓ and ๗, and ๖ and ๙.<br><b>Try together:</b> go on a Thai-numeral hunt. Look at banknotes, a birth certificate, a temple notice or the page numbers of an old book, and let your child read them aloud.',
};

export default { p1L5: L5 };
