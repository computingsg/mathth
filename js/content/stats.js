// P4 · Data and Charts: bar charts and two-way tables (ค 3.1 ป.4/1). Original content; made-up data.
import { L, table, bars } from './charts.js';
import { noTable } from '../datatable.js?v=20261224c';

export const DATA = { lunch: [[18, 14], [12, 17], [15, 12]], travel: { a: [9, 14, 35], b: [11, 16, 7] }, museum: [150, 225, 400, 350], shops: [100, 95] };
const F = L(['Noodle soup', 'Fried rice', 'Chicken rice'], ['ก๋วยเตี๋ยว', 'ข้าวผัด', 'ข้าวมันไก่']);
const BG = L(['Boys', 'Girls'], ['ชาย', 'หญิง']), TOT = L('Total', 'รวม');
const sum = a => a.reduce((x, y) => x + y, 0);
const lunch = (tot = false) => table([L('Lunch', 'อาหารกลางวัน'), ...BG, ...(tot ? [TOT] : [])], [...F.map((n, i) => [n, ...DATA.lunch[i], ...(tot ? [sum(DATA.lunch[i])] : [])]), ...(tot ? [[TOT, sum(DATA.lunch.map(r => r[0])), sum(DATA.lunch.map(r => r[1])), sum(DATA.lunch.flat())]] : [])]);
const lunchBars = () => bars(F.map((n, i) => [n, DATA.lunch[i]]), { to: 20, step: 5, axis: L('Pupils', 'จำนวนนักเรียน (คน)'), series: BG, label: L('Bar chart of lunch choices of boys and girls', 'แผนภูมิแท่งอาหารกลางวันที่นักเรียนชายและหญิงเลือก') });
const [w, s, t] = DATA.travel.a;
const travel = table([L('Travel to school', 'การมาโรงเรียน'), L('Class 4/1', 'ป.4/1'), L('Class 4/2', 'ป.4/2')], [[L('Walk', 'เดิน'), w, DATA.travel.b[0]], [L('Songthaew', 'รถสองแถว'), s, DATA.travel.b[1]], [L('Bicycle', 'จักรยาน'), '?', DATA.travel.b[2]], [TOT, t, sum(DATA.travel.b)]]);
const museum = bars(L(['Thu', 'Fri', 'Sat', 'Sun'], ['พฤ.', 'ศ.', 'ส.', 'อา.']).map((n, i) => [n, DATA.museum[i]]), { to: 450, step: 50, axis: L('Visitors', 'จำนวนผู้เข้าชม (คน)'), label: L('Bar chart of museum visitors', 'แผนภูมิแท่งจำนวนผู้เข้าชมพิพิธภัณฑ์') });
const shops = bars(L(['Shop A', 'Shop B'], ['ร้าน ก', 'ร้าน ข']).map((n, i) => [n, DATA.shops[i]]), { from: 90, to: 102, step: 2, axis: L('Cups sold', 'จำนวนที่ขายได้ (แก้ว)'), label: L('Bar chart whose scale starts at 90', 'แผนภูมิแท่งที่แกนเริ่มที่ 90') });

