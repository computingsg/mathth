// P5 · Maths in Thai life — original content.
// Topic: reading a line graph (ค 3.1 ป.5/1) of Bangkok's average monthly rainfall.
// Data: monthly normals for Bangkok (WMO station 48455) published by the Japan Meteorological Agency, rounded to whole mm.
// https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=48455 (read December 2026)
import { svg, T, INK } from './draw.js';
import { dataTable } from '../../datatable.js?v=20261224c';
import { isTh } from '../../i18n.js?v=20261224c';

export const RAIN = [24, 19, 54, 93, 215, 210, 183, 212, 344, 304, 47, 14];
const MON = isTh ? ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
  : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function rainGraph({ hot = [] } = {}) {
  const L = 38, W = 422, X = i => L + 14 + i * 31.5, Y = v => 262 - v / 400 * 214;
  // number labels sit above their points; three move sideways so the steep line does not run through them
  const DX = { 3: -13, 7: -14, 10: 15 };
  let g = '';
  for (let v = 0; v <= 400; v += 100) g += `<line x1="${L}" y1="${Y(v)}" x2="${W - 14}" y2="${Y(v)}" stroke="#d5deea" stroke-width="1.5"/>` + T(L - 5, Y(v) + 5, v, { size: 16, anchor: 'end' });
  g += T(4, 22, isTh ? 'ปริมาณฝน (มม.)' : 'Rain (mm)', { size: 17, anchor: 'start', fill: '#0b7a73' });
  g += `<path d="M${L} 38 V262 H${W - 14}" fill="none" stroke="${INK}" stroke-width="2.5"/><polyline points="${RAIN.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="#2f7fd6" stroke-width="3.5" stroke-linejoin="round"/>`;
  RAIN.forEach((v, i) => {
    const on = hot.includes(i);
    g += `<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${on ? 7 : 4.5}" fill="${on ? '#ff6b5b' : '#2f7fd6'}" stroke="${INK}" stroke-width="1.5"/>`
      + `<line x1="${X(i).toFixed(1)}" y1="262" x2="${X(i).toFixed(1)}" y2="${i % 2 ? 286 : 268}" stroke="${INK}" stroke-width="1.5"/>`
      + T(X(i) + (DX[i] || 0), Y(v) - 11, v, { size: 16, fill: on ? '#c5392a' : INK }) + T(X(i), i % 2 ? 302 : 284, MON[i], { size: 16 });
  });
  return svg(`0 0 ${W} 310`, g, isTh ? 'กราฟเส้นปริมาณฝนเฉลี่ยรายเดือนของกรุงเทพฯ' : 'Line graph of average monthly rainfall in Bangkok', 'style="max-width:560px"')
    + dataTable(['', isTh ? 'ปริมาณฝน (มม.)' : 'Rain (mm)'], RAIN.map((v, i) => [MON[i], v]));
}

