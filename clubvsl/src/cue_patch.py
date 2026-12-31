# -*- coding: utf-8 -*-
"""31.12.2026: puts the two in-video buttons into the BUILT files (index.html, cv.js) without rebuilding.
gen2.py can no longer rebuild this page: course/src/lesson_block.html changed since the last build (asserts in gen2/quiz_contact).
The same markup, CSS and JS are also in gen2.py, for the day it builds again. Safe to run twice."""
import re, json, os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
g = open(D + 'src/gen2.py', encoding='utf-8').read()
html = ''.join(re.findall(r"'(.*?)'(?=\n|\) \+|   #)", g[g.index("'<div class=\"vcue\""):g.index("# in-video buttons (Aviv 31.12)")]))
assert html.endswith('</div></div>'), html[-40:]
html = html[:-len('</div>')]
css = g[g.index('.vcue{'):g.index('\n', g.index('@media (max-width:767px){.vcue{'))]
js = g[g.index('  /* two buttons on the video itself'):g.index('  /* voices feed: every card is on the page')]
SLOT = '<div id="cvPlayer" class="vplayer"></div></div>'
VF = '  /* voices feed: every card is on the page'


def once(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:60])
    return s.replace(a, b)


def scope(c):
    return re.sub(r'(^|[}\n]|\{(?=\.vcue))(\.vcue)', lambda m: m.group(1) + '#cv ' + m.group(2), c)


for f in ('index.html', 'cv.js'):
    s = open(D + f, encoding='utf-8').read()
    if 'cvCue' in s:
        print(f, 'already has the buttons'); continue
    s = once(s, VF, js + VF)
    if f == 'index.html':
        s = once(s, SLOT, SLOT[:-6] + html + '</div>')
        s = once(s, '</style>', css + '\n</style>')
    else:
        i = s.index(' root.innerHTML=') + len(' root.innerHTML=')
        m, n = json.JSONDecoder().raw_decode(s[i:])
        m = once(m, SLOT, SLOT[:-6] + html + '</div>')
        m = once(m, '</style>', '\n' + scope(css) + '</style>')
        s = s[:i] + json.dumps(m, ensure_ascii=False) + s[i + n:]
    open(D + f, 'w', encoding='utf-8').write(s); print(f, len(s))
print(html); print(scope(css))
