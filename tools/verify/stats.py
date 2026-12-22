"""Independent check of the six "Data and Charts" pages (p1L6, p2L7, p3L6, L4, p5L5, p6L6).
Reads the data each chart is drawn from, works every answer out again, then compares it with the answer
stored on the page. Usage: python3 tools/verify/stats.py   (needs node to read the pages)"""
import json, os, subprocess
from fractions import Fraction as F

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FILES = {'p1L6': 'p1/stats.js', 'p2L7': 'p2/stats.js', 'p3L6': 'p3/stats.js', 'L4': 'stats.js', 'p5L5': 'p5/stats.js', 'p6L6': 'p6/stats.js'}
JS = 'const out = {};\n' + ''.join(f"""{{ const m = await import('./js/content/{f}'); const t = m.default['{i}'];
  out['{i}'] = {{ data: m.DATA, q: Object.fromEntries(t.practice.map(q => [q.id, q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.options[q.answer]])) }}; }}
""" for i, f in FILES.items()) + 'console.log(JSON.stringify(out));'
PAGE = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', JS], cwd=ROOT))
bad = n = 0

def check(tid, qid, want):
    global bad, n
    n += 1
    got = PAGE[tid]['q'][qid]
    ok = got == want if isinstance(want, str) else len(got) == len(want) and all(abs(F(str(g)) - F(w)) == 0 for g, w in zip(got, want))
    if not ok:
        bad += 1
        print(f'MISMATCH {tid}/{qid}: page has {got!r}, worked out {want!r}')

def data(tid): return PAGE[tid]['data']
def top(names, vals, pick=max):
    best = pick(vals); assert vals.count(best) == 1, 'tie'
    return names[vals.index(best)]

# p1L6: one picture = 1
d = data('p1L6'); fruit = ['Mango', 'Rambutan', 'Mangosteen', 'Banana']; f = dict(zip(fruit, d['fruit'])); sun, rain, cloud = d['days']
check('p1L6', 'a', [f['Mangosteen']]); check('p1L6', 'b', top(fruit, d['fruit'], min)); check('p1L6', 'c', [f['Mango'] - f['Banana']])
check('p1L6', 'd', [sum(d['fruit'])])
same = [k for k in fruit[:3] if f[k] == f['Banana'] + 2]; assert len(same) == 1
check('p1L6', 'e', same[0]); check('p1L6', 'f', [sun + cloud]); check('p1L6', 'g', [18 - d['snack'][0] - d['snack'][1]]); check('p1L6', 'h', [sun - rain])
assert d['snack'][2] == 5

# p2L7: one picture = 10 or 5
d = data('p2L7'); fri, sat, sun = [x * d['lotus']['key'] for x in d['lotus']['n']]
books = [x * d['books']['key'] for x in d['books']['n']]; who = ['Ami', 'Boonmee', 'Fatimah', 'Tawan']
assert (fri, sat, sun) == (40, 70, 90) and books.count(25) == 1
check('p2L7', 'a', [sat]); check('p2L7', 'b', [sun - fri]); check('p2L7', 'c', who[books.index(25)]); check('p2L7', 'd', [sum(books)])
check('p2L7', 'e', [F(45, 5)]); k = min([2, 5, 10], key=lambda k: F(40, k)); check('p2L7', 'f', f'1 picture = {k} pupils')
rice, chicken = d['lunch']['n']; check('p2L7', 'g', [F(30, rice) * chicken]); check('p2L7', 'h', [F(15, d['books']['key']), books[0] + 15])

# p3L6: tables and pictographs
d = data('p3L6'); moto, car, song, bike = d['road']
check('p3L6', 'a', [moto - car]); check('p3L6', 'b', [sum(d['road'])]); check('p3L6', 'c', [7 * 5 + 3])
good = [k for k in (1, 7, 10, 100) if all(x % k == 0 for x in (60, 90, 120, 30))]; check('p3L6', 'd', f'1 picture = {max(good)}')
loans = [F(str(x)) * d['loans']['key'] for x in d['loans']['n']]
check('p3L6', 'e', [loans[2]]); check('p3L6', 'f', [d['clubs']['total'] - sum(d['clubs']['known'])])
check('p3L6', 'g', top(['Basket', 'Fan', 'Soap'], [p * q for p, q in d['stall']])); check('p3L6', 'h', [(250 - sum(loans)) / d['loans']['key']])

# L4: two-way tables and bar charts
d = data('L4'); food = ['Noodle soup', 'Fried rice', 'Chicken rice']; thu, fri, sat, sun = d['museum']; w, s, t = d['travel']['a']
check('L4', 'a', [d['lunch'][2][0]]); check('L4', 'b', [fri]); check('L4', 'c', [sat - thu]); check('L4', 'd', [t - w - s])
check('L4', 'e', top(food, [abs(b - g) for b, g in d['lunch']])); check('L4', 'f', [sum(d['museum'])])
a, b = d['shops']; assert a != 2 * b and (a - 90) == 2 * (b - 90)
check('L4', 'g', f'No, the scale starts at 90. Shop A sold only {a - b} more cups'); check('L4', 'h', [((sat + sun) - (thu + fri)) * 20])

# p5L5: drawing bar charts
d = data('p5L5'); assert [F(x, 20) for x in d['scarves']] == [6, F(9, 2), F(15, 2), 3]
check('p5L5', 'a', [F(140, 20)]); check('p5L5', 'b', [F(9, 2) * 40])
wrong = [c for c, x, y in zip(['Red', 'Blue', 'Green', 'Yellow'], d['cloth']['said'], d['cloth']['drawn']) if x != y]; assert len(wrong) == 1
check('p5L5', 'c', wrong[0]); k = min(k for k in (10, 20, 50, 500) if F(480, k) <= 10); check('p5L5', 'd', f'1 cm = {k}')
check('p5L5', 'e', top(['Prathom 4', 'Prathom 5', 'Prathom 6'], [y - x for x, y in d['trees']])); check('p5L5', 'f', [sum(y - x for x, y in d['trees'])])
check('p5L5', 'g', [F(190, 25)]); check('p5L5', 'h', [F(1000, sum(d['mangoes'])) * d['mangoes'][0]])

# p6L6: pie charts
d = data('p6L6'); food, home, school, travel, save = d['budget']['pct']; tot = d['budget']['total']; ball, music = d['clubs'][:2]
for whole in (d['land'], d['budget']['pct'], d['clubs']): assert sum(whole) == 100
check('p6L6', 'a', [ball + music]); check('p6L6', 'b', [F(food, 100) * tot]); check('p6L6', 'c', [F(travel, 100) * 360])
check('p6L6', 'd', [F(food - save, 100) * tot]); check('p6L6', 'e', [45 / F(ball, 100)]); check('p6L6', 'f', [F(d['land'][0], 100) * 320])
A, B = [F(p, 100) * m for m, p in d['schools']]; assert B > A
check('p6L6', 'g', f'School B has more: {B} pupils, but only {A} in School A')
fm = d['farm']; check('p6L6', 'h', [F(100 - fm['rice'] - fm['fruit'], 200) * fm['rai'] * 1600])

print(f'stats pages: {n} questions checked, {bad} problems')
raise SystemExit(1 if bad else 0)
