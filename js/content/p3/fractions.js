// P3 · Adding and Subtracting Fractions: same denominator, sum up to 1 (ค 1.1 ป.3/10–11). Original content.
import { L, fbars, GREEN, GOLD, RED, BLUE } from '../fracs.js';

const tray = (...parts) => fbars([{ den: 8, parts }], { label: L('A tray of dessert cut into 8 equal pieces', 'ขนมหนึ่งถาดตัดเป็น 8 ชิ้นเท่ากัน') });
const field = (...parts) => fbars([{ den: 9, parts }], { label: L('A field with 9 equal strips', 'นาที่แบ่งเป็น 9 แถบเท่ากัน') });
const bar = (den, ...parts) => fbars([{ den, parts }], { label: L('A bar cut into equal parts', 'แถบที่แบ่งเป็นส่วนเท่า ๆ กัน') });

const L7 = {
  id: 'p3L7',
  title: 'Same-Size Pieces: Add and Subtract',
  intro: 'When fractions have the <b>same denominator</b>, their pieces are the same size. So you can just <b>count the pieces</b>: add them or take them away.',
  skills: ['Add fractions', 'Subtract fractions', 'Subtract from 1 whole'],
  img: { src: 'img/p3/l7-banner.webp', alt: 'A Thai dessert stall with trays of colourful steamed sweets on banana leaves.' },
  art: () => tray([3, GREEN], [2, GOLD]),
  explore: {
    title: 'Sharing a Tray of Khanom Chan',
    setup: 'Khanom chan is a steamed dessert made in thin layers. Fatimah\'s mother cuts one tray into <b>8 equal pieces</b>. Fatimah takes [[f:3/8]] of the tray for her family, and Boonmee takes [[f:2/8]] for his.',
    img: { src: 'img/p3/l7-explore.webp', alt: 'In a home kitchen, Fatimah and Boonmee look at a tray of green layered dessert that is not cut yet.' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'How much did we take together? 3 + 2 = 5 and 8 + 8 = 16. Is it [[f:5/16]]?' },
      { who: 'leo', mood: 'teach', text: 'Look at the tray. It still has <b>8</b> pieces, not 16! The denominator tells you the <b>size</b> of each piece, and the size did not change.', art: () => tray([3, GREEN]) },
      { who: 'aisyah', text: 'So I only count the pieces: 3 eighths + 2 eighths = 5 eighths. [[f:3/8]] + [[f:2/8]] = [[f:5/8]].', art: () => tray([3, GREEN], [2, GOLD]) },
      { who: 'arjun', text: 'What is left? The whole tray is [[f:8/8]]. [[f:8/8]] − [[f:5/8]] = [[f:3/8]].', art: () => tray([5, GOLD, true], [3, GREEN]) },
      { who: 'leo', mood: 'happy', text: 'Yes! Check by adding back: [[f:5/8]] + [[f:3/8]] = [[f:8/8]] = 1 whole tray.' },
    ],
  },
  keys: [
    { title: 'Add', text: 'Add the top numbers. Keep the bottom number: [[f:2/7]] + [[f:3/7]] = [[f:5/7]].' },
    { title: 'Subtract', text: 'Subtract the top numbers. Keep the bottom number: [[f:5/7]] − [[f:3/7]] = [[f:2/7]].' },
    { title: '1 whole', text: 'Write 1 with the denominator you need: 1 = [[f:7/7]] = [[f:10/10]].' },
    { title: 'Never add the bottoms', text: 'The bottom number is the size of the pieces. It stays the same.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add the green part and the yellow part. [[f:2/7]] + [[f:3/7]] = ?', art: bar(7, [2, GREEN], [3, GOLD]), template: '{f:0,1}', blanks: [{ answer: 5, label: 'numerator' }, { answer: 7, label: 'denominator' }],
      hint: 'Count the coloured pieces. How many pieces make the whole bar?', solution: ['2 sevenths + 3 sevenths = 5 sevenths.', 'The answer is <b>[[f:5/7]]</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The crossed pieces are taken away. [[f:8/9]] − [[f:4/9]] = ?', art: bar(9, [4, GREEN], [4, RED, true]), template: '{f:0,1}', blanks: [{ answer: 4, label: 'numerator' }, { answer: 9, label: 'denominator' }],
      hint: 'How many green pieces are not crossed?', solution: ['8 ninths − 4 ninths = 4 ninths.', 'The answer is <b>[[f:4/9]]</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Tawan writes [[f:1/5]] + [[f:2/5]] = [[f:3/10]]. What is wrong?', options: ['Nothing is wrong', 'Tawan added the denominators. The answer is [[f:3/5]]', 'Tawan should multiply. The answer is [[f:2/5]]'], answer: 1,
      hint: 'Did the size of the pieces change?', solution: ['The pieces are fifths before and after.', '1 fifth + 2 fifths = 3 fifths, so the answer is <b>[[f:3/5]]</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '1 − [[f:3/10]] = ?', template: '{f:0,1}', blanks: [{ answer: 7, label: 'numerator' }, { answer: 10, label: 'denominator' }],
      hint: 'Write 1 as tenths.', solution: ['1 = [[f:10/10]].', '[[f:10/10]] − [[f:3/10]] = <b>[[f:7/10]]</b>.'] },
    { id: 'e', level: 2, type: 'compare', prompt: 'Work out each side. Then choose &lt;, = or &gt;.', pairs: [['[[f:2/11]] + [[f:5/11]]', '[[f:8/11]]', '<'], ['[[f:7/9]] − [[f:2/9]]', '[[f:5/9]]', '='], ['1 − [[f:1/6]]', '[[f:4/6]]', '>']],
      hint: 'Find the left side first. The denominators are the same, so compare the tops.', solution: ['[[f:7/11]] &lt; [[f:8/11]].', '[[f:5/9]] = [[f:5/9]].', '[[f:5/6]] &gt; [[f:4/6]].'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What number goes in the box?<br>[[f:4/13]] + [[f:▢/13]] = [[f:11/13]]', template: '{0}', blanks: [{ answer: 7 }],
      hint: '4 and how many more make 11?', solution: ['11 − 4 = <b>7</b>.', 'Check: [[f:4/13]] + [[f:7/13]] = [[f:11/13]].'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '[[f:3/11]] + [[f:6/11]] − [[f:4/11]] = ?', template: '{f:0,1}', blanks: [{ answer: 5, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'Work from left to right.', solution: ['[[f:3/11]] + [[f:6/11]] = [[f:9/11]].', '[[f:9/11]] − [[f:4/11]] = <b>[[f:5/11]]</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two fractions have the denominator 9. Their <b>sum</b> is [[f:7/9]]. Their <b>difference</b> is [[f:3/9]]. What is the <b>bigger</b> fraction?', template: '{f:0,1}', blanks: [{ answer: 5, label: 'numerator' }, { answer: 9, label: 'denominator' }],
      hint: 'Which two numbers add up to 7 and are 3 apart?', solution: ['Look for two numbers with sum 7 and difference 3: they are 5 and 2.', 'The bigger fraction is <b>[[f:5/9]]</b>. Check: [[f:5/9]] + [[f:2/9]] = [[f:7/9]].'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 3</b> (ค 1.1 ป.3/10, adding and subtracting fractions with the same denominator, with a sum of no more than 1). The answers here never need simplifying, because that comes later.<br><b>Watch for:</b> adding the denominators, as in [[f:1/5]] + [[f:2/5]] = [[f:3/10]].<br><b>Try together:</b> cut a sandwich or a roti into 8 equal pieces. Say each step aloud: "3 eighths and 2 eighths make 5 eighths."',
};

const L8 = {
  id: 'p3L8',
  title: 'Fraction Stories: How Much Is Left?',
  intro: 'Fractions tell stories: how much of a field is planted, how much water is used, how much of a trip is left. <b>Draw a bar</b>, then decide whether to add or subtract.',
  skills: ['Draw a bar for a story', 'Choose + or −', 'Solve in two steps'],
  img: { src: 'img/p3/l8-banner.webp', alt: 'Farmers in wide straw hats plant rice seedlings in flooded fields below green hills.' },
  art: () => field([4, GREEN], [3, GOLD]),
  explore: {
    title: 'Planting Day in Chiang Rai',
    setup: 'Ami\'s family helps a neighbour plant rice. The field has <b>9 equal strips</b>. They plant [[f:4/9]] of the field in the morning and [[f:3/9]] in the afternoon. How much is left for tomorrow?',
    img: { src: 'img/p3/l8-explore.webp', alt: 'Ami stands at the edge of a rice field holding a bunch of green seedlings beside a smiling farmer.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'I will draw one long bar for the whole field and cut it into 9 equal strips.', art: () => field() },
      { who: 'chloe', text: 'Green is the morning and yellow is the afternoon.', art: () => field([4, GREEN], [3, GOLD]) },
      { who: 'leo', mood: 'teach', text: '<b>Together</b> means add: [[f:4/9]] + [[f:3/9]] = [[f:7/9]] of the field is planted.' },
      { who: 'chloe', text: '<b>Left</b> means subtract from the whole: [[f:9/9]] − [[f:7/9]] = [[f:2/9]].' },
      { who: 'leo', mood: 'happy', text: 'Does it make sense? Two white strips are left on your bar. Your drawing and your answer agree!' },
    ],
  },
  keys: [
    { title: 'The whole is 1', text: 'A full jar, a whole field or a whole trip is 1.' },
    { title: 'Altogether', text: 'Joining parts of the same whole? Add.' },
    { title: 'Left, or how much more', text: 'Taking away or comparing? Subtract.' },
    { title: 'Check with a bar', text: 'The coloured pieces and the white pieces must fill the bar.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fatimah\'s mother uses [[f:3/8]] of a bag of flour for roti and [[f:2/8]] of the bag for a cake. What fraction of the bag does she use <b>altogether</b>?', art: bar(8, [3, GREEN], [2, GOLD]), template: '{f:0,1} of the bag', blanks: [{ answer: 5, label: 'numerator' }, { answer: 8, label: 'denominator' }],
      hint: 'Altogether means add.', solution: ['[[f:3/8]] + [[f:2/8]] = <b>[[f:5/8]]</b> of the bag.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A big water jar behind Boonmee\'s house is [[f:9/10]] full. The family uses [[f:2/10]] of a jar. How full is the jar now?', art: bar(10, [7, BLUE], [2, BLUE, true]), template: '{f:0,1} full', blanks: [{ answer: 7, label: 'numerator' }, { answer: 10, label: 'denominator' }],
      hint: 'Using water means taking away.', solution: ['[[f:9/10]] − [[f:2/10]] = <b>[[f:7/10]]</b> full.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Ami has <b>1 metre</b> of ribbon. She uses [[f:4/7]] metre to decorate a krathong. How much ribbon is left?', template: '{f:0,1} metre', blanks: [{ answer: 3, label: 'numerator' }, { answer: 7, label: 'denominator' }],
      hint: '1 metre is 7 sevenths of a metre.', solution: ['1 = [[f:7/7]].', '[[f:7/7]] − [[f:4/7]] = <b>[[f:3/7]]</b> metre.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tawan goes across Bangkok to see Grandma. The boat covers [[f:4/11]] of the trip and the bus covers [[f:5/11]]. Tawan <b>walks the rest</b>. What fraction of the trip does Tawan walk?', art: bar(11, [4, BLUE], [5, GOLD]), template: '{f:0,1} of the trip', blanks: [{ answer: 2, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'Add the boat and the bus first. The whole trip is 1.', solution: ['[[f:4/11]] + [[f:5/11]] = [[f:9/11]].', '[[f:11/11]] − [[f:9/11]] = <b>[[f:2/11]]</b> of the trip.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Two friends paint paper umbrellas of the same size. Ami has painted [[f:8/15]] of hers. Boonmee has painted [[f:4/15]] of his. How much <b>more</b> of an umbrella has Ami painted?', template: '{f:0,1} of an umbrella', blanks: [{ answer: 4, label: 'numerator' }, { answer: 15, label: 'denominator' }],
      hint: 'How much more means find the difference.', solution: ['[[f:8/15]] − [[f:4/15]] = <b>[[f:4/15]]</b> of an umbrella.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which story matches [[f:5/7]] − [[f:2/7]]?', options: ['A jug is [[f:5/7]] full. We pour in [[f:2/7]] of a jug more. How full is it?', 'A jug is [[f:5/7]] full. We drink [[f:2/7]] of a jug. How full is it now?', 'We drink [[f:5/7]] of a full jug, and then [[f:2/7]] of a jug. How much did we drink?'], answer: 1,
      hint: 'In which story does something get smaller from [[f:5/7]]?', solution: ['In the first and third stories we join two amounts, so we add.', 'In the <b>second</b> story we start with [[f:5/7]] and take [[f:2/7]] away.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A stall has a tray of <b>24</b> coconut sweets. It sells [[f:3/8]] of the tray in the morning and [[f:2/8]] in the afternoon. How many sweets are <b>left</b>?', art: bar(8, [3, GREEN], [2, GOLD]), template: '{0} sweets', blanks: [{ answer: 9 }],
      hint: 'Find the fraction left. Then share 24 sweets among 8 equal parts.', solution: ['Sold: [[f:3/8]] + [[f:2/8]] = [[f:5/8]]. Left: [[f:3/8]].', 'One eighth of 24 is 24 ÷ 8 = 3 sweets.', 'Three eighths is 3 × 3 = <b>9</b> sweets.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Boonmee\'s family cooks [[f:2/9]] of a sack of sticky rice on Friday. On Saturday they cook [[f:1/9]] of a sack <b>more than on Friday</b>. The sack was full at the start. What fraction is left?', template: '{f:0,1} of the sack', blanks: [{ answer: 4, label: 'numerator' }, { answer: 9, label: 'denominator' }],
      hint: 'First find how much they cook on Saturday.', solution: ['Saturday: [[f:2/9]] + [[f:1/9]] = [[f:3/9]].', 'Both days: [[f:2/9]] + [[f:3/9]] = [[f:5/9]].', 'Left: [[f:9/9]] − [[f:5/9]] = <b>[[f:4/9]]</b> of the sack.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 3</b> (ค 1.1 ป.3/11, word problems with adding and subtracting fractions). Question 7 also uses a fraction of a quantity (ป.3/3). Questions 4, 7 and 8 need two or three steps.<br><b>Watch for:</b> stopping after the first step, or not seeing that "the whole" is 1.<br><b>Try together:</b> when you cook, say what fraction of the bag or bottle you used, and ask what fraction is left.',
};
export default { p3L7: L7, p3L8: L8 };
