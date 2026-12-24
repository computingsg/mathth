// P3 · Maths in Thai life — original content.
// Topic: changing between Buddhist Era (พ.ศ.) and Common Era (ค.ศ.) years: B.E. = C.E. + 543.
// Every year used is C.E. 1941 or later: before that the Thai year did not start on 1 January.
import { svg, T, INK } from './draw.js';
import { isTh } from '../../i18n.js?v=20261224c';

const BE = isTh ? 'พ.ศ.' : 'B.E.', CE = isTh ? 'ค.ศ.' : 'C.E.';
// two year cards joined by + 543 and − 543 arrows; pass '?' for an unknown
function years(ce, be) {
  const card = (x, tag, y, f, c) => `<rect x="${x}" y="34" width="112" height="86" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${x} 62 V46 q0 -12 12 -12 h88 q12 0 12 12 V62z" fill="${f}" stroke="${INK}" stroke-width="3"/>`
    + T(x + 56, 55, tag, { size: 17, fill: '#fff' }) + T(x + 56, 102, y, { size: 32, fill: c });
  const g = card(10, CE, ce, '#4aa8ff', ce === '?' ? '#ff6b5b' : INK) + card(228, BE, be, '#0f9d94', be === '?' ? '#ff6b5b' : INK)
    + `<path d="M130 62 H218 m-9 -6 l9 6 l-9 6" fill="none" stroke="#3dbb6b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M220 98 H132 m9 -6 l-9 6 l9 6" fill="none" stroke="#ff6b5b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`
    + T(174, 50, '+ 543', { size: 18, fill: '#23854a' }) + T(174, 124, '− 543', { size: 18, fill: '#c5392a' });
  return svg('0 0 350 136', g, `${CE} ${ce} ↔ ${BE} ${be}`, 'style="max-width:460px"');
}