const L4 = {
  id: 'L4',
  title: 'Bar Charts and Two-Way Tables',
  intro: 'A <b>two-way table</b> sorts the same people in two ways at once. A <b>bar chart</b> turns the numbers into heights. Read the scale with care, because a chart can also trick you!',
  skills: ['Read a two-way table', 'Read a scale', 'Spot a misleading chart'],
  img: { src: 'img/p4/l4-banner.webp', alt: 'A busy open-air school canteen in Thailand where pupils collect noodles, fried rice and chicken rice' },
  art: () => lunchBars(),
  explore: {
    title: 'How Many Bowls Should We Cook?',
    setup: 'The school cook asks, "What should I make more of?" Boonmee and Fatimah ask every Prathom 4 pupil to choose <b>one</b> lunch, and note whether each answer came from a boy or a girl.',
    img: { src: 'img/p4/l4-explore.webp', alt: 'Boonmee and Fatimah ask two friends eating noodles a question and note the answer on a clipboard' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'We have two facts about each pupil: the lunch, and boy or girl. One list is not enough.' },
      { who: 'leo', mood: 'teach', text: 'Use a <b>two-way table</b>. One fact goes down the side and the other goes across the top.', art: () => lunch() },
      { who: 'aisyah', text: 'Go along "Fried rice" and down "Girls". They meet at <b>17</b>, so 17 girls chose fried rice.' },
      { who: 'arjun', text: 'Now I add the totals. Noodle soup is 18 + 14 = <b>32</b>, the most. There are 88 pupils in all.', art: () => lunch(true) },
      { who: 'leo', mood: 'happy', text: 'Check: the row totals 32 + 29 + 27 and the column totals 45 + 43 both make 88. The bar chart shows the same numbers as heights.', art: () => lunchBars() },
    ],
  },
  keys: [
    { title: 'Row meets column', text: 'Go along the row and down the column. The answer is where they meet.' },
    { title: 'Check the totals', text: 'The row totals and the column totals must add up to the same number.' },
    { title: 'Read the scale', text: 'Find what one step is worth. Halfway between 200 and 250 is 225.' },
    { title: 'Does it start at 0?', text: 'If the scale does not start at 0, small differences look big.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many <b>boys</b> chose <b>chicken rice</b>?', art: lunch(), template: '{0} boys', blanks: [{ answer: 15 }],
      hint: 'Find the chicken rice row and the boys column.', solution: ['The row and the column meet at <b>15</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many visitors came to the town museum on <b>Friday</b>?', art: noTable(museum), template: '{0} visitors', blanks: [{ answer: 225 }],
      hint: 'The bar stops between two lines.', solution: ['One step is 50. The bar stops halfway between 200 and 250.', 'That is <b>225</b> visitors.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>more</b> visitors came on Saturday than on Thursday?', art: museum, template: '{0} more', blanks: [{ answer: 250 }],
      hint: 'Read both bars and subtract.', solution: ['Saturday has 400 and Thursday has 150.', '400 − 150 = <b>250</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many pupils in class <b>4/1</b> come by <b>bicycle</b>?', art: travel, template: '{0} pupils', blanks: [{ answer: 12 }],
      hint: 'Use the total of the 4/1 column.', solution: ['9 + 14 = 23.', '35 − 23 = <b>12</b> pupils.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'For which lunch is the <b>difference between boys and girls</b> the biggest?', art: lunchBars(), options: ['Noodle soup', 'Fried rice', 'Chicken rice'], answer: 1,
      hint: 'Look at the gap between the two bars. The numbers are in the table above.', solution: ['Noodle soup: 18 − 14 = 4. Fried rice: 17 − 12 = 5. Chicken rice: 15 − 12 = 3.', 'The biggest gap is <b>fried rice</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many visitors came in the <b>four days</b> altogether?', art: museum, template: '{0} visitors', blanks: [{ answer: 1125 }],
      hint: 'Read all four bars first.', solution: ['150 + 225 + 400 + 350 = <b>1,125</b> visitors.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Shop A puts up this chart and says, "We sell <b>twice</b> as many cups of iced tea as Shop B!" Is that true?', art: shops, options: ['Yes, bar A is twice as tall as bar B', 'No, the scale starts at 90. Shop A sold only 5 more cups', 'No, Shop B sold more cups'], answer: 1,
      hint: 'Read the numbers on the scale, not just the heights.', solution: ['Shop A sold 100 cups and Shop B sold 95. The difference is only 5.', 'Bar A looks twice as tall because <b>the scale starts at 90</b>, not at 0.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A museum ticket costs <b>฿20</b>. How much <b>more</b> money did the museum take on Saturday and Sunday than on Thursday and Friday?', art: museum, template: '฿{0}', blanks: [{ answer: 7500 }],
      hint: 'Find the difference in visitors first.', solution: ['Saturday and Sunday: 400 + 350 = 750. Thursday and Friday: 150 + 225 = 375.', '750 − 375 = 375 more visitors.', '375 × 20 = <b>฿7,500</b>.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 4</b>, Statistics (ค 3.1 ป.4/1, using data from bar charts and two-way tables). Judging a misleading scale (question 7) goes a little further, and is a useful habit for reading the news. The data is made up.<br><b>Watch for:</b> reading a bar that stops between two lines as the line below it.<br><b>Try together:</b> find a bar chart in a newspaper or an advert. Check where its scale starts.',
};
export default { L4 };
