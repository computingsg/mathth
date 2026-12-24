// P1 · Data and Charts: pictographs where one picture stands for one (ค 3.1 ป.1/1). Original content; made-up class data.
import { L, picto } from '../charts.js';
import { noTable } from '../../datatable.js?v=20261224d';

export const DATA = { fruit: [8, 5, 6, 3], days: [9, 7, 4], snack: [7, 6, 5] };
const FR = L(['Mango', 'Rambutan', 'Mangosteen', 'Banana'], ['มะม่วง', 'เงาะ', 'มังคุด', 'กล้วย']);
const FI = ['mango', 'rambutan', 'mangosteen', 'banana'];
const fruit = (upto = 4) => picto(FR.map((n, i) => [n, i < upto ? DATA.fruit[i] : 0]), { icon: FI, data: upto === 4, label: L('Pictograph of favourite fruit', 'แผนภูมิรูปภาพผลไม้ที่ชอบ') });
const days = picto(L(['Sunny', 'Rainy', 'Cloudy'], ['แดดออก', 'ฝนตก', 'เมฆมาก']).map((n, i) => [n, DATA.days[i]]), { icon: ['sun', 'rain', 'cloud'], label: L('Pictograph of the weather on school days', 'แผนภูมิรูปภาพสภาพอากาศในวันเรียน') });
const snack = picto(L(['Khanom krok', 'Roti', 'Sticky rice'], ['ขนมครก', 'โรตี', 'ข้าวเหนียว']).map((n, i) => [n, i === 2 ? null : DATA.snack[i]]), { icon: 'face', left: 126, label: L('Pictograph of favourite snacks with one row missing', 'แผนภูมิรูปภาพของว่างที่ชอบ ขาดไปหนึ่งแถว') });

const L6 = {
  id: 'p1L6',
  title: 'Pictographs: Our Favourite Fruit',
  intro: 'A <b>pictograph</b> uses pictures to show how many. On this page, <b>1 picture stands for 1</b>. Count the pictures in a row to read the number.',
  skills: ['Read a pictograph', 'Compare the rows', 'Add and take away with data'],
  img: { src: 'img/p1/l6-banner.webp', alt: 'Prathom 1 pupils choose from mangoes, rambutans, mangosteens and bananas on a classroom table.' },
  art: () => fruit(),
  explore: {
    title: 'Which Fruit Wins?',
    setup: 'Every child in Fatimah\'s class picks <b>one</b> favourite fruit. How can the class see quickly which fruit wins?',
    img: { src: 'img/p1/l6-explore.webp', alt: 'Fatimah and Tawan kneel on the classroom floor beside a big blank sheet of paper and a heap of paper mangoes.' },
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Everyone is calling out at once. I keep losing count!' },
      { who: 'leo', mood: 'teach', text: 'Let each child stick <b>1 picture</b> in the row of the fruit they like. Start every row at the same line.', art: () => fruit(1) },
      { who: 'weiming', text: 'I can count along each row: 8 mangoes, 5 rambutans, 6 mangosteens and 3 bananas.', art: () => fruit() },
      { who: 'aisyah', mood: 'happy', text: 'The mango row is the longest. <b>Mango</b> wins with 8!' },
      { who: 'leo', mood: 'happy', text: 'The pictures are the same distance apart, so the longest row has the most. You can see it without counting.' },
    ],
  },
  keys: [
    { title: '1 picture = 1', text: 'Here each picture stands for one child or one day.' },
    { title: 'Read a row', text: 'Find the name, then count the pictures in its row.' },
    { title: 'Longest and shortest', text: 'The longest row has the most. The shortest row has the least.' },
    { title: 'How many more?', text: 'Take the smaller number away from the bigger number.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many children chose <b>mangosteen</b>?', art: noTable(fruit()), template: '{0} children', blanks: [{ answer: 6 }],
      hint: 'Find the mangosteen row and count its pictures.', solution: ['The mangosteen row has <b>6</b> pictures, so 6 children chose it.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which fruit did the <b>fewest</b> children choose?', art: fruit(), options: ['Mango', 'Rambutan', 'Mangosteen', 'Banana'], answer: 3,
      hint: 'Look for the shortest row.', solution: ['The banana row is the shortest. It has only 3 pictures.', 'The answer is <b>banana</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>more</b> children chose mango than banana?', art: fruit(), template: '{0} more', blanks: [{ answer: 5 }],
      hint: 'Read both rows. Then take away.', solution: ['Mango has 8 and banana has 3.', '8 − 3 = <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Each child chose one fruit. How many children are there <b>altogether</b>?', art: fruit(), template: '{0} children', blanks: [{ answer: 22 }],
      hint: 'Add all four rows.', solution: ['8 + 5 = 13, 13 + 6 = 19 and 19 + 3 = 22.', 'There are <b>22</b> children.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Two new children join the class. Both choose <b>banana</b>. Which row is now <b>as long as</b> the banana row?', art: fruit(), options: ['Mango', 'Rambutan', 'Mangosteen'], answer: 1,
      hint: 'Add 2 pictures to the banana row first.', solution: ['Banana had 3. Now it has 3 + 2 = 5.', 'Rambutan also has 5, so the answer is <b>rambutan</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Ami draws 1 picture for the weather on each school day. On how many days was it <b>not</b> rainy?', art: days, template: '{0} days', blanks: [{ answer: 13 }],
      hint: 'Which two rows are not rainy?', solution: ['Sunny has 9 and cloudy has 4.', '9 + 4 = <b>13</b> days.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>18</b> children each choose one snack. The sticky rice row is still empty. How many pictures should go in it?', art: snack, template: '{0} pictures', blanks: [{ answer: 5 }],
      hint: 'First find how many children are already on the chart.', solution: ['Khanom krok and roti: 7 + 6 = 13 children.', '18 − 13 = 5, so draw <b>5</b> pictures.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Look at the weather again. How many more <b>rainy</b> days would make the rainy row as long as the sunny row?', art: days, template: '{0} days', blanks: [{ answer: 2 }],
      hint: 'How much shorter is the rainy row?', solution: ['Sunny has 9 and rainy has 7.', '9 − 7 = <b>2</b> more days.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 1</b>, Statistics (ค 3.1 ป.1/1, using data from pictographs to solve problems when one picture stands for one unit). The class data is made up.<br><b>Watch for:</b> pictures that are spread out or start at different places. Then the longest row may not have the most.<br><b>Try together:</b> ask your family to choose a fruit. Put one bottle cap in a row for each answer and read the chart together.',
};
export default { p1L6: L6 };
