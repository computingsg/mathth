// P6 · Data and Charts: pie charts (ค 3.1 ป.6/1). Original content.
// Land use: National Statistical Office of Thailand, infographic of 7 Feb 2025 (farm holdings about 44.2% of the
// country, B.E. 2566 agricultural census; forest about 31.5%, Royal Forest Department). "Everything else" is by subtraction.
import { L, pie, table } from '../charts.js';

export const DATA = { land: [44, 32, 24], budget: { total: 24000, pct: [35, 25, 15, 15, 10] }, schools: [[200, 40], [500, 20]], farm: { rai: 25, rice: 48, fruit: 28 }, clubs: [30, 25, 20, 25] };
const LN = L(['Farms', 'Forest', 'Everything else'], ['ที่ดินทำการเกษตร', 'ป่าไม้', 'พื้นที่อื่น ๆ']);
const land = (hide = -1) => pie(LN.map((n, i) => [n, DATA.land[i]]), { hide, label: L('Pie chart of land use in Thailand', 'แผนภูมิรูปวงกลมการใช้ที่ดินในประเทศไทย') });
const BN = L(['Food', 'Home', 'School', 'Travel', 'Saving'], ['อาหาร', 'บ้าน', 'การเรียน', 'การเดินทาง', 'เงินออม']);
const budget = pie(BN.map((n, i) => [n, DATA.budget.pct[i]]), { label: L('Pie chart of a family budget', 'แผนภูมิรูปวงกลมรายจ่ายของครอบครัว') });
const clubs = pie(L(['Football', 'Music', 'Thai dance', 'Science'], ['ฟุตบอล', 'ดนตรี', 'นาฏศิลป์ไทย', 'วิทยาศาสตร์']).map((n, i) => [n, DATA.clubs[i]]), { label: L('Pie chart of school clubs', 'แผนภูมิรูปวงกลมชมรมในโรงเรียน') });
const schools = table([L('School', 'โรงเรียน'), L('Pupils', 'นักเรียนทั้งหมด (คน)'), L('Come by songthaew', 'มาโดยรถสองแถว')], DATA.schools.map(([n, p], i) => [L('AB', 'กข')[i], n, p + '%']));
const degrees = () => table([L('Part', 'ส่วน'), L('Percent', 'ร้อยละ'), L('Angle', 'ขนาดของมุม')], LN.map((n, i) => [n, DATA.land[i] + '%', (DATA.land[i] * 3.6).toFixed(1) + '°']));

