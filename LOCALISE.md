# Localising TH Maths Thinkers (from the Malaysian edition)

This repo started as a copy of `computingsg/mathmy` (the Malaysian edition of `computingsg/mathsg`, Singapore). We are
turning the Year 1 to 6 content into a **Thai** site for **Prathom 1 to 6** (ป.1–ป.6): English first, with a Thai
(ภาษาไทย) toggle. Read `AUTHORING.md` for how a topic object is built. This file says what to change and how to translate.

Why: Thailand scored 407 in PISA 2025 mathematics (up 13 points), but only about 41% of 15-year-olds reached the baseline
Level 2 (OECD about 65%). These pages are higher-order-thinking problem solving set in Thai life.

## 1. The cast (already changed in `js/art.js`, keep the `who:` keys)
| key | name (Thai) | who they are |
|---|---|---|
| `leo` | **Chang Noi** (ช้างน้อย) | the mascot, a baby Thai elephant with a pha khao ma scarf (was Rimau the tiger). Replace "Rimau" with "Chang Noi"; "the tiger cub" → "the baby elephant". Tiger jokes (stripes, roar, claws) → elephant ones (trunk, big ears, loves bananas and sugar cane). |
| `aisyah` | **Fatimah** (ฟาตีมะห์) | Thai Muslim girl from Pattani, wears a hijab (was Aisyah). She never eats pork; give her halal food. |
| `weiming` | **Tawan** (ตะวัน) | Thai-Chinese boy from Bangkok (was Wei Ming) |
| `arjun` | **Boonmee** (บุญมี) | boy from Khon Kaen, Isan (was Arjun) |
| `chloe` | **Ami** (อามี่) | Akha girl from Chiang Rai (was Dayang) |
Possessives: Fatimah's, Tawan's, Boonmee's, Ami's, Chang Noi's.

## 2. Localise the English (edit the unit `.js` files in place)
Do **not** change any answer, option order, question id or the maths unless the money rule below says so. Change only
words and settings. If a change would need a different number, leave the number and pick a setting where it is realistic.

- **Money:** `RM12.50` → `฿12.50` (no space), in answer templates too (`'RM{0}'` → `'฿{0}'`). "ringgit" → "baht",
  `50 sen` → `50 satang`. Thai coins: 25 and 50 satang, ฿1, ฿2, ฿5, ฿10; notes: ฿20, ฿50, ฿100, ฿500, ฿1,000.
  Typical prices: bottle of water ฿10, iced Thai tea ฿25 to ฿40, bowl of noodles ฿50, mango sticky rice ฿60 to ฿100,
  exercise book ฿10 to ฿20, BTS ride ฿17 to ฿62, school lunch ฿20 to ฿30, a bicycle ฿3,000.
  **Default: keep every number** and choose an item whose Thai price is believable (RM2.50 kopi → ฿2.50 is not a drink:
  make it a sweet, an eraser or a bag of peanuts). Many amounts already work (฿5, ฿20, ฿50, ฿100).
  **Rescaling** (×10 or another clean factor) is allowed only when no believable item exists, and only if you then fix
  every dependent number in that question: prompt, answer, hints, solution steps, SVG art, explorer settings, and the
  matching `tools/verify/` script. `node tests.mjs` and the verify script must still pass. List every rescaled question
  (topic id, question id, old → new answer) in your report. Never rescale a question whose maths depends on the exact
  numbers (e.g. a coin-combination puzzle using 5, 10, 20, 50 sen: switch it to 25/50 satang and ฿1/฿2/฿5/฿10 only if the
  answer survives, which you must check by brute force; otherwise keep the numbers and call them "tokens" or "points").
