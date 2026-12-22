// Language: English (default) or Thai (ภาษาไทย).
//  - The choice is kept in localStorage ('mmt-lang'); ?lang=th or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Thai version of a UI string in Thai mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/th/catalog.json (English → Thai), applied once at startup.
//  - Topic content: js/i18n/th/<level>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, BM]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'mmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'th' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'th' ? 'th' : 'en';
}
export const LANG = detect();
export const isTh = LANG === 'th';
if (browser) document.documentElement.lang = isTh ? 'th' : 'en';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isTh && TH[s] !== undefined ? TH[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Chang Noi the baby elephant'];
export function artLabel(html) {
  if (!isTh) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${TH[s]}"`).split(`<title>${s}</title>`).join(`<title>${TH[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isTh) return;
  let d;
  try { const r = await fetch('i18n/th/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadLevel = level => (files[level] ||= fetch(`js/i18n/th/${level}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isTh || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Thai into one topic object (once). Resolves quietly to English if the file is missing.
export async function translateTopic(id, topic, level) {
  if (!isTh || !topic || done.has(id)) return;
  let map = {};
  try { map = (await loadLevel(level)) || {}; } catch { map = {}; }
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  done.add(id);
}

// ---------- the Thai dictionary for the site shell ----------
export const TH = {
  // top bar, footer, levels
  'Skip to content': 'ข้ามไปยังเนื้อหา',
  'TH Maths Thinkers home': 'หน้าแรก TH Maths Thinkers',
  'Home': 'หน้าแรก',
  'My Stars': 'ดาวของฉัน',
  'For Adults': 'สำหรับผู้ใหญ่',
  'Language': 'ภาษา',
  'Prathom 1 to 6': 'ป.1 ถึง ป.6',
  'Prathom 1': 'ป.1', 'Prathom 2': 'ป.2', 'Prathom 3': 'ป.3', 'Prathom 4': 'ป.4', 'Prathom 5': 'ป.5', 'Prathom 6': 'ป.6',
  'Prathom 1 to Prathom 6': 'ป.1 ถึง ป.6',
  'Free maths-thinking practice for Thai pupils from Prathom 1 to Prathom 6, built on the Thai Basic Education Core Curriculum. Questions and stories are set in Thailand. Scene illustrations are AI-generated; Chang Noi and all maths diagrams are hand-drawn SVG.':
    'แบบฝึกการคิดทางคณิตศาสตร์ฟรีสำหรับนักเรียนไทยตั้งแต่ ป.1 ถึง ป.6 ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน โจทย์และเรื่องราวเกิดขึ้นในประเทศไทย ภาพประกอบฉากสร้างด้วย AI ส่วนช้างน้อยและแผนภาพคณิตศาสตร์ทั้งหมดวาดด้วย SVG',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'ดัดแปลงจาก {0} โดย ComputingSG · ความก้าวหน้าบันทึกไว้ในอุปกรณ์นี้เท่านั้น',
  'Choose a grade': 'เลือกชั้น',
  'All grades': 'ทุกชั้น',
  'Loading…': 'กำลังโหลด…',
  // lists
  'Coming soon': 'เร็ว ๆ นี้',
  '{0} of 3 stars': '{0} จาก 3 ดาว',
  'Unit {0}': 'หน่วยที่ {0}',
  'Part {0}': 'ตอนที่ {0}',
  'Topic {0}': 'เรื่องที่ {0}',
  'Topic {0}: {1}': 'เรื่องที่ {0}: {1}',
  'Maths in Life': 'คณิตศาสตร์ในชีวิตจริง',
  'Maths Story': 'นิทานคณิตศาสตร์',
  'Method': 'วิธีคิด',
  'Investigation': 'สำรวจค้นคว้า',
  'Challenge': 'ท้าทาย',
  // all-levels index
  'TH Maths Thinkers · Prathom 1 to Prathom 6': 'TH Maths Thinkers · ป.1 ถึง ป.6',
  'Maths in Thai life': 'คณิตศาสตร์ในชีวิตไทย',
  'Find the maths in Thai life': 'ค้นหาคณิตศาสตร์ในชีวิตไทย',
  'Choose your grade': 'เลือกชั้นของหนู',
  'Every grade has its own mudmee silk, woven in Isan from tie-dyed threads.': 'แต่ละชั้นมีผ้าไหมมัดหมี่ลายของตัวเอง ทอในภาคอีสานจากเส้นไหมที่มัดย้อมก่อนทอ',
  'Pages where the maths comes from something Thai families use, see or do.': 'บทเรียนที่คณิตศาสตร์มาจากสิ่งที่ครอบครัวไทยใช้ เห็น หรือทำ',
  'Fatimah, Tawan, Boonmee and Ami ride a long wooden boat down a river, with baskets of mangoes, coconuts and lotus buds, past stilt houses and sugar palms': 'ฟาตีมะห์ ตะวัน บุญมี และอามี่นั่งเรือไม้ลำยาวล่องแม่น้ำ มีตะกร้ามะม่วง มะพร้าว และดอกบัวตูม ผ่านบ้านใต้ถุนสูงและต้นตาล',
  'Maths-thinking practice from <b>Prathom 1</b> to <b>Prathom 6</b>, set around Thailand and built on the Thai core curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.':
    'แบบฝึกการคิดทางคณิตศาสตร์ตั้งแต่ <b>ป.1</b> ถึง <b>ป.6</b> เรื่องราวในประเทศไทย ตามหลักสูตรแกนกลางฯ เลือกชั้นใดก็ได้ แล้วไปที่เรื่องไหนก็ได้ทันที ไม่จำเป็นต้องเริ่มจากเรื่องที่ 1',
  'Grade': 'ชั้น',
  'Topic': 'เรื่อง',
  'Start here →': 'เริ่มตรงนี้ →',
  'For parents & teachers': 'สำหรับผู้ปกครองและครู',
  '{0} pages': '{0} หน้า',
  'Open': 'เปิด',
  // level homes
  'Start with Topic {0} →': 'เริ่มที่เรื่องที่ {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'ตรวจคำตอบได้ทันที มีคำใบ้ และดูวิธีทำทีละขั้นได้',
  'Chang Noi the baby elephant': 'ช้างน้อย ลูกช้างไทย',
  "Hello, I'm ": 'สวัสดี ฉันชื่อ',
  'Chang Noi!': 'ช้างน้อย!',
  "Let's think with ": 'มาคิดไปด้วยกันกับ',
  'Puzzle time with ': 'ได้เวลาไขปริศนากับ',
  'Think like a ': 'คิดแบบ',
  'maths detective!': 'นักสืบคณิตศาสตร์!',
  'Level up your ': 'อัปเลเวล',
  'maths thinking!': 'การคิดทางคณิตศาสตร์!',
  'Ready for the ': 'พร้อมรับ',
  'big leagues?': 'ความท้าทายใหญ่หรือยัง?',
  'Prathom 1 is here! Chang Noi the baby elephant brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Thailand.':
    'ป.1 มาแล้ว! ช้างน้อยพาไปพบกับหลักสิบและหลักหน่วย ตาชั่งและการแข่งขัน รูปร่างและแบบรูป ปริศนาการนับ และอีกมากมาย ทั้งหมดเกิดขึ้นในประเทศไทย',
  'Prathom 2 is here! Chang Noi the baby elephant brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Thailand.':
    'ป.2 มาแล้ว! ช้างน้อยพาไปพบกับจำนวนคี่และจำนวนคู่ จัตุรัสกล ปริศนาลูกบาศก์ โจทย์ปลูกต้นไม้ แผนภาพบาร์ และอีกมากมาย ทั้งหมดเกิดขึ้นในประเทศไทย',
  'Prathom 3 is here! Chang Noi the baby elephant brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Thailand.':
    'ป.3 มาแล้ว! ช้างน้อยพาไปพบกับวิธีบวกและคูณอย่างฉลาด รูปตัวเลขมหัศจรรย์ การวิ่งไล่ตามกัน เคล็ดลับการนับ และอีกมากมาย ทั้งหมดเกิดขึ้นในประเทศไทย',
  'Join Chang Noi the baby elephant and friends for Prathom 4 puzzles set around Thailand: the night market, the BTS Skytrain, the temple fair and more.':
    'มาไขปริศนา ป.4 กับช้างน้อยและเพื่อน ๆ ทั่วประเทศไทย ทั้งตลาดนัดกลางคืน รถไฟฟ้าบีทีเอส งานวัด และอีกมากมาย',
  'Prathom 5 is here! Chang Noi the baby elephant is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Thailand.':
    'ป.5 มาแล้ว! ช้างน้อยกลับมาพร้อมปริศนาใหม่เรื่องตัวประกอบ พื้นที่ การเดินทาง การนับอย่างฉลาด และอีกมากมาย ทั้งหมดเกิดขึ้นในประเทศไทย',
  'Prathom 6 is here! Chang Noi the baby elephant brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Thailand.':
    'ป.6 มาแล้ว! ช้างน้อยพาไปพบกับจำนวนที่น้อยกว่าศูนย์ ทางลัดเรื่องวงกลม การจัดเรียง เข็มนาฬิกา โจทย์การทำงานร่วมกัน และอีกมากมาย ทั้งหมดเกิดขึ้นในประเทศไทย',
  'Tawan, Fatimah, Boonmee and Ami in school uniform make triangles and squares from coloured sticks on a picnic mat in Lumphini Park, Bangkok, with the lake and city towers behind':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ช่วยกันต่อรูปสามเหลี่ยมและรูปสี่เหลี่ยมจากไม้สีบนเสื่อปิกนิกในสวนลุมพินี กรุงเทพฯ ข้างหลังเป็นทะเลสาบและตึกสูงของเมือง',
  'Tawan, Fatimah, Boonmee and Ami in school uniform solve a shape puzzle on a slate on the pier of a floating market, with fruit boats on the canal behind':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ช่วยกันแก้ปริศนารูปทรงบนกระดานชนวนที่ท่าน้ำของตลาดน้ำ ข้างหลังมีเรือขายผลไม้ในคลอง',
  'Tawan, Fatimah, Boonmee and Ami in school uniform measure the old brick city wall of Chiang Mai with a long tape measure beside the moat':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ใช้สายวัดยาววัดกำแพงเมืองอิฐเก่าของเชียงใหม่ริมคูเมือง',
  'Tawan, Fatimah, Boonmee and Ami in school uniform solve a puzzle with shape cards at a table in a Bangkok street market, under the BTS Skytrain line':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ช่วยกันแก้ปริศนาด้วยบัตรรูปทรงที่โต๊ะในตลาดริมถนนกรุงเทพฯ ใต้รางรถไฟฟ้าบีทีเอส',
  'Tawan, Fatimah, Boonmee and Ami in school uniform mark out a rectangle with pegs and rope beside the rice fields near Khon Kaen':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ใช้หมุดกับเชือกกำหนดรูปสี่เหลี่ยมผืนผ้าข้างทุ่งนาใกล้ขอนแก่น',
  'Tawan, Fatimah, Boonmee and Ami in school uniform draw a circle and a triangle in the sand with a stick and string on a beach in Krabi, with limestone cliffs and long-tail boats behind':
    'ตะวัน ฟาตีมะห์ บุญมี และอามี่ในชุดนักเรียน ใช้ไม้กับเชือกวาดวงกลมและรูปสามเหลี่ยมบนผืนทรายที่ชายหาดกระบี่ ข้างหลังเป็นหน้าผาหินปูนและเรือหางยาว',
  // topic page
  "That page isn't ready yet": 'หน้านั้นยังไม่พร้อม',
  'Back to all grades': 'กลับไปหน้ารวมทุกชั้น',
  "Let's Explore": 'มาสำรวจกัน',
  'Remember': 'จำไว้นะ',
  'Practise': 'ฝึกทำ',
  'Next step ▶': 'ขั้นต่อไป ▶',
  'Show all': 'แสดงทั้งหมด',
  'Step {0} of {1}': 'ขั้นที่ {0} จาก {1}',
  'All done ✓': 'ครบแล้ว ✓',
  'Notes for parents & teachers': 'บันทึกสำหรับผู้ปกครองและครู',
  'Back to all topics': 'กลับไปหน้ารวมทุกเรื่อง',
  '{0} of {1} questions done': 'ทำแล้ว {0} จาก {1} ข้อ',
  'Get it right on your first try to earn the most stars. ★★★ = 90% or more.':
    'ตอบถูกตั้งแต่ครั้งแรกเพื่อได้ดาวมากที่สุด ★★★ = ร้อยละ 90 ขึ้นไป',
  'Start again': 'เริ่มใหม่',
  'Clear your answers for this topic?': 'ลบคำตอบของเรื่องนี้ใช่ไหม?',
  // progress page
  'My Stars · TH Maths Thinkers': 'ดาวของฉัน · TH Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'ตอนนี้เธอสะสมดาวได้ {0} ดวงแล้ว สู้ต่อไปนะ!',
  'You have collected {0} stars so far. Keep going!': 'ตอนนี้เธอสะสมดาวได้ {0} ดวงแล้ว สู้ต่อไปนะ!',
  'Done': 'ทำแล้ว',
  'Stars': 'ดาว',
  'Clear all my progress': 'ลบความก้าวหน้าทั้งหมดของฉัน',
  'Clear ALL progress on this device?': 'ลบความก้าวหน้า "ทั้งหมด" ในอุปกรณ์นี้ใช่ไหม?',
  // about page title
  'For Parents & Teachers · TH Maths Thinkers': 'สำหรับผู้ปกครองและครู · TH Maths Thinkers',
  // engine.js: questions
  'Difficulty {0} of 3': 'ระดับความยาก {0} จาก 3',
  'answer {0}': 'คำตอบที่ {0}',
  '<b>Choose all</b> that are correct.': '<b>เลือกทุกข้อ</b>ที่ถูกต้อง',
  'is less than': 'น้อยกว่า',
  'is equal to': 'เท่ากับ',
  'is greater than': 'มากกว่า',
  'Write your working or proof here': 'เขียนวิธีคิดหรือการพิสูจน์ของเธอที่นี่',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'เขียนเหตุผลของเธอที่นี่ก่อน แล้วจึงเปิดดูคำตอบตัวอย่าง และติ๊กสิ่งที่เธอเขียนครบแล้ว',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'ถ้ามีคำตอบมากกว่าหนึ่ง ให้พิมพ์ทั้งหมด เช่น <code>3 or -5</code>',
  'Type a pair like <code>(2, -1)</code>.': 'พิมพ์เป็นคู่ เช่น <code>(2, -1)</code>',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'พิมพ์อสมการ เช่น <code>m &lt; 2</code> หรือ <code>-1 &lt;= x &lt; 3</code> (ใช้ &lt;= แทน ≤)',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'พิมพ์นิพจน์ เช่น <code>3x - 4</code> หรือ <code>a^2 + 2ab</code>',
  'Reveal model answer': 'เปิดดูคำตอบตัวอย่าง',
  'Check my answer': 'ตรวจคำตอบ',
  'Show me how': 'สอนวิธีทำหน่อย',
  '↻ Try it again': '↻ ลองอีกครั้ง',
  'Finish first!': 'ทำให้ครบก่อนนะ!',
  'Pick an answer, then press <b>Check</b>.': 'เลือกคำตอบ แล้วกด <b>ตรวจคำตอบ</b>',
  'Fill in every answer first.': 'เติมคำตอบให้ครบทุกช่องก่อนนะ',
  'Nearly there!': 'เกือบแล้ว!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'เศษส่วนของเธอมีค่าถูกต้อง แต่ยังไม่เป็น<b>เศษส่วนอย่างต่ำ</b> ให้หารทั้งตัวเศษและตัวส่วนด้วยตัวประกอบร่วม แล้วตรวจอีกครั้ง',
  '<b>Hint:</b> {0}': '<b>คำใบ้:</b> {0}',
  'Read the question again carefully.': 'อ่านโจทย์อีกครั้งอย่างตั้งใจนะ',
  'Model answer': 'คำตอบตัวอย่าง',
  '<b>Check your own answer:</b>': '<b>ตรวจคำตอบของตัวเอง:</b>',
  'Hide solution': 'ซ่อนวิธีทำ',
  'Show solution': 'แสดงวิธีทำ',
  "Let's look at it together": 'มาดูไปด้วยกันนะ',
  "Here's how to do it": 'ทำแบบนี้นะ',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'อ่านขั้นตอน แล้วกด <b>ลองอีกครั้ง</b> เพื่อทำใหม่',
  'Worked solution': 'วิธีทำ',
  'Self-check': 'ตรวจเอง',
  'Not tried': 'ยังไม่ได้ทำ',
  '✓ Self-checked': '✓ ตรวจเองแล้ว',
  '✓ First try!': '✓ ถูกตั้งแต่ครั้งแรก!',
  '✓ Solved': '✓ ทำได้แล้ว',
  'Solution seen': 'ดูวิธีทำแล้ว',
  // engine.js: thinking-skill labels
  'Spot the error': 'หาจุดผิด',
  'Explain your thinking': 'อธิบายวิธีคิด',
  'Compare methods': 'เปรียบเทียบวิธี',
  'Read the data': 'อ่านข้อมูล',
  'Work it out together': 'ช่วยกันคิด',
  'Around the world': 'รอบโลก',
  'Invent your own': 'แต่งโจทย์เอง',
  'Does it make sense?': 'สมเหตุสมผลไหม?',
  // explorer.js
  'Explore': 'สำรวจ',
  'Play with it': 'ลองเล่นดู',
  'Both {0}': 'ทั้งคู่ {0}',
  'School': 'โรงเรียน',
  'Graph': 'กราฟ',
  'Track': 'เส้นทาง',
  'Progress bar': 'แถบความก้าวหน้า',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isTh
  ? ['เก่งมาก!', 'ถูกต้องเป๊ะ!', 'คิดได้ยอดเยี่ยม!', 'เก่งจัง! ถูกแล้ว!', 'สุดยอด!', 'ถูกต้อง ทำได้ดีมาก!', 'เยี่ยมไปเลย! ตอบถูก!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Keng mak! You got it!', 'Brilliant!', 'Correct, great work!', 'Sut yot! Correct!'];
export const TRY = isTh
  ? ['ยังไม่ถูกนะ…', 'เกือบแล้ว! ลองอีกครั้งนะ', 'อืม ลองตรวจดูอีกที', 'พยายามได้ดี! ลองดูคำใบ้นะ']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
