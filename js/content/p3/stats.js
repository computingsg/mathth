// P3 · Data and Charts: making pictographs (ค 3.1 ป.3/1) and one-way tables (ค 3.1 ป.3/2). Original content; made-up data.
import { L, picto, tally, table } from '../charts.js';

export const DATA = { road: [40, 25, 15, 10], stall: [[120, 5], [45, 8], [35, 12]], clubs: { total: 118, known: [32, 45, 17] }, loans: { key: 10, n: [4.5, 3, 5.5, 6] } };
const V = L(['Motorcycles', 'Cars', 'Songthaews', 'Bicycles'], ['จักรยานยนต์', 'รถยนต์', 'รถสองแถว', 'จักรยาน']);
const marks = () => tally(V.map((n, i) => [n, DATA.road[i]]), { label: L('Tally marks for vehicles', 'รอยขีดนับจำนวนรถ') });
const road = table([L('Vehicle', 'ชนิดของรถ'), L('Number', 'จำนวน (คัน)')], V.map((n, i) => [n, DATA.road[i]]));
const roadPic = () => picto(V.map((n, i) => [n, DATA.road[i] / 5]), { icon: 'wheel', key: L('5 vehicles', 'รถ 5 คัน'), label: L('Pictograph of vehicles', 'แผนภูมิรูปภาพจำนวนรถ'), left: 116 });
const stall = table([L('Item', 'สินค้า'), L('Price each', 'ราคาชิ้นละ'), L('Number sold', 'จำนวนที่ขายได้')], L(['Basket', 'Fan', 'Soap'], ['ตะกร้า', 'พัด', 'สบู่']).map((n, i) => [n, '฿' + DATA.stall[i][0], DATA.stall[i][1]]));
const clubs = table([L('Club', 'ชมรม'), L('Pupils', 'จำนวนนักเรียน (คน)')], [...L(['Thai dance', 'Football', 'Cooking'], ['นาฏศิลป์ไทย', 'ฟุตบอล', 'ทำอาหาร']).map((n, i) => [n, DATA.clubs.known[i]]), [L('Music', 'ดนตรี'), '?'], [L('Total', 'รวม'), DATA.clubs.total]]);
const loans = picto(L(['Monday', 'Tuesday', 'Wednesday', 'Thursday'], ['วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี']).map((n, i) => [n, DATA.loans.n[i]]), { icon: 'book', key: L('10 books', 'หนังสือ 10 เล่ม'), label: L('Pictograph of library books borrowed', 'แผนภูมิรูปภาพจำนวนหนังสือที่ยืม') });