const L6 = {
  id: 'p6L6',
  title: 'Pie Charts: Parts of a Whole',
  intro: 'A <b>pie chart</b> shows how a whole is shared. The full circle is <b>100%</b>. To find a real amount, you also need to know how big the whole is.',
  skills: ['Read a pie chart', 'Find amounts from percentages', 'Compare two wholes'],
  img: { src: 'img/p6/l6-banner.webp', alt: 'Morning light over a wide valley with misty forest hills, a village, a winding river and flooded rice fields.' },
  art: () => land(),
  explore: {
    title: 'How Does Thailand Use Its Land?',
    setup: 'Ami and Tawan look out over forest, farms and houses. How much of the whole country is farmland? The National Statistical Office reported in 2025 that farms cover about <b>44%</b> of Thailand and forest about <b>32%</b>.',
    img: { src: 'img/p6/l6-explore.webp', alt: 'From a wooden viewing platform, Ami and Tawan point across forest, rice terraces and a village.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'Farms and forest make 44% + 32% = 76%. What about towns, roads and water?' },
      { who: 'leo', mood: 'teach', text: 'The whole is 100%. So everything else is 100% − 76% = <b>24%</b>.', art: () => land() },
      { who: 'weiming', text: 'More than 2 out of every 5 parts are farms. The circle shows that at a glance.' },
      { who: 'leo', mood: 'teach', text: 'How big is each slice? A full turn is 360°, so <b>1% is 3.6°</b>.', art: degrees },
      { who: 'chloe', mood: 'happy', text: 'And the whole country is about 320 million rai. Now I can turn each percentage into rai!' },
    ],
  },
  keys: [
    { title: 'All parts make 100%', text: 'Subtract the parts you know from 100% to find a missing part.' },
    { title: 'Percent to amount', text: 'Amount = percent ÷ 100 × whole.' },
    { title: 'Percent to angle', text: '1% of a circle is 3.6°, so 25% is 90°.' },
    { title: 'Check the whole', text: 'A bigger slice of a smaller whole can be a smaller amount.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What percentage of the pupils are in the <b>football</b> or <b>music</b> club?', art: clubs, template: '{0}%', blanks: [{ answer: 55 }],
      hint: 'Add the two slices.', solution: ['30% + 25% = <b>55%</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A family spends <b>฿24,000</b> a month in this way. How much goes on <b>food</b>?', art: budget, template: '฿{0}', blanks: [{ answer: 8400 }],
      hint: 'Find 35% of 24,000.', solution: ['1% of ฿24,000 is ฿240.', '35 × 240 = <b>฿8,400</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What <b>angle</b> does the <b>travel</b> slice make at the centre?', art: budget, template: '{0}°', blanks: [{ answer: 54 }],
      hint: '1% is 3.6°.', solution: ['Travel is 15%.', '15 × 3.6 = <b>54°</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The family has <b>฿24,000</b>. How much <b>more</b> goes on food than on saving?', art: budget, template: '฿{0}', blanks: [{ answer: 6000 }],
      hint: 'Subtract the percentages first.', solution: ['35% − 10% = 25%.', '25% of ฿24,000 is a quarter: <b>฿6,000</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The football slice stands for <b>45 pupils</b>. How many pupils are in <b>all four</b> clubs?', art: clubs, template: '{0} pupils', blanks: [{ answer: 150 }],
      hint: 'If 30% is 45, what is 10%?', solution: ['30% is 45, so 10% is 45 ÷ 3 = 15.', '100% is 15 × 10 = <b>150</b> pupils.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Thailand has about <b>320 million rai</b> of land. About how many million rai are <b>farms</b>? Give one decimal place.', art: land(), template: '{0} million rai', blanks: [{ answer: 140.8 }],
      hint: 'Find 44% of 320.', solution: ['1% of 320 is 3.2.', '44 × 3.2 = <b>140.8</b> million rai.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Tawan says, "School A has a bigger percentage, so more pupils there come by songthaew." What is true?', art: schools, options: ['Tawan is right: 40 is more than 20', 'School B has more: 100 pupils, but only 80 in School A', 'Both schools have the same number'], answer: 1,
      hint: 'Find the number of pupils for each school.', solution: ['School A: 40% of 200 = 80 pupils. School B: 20% of 500 = 100 pupils.', '<b>School B</b> has more, because its whole is bigger.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A farm has <b>25 rai</b>. Rice takes 48% and fruit trees 28%. The rest is shared <b>equally</b> between vegetables and a fish pond. How many <b>square metres</b> is the pond? (1 rai = 1,600 m²)', template: '{0} m²', blanks: [{ answer: 4800 }],
      hint: 'Find the percentage for the pond first.', solution: ['The rest is 100% − 48% − 28% = 24%, so the pond is 12%.', '12% of 25 rai = 3 rai.', '3 × 1,600 = <b>4,800</b> m².'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 6</b>, Statistics (ค 3.1 ป.6/1, using data from pie charts). Angles are a small step further.<br><b>About the data:</b> the land figures are rounded from a National Statistical Office infographic of February 2025 (farms 44.2%, forest 31.5%). "Everything else" is worked out by subtraction. The family, clubs, schools and farm are made up.<br><b>Watch for:</b> comparing percentages of two different wholes.<br><b>Try together:</b> list how you both spend 24 hours, turn each part into a percentage and sketch the pie.',
};
export default { p6L6: L6 };