- **Levels and school:** Year 4 → Prathom 4 (in Thai ป.4). Form 1 / secondary → Mathayom 1 (ม.1) / secondary school.
  "Cikgu Rahman" → "Khru Somsak" style (Khru = teacher). Thai school: two semesters (May to September, November to
  March), white shirt and navy shorts or skirt, Scouts (ลูกเสือ) on scout day, morning assembly at 8 a.m., the school
  co-op shop, colour sports day (กีฬาสี) with cheering stands and a parade, Children's Day (second Saturday of January),
  Wai Khru (teachers' day ceremony). Malaysian exams → "the end of Prathom 6". KPM → the Ministry of Education (OBEC).
- **Names:** a mix of regions and peoples. Central Thai nicknames are normal for children (Ploy, Nam, Fah, Mint, Beam,
  Ton, Pond, Bank, Pim, Kaew), adults with titles (Khru Malee, Khun Somchai, Lung Chai "Uncle Chai", Pa Noi "Auntie Noi",
  Yai "Grandma", Ta "Grandpa"). Northern (Kham, Saengdao, Bua), Isan (Khamphun, Sombat, Dao), Southern and Malay Muslim
  (Abdulloh, Nurhayati, Ismail, Rosnani, Ayesha), Thai-Chinese (Ah Ma, Hia Kiat, Jae Lek, Mr Tan), hill peoples (Akha:
  Apae; Karen: Naw Paw, Saw Ler; Hmong: Mai Yer, Tou; Lahu: Na Pu), Mon (Mi Chan), Khmer-speaking Surin (Sokha), the
  Moken sea people (Hook). Replace Malaysian names (Aiman, Mei Ling, Kavitha, Jalong, Mr Rajan…) with these. A few Indian
  Thai names (Raj, Priya) are fine in Bangkok settings.
- **Places:** Malaysia → Thailand (or a city/province). Use all regions: Bangkok (Chatuchak market, Yaowarat, Lumphini
  Park, the Chao Phraya river ferry), Chiang Mai, Chiang Rai, Nan, Mae Hong Son, Lampang, Sukhothai, Phitsanulok, Khon
  Kaen, Udon Thani, Ubon Ratchathani, Nakhon Ratchasima (Korat), Surin, Ayutthaya, Kanchanaburi, Hua Hin, Pattaya,
  Rayong, Chanthaburi, Phuket, Krabi, Surat Thani, Ko Samui, Nakhon Si Thammarat, Hat Yai, Songkhla, Pattani, Yala,
  Satun. Housing: taman/flat → housing estate (moo baan), townhouse, condo, shophouse, a wooden house on stilts in the
  village. Flat numbers "B-05-12" → "Room 512, Building B" (keep the digits). LRT/MRT → BTS Skytrain or MRT (Bangkok
  has both), Airport Rail Link, the train (SRT), songthaew, tuk-tuk, motorbike taxi, long-tail boat, VIP bus.
  Touch 'n Go → Rabbit card. KLIA → Suvarnabhumi Airport. Petronas Towers/KLCC → a tall tower in Bangkok (e.g.
  MahaNakhon). Zoo Negara → Khao Kheow Open Zoo / Chiang Mai Zoo. Petrosains → the National Science Museum. Langkawi /
  Redang → Ko Samui, Ko Chang, Phuket. Penang Hill / Cameron Highlands → Doi Inthanon / Doi Suthep / Khao Yai.
  Kampung → village (ban). Sabah/Sarawak → the North, Isan, the South.
- **Food:** roti canai → roti (Thai sweet roti, or southern roti with curry); mamak stall → noodle shop / street stall;
  kopitiam → a coffee shop (old-style kopi shop exists in Thailand too); pasar malam → night market; kedai runcit →
  mom-and-pop shop (ร้านโชห่วย) or 7-Eleven; tamu → fresh market / floating market. Thai food: pad thai, som tam,
  sticky rice, mango sticky rice, khao man kai, moo ping (pork: not for Fatimah), boat noodles, khao soi (north), larb
  (Isan), roti and teh (south), satay, tom yum, khanom krok, luk chup, bua loi, patongko and soy milk, iced Thai tea,
  coconut ice cream, fruit (durian, mangosteen, rambutan, longan, pomelo, mango). Kuih → khanom (Thai sweets).
