"""Independent check of the "Adding and Subtracting Fractions" pages (p3L7, p3L8, L5, L6).
Works every answer out again with exact fractions (by search where the question is a puzzle), checks every
equation written in the text, and compares the answers with the page.
Usage: python3 tools/verify/fracs.py   (needs node to read the pages)"""
import json, os, re, subprocess
from fractions import Fraction as F

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
JS = """const p3 = (await import('./js/content/p3/fractions.js')).default, p4 = (await import('./js/content/fractions.js')).default;
console.log(JSON.stringify({ ...p3, ...p4 }));"""
T = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', JS], cwd=ROOT))
bad = n = 0

def fail(msg):
    global bad
    bad += 1
    print('MISMATCH', msg)

def check(tid, qid, want):
    """want: a Fraction for a number, fraction or mixed-number answer, an option index, or a list of signs."""
    global n
    n += 1
    q = next(q for q in T[tid]['practice'] if q['id'] == qid)
    if q['type'] == 'mcq': got = q['answer']
    elif q['type'] == 'compare': got = [p[2] for p in q['pairs']]
    else:
        a = [b['answer'] for b in q['blanks']]
        got = F(a[0]) if len(a) == 1 else a[-3] * (len(a) == 3) + F(a[-2], a[-1]) if len(a) == 3 else F(a[0], a[1])
        if len(a) > 1 and F(a[-2], a[-1]).denominator != a[-1]: fail(f'{tid}/{qid}: not in simplest form')
        if len(a) == 3 and a[1] >= a[2]: fail(f'{tid}/{qid}: not a proper mixed number')
    if got != want: fail(f'{tid}/{qid}: page has {got}, worked out {want}')

def sign(a, b): return '<' if a < b else '>' if a > b else '='
def only(xs): xs = list(xs); assert len(xs) == 1, xs; return xs[0]
def mix(w, a, b): return w + F(a, b)

check('p3L7', 'a', F(2, 7) + F(3, 7)); check('p3L7', 'b', F(8, 9) - F(4, 9)); check('p3L7', 'c', 1); check('p3L7', 'd', 1 - F(3, 10))
check('p3L7', 'e', [sign(F(2, 11) + F(5, 11), F(8, 11)), sign(F(7, 9) - F(2, 9), F(5, 9)), sign(1 - F(1, 6), F(4, 6))])
check('p3L7', 'f', F(only(k for k in range(14) if F(4, 13) + F(k, 13) == F(11, 13)))); check('p3L7', 'g', F(3 + 6 - 4, 11))
check('p3L7', 'h', F(only(x for x in range(10) for y in range(x) if x + y == 7 and x - y == 3), 9))
check('p3L8', 'a', F(3, 8) + F(2, 8)); check('p3L8', 'b', F(9, 10) - F(2, 10)); check('p3L8', 'c', 1 - F(4, 7)); check('p3L8', 'd', 1 - F(4, 11) - F(5, 11))
check('p3L8', 'e', F(8, 15) - F(4, 15)); check('p3L8', 'f', 1); check('p3L8', 'g', 24 * (1 - F(3, 8) - F(2, 8))); check('p3L8', 'h', 1 - F(2, 9) - (F(2, 9) + F(1, 9)))

check('L5', 'a', F(only(k for k in range(13) if F(k, 12) == F(2, 3))))
check('L5', 'b', [sign(F(3, 4), F(5, 8)), sign(F(2, 5), F(6, 15)), sign(F(5, 6), F(11, 12))])
check('L5', 'c', F(1, 3) + F(2, 9)); check('L5', 'd', F(7, 10) - F(2, 5))
opts = [[F(x) for x in re.findall(r'f:(\d+/\d+)', o)] for o in T['L5']['practice'][4]['options']]
check('L5', 'e', only(i for i, o in enumerate(opts) if o == sorted(o)))
check('L5', 'f', F(5, 6) - F(1, 2)); check('L5', 'g', F(only(k for k in range(13) if F(k, 12) + F(1, 4) == F(5, 6)))); check('L5', 'h', F(11, 12) - F(1, 3) - F(1, 4))
check('L6', 'a', mix(2, 1, 5) + mix(1, 3, 5)); check('L6', 'b', F(only(k for k in range(30) if mix(4, k, 9) == mix(5, 2, 9)))); check('L6', 'c', mix(4, 7, 8) - mix(1, 1, 4))
check('L6', 'd', mix(3, 1, 6) - mix(1, 2, 3)); check('L6', 'e', mix(2, 1, 2) + mix(1, 7, 10)); check('L6', 'f', 2)
check('L6', 'g', 6 - mix(2, 1, 2) - mix(1, 3, 4)); check('L6', 'h', (mix(7, 3, 4) + mix(1, 1, 4)) / 2)

# Every sum written out in the text must be true, except the mistakes shown on purpose.
WRONG = {'1/5+2/5=3/10', '2/3=2/12'}
TERM = r'(?:\[\[[fm]:[\d /]+\]\]|\d+)'
def value(expr):
    parts = re.split(r'([+−])', expr); tot = 0
    for i in range(0, len(parts), 2):
        w = re.sub(r'\[\[[fm]:|\]\]', '', parts[i]).split(); v = sum(F(x) for x in w); tot += -v if i and parts[i - 1] == '−' else v
    return tot
def texts(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from texts(v)
    elif isinstance(o, list):
        for v in o: yield from texts(v)
seen = 0
for tid, t in T.items():
    for s in texts(t):
        if '<svg' in s: continue
        for m in re.finditer(rf'(?<![\d×÷+−] ){TERM}(?: [+−] {TERM})*(?: = {TERM}(?: [+−] {TERM})*)+(?! [×÷+−])', re.sub(r'</?b>', '', s)):
            key = re.sub(r'\[\[[fm]:|\]\]| ', '', m[0]); seen += 1
            if len({value(re.sub(r' (?=[+−])|(?<=[+−]) ', '', side)) for side in m[0].split(' = ')}) != 1 and key not in WRONG: fail(f'{tid}: "{m[0]}"')

print(f'fraction pages: {n} questions and {seen} written sums checked, {bad} problems')
raise SystemExit(1 if bad else 0)
