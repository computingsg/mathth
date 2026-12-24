// P4 · Adding and Subtracting Fractions: one denominator a multiple of the other, and mixed numbers
// (ค 1.1 ป.4/4, ป.4/13–14). Original content.
import { L, fbars, GREEN, GOLD, BLUE } from './fracs.js';

// The top bar shows the whole that every fraction below it is a part of.
const milk = rows => fbars([{ den: 1, parts: [[1, '#fff4d1']], name: L('1 litre', '1 ลิตร') }, ...rows], { label: L('Bars for one litre of coconut milk', 'แถบแทนกะทิหนึ่งลิตร') });
const tank = rows => fbars([{ den: 1, parts: [[1, BLUE]], name: L('Full tank', 'น้ำเต็มถัง') }, ...rows], { label: L('Bars comparing the water in the tank with a full tank', 'แถบเปรียบเทียบน้ำในถังกับน้ำเต็มถัง') });
const walk = rows => fbars(rows, { label: L('Bars for kilometres walked', 'แถบแทนระยะทางเป็นกิโลเมตร') });
const two = rows => fbars(rows, { label: L('Bars of the same length cut into equal parts', 'แถบยาวเท่ากันที่แบ่งเป็นส่วนเท่า ๆ กัน') });

const L5 = {
  id: 'L5',
  title: 'Different Denominators: Cut to Match',
  intro: 'You can only count pieces together when they are the <b>same size</b>. If one denominator is a multiple of the other, cut the bigger pieces smaller until they match.',
  skills: ['Make equal fractions', 'Compare and order', 'Add and subtract'],
  img: { src: 'img/p4/l5-banner.webp', alt: 'A clay pot of massaman curry simmers in a southern Thai kitchen beside coconuts, spices and potatoes.' },
  art: () => milk([{ den: 8, parts: [[4, GREEN], [3, GOLD]] }]),
  explore: {
    title: 'Coconut Milk for the Curry',
    setup: 'Fatimah helps Grandma cook massaman curry in Pattani. Grandma pours in [[f:1/2]] litre of coconut milk first and [[f:3/8]] litre later. Will one <b>1-litre</b> jug be enough?',
    img: { src: 'img/p4/l5-explore.webp', alt: 'Fatimah watches as her grandmother pours coconut milk into a pot in the kitchen.' },
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Halves and eighths are different sizes. I can\'t just say 1 + 3 = 4 pieces.', art: () => milk([{ den: 2, parts: [[1, GREEN]] }, { den: 8, parts: [[3, GOLD]] }]) },
      { who: 'leo', mood: 'teach', text: 'Cut the half into smaller pieces. 2 × 4 = 8, so multiply the top and the bottom by 4: [[f:1/2]] = [[f:4/8]].', art: () => milk([{ den: 2, parts: [[1, GREEN]] }, { den: 8, parts: [[4, GREEN]] }]) },
      { who: 'aisyah', text: 'Now they are all eighths! [[f:4/8]] + [[f:3/8]] = [[f:7/8]] litre.', art: () => milk([{ den: 8, parts: [[4, GREEN], [3, GOLD]] }]) },
      { who: 'aisyah', mood: 'happy', text: '[[f:7/8]] is less than 1, so one jug is enough. There will be [[f:8/8]] − [[f:7/8]] = [[f:1/8]] litre left.', art: () => milk([{ den: 8, parts: [[4, GREEN], [3, GOLD]] }]) },
      { who: 'leo', mood: 'happy', text: 'The same trick lets you compare: [[f:4/8]] is more than [[f:3/8]], so the first pour was bigger.' },
    ],
  },
  keys: [
    { title: 'Equal fractions', text: 'Multiply the top and the bottom by the <b>same</b> number: [[f:2/3]] = [[f:8/12]].' },
    { title: 'Use the bigger denominator', text: 'Halves and eighths? Change both to eighths.' },
    { title: 'Then add or subtract', text: 'Work with the tops and keep the bottom.' },
    { title: 'Simplest form', text: 'Divide the top and the bottom by the same number: [[f:4/12]] = [[f:1/3]].' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What number goes in the box?<br>[[f:2/3]] = [[f:▢/12]]', art: two([{ den: 3, parts: [[2, GREEN]] }, { den: 12, parts: [] }]), template: '{0}', blanks: [{ answer: 8 }],
      hint: '3 × 4 = 12. Do the same to the top.', solution: ['Multiply the top and the bottom by 4.', '2 × 4 = <b>8</b>, so [[f:2/3]] = [[f:8/12]].'] },
    { id: 'b', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.', pairs: [['[[f:3/4]]', '[[f:5/8]]', '>'], ['[[f:2/5]]', '[[f:6/15]]', '='], ['[[f:5/6]]', '[[f:11/12]]', '<']],
      hint: 'Change the fraction with the smaller denominator.', solution: ['[[f:3/4]] = [[f:6/8]], and [[f:6/8]] &gt; [[f:5/8]].', '[[f:2/5]] = [[f:6/15]].', '[[f:5/6]] = [[f:10/12]], and [[f:10/12]] &lt; [[f:11/12]].'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '[[f:1/3]] + [[f:2/9]] = ?', art: two([{ den: 3, parts: [[1, GREEN]] }, { den: 9, parts: [[3, GREEN], [2, GOLD]] }]), template: '{f:0,1}', blanks: [{ answer: 5, label: 'numerator' }, { answer: 9, label: 'denominator' }],
      hint: 'How many ninths make one third?', solution: ['[[f:1/3]] = [[f:3/9]].', '[[f:3/9]] + [[f:2/9]] = <b>[[f:5/9]]</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '[[f:7/10]] − [[f:2/5]] = ?', template: '{f:0,1}', blanks: [{ answer: 3, label: 'numerator' }, { answer: 10, label: 'denominator' }],
      hint: 'Change fifths to tenths.', solution: ['[[f:2/5]] = [[f:4/10]].', '[[f:7/10]] − [[f:4/10]] = <b>[[f:3/10]]</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which list goes from <b>smallest</b> to <b>biggest</b>?', options: ['[[f:1/2]], [[f:2/3]], [[f:5/12]]', '[[f:5/12]], [[f:1/2]], [[f:2/3]]', '[[f:2/3]], [[f:1/2]], [[f:5/12]]', '[[f:5/12]], [[f:2/3]], [[f:1/2]]'], answer: 1,
      hint: 'Change all three to twelfths.', solution: ['[[f:1/2]] = [[f:6/12]] and [[f:2/3]] = [[f:8/12]].', '5, 6, 8 twelfths: <b>[[f:5/12]], [[f:1/2]], [[f:2/3]]</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '[[f:5/6]] − [[f:1/2]] = ? Give your answer in its <b>simplest form</b>.', template: '{f:0,1}', blanks: [{ answer: 1, label: 'numerator' }, { answer: 3, label: 'denominator' }],
      hint: 'Change the half to sixths. Then simplify.', solution: ['[[f:1/2]] = [[f:3/6]], so [[f:5/6]] − [[f:3/6]] = [[f:2/6]].', 'Divide the top and the bottom by 2: <b>[[f:1/3]]</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'What number goes in the box?<br>[[f:▢/12]] + [[f:1/4]] = [[f:5/6]]', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Change every fraction to twelfths.', solution: ['[[f:1/4]] = [[f:3/12]] and [[f:5/6]] = [[f:10/12]].', '10 − 3 = <b>7</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A school water tank is [[f:11/12]] full. The pupils use [[f:1/3]] of a <b>full</b> tank in the morning and [[f:1/4]] of a <b>full</b> tank in the afternoon. How full is it now? Give your answer in its <b>simplest form</b>.', art: () => tank([{ den: 12, parts: [[11, BLUE]], name: L('At first', 'ตอนแรก') }]), template: '{f:0,1} full', blanks: [{ answer: 1, label: 'numerator' }, { answer: 3, label: 'denominator' }],
      hint: 'Every fraction here is a part of the <b>full</b> tank, not of the water that is left. Use twelfths for everything.', solution: ['[[f:1/3]] = [[f:4/12]] and [[f:1/4]] = [[f:3/12]].', '11 − 4 − 3 = 4, so [[f:4/12]] is left.', 'Simplify: <b>[[f:1/3]]</b> full.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 4</b> (ค 1.1 ป.4/4, comparing and ordering fractions; ป.4/13, adding and subtracting fractions where one denominator is a multiple of the other).<br><b>Watch for:</b> changing the denominator but not the numerator, as in [[f:2/3]] = [[f:2/12]].<br><b>Try together:</b> fold a strip of paper in half, then in half twice more. Open it and count how many eighths make [[f:1/2]] and [[f:3/4]].<br><b>Ask before the water-tank question:</b> is the afternoon amount a quarter of the full tank, or a quarter of the water that is left? (Of the full tank.)',
};

const L6 = {
  id: 'L6',
  title: 'Mixed Numbers on the Trail',
  intro: 'A trail of [[m:1 3/4]] km and another of [[m:1 1/2]] km: how far is that? With mixed numbers, work with the <b>wholes</b> and the <b>parts</b>, and trade 1 whole when you need to.',
  skills: ['Add mixed numbers', 'Subtract by trading 1 whole', 'Solve word problems'],
  img: { src: 'img/p4/l6-banner.webp', alt: 'A walking trail winds through green forest towards a waterfall in the hills of northern Thailand.' },
  art: () => walk([{ den: 4, wholes: 2, parts: [[7, GREEN]] }]),
  explore: {
    title: 'The Waterfall Walk',
    setup: 'Ami and Tawan walk with a guide. It is [[m:1 3/4]] km from the gate to the waterfall, and then [[m:1 1/2]] km from the waterfall to the village. How long is the whole walk?',
    img: { src: 'img/p4/l6-explore.webp', alt: 'Ami and Tawan follow a guide along a forest path near a waterfall.' },
    steps: [
      { who: 'weiming', text: 'Halves and quarters again. [[f:1/2]] = [[f:2/4]], so the second part is [[m:1 2/4]] km.', art: () => walk([{ den: 4, wholes: 2, parts: [[7, GREEN]] }, { den: 4, wholes: 2, parts: [[6, GOLD]] }]) },
      { who: 'chloe', text: 'Wholes: 1 + 1 = 2. Parts: [[f:3/4]] + [[f:2/4]] = [[f:5/4]]. So it is 2 and [[f:5/4]] km?' },
      { who: 'leo', mood: 'teach', text: 'Good, but [[f:5/4]] is more than 1. Trade 4 quarters for 1 whole: [[f:5/4]] = [[m:1 1/4]].' },
      { who: 'chloe', mood: 'happy', text: '2 + [[m:1 1/4]] = [[m:3 1/4]] km. That is the whole walk!', art: () => walk([{ den: 4, wholes: 4, parts: [[7, GREEN], [6, GOLD]] }]) },
      { who: 'leo', mood: 'teach', text: 'To subtract, you may need to trade the other way. For [[m:3 1/4]] − [[m:1 3/4]], write [[m:3 1/4]] as [[m:2 5/4]]. Then [[m:2 5/4]] − [[m:1 3/4]] = [[m:1 2/4]] = [[m:1 1/2]] km.' },
    ],
  },
  keys: [
    { title: 'Match the pieces', text: 'Change the parts to the same denominator first.' },
    { title: 'Wholes and parts', text: 'Work with the parts, then with the wholes.' },
    { title: 'Too many parts?', text: 'Trade them for 1 whole: [[f:5/4]] = [[m:1 1/4]].' },
    { title: 'Too few parts?', text: 'Trade 1 whole for parts: [[m:3 1/4]] = [[m:2 5/4]].' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '[[m:2 1/5]] + [[m:1 3/5]] = ?', template: '{m:0,1,2}', blanks: [{ answer: 3, label: 'whole number' }, { answer: 4, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'Add the wholes. Then add the fifths.', solution: ['2 + 1 = 3 and [[f:1/5]] + [[f:3/5]] = [[f:4/5]].', 'The answer is <b>[[m:3 4/5]]</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Trade 1 whole. What number goes in the box?<br>[[m:5 2/9]] = [[m:4 ▢/9]]', template: '{0}', blanks: [{ answer: 11 }],
      hint: '1 whole is 9 ninths.', solution: ['Take 1 from the 5. That whole is 9 ninths.', '9 + 2 = <b>11</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '[[m:4 7/8]] − [[m:1 1/4]] = ?', template: '{m:0,1,2}', blanks: [{ answer: 3, label: 'whole number' }, { answer: 5, label: 'numerator' }, { answer: 8, label: 'denominator' }],
      hint: 'Change the quarter to eighths.', solution: ['[[m:1 1/4]] = [[m:1 2/8]].', '4 − 1 = 3 and [[f:7/8]] − [[f:2/8]] = [[f:5/8]].', 'The answer is <b>[[m:3 5/8]]</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '[[m:3 1/6]] − [[m:1 2/3]] = ? Give your answer in its <b>simplest form</b>.', template: '{m:0,1,2}', blanks: [{ answer: 1, label: 'whole number' }, { answer: 1, label: 'numerator' }, { answer: 2, label: 'denominator' }],
      hint: '[[f:1/6]] is too small, so trade 1 whole for 6 sixths.', solution: ['[[m:1 2/3]] = [[m:1 4/6]] and [[m:3 1/6]] = [[m:2 7/6]].', '[[m:2 7/6]] − [[m:1 4/6]] = [[m:1 3/6]].', 'Simplify: <b>[[m:1 1/2]]</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At the market Tawan buys [[m:2 1/2]] kg of mangoes and [[m:1 7/10]] kg of rambutans. How heavy is the fruit <b>altogether</b>? Give your answer in its <b>simplest form</b>.', template: '{m:0,1,2} kg', blanks: [{ answer: 4, label: 'whole number' }, { answer: 1, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'Change the half to tenths.', solution: ['[[m:2 1/2]] = [[m:2 5/10]].', 'Wholes: 3. Parts: [[f:5/10]] + [[f:7/10]] = [[f:12/10]] = [[m:1 2/10]].', '3 + [[m:1 2/10]] = [[m:4 2/10]] = <b>[[m:4 1/5]]</b> kg.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which question can you answer with [[m:3 3/4]] − [[m:1 1/2]]?', options: ['A rope is [[m:3 3/4]] m long. I tie on [[m:1 1/2]] m more. How long is it now?', 'I need [[m:3 3/4]] m of rope for each boat. How much do 2 boats need?', 'A rope is [[m:3 3/4]] m long. I cut off [[m:1 1/2]] m. How much is left?'], answer: 2,
      hint: 'Look for a story where [[m:1 1/2]] is taken away.', solution: ['The first story adds. The second story uses [[m:3 3/4]] twice.', 'The <b>third</b> story takes [[m:1 1/2]] away from [[m:3 3/4]].'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Boonmee\'s aunt has <b>6 m</b> of cotton cloth. She uses [[m:2 1/2]] m for a shirt and [[m:1 3/4]] m for a bag. How much cloth is <b>left</b>?', template: '{m:0,1,2} m', blanks: [{ answer: 1, label: 'whole number' }, { answer: 3, label: 'numerator' }, { answer: 4, label: 'denominator' }],
      hint: 'Find how much she uses first. Then write 6 as [[m:5 4/4]].', solution: ['Used: [[m:2 2/4]] + [[m:1 3/4]] = 3 + [[f:5/4]] = [[m:4 1/4]] m.', '6 = [[m:5 4/4]].', '[[m:5 4/4]] − [[m:4 1/4]] = <b>[[m:1 3/4]]</b> m.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two sacks of rice weigh [[m:7 3/4]] kg <b>together</b>. One sack is [[m:1 1/4]] kg <b>heavier</b> than the other. How heavy is the <b>heavier</b> sack? Give your answer in its <b>simplest form</b>.', template: '{m:0,1,2} kg', blanks: [{ answer: 4, label: 'whole number' }, { answer: 1, label: 'numerator' }, { answer: 2, label: 'denominator' }],
      hint: 'Take away the extra [[m:1 1/4]] kg. Then the two sacks weigh the same.', solution: ['[[m:7 3/4]] − [[m:1 1/4]] = [[m:6 2/4]] kg for two equal sacks.', 'Half of 6 is 3 and half of [[f:2/4]] is [[f:1/4]], so the lighter sack is [[m:3 1/4]] kg.', 'Heavier sack: [[m:3 1/4]] + [[m:1 1/4]] = [[m:4 2/4]] = <b>[[m:4 1/2]]</b> kg.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 4</b> (ค 1.1 ป.4/13–14, adding and subtracting fractions and mixed numbers, and word problems, where one denominator is a multiple of the other). Question 8 is a stretch: it uses the "sum and difference" idea.<br><b>Watch for:</b> writing [[m:3 1/6]] − [[m:1 2/3]] as [[m:2 1/2]] by taking the smaller part from the larger part.<br><b>Try together:</b> when you shop, add two weights on the labels, such as [[m:1 1/2]] kg and [[f:3/4]] kg, before the scale does.',
};
export default { L5, L6 };
