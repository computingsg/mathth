// Progress kept on this device (localStorage, falls back to memory).
// Each country site has its own key: they all sit on one origin (computing.sg), so a shared key mixes their stars.
const KEY = 'thctmath:v1';
const OLD_KEY = 'sgctmath:v1'; // shared with the Singapore and other sites until December 2026
let mem = {};
// One-time carry-over, so nobody loses stars. The old record is only read: the other sites still use it.
try {
  if (localStorage.getItem(KEY) === null) {
    const old = localStorage.getItem(OLD_KEY);
    if (old) localStorage.setItem(KEY, old);
  }
} catch { /* private mode etc. */ }
function load() {
  try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : {}; } catch { return mem; }
}
function save(d) {
  mem = d;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* private mode etc. */ }
}
// record: { status: 'first'|'later'|'shown', tries }
export function getQ(topicId, qid) { return (load()[topicId] || {})[qid]; }
export function setQ(topicId, qid, rec) {
  const d = load(); d[topicId] = d[topicId] || {}; d[topicId][qid] = rec; save(d);
}
// Every marked question on a page: the follow-ups under each type card, then the topic practice.
// Proof questions are self-checked and carry no stars.
export const scoredQs = topic => [...(topic.types || []).flatMap(x => x.practice || []), ...(topic.practice || [])].filter(q => q.type !== 'proof');
export function topicScore(topic) {
  const recs = load()[topic.id] || {};
  const qs = scoredQs(topic);
  let pts = 0, done = 0;
  for (const q of qs) {
    const r = recs[q.id]; if (!r) continue;
    done++;
    pts += r.status === 'first' ? 1 : r.status === 'later' ? 0.6 : 0;
  }
  const pct = qs.length ? pts / qs.length : 0;
  const stars = !done ? 0 : pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;
  return { pts, done, total: qs.length, pct, stars };
}
export function resetTopic(topicId) { const d = load(); delete d[topicId]; save(d); }
export function resetAll() { save({}); }
