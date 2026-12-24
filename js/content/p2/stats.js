// P2 · Data and Charts: pictographs where one picture stands for 2, 5 or 10 (ค 3.1 ป.2/1). Original content; made-up data.
import { L, picto } from '../charts.js';

export const DATA = { lotus: { key: 10, n: [4, 7, 9] }, books: { key: 5, n: [3, 5, 6, 4] }, lunch: { boxes: 30, n: [6, 4] } };
const lotus = (upto = 3) => picto(L(['Friday', 'Saturday', 'Sunday'], ['วันศุกร์', 'วันเสาร์', 'วันอาทิตย์']).map((n, i) => [n, i < upto ? DATA.lotus.n[i] : 0]), { icon: 'lotus', data: upto === 3, key: L('10 lotus flowers', 'ดอกบัว 10 ดอก'), label: L('Pictograph of lotus flowers sold', 'แผนภูมิรูปภาพจำนวนดอกบัวที่ขายได้') });
const books = picto(L(['Ami', 'Boonmee', 'Fatimah', 'Tawan'], ['อามี่', 'บุญมี', 'ฟาตีมะห์', 'ตะวัน']).map((n, i) => [n, DATA.books.n[i]]), { icon: 'book', key: L('5 books', 'หนังสือ 5 เล่ม'), label: L('Pictograph of books read', 'แผนภูมิรูปภาพจำนวนหนังสือที่อ่าน') });
const lunch = picto(L(['Sticky rice', 'Chicken'], ['ข้าวเหนียว', 'ไก่ย่าง']).map((n, i) => [n, DATA.lunch.n[i]]), { icon: 'box', key: L('? boxes', '? กล่อง'), label: L('Pictograph of food boxes, key hidden', 'แผนภูมิรูปภาพจำนวนกล่องอาหาร ไม่บอกค่าของรูป') });

const L7 = {
  id: 'p2L7',
  title: 'Pictographs: One Picture, Many Things',
  intro: 'Drawing 90 flowers takes a long time! In a pictograph, one picture can stand for <b>2, 5 or 10</b> things. The <b>key</b> tells you how many. Always read the key first.',
  skills: ['Use the key', 'Multiply to read a row', 'Choose a good key'],
  img: { src: 'img/p2/l7-banner.webp', alt: 'Sellers in straw hats paddle boats full of lotus flowers and fruit along a floating market canal.' },
  art: () => lotus(),
  explore: {
    title: 'Lotus at the Floating Market',
    setup: 'Grandma Nid sells lotus flowers at a floating market. She sold <b>40</b> on Friday, <b>70</b> on Saturday and <b>90</b> on Sunday. Ami and Boonmee want to draw a pictograph for her.',
    img: { src: 'img/p2/l7-explore.webp', alt: 'On a wooden pier, Ami helps a grandmother tie bunches of pink lotus while Boonmee holds an open notebook.' },
    steps: [
      { who: 'chloe', mood: 'think', text: '40 + 70 + 90 is 200. Must we draw 200 flowers?' },
      { who: 'leo', mood: 'teach', text: 'No! Let <b>1 picture stand for 10</b> flowers. Write that in the key.' },
      { who: 'arjun', text: 'Friday is 40. 40 ÷ 10 = 4, so I draw <b>4</b> pictures.', art: () => lotus(1) },
      { who: 'chloe', mood: 'happy', text: 'Saturday needs 7 pictures and Sunday needs 9. Only 20 pictures in all!', art: () => lotus() },
      { who: 'leo', mood: 'happy', text: 'To <b>draw</b>, divide by the key. To <b>read</b>, multiply by the key: 9 × 10 = 90.' },
    ],
  },
  keys: [
    { title: 'Key first', text: 'The key says how many one picture stands for.' },
    { title: 'To read', text: 'Number of pictures × key. 7 pictures × 10 = 70.' },
    { title: 'To draw', text: 'Amount ÷ key. 40 ÷ 10 = 4 pictures.' },
    { title: 'How many more?', text: 'Count the extra pictures, then multiply by the key.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many lotus flowers did Grandma Nid sell on <b>Saturday</b>?', art: lotus(), template: '{0} flowers', blanks: [{ answer: 70 }],
      hint: 'Each picture stands for 10.', solution: ['There are 7 pictures.', '7 × 10 = <b>70</b> flowers.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many <b>more</b> flowers did she sell on Sunday than on Friday?', art: lotus(), template: '{0} more', blanks: [{ answer: 50 }],
      hint: 'How many extra pictures does Sunday have?', solution: ['Sunday has 9 − 4 = 5 more pictures.', '5 × 10 = <b>50</b> more flowers.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Look at the new key. Who read <b>25 books</b>?', art: books, options: ['Ami', 'Boonmee', 'Fatimah', 'Tawan'], answer: 1,
      hint: 'How many fives make 25?', solution: ['25 ÷ 5 = 5, so look for 5 pictures.', 'That is <b>Boonmee</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many books did the <b>four</b> friends read altogether?', art: books, template: '{0} books', blanks: [{ answer: 90 }],
      hint: 'Count all the pictures first.', solution: ['3 + 5 + 6 + 4 = 18 pictures.', '18 × 5 = <b>90</b> books.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tawan\'s class makes <b>45</b> krathongs. In a pictograph, 1 picture stands for <b>5</b> krathongs. How many pictures must he draw?', template: '{0} pictures', blanks: [{ answer: 9 }],
      hint: 'To draw, divide by the key.', solution: ['45 ÷ 5 = <b>9</b> pictures.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Fatimah wants to show <b>40</b> pupils. Which key needs the <b>fewest</b> pictures?', options: ['1 picture = 2 pupils', '1 picture = 5 pupils', '1 picture = 10 pupils'], answer: 2,
      hint: 'Work out 40 ÷ 2, 40 ÷ 5 and 40 ÷ 10.', solution: ['The keys need 20, 8 and 4 pictures.', 'The fewest is 4, with <b>1 picture = 10 pupils</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Oh no, the key is smudged! The shop sold <b>30</b> boxes of sticky rice. How many boxes of <b>chicken</b> did it sell?', art: lunch, template: '{0} boxes', blanks: [{ answer: 20 }],
      hint: 'Use the sticky rice row to find the key.', solution: ['6 pictures show 30 boxes, so 1 picture = 30 ÷ 6 = 5 boxes.', 'Chicken: 4 × 5 = <b>20</b> boxes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Ami reads <b>15 more</b> books. How many <b>more pictures</b> go in her row, and how many books has she read in all?', art: books, template: '{0} more pictures, {1} books in all', blanks: [{ answer: 3 }, { answer: 30 }],
      hint: 'One picture stands for 5 books.', solution: ['15 ÷ 5 = <b>3</b> more pictures.', 'Ami now has 3 + 3 = 6 pictures: 6 × 5 = <b>30</b> books.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 2</b>, Statistics (ค 3.1 ป.2/1, pictographs where one picture stands for 2, 5 or 10 units). It also practises the 2, 5 and 10 times tables. The data is made up.<br><b>Watch for:</b> counting the pictures and forgetting the key.<br><b>Try together:</b> count something at home, such as spoons or shoes, and draw it with 1 picture = 2.',
};
export default { p2L7: L7 };