- **Festivals and events:** Hari Merdeka → colour sports day or Children's Day; Hari Raya → also fine for Fatimah's
  family (Eid, Hari Raya in the South); Chinese New Year (Yaowarat); Deepavali → keep for a Bangkok Indian family or
  swap; Gawai/Kaamatan → **Songkran** (13 to 15 April, water and pouring water on elders' hands), **Loy Krathong**
  (November, floating krathongs), Yi Peng lanterns (Chiang Mai), the Rocket Festival (Isan), the Surin elephant
  festival, the Ubon candle festival, Phuket's vegetarian festival, temple fairs (งานวัด) with games and food stalls.
  Duit raya / ang pau → red envelopes at Chinese New Year; Songkran gifts for elders.
- **Values (light touch, never preachy):** kindness and generosity (nam jai), consideration (kreng jai), respecting and
  thanking elders and teachers (wai), saving in a piggy bank (กระปุกออมสิน), sharing, helping the community, caring for
  rivers and forests. Malaysian values (muhibbah, gotong-royong, Rukun Negara) → Thai equivalents (helping each other,
  community clean-up day).
- **Respect (important):** no king, queen or royal family, no royal ceremonies, palaces or royal birthdays (avoid
  Mother's Day 12 Aug and Father's Day 5 Dec as settings). No Buddha images, monks or alms-giving as objects to count or
  in jokes; temples may appear as places (a temple fair, a school trip to Wat Arun). Islam: Fatimah wears a hijab, eats
  halal; no pork for Muslim characters. No politics. No elephant riding or shows; elephants in a sanctuary are fine.
- **Weather:** hot season (March to May), rainy season (June to October), cool season (November to February, cold
  mornings in the north). No snow.
- **Time:** English keeps "8:30 a.m." or 24-hour "14:30"; Thai text writes "08.30 น." / "14.30 น." (number warnings
  from this are fine).
- **Adult notes (`adult`):** replace KSSR references with the Thai curriculum using `docs/curriculum/TH-INDICATORS.md`.
  Say e.g. "Thai curriculum: Prathom 4, Number and Algebra (ค 1.1 ป.4/13, adding fractions)" or "Enrichment: beyond the
  Prathom 4 indicators" or "Beyond primary: integers are Mathayom 1". Flag grade shifts (money starts in ป.3, decimals
  in ป.4, percentages in ป.5, ratio in ป.6, circle area is core ป.6). Keep the common-mistakes and tip parts. KBAT →
  "higher-order thinking". Malay words in brackets (model bar, membuat andaian, bekerja ke belakang, sarang merpati…) →
  remove or give the Thai term (แผนภาพบาร์ / บาร์โมเดล, การสมมติ, การคิดย้อนกลับ, หลักรังนกพิราบ).
- **Images:** each `img` has `alt` text describing an AI picture. Update the alt to the new names/places when the picture
  still fits (a girl, a classroom, a block of flats, a market). **Delete the whole `img` property** (the SVG `art`
  fallback then shows) when the picture shows something only Malaysia or Singapore has (Malaysian/SG flag, Petronas,
  Merdeka, Malay signage, ketupat as the centrepiece) or a tiger/lion mascot. If unsure, look at it:
  `convert img/p4/x.webp /tmp/x.png` then view the PNG. Don't delete for flats, markets, food courts or a girl in a
  hijab: those all exist in Thailand.
- **SVG text** inside drawings: change Malaysian words only (e.g. "RM" → "฿", "sen" → "satang", Malay labels).

## 3. Translate to Thai (a JSON file, not the JS)
After your English edits, for each of your unit files run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<name>.en.json`
and write `i18n/th/<level>-<unitfile>.json` (e.g. `i18n/th/p1-unit1.json`; Prathom 4 files are `i18n/th/p4-unit4b.json`)
with **the same keys** and the Thai text as values. Translate every key. Then check it with
`node tools/i18n/build.mjs --check i18n/th/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line.
Read the NUMBERS DIFFER lines too: a number should differ only if it was written in words on one side, or for Thai time
style (08.30 น.).

Rules:
- Standard Thai as in IPST (สสวท.) textbooks, warm and simple for children. Drop pronouns where Thai naturally does;
  when you need one for the pupil use "เธอ" (the UI uses เธอ). Polite but not stiff; no ครับ/ค่ะ in questions, but
  characters may use them in dialogue (Fatimah ค่ะ, Tawan ครับ).
- **Digits stay Arabic** (0–9), never Thai digits. Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`,
  `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML tag and attribute, digits, ฿ amounts, symbols
  (+ − × ÷ = < >). Units: Thai abbreviations in prose (ซม., มม., ม., กม., กก., ก., ล., มล., ชม., นาที, วินาที,
  ตร.ซม., ลบ.ซม., กม./ชม.); keep the English unit if it sits right next to an answer box and the English has it.
  Money in Thai: "12.50 บาท" (not "12 บาท 50 สตางค์", which changes the numbers).
