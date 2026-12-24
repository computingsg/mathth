// P5 · Data and Charts: drawing bar charts and choosing a scale (ค 3.1 ป.5/2). Original content; made-up data.
import { L, bars, table } from '../charts.js';

export const DATA = { scarves: [120, 90, 150, 60], cloth: { said: [80, 65, 95, 70], drawn: [80, 65, 85, 70] }, trees: [[40, 55], [60, 50], [45, 70]], mangoes: [8, 5, 4, 3] };
const M = L(['Jan', 'Feb', 'Mar', 'Apr'], ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.']);
const scarfTable = table([L('Month', 'เดือน'), L('Scarves', 'จำนวนผ้าพันคอ (ผืน)')], M.map((n, i) => [n, DATA.scarves[i]]));
const scarves = (upto = 4) => bars(M.map((n, i) => [n, i < upto ? DATA.scarves[i] : null]), { data: upto === 4, to: 160, step: 20, minor: 10, axis: L('Scarves', 'จำนวนผ้าพันคอ (ผืน)'), label: L('Bar chart of scarves woven each month', 'แผนภูมิแท่งจำนวนผ้าพันคอที่ทอในแต่ละเดือน') });
const C = L(['Red', 'Blue', 'Green', 'Yellow'], ['แดง', 'น้ำเงิน', 'เขียว', 'เหลือง']);
const clothTable = table([L('Colour', 'สี'), L('Pieces', 'จำนวน (ผืน)')], C.map((n, i) => [n, DATA.cloth.said[i]]));
const cloth = bars(C.map((n, i) => [n, DATA.cloth.drawn[i]]), { to: 100, step: 10, minor: 5, fills: ['#ff6b5b', '#4aa8ff', '#3dbb6b', '#ffc94a'], axis: L('Pieces', 'จำนวน (ผืน)'), label: L('Bar chart with one bar drawn wrongly', 'แผนภูมิแท่งที่มีหนึ่งแท่งวาดผิด') });
const trees = bars(L(['P4', 'P5', 'P6'], ['ป.4', 'ป.5', 'ป.6']).map((n, i) => [n, DATA.trees[i]]), { to: 80, step: 10, minor: 5, axis: L('Trees', 'จำนวนต้นไม้ (ต้น)'), series: L(['2567 B.E.', '2568 B.E.'], ['พ.ศ. 2567', 'พ.ศ. 2568']), label: L('Bar chart of trees planted in two years', 'แผนภูมิแท่งเปรียบเทียบจำนวนต้นไม้ที่ปลูกในสองปี') });
const mangoes = bars(L(['A', 'B', 'C', 'D'], ['ก', 'ข', 'ค', 'ง']).map((n, i) => [n, DATA.mangoes[i]]), { to: 9, step: 1, axis: L('Height (cm)', 'ความสูง (ซม.)'), label: L('Bar chart with heights in centimetres', 'แผนภูมิแท่งบอกความสูงเป็นเซนติเมตร') });

const L5 = {
  id: 'p5L5',
  title: 'Drawing Bar Charts',
  intro: 'To draw a bar chart you must choose a <b>scale</b>: how many things does 1 cm stand for? A good scale fills the paper and is easy to read.',
  skills: ['Choose a scale', 'Work out bar heights', 'Find mistakes in a chart'],
  img: { src: 'img/p5/l5-banner.webp', alt: 'Women weave silk on wooden looms under a raised wooden house in north-east Thailand.' },
  art: () => scarves(),
  explore: {
    title: 'A Chart for the Silk Village',
    setup: 'Boonmee\'s aunt weaves silk near Khon Kaen. Her group wove <b>120</b> scarves in January, <b>90</b> in February, <b>150</b> in March and <b>60</b> in April. Boonmee wants to draw a bar chart on paper that has space for bars up to <b>10 cm</b> tall.',
    img: { src: 'img/p5/l5-explore.webp', alt: 'Boonmee and his aunt sort folded silk scarves by colour on a mat, with a sheet of paper and a pencil beside them.' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'If 1 cm is 1 scarf, the March bar is 150 cm tall. That is taller than me!', art: () => scarfTable },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>largest</b> number. It must fit: 150 ÷ 10 = 15, so 1 cm must stand for <b>at least 15</b> scarves.' },
      { who: 'arjun', text: '20 is an easy number to count in. I choose <b>1 cm = 20 scarves</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now divide each number by 20. January: 120 ÷ 20 = <b>6 cm</b>. February: 90 ÷ 20 = <b>4.5 cm</b>.', art: () => scarves(2) },
      { who: 'arjun', mood: 'happy', text: 'March is 7.5 cm and April is 3 cm. I add a title, label both axes and keep all the bars the same width.', art: () => scarves() },
    ],
  },
  keys: [
    { title: 'Biggest number first', text: 'Largest number ÷ space on the paper tells you the smallest scale that fits.' },
    { title: 'Bar height', text: 'Amount ÷ amount for 1 cm = height in cm.' },
    { title: 'Back to the amount', text: 'Height in cm × amount for 1 cm = amount.' },
    { title: 'Be fair', text: 'Start at 0, use equal steps, and make the bars and the gaps the same width.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In May the group weaves <b>140</b> scarves. The scale is <b>1 cm = 20 scarves</b>. How tall is the May bar?', art: scarves(), template: '{0} cm', blanks: [{ answer: 7 }],
      hint: 'Divide by 20.', solution: ['140 ÷ 20 = <b>7</b> cm.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'On another chart, <b>1 cm = 40 people</b>. One bar is <b>4.5 cm</b> tall. How many people does it show?', template: '{0} people', blanks: [{ answer: 180 }],
      hint: 'Multiply the height by 40.', solution: ['4 × 40 = 160 and half of 40 is 20.', '160 + 20 = <b>180</b> people.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'The table is right, but <b>one bar</b> is drawn wrongly. Which one?', art: clothTable + cloth, options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 2,
      hint: 'Read each bar and compare it with the table.', solution: ['The bars show 80, 65, 85 and 70.', 'The table says 95 for <b>green</b>, but the bar shows only 85.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'The largest number is <b>480</b>. The bars can be up to <b>10 cm</b> tall. Which scale fits and uses the paper best?', options: ['1 cm = 10', '1 cm = 20', '1 cm = 50', '1 cm = 500'], answer: 2,
      hint: 'Work out how tall the largest bar would be each time.', solution: ['1 cm = 10 gives 48 cm, and 1 cm = 20 gives 24 cm. Both are too tall.', '1 cm = 500 gives less than 1 cm, which is too short to read.', '<b>1 cm = 50</b> gives 9.6 cm. It fits well.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which grade\'s number of trees <b>went up the most</b> from 2567 to 2568 B.E.?', art: trees, options: ['Prathom 4', 'Prathom 5', 'Prathom 6'], answer: 2,
      hint: 'Compare the two bars for each grade.', solution: ['Prathom 4 went up by 55 − 40 = 15. Prathom 5 went down by 10.', 'Prathom 6 went up by 70 − 45 = 25, so the answer is <b>Prathom 6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many <b>more</b> trees did the three grades plant in 2568 than in 2567 <b>in total</b>?', art: trees, template: '{0} more trees', blanks: [{ answer: 30 }],
      hint: 'Find the total for each year.', solution: ['2567: 40 + 60 + 45 = 145. 2568: 55 + 50 + 70 = 175.', '175 − 145 = <b>30</b> more trees.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Ami uses <b>1 cm = 25 kg</b> to show a rice harvest. How tall should the bar for <b>190 kg</b> be? Give a decimal.', template: '{0} cm', blanks: [{ answer: 7.6 }],
      hint: '7 cm shows 175 kg. How much is left?', solution: ['7 × 25 = 175, so 15 kg is left.', '15 ÷ 25 = 0.6.', 'The bar is <b>7.6</b> cm tall.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Four farms sold <b>1,000</b> mangoes in all. The chart shows only the heights of the bars in centimetres. How many mangoes did farm <b>A</b> sell?', art: mangoes, template: '{0} mangoes', blanks: [{ answer: 400 }],
      hint: 'Add the heights. How many mangoes is 1 cm?', solution: ['8 + 5 + 4 + 3 = 20 cm for 1,000 mangoes.', '1 cm = 1,000 ÷ 20 = 50 mangoes.', 'Farm A: 8 × 50 = <b>400</b> mangoes.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 5</b>, Statistics (ค 3.1 ป.5/2, drawing bar charts from whole-number data). Choosing the scale also practises dividing. The data is made up; silk weaving is a well-known craft of Khon Kaen.<br><b>Watch for:</b> steps on the scale that are not equal, and bars that do not start at 0.<br><b>Try together:</b> draw a bar chart of the minutes your child reads each day this week. Choose the scale together first.',
};
export default { p5L5: L5 };
