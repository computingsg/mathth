"""Independent check of the six "Maths in Thai life" pages (p1L5, p2L6, p3L5, L3, p5L4, p6L5).
Works every answer out from the numbers in the question (brute force where possible), then compares it with
the answer stored on the page. Usage: python3 tools/verify/life.py   (needs node to read the pages)"""
import calendar, itertools, json, os, subprocess
from datetime import date
from fractions import Fraction as F

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
JS = """import { TOPICS } from './js/content/index.js';
const out = {};
for (const id of ['p1L5', 'p2L6', 'p3L5', 'L3', 'p5L4', 'p6L5']) out[id] = Object.fromEntries(TOPICS[id].practice.map(q =>
  [q.id, q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.type === 'compare' ? q.pairs.map(p => p[2]) : q.options[q.answer]]));
console.log(JSON.stringify(out));"""
PAGE = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', JS], cwd=ROOT))
bad = 0

def check(tid, qid, want):
    global bad
    got = PAGE[tid][qid]
    if got != want:
        bad += 1
        print(f'MISMATCH {tid}/{qid}: page has {got!r}, worked out {want!r}')

def sign(a, b): return '<' if a < b else '>' if a > b else '='
def th(n): return ''.join(chr(0x0E50 + int(d)) for d in str(n))
def num(s): return int(s)  # Python reads Thai digits as decimal digits

# p1L5 Thai numerals
check('p1L5', 'a', th(5)); check('p1L5', 'b', str(num('๓๘')))
check('p1L5', 'c', [sign(num(a), num(b)) for a, b in [('๔๗', '๗๔'), ('๙๐', '๘๙'), ('๖๖', '66')]])
check('p1L5', 'd', [num('๒๕') + num('๑๓')]); check('p1L5', 'e', th(range(10, 51, 10)[3]))
check('p1L5', 'f', ', '.join(sorted(['๓๑', '๑๓', '๓๐'], key=num)))
check('p1L5', 'g', [len([n for n in range(1, 100) if num('๘') <= n <= num('๑๒')])])
two = [num(''.join(p)) for p in itertools.permutations('๔๖')]
check('p1L5', 'h', [max(two) - min(two)])

# p2L6 khit
G = 100; KG = 1000
check('p2L6', 'a', [7]); check('p2L6', 'b', [4 * G]); check('p2L6', 'c', [(KG + 2 * G) // G])
check('p2L6', 'd', [sign(6 * G, 500), sign(KG, 10 * G), sign(9 * G, KG)])
check('p2L6', 'e', [12 * 3]); check('p2L6', 'f', list(divmod(8 + 5, KG // G))); check('p2L6', 'g', [(KG + 5 * G - 7 * G) // G])
a, b = 9 * KG // G, 80
check('p2L6', 'h', f'Stall {"A" if a < b else "B"}, by ฿{abs(a - b)}')

# p3L5 B.E. = C.E. + 543
be = lambda ce: ce + 543
ce = lambda y: next(c for c in range(1941, 2200) if be(c) == y)
check('p3L5', 'a', [be(2015)]); check('p3L5', 'b', [ce(2572)]); check('p3L5', 'c', [abs(be(2020) - 2560)])
check('p3L5', 'd', [be(2026) - 2499]); check('p3L5', 'e', str(ce(2570))); check('p3L5', 'f', f'{ce(2564) - ce(2560)} years')
check('p3L5', 'g', [600 - 543, be(1985)])
leap = [y for y in (2568, 2570, 2571, 2572) if calendar.isleap(ce(y))]
assert len(leap) == 1 and (date(ce(leap[0]), 12, 31) - date(ce(leap[0]), 1, 1)).days == 365
assert all(calendar.isleap(y) == (y % 4 == 0) for y in range(1941, 2100))
check('p3L5', 'h', f'B.E. {leap[0]}')

# L3 land units, all in square metres
WAH2 = 2 * 2; NGAN = 100 * WAH2; RAI = 4 * NGAN
assert RAI == 40 * 40 == 80 * 20 == 1600
def rn(m2): r, rest = divmod(m2, RAI); assert rest % NGAN == 0; return [r, rest // NGAN]
check('L3', 'a', [3 * RAI // NGAN]); check('L3', 'b', [50 * WAH2])
one = [f'{l} m by {w} m' for l, w in [(100, 10), (50, 30), (80, 20), (60, 40)] if l * w == RAI]
assert len(one) == 1; check('L3', 'c', one[0])
check('L3', 'd', rn(60 * 40)); check('L3', 'e', rn(3 * RAI + 5 * NGAN)); check('L3', 'f', [(RAI - NGAN - 50 * WAH2) // WAH2])
check('L3', 'g', [120 * 40 // RAI * 450])
length = [l for l in range(1, 1000) if l * 32 == 2 * RAI]
check('L3', 'h', [length[0], 2 * (length[0] + 32)])

# p5L4 rainfall: published monthly normals (mm), rounded here
raw = [24.2, 19.4, 53.6, 92.7, 215.4, 209.9, 182.9, 212.0, 343.6, 304.0, 46.5, 13.5]
R = [int(v + .5) for v in raw]
M = 'January February March April May June July August September October November December'.split()
stored = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import { RAIN } from './js/content/p5/life.js'; console.log(JSON.stringify(RAIN))"], cwd=ROOT))
if stored != R: bad += 1; print('MISMATCH rainfall data', stored, R)
r = dict(zip(M, R))
check('p5L4', 'a', [r['September'] - r['August']]); check('p5L4', 'b', [sum(v > 200 for v in R)])
check('p5L4', 'c', [r['December'] + r['January'] + r['February']])
i = max(range(11), key=lambda k: R[k] - R[k + 1]); check('p5L4', 'd', f'{M[i]} to {M[i + 1]}')
check('p5L4', 'e', [10 * r['September']]); check('p5L4', 'g', [20 * r['May'] // 200])
assert sum(R) == 1719
share = F(r['September'] + r['October'], sum(R))
best = min([F(1, 6), F(3, 8), F(3, 4)], key=lambda f: abs(f - share)); check('p5L4', 'h', f'About [[f:{best.numerator}/{best.denominator}]]')

# p6L5 krathongs: reported counts
N = {'natural': 337637, 'bread': 50984, 'foam': 16286}; tot = sum(N.values()); assert tot == 404907
pct = {k: round(100 * v / tot) for k, v in N.items()}; assert pct == {'natural': 83, 'bread': 13, 'foam': 4}
T = 400000
check('p6L5', 'a', [100 - 75 - 18]); check('p6L5', 'b', [T * pct['natural'] // 100]); check('p6L5', 'c', [T * (pct['bread'] - pct['foam']) // 100])
check('p6L5', 'd', [int(40 * F(360 - 90 - 72, 360))]); check('p6L5', 'e', [30 * 4 // 5, 30 // 5])
assert F(10, 100) * 2000 < F(4, 100) * 10000; check('p6L5', 'f', 'The bigger town')
drop = 100 * (28000 - 16000) / 28000; check('p6L5', 'g', f'About {round(drop)}%')
check('p6L5', 'h', [int(600 * F(15, 100) * F(1, 3))])

print('life pages: 6 pages, 48 questions,', 'all answers match' if not bad else f'{bad} problems')
raise SystemExit(1 if bad else 0)