- Names in Thai script: ช้างน้อย, ฟาตีมะห์, ตะวัน, บุญมี, อามี่; transliterate the others (พลอย, น้ำ, ครูมาลี, ลุงชัย…).
  Places in Thai (เชียงใหม่, ขอนแก่น, หาดใหญ่…).
- Maths terms (สสวท.): หลักหน่วย หลักสิบ หลักร้อย หลักพัน, ค่าประจำหลัก, จำนวนคู่ จำนวนคี่, ผลบวก ผลต่าง ผลคูณ ผลหาร,
  เศษ (remainder), เศษส่วน ตัวเศษ ตัวส่วน เศษเกิน จำนวนคละ เศษส่วนอย่างต่ำ เศษส่วนที่เท่ากัน, ทศนิยม ทศนิยมซ้ำ, ร้อยละ,
  ตัวประกอบ พหุคูณ จำนวนเฉพาะ ตัวประกอบเฉพาะ ห.ร.ม. ค.ร.น., ความยาวรอบรูป พื้นที่ ปริมาตร ความจุ, มุม มุมฉาก องศา,
  รูปสี่เหลี่ยมจัตุรัส รูปสี่เหลี่ยมผืนผ้า รูปสามเหลี่ยม วงกลม รัศมี เส้นผ่านศูนย์กลาง ความยาวเส้นรอบวง,
  ทรงสี่เหลี่ยมมุมฉาก ลูกบาศก์ ทรงกระบอก กรวย พีระมิด ทรงกลม ปริซึม รูปคลี่, ค่าเฉลี่ย อัตราส่วน สัดส่วน,
  แผนภูมิรูปภาพ แผนภูมิแท่ง แผนภูมิรูปวงกลม กราฟเส้น ตาราง, แบบรูป, ค่าประมาณ การปัดเศษ, บัญญัติไตรยางศ์,
  แผนภาพบาร์ (bar model), การคิดย้อนกลับ, การสมมติ, การเดาและตรวจสอบ, แผนภาพเวนน์, หลักรังนกพิราบ, กรณีที่แย่ที่สุด,
  จำนวนลบ, เลขยกกำลัง, สมการ, อสมการ, ความเร็ว.
- Topics that teach English words (e.g. reading numbers in words, "and" in 170) should teach the **Thai** number words in
  the Thai version (สิบเอ็ด, ยี่สิบ, หนึ่งร้อยเจ็ดสิบ), as the Malay edition did with Malay.
- Story titles and topic titles: short and child-friendly. The site shell and catalog are translated elsewhere.
- Keep each string the same kind of thing: a hint stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the English answer. If its answer is an English word
  (not a symbol or letter), add the Thai word to the JS answer as an array, e.g. `answer: ['even', 'คู่', 'จำนวนคู่']`.
  Remove Malay alternatives such as 'genap'.

## Words inside drawings
The content files draw pictures with `art()` functions, so their labels are not part of `i18n/th/*.json`. They are in
`js/i18n/th/labels.json` (edit it by hand, there is no build step): the English label with every number written as `#`,
then the Thai with the same number of `#`, for example `"Tap A: # h": "ก๊อก A: # ชม."`. Keep labels short, because
the drawing was laid out for the English. `node tools/i18n/test.mjs` lists any label that has no entry.

## 4. Check, then report
- `node tests.mjs` must print `0 problems` for your files (another helper may be mid-edit in other files; ignore theirs).
- Run your level's verify scripts (e.g. `for f in tools/verify/p1/*.py; do python3 $f | tail -1; done`; Prathom 4 files
  are `tools/verify/unit4b.py` etc.).
- `grep -niE "malaysia|kssr|kbat|\bRM ?[0-9]|ringgit|\bsen\b|rimau|tiger|aisyah|wei ming|arjun|dayang|mamak|kampung|pasar|merdeka|raya|lrt|touch 'n go|kuih|tahun|tingkatan|cikgu" <your files>`
  should only show things you kept on purpose (e.g. Hari Raya in the South).
- Write `docs/curriculum/<level>-<unitfile>.md`: one table row per topic:
  `| topic id | English title | Thai indicator(s) and grade (or "Enrichment") | fit: Core / Partly / Enrichment / Beyond primary | note |`
  Note anything taught in a different grade in Thailand, or not in the Thai primary curriculum at all.
- Do not edit `catalog.js`, `app.js`, `engine.js`, `art.js`, `i18n.js`, `css`, other people's files, and do not run git.
