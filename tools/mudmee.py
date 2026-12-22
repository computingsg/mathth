"""Draws the mudmee (weft-ikat silk) pattern tiles in img/silk/.

In mudmee the weft threads are dyed before weaving, so every motif has soft, stepped
edges where neighbouring threads do not quite line up. Each tile is therefore built one
thread at a time: the motif is worked out on a grid and each thread is shifted a little.

Run from the repo root: python3 tools/mudmee.py
"""
import os
import random

OUT = 'img/silk'
THREAD = 2  # height of one weft thread, in px

# name: (tile width, tile height, ground, motif 1, motif 2, motif 3, motif function)
def lantern(x, y, w, h):
    d = abs(x - w / 2) / (w / 2) + abs(y - h / 2) / (h / 2)
    return 1 if d < .16 else 0 if d < .32 else 2 if d < .50 else 0 if d < .66 else 1 if d < .80 else 0 if d < 1.12 else 3 if d < 1.28 else 0 if d < 1.7 else 2

def river(x, y, w, h):
    z = abs((x / w * 2) % 2 - 1) * h * .5
    v = (y + z) % h / h
    return 1 if v < .16 else 0 if v < .34 else 2 if v < .46 else 0 if v < .62 else 3 if v < .70 else 0

def seeds(x, y, w, h):
    def dia(cx, cy, s):
        return abs(x - cx) + abs(y - cy) < s
    if dia(w / 2, h / 2, 4): return 1
    if dia(w / 2, h / 2, 10): return 0
    if dia(w / 2, h / 2, 15): return 2
    if any(dia(cx, cy, 5) for cx in (0, w) for cy in (0, h)): return 3
    if any(dia(cx, cy, 4) for cx, cy in ((w / 2, 0), (w / 2, h), (0, h / 2), (w, h / 2))): return 1
    return 0

def lotus(x, y, w, h):
    dx, t = abs(x - w / 2), y / h
    if t < .62 and dx < 4 * (1 - abs(t - .32) / .32): return 1
    if .16 < t < .74 and 3 < dx - 10 * (.74 - t) < 8: return 2
    if .40 < t < .82 and 3 < dx - 26 * (.82 - t) - 3 < 8: return 3
    if t > .88: return 1 if int(x / 4) % 2 else 0
    return 0

def pine(x, y, w, h):
    dx, v = abs(x - w / 2), (y + abs(x - w / 2) * -.8) % 14
    if dx < 1.6: return 1
    if dx < w * .36: return 2 if v < 5 else 0
    if dx > w * .46: return 3
    return 0

def crossing(x, y, w, h):
    a, b = (x + y) % 24, (x - y) % 24
    if a < 4 and b < 4: return 1
    if a < 4: return 2
    if b < 4: return 3
    if 10 < a < 17 and 10 < b < 17: return 1
    return 0

MARIGOLD, VIOLET, RIVER, PINK, LEAF, CREAM = '#ffb91f', '#4b2391', '#0b7fb0', '#f06a9b', '#35a06b', '#fff3d1'
TILES = {
    'p1': (48, 48, MARIGOLD, VIOLET, '#e5622a', CREAM, lantern),
    'p2': (48, 40, RIVER, CREAM, MARIGOLD, '#8fd3ea', river),
    'p3': (48, 48, VIOLET, MARIGOLD, '#b795ea', PINK, seeds),
    'p4': (48, 48, '#c22f68', CREAM, '#ffa9c6', MARIGOLD, lotus),
    'p5': (48, 42, '#1f7a4d', MARIGOLD, '#a8dcae', CREAM, pine),
    'p6': (48, 48, '#22307f', '#7fd0ee', MARIGOLD, PINK, crossing),
    'band': (48, 24, VIOLET, CREAM, MARIGOLD, PINK, lantern),
}

def tile(name, w, h, ground, c1, c2, c3, motif):
    rnd = random.Random(name)
    cols = {1: c1, 2: c2, 3: c3}
    paths = {1: '', 2: '', 3: ''}
    for y in range(0, h, THREAD):
        shift = rnd.choice((-2, -1, -1, 0, 0, 1, 1, 2)) * .8
        x, runs = 0, []
        while x < w:
            c = motif((x + .5 + shift) % w, y + THREAD / 2, w, h)
            if runs and runs[-1][0] == c: runs[-1][2] += 1
            else: runs.append([c, x, 1])
            x += 1
        for c, x0, n in runs:
            if c: paths[c] += f'M{x0} {y}h{n}v{THREAD}h-{n}z'
    body = ''.join(f'<path fill="{cols[c]}" d="{d}"/>' for c, d in paths.items() if d)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
            f'shape-rendering="crispEdges"><path fill="{ground}" d="M0 0h{w}v{h}H0z"/>{body}</svg>\n')

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name, spec in TILES.items():
        with open(f'{OUT}/{name}.svg', 'w') as f:
            f.write(tile(name, *spec))
        print(name, os.path.getsize(f'{OUT}/{name}.svg'), 'bytes')
