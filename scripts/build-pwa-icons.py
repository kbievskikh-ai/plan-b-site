#!/usr/bin/env python3
"""Исходные SVG (design/pwa-icons/src) -> SVG с буквой B в кривых (design/pwa-icons).
Шрифт: Liberation Serif Bold (метрический аналог Times New Roman — фактический fallback Georgia-стека).
Затем scripts/render-pwa-icons.mjs рендерит PNG."""
import re, sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONT = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
ROOT = os.path.join(os.path.dirname(__file__), '..', 'design', 'pwa-icons')
f = TTFont(FONT); gs = f.getGlyphSet(); upm = f['head'].unitsPerEm
cmap = f.getBestCmap(); gname = cmap[ord('B')]; adv = f['hmtx'][gname][0]

def outline(x, y, size):
    s = size / upm
    pen = SVGPathPen(gs, ntos=lambda v: f'{v:.2f}')
    # flip Y; центр по ширине advance вокруг x (text-anchor=middle)
    tp = TransformPen(pen, (s, 0, 0, -s, x - adv * s / 2, y))
    gs[gname].draw(tp)
    return pen.getCommands()

for name in ('invest', 'rental'):
    src = open(f'{ROOT}/src/icon-{name}.src.svg', encoding='utf-8').read()
    src = re.sub(r'\s*<metadata>.*?</metadata>', '', src, flags=re.S)       # c2pa-мусор
    src = src.replace(' xmlns:c2pa="http://c2pa.org/manifest"', '')
    m = re.search(r'<text x="([\d.]+)" y="([\d.]+)"[^>]*font-size="([\d.]+)"[^>]*fill="([^"]+)">B</text>', src)
    x, y, size, fill = float(m[1]), float(m[2]), float(m[3]), m[4]
    src = src.replace(m[0], f'<path d="{outline(x, y, size)}" fill="{fill}"/>')
    assert '<text' not in src
    open(f'{ROOT}/icon-{name}.svg', 'w', encoding='utf-8').write(src)
    print('ok', name)
