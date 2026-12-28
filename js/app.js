import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
import { renderQuestion } from './engine.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { t as tr, isTh, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import * as A from './art.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
const SITE = 'TH Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Prathom / ป.
const LEVELS = {
  p1: { key: 'p1', label: tr('Prathom 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Prathom 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Prathom 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Prathom 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Prathom 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Prathom 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Thai titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('TH Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Prathom 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isTh ? 'ภาษา / Language' : 'Language / ภาษา');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['th', 'ไทย', 'ภาษาไทย (Thai)', 'th']].map(([code, short, name, lang]) => {
    const on = (code === 'th') === isTh;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Thai pupils from Prathom 1 to Prathom 6, built on the Thai Basic Education Core Curriculum. Questions and stories are set in Thailand. Scene illustrations are AI-generated; Chang Noi and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Prathom 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="g-${L.key}${L === current ? ' on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  clearSectionNav();
  const no = ++routeNo;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Thai).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|นิทานคณิตศาสตร์|คณิตศาสตร์ในชีวิตจริง|วิธีคิด|สำรวจค้นคว้า): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = () => `<a class="btn alt" href="#/about">${tr('For parents & teachers')}</a>`;

// The "Maths in Thai life" pages shown on the home page; the first one gets the big picture.
const LIFE_PAGES = ['L3', 'p1L5', 'p2L6', 'p3L5', 'p5L4', 'p6L5', 'p5L5'];

// The all-levels index: pick any level and any topic to start from.
function renderIndex() {
  document.title = tr('TH Maths Thinkers · Prathom 1 to Prathom 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <div class="bleed river"><img src="img/home.webp" width="1600" height="900" alt="${tr('Fatimah, Tawan, Boonmee and Ami ride a long wooden boat down a river, with baskets of mangoes, coconuts and lotus buds, past stilt houses and sugar palms')}"></div>
  <section class="bleed start">
    <div>
      <h1>${tr('Find the maths in Thai life')}</h1>
      <p>${tr('Maths-thinking practice from <b>Prathom 1</b> to <b>Prathom 6</b>, set around Thailand and built on the Thai core curriculum. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.')}</p>
    </div>
    <form class="picker" id="picker">
      <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
      <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
      <div class="picker-act"><button class="btn" type="submit">${tr('Start here →')}</button>${btnAdults()}</div>
    </form>
  </section>
  <div class="home-head"><h2>${tr('Choose your grade')}</h2><p>${tr('Every grade has its own mudmee silk, woven in Isan from tie-dyed threads.')}</p></div>
  <nav class="silks" aria-label="${tr('Choose a grade')}">${ready.map(({ L, topics }) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<a class="silk g-${L.key}" href="${L.home}"><span class="silk-cloth"><span class="silk-name">${L.label}</span></span><span class="silk-fringe"></span>
      <span class="silk-meta"><b>${tr('{0} pages', topics.length)}</b><br>${stars}/${topics.length * 3} ★</span></a>`; }).join('')}</nav>
  <div class="home-head"><h2>${tr('Maths in Thai life')}</h2><p>${tr('Pages where the maths comes from something Thai families use, see or do.')}</p></div>
  <div class="life">${LIFE_PAGES.map(id => allTopics.find(t => t.id === id)).map(t =>
    `<a class="g-${t.level}" href="#/t/${t.id}"><img src="${TOPICS[t.id].img.src}" width="1200" height="675" alt="" loading="lazy"><b>${bareTitle(t.title)}</b><small>${LEVELS[t.level].label}</small></a>`).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: the scene for that grade; Chang Noi is drawn on top.
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Chang Noi!'], p: 'Prathom 1 is here! Chang Noi the baby elephant brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Thailand.',
    img: { src: 'img/p1/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform make triangles and squares from coloured sticks on a picnic mat in Lumphini Park, Bangkok, with the lake and city towers behind' } },
  p2: { h: ["Let's think with ", 'Chang Noi!'], p: 'Prathom 2 is here! Chang Noi the baby elephant brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Thailand.',
    img: { src: 'img/p2/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform solve a shape puzzle on a slate on the pier of a floating market, with fruit boats on the canal behind' } },
  p3: { h: ['Puzzle time with ', 'Chang Noi!'], p: 'Prathom 3 is here! Chang Noi the baby elephant brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Thailand.',
    img: { src: 'img/p3/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform measure the old brick city wall of Chiang Mai with a long tape measure beside the moat' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Chang Noi the baby elephant and friends for Prathom 4 puzzles set around Thailand: the night market, the BTS Skytrain, the temple fair and more.',
    img: { src: 'img/p4/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform solve a puzzle with shape cards at a table in a Bangkok street market, under the BTS Skytrain line' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Prathom 5 is here! Chang Noi the baby elephant is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Thailand.',
    img: { src: 'img/p5/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform mark out a rectangle with pegs and rope beside the rice fields near Khon Kaen' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Prathom 6 is here! Chang Noi the baby elephant brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Thailand.',
    img: { src: 'img/p6/hero.webp', h: 675, alt: 'Tawan, Fatimah, Boonmee and Ami in school uniform draw a circle and a triangle in the sand with a stick and string on a beach in Krabi, with limestone cliffs and long-tail boats behind' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const mascot = `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Chang Noi the baby elephant'))}</div>`;
  const art = `<div class="hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">${mascot}</div>`;
  const hero = `
  <section class="bleed hero">
    <div class="hero-text">
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      <div class="hero-act">${first ? `<a class="btn" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
</div>
    </div>
    ${art}
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="background:${u.color}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="--c:#a85200"></div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="--c:var(--river)"></div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#5a2ca0', '#0b6f9c', '#a85200', '#b82a60'][j % 4]; return `<div class="key" style="--k:${c}"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico"></div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  // links that stay in view; the last one goes to the question the pupil is working on
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key ideas'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · TH Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.independent ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--star);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Chang Noi the baby elephant'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><small>${tr("This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.")}</small></p>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Thai versions) ----------
const PISA_LINK = 'https://www.khaosodenglish.com/news/2026/09/18/thai-students-improve-in-pisa-2025-but-remain-below-oecd-average/';
const CURR_DOC = 'https://github.com/computingsg/mathth/blob/main/docs/CURRICULUM-ALIGNMENT.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathth/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>TH Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Prathom 1</b> to <b>Prathom 6</b> (Grades 1 to 6) in Thailand. It is in English, with a <b>Thai</b> version of every page: press <b>ไทย</b> at the top. Questions and stories are set in everyday Thai life, from the night market, the noodle stall and the 7-Eleven to Songkran, Loy Krathong, temple fairs, the BTS Skytrain and village life in every region. Pupils meet Chang Noi the baby elephant and four friends: Fatimah from Pattani, Tawan from Bangkok, Boonmee from Khon Kaen and Ami, an Akha girl from Chiang Rai.</p>
  <h3>Why this site</h3>
  <p>Thailand scored <b>407</b> in mathematics in PISA 2025, up 13 points on 2022, but only about <b>41%</b> of 15-year-olds reached the baseline Level 2, against about 65% across the OECD (<a href="${PISA_LINK}" rel="noopener">Khaosod English, September 2026</a>). Strong foundations are built in primary school. These pages are higher-order-thinking problem solving designed to build understanding: children reason, draw a bar model, make a guess and test it, work backwards and explain, instead of memorising steps.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Curriculum alignment</h3>
  <p>The topics are mapped to the mathematics learning area of Thailand's <b>Basic Education Core Curriculum B.E. 2551 (revised B.E. 2560)</b>, with the IPST grade-level indicators for Prathom 1 to 6: number and algebra; measurement and geometry; and statistics.</p>
  <p>Many pages are <b>enrichment</b>: they use the grade's content in non-routine problems. Some go <b>beyond the primary curriculum</b> on purpose for curious pupils, for example negative numbers and powers (Mathayom 1), recurring decimals, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Some content also sits in a different grade in Thailand (for example, money is first taught in Prathom 3). Each topic has a "Notes for parents &amp; teachers" box saying where it fits, common mistakes and a tip. The full topic-by-topic map is in <a href="${CURR_DOC}" rel="noopener">docs/CURRICULUM-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, in English or in Thai, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres. Ordinary digits (0 to 9) are easiest, and Thai digits work too.</p>
  <h3>Credits and licence</h3>
  <p>TH Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition. Its Primary 1 to 6 pages were localised for Thailand and translated into Thai. Each level's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Chang Noi and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_TH = `
  <h1>สำหรับผู้ปกครองและครู</h1>
  <p><b>TH Maths Thinkers</b> เป็นแบบฝึกการคิดทางคณิตศาสตร์แบบโต้ตอบได้ ใช้ฟรี สำหรับนักเรียนชั้น <b>ป.1</b> ถึง <b>ป.6</b> ในประเทศไทย เว็บไซต์เป็นภาษาอังกฤษ และมี<b>ฉบับภาษาไทย</b>ทุกหน้า กดปุ่ม <b>ไทย</b> หรือ <b>EN</b> ที่ด้านบนเพื่อสลับภาษา โจทย์และเรื่องราวมาจากชีวิตประจำวันของคนไทย ตั้งแต่ตลาดนัดกลางคืน ร้านก๋วยเตี๋ยว และร้านสะดวกซื้อ ไปจนถึงสงกรานต์ ลอยกระทง งานวัด รถไฟฟ้าบีทีเอส และชีวิตในหมู่บ้านทุกภาค นักเรียนจะได้พบกับช้างน้อย ลูกช้างไทย และเพื่อนอีกสี่คน คือ ฟาตีมะห์จากปัตตานี ตะวันจากกรุงเทพฯ บุญมีจากขอนแก่น และอามี่ เด็กหญิงชาวอาข่าจากเชียงราย</p>
  <h3>ทำไมจึงมีเว็บไซต์นี้</h3>
  <p>ประเทศไทยได้คะแนนคณิตศาสตร์ <b>407</b> คะแนนใน PISA 2025 เพิ่มขึ้น 13 คะแนนจากปี 2022 แต่นักเรียนอายุ 15 ปีเพียงประมาณ <b>ร้อยละ 41</b> ที่ถึงระดับ 2 ซึ่งเป็นระดับพื้นฐาน เทียบกับประมาณร้อยละ 65 ในกลุ่มประเทศ OECD (<a href="${PISA_LINK}" rel="noopener">Khaosod English, กันยายน 2026</a>) พื้นฐานที่แข็งแรงเริ่มสร้างได้ตั้งแต่ชั้นประถม หน้าต่าง ๆ ในเว็บไซต์นี้เป็นการแก้โจทย์ปัญหาที่ฝึกการคิดขั้นสูง เพื่อสร้างความเข้าใจอย่างแท้จริง เด็ก ๆ จะได้ให้เหตุผล วาดแผนภาพบาร์ ลองเดาแล้วตรวจสอบ คิดย้อนกลับ และอธิบายความคิดของตนเอง แทนการท่องจำขั้นตอน</p>
  <h3>วิธีใช้งาน</h3>
  <ul>
    <li><b>มาสำรวจกัน</b>: ตัวอย่างสั้น ๆ ที่เปิดดูได้ทีละขั้น เพื่อให้เด็กได้คิดก่อนเห็นขั้นต่อไป</li>
    <li><b>จำไว้นะ</b>: ใจความสำคัญในไม่กี่ประโยค</li>
    <li><b>ฝึกทำ</b>: โจทย์แบ่งเป็นระดับอุ่นเครื่อง ฝึกฝน และท้าทาย ถ้าตอบผิดครั้งแรกจะได้<i>คำใบ้</i> ถ้าตอบผิดครั้งที่สองด้วยคำตอบที่ต่างจากเดิมจะเห็น<i>วิธีทำ</i> แล้วลองทำใหม่ได้ เด็ก ๆ กด "สอนวิธีทำหน่อย" ได้ทุกเมื่อ</li>
    <li><b>ดาว</b>: ได้รับในแต่ละเรื่องจากข้อที่ทำได้ (★★★ เมื่อได้ร้อยละ 90 ขึ้นไป โดยข้อที่ถูกตั้งแต่ครั้งแรกมีน้ำหนักมากที่สุด) การเปิดดูวิธีทำไม่ได้ดาว ส่วนข้อที่ทำได้หลังดูคำใบ้หรือวิธีทำจะนับแยกเป็น "มีตัวช่วย" ดาวมีไว้ให้กำลังใจ ไม่ใช่การประเมินผล ถ้าอยากรู้ว่าเด็กเข้าใจหรือไม่ ให้เด็กอธิบายคำตอบ หรือลองทำโจทย์คล้ายกันที่เปลี่ยนตัวเลข ความก้าวหน้าบันทึกไว้ในเบราว์เซอร์นี้เท่านั้น ไม่มีการส่งข้อมูลไปที่ใด และเด็กที่ใช้อุปกรณ์เดียวกันจะใช้บันทึกร่วมกัน</li>
  </ul>
  <h3>ความสอดคล้องกับหลักสูตร</h3>
  <p>เนื้อหาแต่ละเรื่องเทียบกับกลุ่มสาระการเรียนรู้คณิตศาสตร์ใน<b>หลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พุทธศักราช 2551 (ฉบับปรับปรุง พ.ศ. 2560)</b> และตัวชี้วัดชั้นปีของ สสวท. ระดับ ป.1 ถึง ป.6 ได้แก่ สาระจำนวนและพีชคณิต สาระการวัดและเรขาคณิต และสาระสถิติ</p>
  <p>หลายหน้าเป็น<b>เนื้อหาเสริม</b> ที่นำความรู้ของชั้นนั้นมาใช้กับโจทย์ที่ไม่ใช่แบบฝึกทั่วไป บางเรื่องตั้งใจให้<b>เกินหลักสูตรประถม</b>สำหรับนักเรียนที่สนใจ เช่น จำนวนลบและเลขยกกำลัง (ม.1) ทศนิยมซ้ำ ปริมาตรทรงกระบอกและกรวย การจัดเรียง หลักรังนกพิราบ และโจทย์เข็มนาฬิกา บางเนื้อหาอยู่คนละชั้นกับหลักสูตรไทย (เช่น เรื่องเงินเริ่มเรียนใน ป.3) ทุกเรื่องมีกล่อง "บันทึกสำหรับผู้ปกครองและครู" ที่บอกว่าเนื้อหาอยู่ตรงไหนของหลักสูตร ข้อผิดพลาดที่พบบ่อย และเคล็ดลับ ตารางเทียบรายเรื่องทั้งหมดอยู่ใน <a href="${CURR_DOC}" rel="noopener">docs/CURRICULUM-ALIGNMENT.md</a></p>
  <h3>การพิมพ์คำตอบ</h3>
  <p>ช่องคำตอบรับจำนวนนับ ทศนิยม (<code>0.625</code>) เศษส่วน (<code>7/4</code>) จำนวนคละ (<code>1 3/4</code>) และจำนวนลบ (<code>-5</code>) จำนวนนับให้พิมพ์ด้วยตัวเลขเท่านั้น คือ <code>20000</code> ไม่ใช่ <code>20,000</code>, <code>20.000</code> หรือ <code>20 000</code> ส่วนทศนิยมใช้จุดหรือจุลภาคก็ได้ (<code>0.5</code> หรือ <code>0,5</code>) เศษส่วนต้องเป็น<b>เศษส่วนอย่างต่ำ</b> ถ้าพิมพ์เศษส่วนที่มีค่าเท่ากันแต่ยังไม่ทอนเป็นอย่างต่ำ เช่น <code>10/24</code> ระบบจะเตือนเบา ๆ ให้ทอนก่อน ไม่ต้องพิมพ์หน่วยก็ได้ แต่ถ้าพิมพ์หน่วย จะเป็นภาษาไทยหรือภาษาอังกฤษก็ได้ ต้องเป็นหน่วยที่โจทย์ถาม เช่น <code>80 กก.</code> ใช้ตอบความยาวเป็นเซนติเมตรไม่ได้ พิมพ์ด้วยเลขอารบิก (0 ถึง 9) จะสะดวกที่สุด แต่ใช้เลขไทยก็ได้</p>
  <h3>ที่มาและสัญญาอนุญาต</h3>
  <p>TH Maths Thinkers ดัดแปลงจาก <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> ของ ComputingSG ซึ่งเป็นเว็บไซต์ของสิงคโปร์สำหรับชั้นประถม 1 ถึงมัธยม 1 ผ่านฉบับมาเลเซีย หน้าประถม 1 ถึง 6 ได้รับการปรับให้เข้ากับบริบทไทยและแปลเป็นภาษาไทย ลำดับเรื่องในแต่ละชั้นอิงตามสารบัญของหนังสือฝึกการคิดทางคณิตศาสตร์เล่มหนึ่ง โดยไม่ได้คัดลอกข้อความหรือภาพจากหนังสือเหล่านั้น <b>ภาพประกอบฉากสร้างด้วย AI</b> ส่วนช้างน้อยและแผนภาพคณิตศาสตร์ทั้งหมดเขียนด้วยโค้ด SVG และวาดให้ตรงกับตัวเลขในโจทย์ทุกข้อ เนื้อหาและภาพประกอบเผยแพร่ภายใต้สัญญาอนุญาต <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a> ส่วนโค้ดใช้สัญญาอนุญาต MIT</p>
  <p class="note">พบข้อผิดพลาดหรือมีข้อเสนอแนะ? บอกเราได้ที่<a href="${ISSUES}" rel="noopener">หน้าโครงการบน GitHub</a></p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · TH Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isTh ? 'th' : 'en'}">${isTh ? ABOUT_TH : ABOUT_EN}</div>`;
}

route();