const L4 = {
  id: 'p5L4',
  title: 'Maths in Life: When Does It Rain in Bangkok?',
  intro: 'Rain is measured in <b>millimetres (mm)</b>: how deep the water would be if none of it flowed away. A <b>line graph</b> shows how the rain changes through the year. The points give the values. The lines between them show whether it is going up or down, and how steeply.',
  skills: ['Read a line graph', 'Find the biggest change', 'Use data to solve problems'],
  img: { src: 'img/p5/l4-banner.webp', alt: 'Two pupils share a yellow umbrella on a rainy Bangkok street as a tuk-tuk splashes past' },
  art: () => rainGraph(),
  explore: {
    title: 'Filling the Water Jars',
    setup: 'Boonmee visits Tawan in Bangkok. "When should my aunt put out her big rainwater jars?" he asks. The graph shows the <b>average rainfall in Bangkok</b> for each month, to the nearest millimetre.',
    img: { src: 'img/p5/l4-explore.webp', alt: 'Tawan and Boonmee stand on the veranda of a wooden house and watch rain run off the roof into large clay jars' },
    art: () => rainGraph(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'The line is low, then high, then low again. What does that tell us?' },
      { who: 'leo', mood: 'teach', text: 'Read the axes first. Months go across and millimetres go up. A <b>high point</b> is a wet month.', art: () => rainGraph() },
      { who: 'weiming', text: 'The highest point is September with <b>344 mm</b>. The lowest is December with <b>14 mm</b>.', art: () => rainGraph({ hot: [8, 11] }) },
      { who: 'arjun', text: 'From April to May the line climbs from 93 to 215. That is <b>122 mm</b> more, so the rains are starting.', art: () => rainGraph({ hot: [3, 4] }) },
      { who: 'leo', mood: 'happy', text: 'So the jars should be ready by <b>May</b>. A graph can help you plan. Remember that these are averages, and a real year can be wetter or drier.' },
    ],
  },
  keys: [
    { title: 'Axes first', text: 'Check what each axis shows and what one step is worth.' },
    { title: 'Points are values', text: 'Go up from the month to the point, then across to the scale.' },
    { title: 'Steep means fast', text: 'The steepest part of the line is the biggest change from one month to the next.' },
    { title: '1 mm on 1 m²', text: '1 mm of rain on 1 m² of flat ground is 1 litre of water.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much <b>more</b> rain falls in September than in August?', art: rainGraph(), template: '{0} mm', blanks: [{ answer: 132 }],
      hint: 'Read both points and subtract.', solution: ['September is 344 mm and August is 212 mm.', '344 − 212 = <b>132 mm</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In how many months does Bangkok get <b>more than 200 mm</b> of rain?', art: rainGraph(), template: '{0} months', blanks: [{ answer: 5 }],
      hint: 'Look for points above the 200 line. Check July carefully.', solution: ['May (215), June (210), August (212), September (344) and October (304) are above 200.', 'July is only 183. That makes <b>5</b> months.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How much rain falls in <b>December, January and February</b> altogether?', art: rainGraph(), template: '{0} mm', blanks: [{ answer: 57 }],
      hint: 'December is at the end of the graph.', solution: ['14 + 24 + 19 = <b>57 mm</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Between which two months does the rainfall <b>fall the most</b>?', art: rainGraph(), options: ['June to July', 'September to October', 'October to November', 'November to December'], answer: 2,
      hint: 'Look for the steepest line going down.', solution: ['The falls are 27 mm, 40 mm, 257 mm and 33 mm.', 'The steepest fall is <b>October to November</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A flat roof has an area of <b>10 m²</b>. How many litres of rain land on it in an average <b>September</b>? (1 mm of rain on 1 m² is 1 litre.)', template: '{0} litres', blanks: [{ answer: 3440 }],
      hint: 'First find the litres on 1 m².', solution: ['September has 344 mm, so 344 litres land on each 1 m².', '10 × 344 = <b>3,440 litres</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Tawan says, "The graph shows 14 mm for December, so this December will have exactly 14 mm of rain." Is he right?', options: ['Yes, a graph always tells the future', 'No, 14 mm is an average over many years, so one year can be different', 'No, December always has more rain than November'], answer: 1,
      hint: 'What does "average" mean?', solution: ['The graph shows an average of many Decembers.', 'Some years are wetter and some are drier, so <b>one year can be different</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'All the rain that lands on a flat <b>20 m²</b> roof in an average <b>May</b> runs into clay jars. Each jar holds <b>200 litres</b>. How many jars can be filled <b>completely</b>?', template: '{0} jars', blanks: [{ answer: 21 }],
      hint: 'Find the total litres, then divide by 200.', solution: ['May has 215 mm, so 20 × 215 = 4,300 litres.', '4,300 ÷ 200 = 21.5.', 'Only <b>21</b> jars are completely full. The last one is half full.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'The twelve points add up to <b>1,719 mm</b> for the year. About what part of the year\'s rain falls in just <b>September and October</b>?', options: ['About [[f:1/6]]', 'About [[f:3/8]]', 'About [[f:3/4]]'], answer: 1,
      hint: 'Two months are 1/6 of the year, but are these ordinary months?', solution: ['344 + 304 = 648 mm.', '[[f:1/6]] of 1,719 is about 287, [[f:3/8]] is about 645 and [[f:3/4]] is about 1,289.', '648 is closest to 645, so it is <b>about [[f:3/8]]</b>.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 5</b>, Statistics (ค 3.1 ป.5/1, using data from line graphs to solve problems). Questions 5 and 7 link to volume and capacity (ค 2.1 ป.5/3).<br><b>About the data:</b> these are the average monthly rainfall figures for Bangkok published by the <a href="https://www.data.jma.go.jp/cpd/monitor/nrmlist/NrmMonth.php?stn=48455">Japan Meteorological Agency\'s world climate tables</a>, rounded to the nearest millimetre.<br><b>Watch for:</b> reading the line between two points as if it were a value. Only the points are data here.<br><b>Try together:</b> put a straight-sided jar outside in the rainy season, measure the water each day in millimetres and draw your own line graph.',
};

export default { p5L4: L4 };