const L5 = {
  id: 'p3L5',
  title: 'Maths in Life: Two Names for One Year',
  intro: 'A Thai calendar and a calendar from abroad can show the same day with two different years! Thailand counts in the <b>Buddhist Era (B.E.)</b>. Many other countries use the <b>Common Era (C.E.)</b>. The B.E. year is always <b>543 more</b>, so C.E. 2000 is B.E. 2543.',
  skills: ['Change between B.E. and C.E.', 'Add and subtract with regrouping', 'Compare years on one calendar'],
  img: { src: 'img/p3/l5-banner.webp', alt: 'Families splash water beside the old city wall of Chiang Mai at Songkran, the Thai New Year, while a child pours water over a grandmother\'s hands.' },
  art: () => years(2000, 2543),
  explore: {
    title: 'The Tin of Old Coins',
    setup: 'Ami shows Tawan a tin of old coins at her grandmother\'s home in Chiang Rai. One Thai coin says <b>2545</b>. Tawan laughs, "Is this coin from the future?" Which C.E. year is it from?',
    img: { src: 'img/p3/l5-explore.webp', alt: 'Ami, her Akha grandmother and Tawan look through a tin of old coins and photographs in a wooden house in the hills.' },
    art: () => years('?', 2545),
    steps: [
      { who: 'weiming', mood: 'think', text: '2545 is far bigger than any year in my English storybook.' },
      { who: 'leo', mood: 'teach', text: 'The coin is Thai, so its year is in the <b>Buddhist Era</b>. B.E. is 543 more than C.E.', art: () => years(2000, 2543) },
      { who: 'chloe', text: 'To go back from B.E. to C.E., we <b>subtract 543</b>: 2545 − 543.' },
      { who: 'weiming', text: '2545 − 500 = 2045. 2045 − 43 = <b>2002</b>.', art: () => years(2002, 2545) },
      { who: 'leo', mood: 'happy', text: 'So the coin is from C.E. <b>2002</b>. Check it: 2002 + 543 = 2545. No time machine needed!' },
    ],
  },
  keys: [
    { title: 'C.E. to B.E.', text: 'Add 543. C.E. 2010 → B.E. 2553.' },
    { title: 'B.E. to C.E.', text: 'Subtract 543. B.E. 2560 → C.E. 2017.' },
    { title: 'Check it', text: 'The B.E. year must be the bigger one. Undo your sum to be sure.' },
    { title: 'One calendar at a time', text: 'To compare two years, put both in B.E. or both in C.E. first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A library book was printed in <b>C.E. 2015</b>. What year is that in B.E.?', art: years(2015, '?'), template: `${BE} {0}`, blanks: [{ answer: 2558 }],
      hint: 'B.E. is 543 more.', solution: ['2015 + 543 = <b>2558</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A new bridge in Nong Khai will open in <b>B.E. 2572</b>. What year is that in C.E.?', art: years('?', 2572), template: `${CE} {0}`, blanks: [{ answer: 2029 }],
      hint: 'C.E. is 543 less.', solution: ['2572 − 543 = <b>2029</b>.', 'Check: 2029 + 543 = 2572.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Boonmee was born in <b>B.E. 2560</b>. His sister was born in <b>C.E. 2020</b>. How many years apart are their birth years?', template: '{0} years', blanks: [{ answer: 3 }],
      hint: 'Put both years on the same calendar first.', solution: ['C.E. 2020 is B.E. 2020 + 543 = 2563.', '2563 − 2560 = <b>3</b> years.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A school was opened in <b>B.E. 2499</b>. How many years old did it turn in <b>C.E. 2026</b>?', template: '{0} years old', blanks: [{ answer: 70 }],
      hint: 'Change C.E. 2026 to B.E.', solution: ['2026 + 543 = 2569.', '2569 − 2499 = <b>70</b> years old.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A Thai milk carton says it is good until <b>15/03/70</b>. The 70 is short for B.E. 2570. Which C.E. year is that?', options: ['1970', '2027', '2037', '2070'], answer: 1,
      hint: 'Work out 2570 − 543.', solution: ['2570 − 543 = <b>2027</b>.', 'The 70 does not mean 1970 or 2070, because it is a short B.E. year.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Two sisters were born 4 years apart in B.E. How many years apart are their birth years in C.E.?', options: ['4 years', '543 years', '547 years', '539 years'], answer: 0,
      hint: 'Both years go down by the same amount.', solution: ['Both B.E. years have 543 taken away, so the gap between them does not change.', 'For example, 2560 and 2564 become 2017 and 2021. They are still <b>4 years</b> apart.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Fatimah has a quick way to add 543: <b>add 600, then take away a small number</b>. Find that number, then use her way for <b>C.E. 1985</b>.', template: 'Take away {0}. The year is B.E. {1}.', blanks: [{ answer: 57 }, { answer: 2528 }],
      hint: 'How much more than 543 is 600?', solution: ['600 − 543 = <b>57</b>.', '1985 + 600 = 2585, and 2585 − 57 = <b>2528</b>.', 'Check: 1985 + 543 = 2528.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'From C.E. 1941 to 2099, a year is a leap year (366 days) when its <b>C.E.</b> number divides exactly by 4. Which of these is a leap year?', options: [2568, 2570, 2571, 2572].map(y => `${BE} ${y}`), answer: 2,
      hint: 'Change each year to C.E. before you divide.', solution: ['The C.E. years are 2025, 2027, 2028 and 2029.', 'Only 2028 divides exactly by 4: 2028 ÷ 4 = 507.', 'So <b>B.E. 2571</b> is the leap year. (2568 and 2572 divide by 4, but they are not C.E. years!)'] },
  ],
  adult: '<b>Thai curriculum:</b> <b>Prathom 3</b>, Number and Algebra (ค 1.1 ป.3/5 and 3/9, adding and subtracting whole numbers to 100,000 and two-step word problems) in a calendar setting. Changing between B.E. and C.E. is an everyday Thai skill rather than an indicator of its own. Question 8 is enrichment.<br><b>Good to know:</b> the + 543 rule works for every date since 1 January B.E. 2484 (C.E. 1941). Before then the Thai year began in April, so dates from January to March need extra care.<br><b>Try together:</b> find the years on coins, milk cartons, an ID card and an imported book, and change each one to the other calendar.',
};

export default { p3L5: L5 };