const L6 = {
  id: 'p3L6',
  title: 'From Tally Marks to Tables',
  intro: 'Data starts as a messy count. <b>Tally marks</b> help you count, a <b>table</b> keeps the numbers tidy, and a <b>pictograph</b> lets everyone see the story.',
  skills: ['Count with tally marks', 'Read a table', 'Make a pictograph'],
  img: { src: 'img/p3/l6-banner.webp', alt: 'Motorcycles, cars, bicycles and a red songthaew pass a school gate as a helper stops the traffic for pupils' },
  art: () => roadPic(),
  explore: {
    title: 'What Passes Our School?',
    setup: 'The school wants a safer crossing. Tawan and Ami sit inside the fence and count every vehicle that passes in <b>10 minutes</b>. What should they show the head teacher?',
    img: { src: 'img/p3/l6-explore.webp', alt: 'Tawan and Ami sit on a shady bench inside the school fence and note down the traffic on a clipboard' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'They come so fast! I can\'t write a new number every time.' },
      { who: 'leo', mood: 'teach', text: 'Draw one <b>tally mark</b> for each vehicle. Make every fifth mark a line across. Then count in fives.', art: marks },
      { who: 'chloe', text: 'Motorcycles have 8 bundles of 5. That is 40. I put all the totals in a <b>table</b>.', art: () => road },
      { who: 'weiming', text: 'For the poster, 1 picture can stand for <b>5</b> vehicles, because 40, 25, 15 and 10 all divide by 5.', art: roadPic },
      { who: 'leo', mood: 'happy', text: 'Now the head teacher can see at once that <b>motorcycles</b> are the most common. The data tells the story.' },
    ],
  },
  keys: [
    { title: 'Bundles of 5', text: 'Four marks and one across make 5. Count 5, 10, 15, …' },
    { title: 'Tables', text: 'Give the table headings. Read along the row to find a number.' },
    { title: 'Choose the key', text: 'Pick a key that divides all the numbers and does not need too many pictures.' },
    { title: 'Half a picture', text: 'If 1 picture is 10, half a picture is 5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many <b>more</b> motorcycles than cars passed the school?', art: road, template: '{0} more', blanks: [{ answer: 15 }],
      hint: 'Read the two rows and subtract.', solution: ['40 − 25 = <b>15</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many vehicles passed <b>altogether</b>?', art: road, template: '{0} vehicles', blanks: [{ answer: 90 }],
      hint: 'Add the whole column.', solution: ['40 + 25 + 15 + 10 = <b>90</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Boonmee counts ducks on a farm. He draws <b>7 full bundles</b> of tally marks and <b>3</b> more marks. How many ducks are there?', template: '{0} ducks', blanks: [{ answer: 38 }],
      hint: 'One full bundle is 5.', solution: ['7 × 5 = 35.', '35 + 3 = <b>38</b> ducks.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'You want a pictograph for the numbers <b>60, 90, 120 and 30</b>. Which key is best?', options: ['1 picture = 1', '1 picture = 7', '1 picture = 10', '1 picture = 100'], answer: 2,
      hint: 'The key should divide every number and keep the drawing short.', solution: ['1 needs 300 pictures. 7 and 100 do not divide the numbers exactly.', '10 needs only 6, 9, 12 and 3 pictures, so <b>1 picture = 10</b> is best.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many library books were borrowed on <b>Wednesday</b>?', art: loans, template: '{0} books', blanks: [{ answer: 55 }],
      hint: 'What does half a picture stand for?', solution: ['5 full pictures: 5 × 10 = 50. Half a picture: 5.', '50 + 5 = <b>55</b> books.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The table shows the clubs of <b>118</b> pupils. Each pupil joins one club. How many are in the <b>music</b> club?', art: clubs, template: '{0} pupils', blanks: [{ answer: 24 }],
      hint: 'Add the numbers you know. Then subtract from the total.', solution: ['32 + 45 + 17 = 94.', '118 − 94 = <b>24</b> pupils.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'A village craft stall sells baskets, fans and soap. Which item brought in the <b>most money</b>?', art: stall, options: ['Basket', 'Fan', 'Soap'], answer: 0,
      hint: 'Multiply the price by the number sold in each row.', solution: ['Basket: 120 × 5 = ฿600. Fan: 45 × 8 = ฿360. Soap: 35 × 12 = ฿420.', 'The <b>basket</b> sold the fewest, but it brought in the most money.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The library lent <b>250</b> books from Monday to <b>Friday</b>. How many pictures should be drawn for <b>Friday</b>?', art: loans, template: '{0} pictures', blanks: [{ answer: 6 }],
      hint: 'Find the total for the four days on the chart first.', solution: ['The four days have 4.5 + 3 + 5.5 + 6 = 19 pictures, which is 190 books.', 'Friday: 250 − 190 = 60 books.', '60 ÷ 10 = <b>6</b> pictures.'] },
  ],
  adult: '<b>Thai curriculum:</b> Core <b>Prathom 3</b>, Statistics (ค 3.1 ป.3/1, making and using pictographs; ค 3.1 ป.3/2, one-way tables). Question 7 links to money (ค 2.1 ป.3/1). The data is made up.<br><b>Watch for:</b> a key that does not divide the numbers, and half pictures read as 1.<br><b>Try together:</b> sit somewhere safe, away from the road, and tally what passes in 10 minutes. Then choose a key and draw your own pictograph.',
};
export default { p3L6: L6 };
