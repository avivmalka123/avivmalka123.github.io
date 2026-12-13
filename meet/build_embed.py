#!/usr/bin/env python3
"""Build meet/embed.js from meet/index.html so the same page runs inside Kajabi.

Kajabi custom-code block:
  <div id="avm-meet"></div><script src="https://avivmalka123.github.io/meet/embed.js"></script>

Every CSS rule is scoped under #avm-meet so Kajabi's theme and our page don't clash.
Run: python3 meet/build_embed.py && node --check meet/embed.js
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'index.html'), encoding='utf-8').read()

css = src[src.index('<style>') + 7:src.index('</style>')]
body = src[src.index('<body>') + 6:src.index('<script>', src.index('<body>'))]
js = src[src.rindex('<script>') + 8:src.rindex('</script>')]
SCOPE = '#avm-meet'


def scope_selector(sel):
    out = []
    for s in sel.split(','):
        s = s.strip()
        if not s:
            continue
        if s in (':root', 'html', 'body'):
            out.append(SCOPE)
        elif re.match(r'^(html|body)\b', s):
            out.append(SCOPE + s[4:])
        else:
            out.append(SCOPE + ' ' + s)
    # de-duplicate (html,body -> #avm-meet,#avm-meet)
    seen, res = set(), []
    for s in out:
        if s not in seen:
            seen.add(s); res.append(s)
    return ','.join(res)


def scope_block(text):
    """Scope a flat list of rules; recurse into @media, keep @keyframes as is."""
    res, i, n = [], 0, len(text)
    while i < n:
        j = text.find('{', i)
        if j < 0:
            res.append(text[i:]); break
        head = text[i:j]
        # find matching brace
        depth, k = 1, j + 1
        while depth and k < n:
            if text[k] == '{': depth += 1
            elif text[k] == '}': depth -= 1
            k += 1
        inner = text[j + 1:k - 1]
        h = head.strip()
        lead = head[:len(head) - len(head.lstrip())]
        # strip comments in the selector head
        h_clean = re.sub(r'/\*.*?\*/', '', h, flags=re.S).strip()
        comments = ''.join(re.findall(r'/\*.*?\*/', h, flags=re.S))
        if h_clean.startswith('@media') or h_clean.startswith('@supports'):
            res.append(lead + comments + h_clean + '{' + scope_block(inner) + '}')
        elif h_clean.startswith('@'):
            res.append(lead + comments + h_clean + '{' + inner + '}')
        else:
            res.append(lead + comments + scope_selector(h_clean) + '{' + inner + '}')
        i = k
    return ''.join(res)


scoped = scope_block(css)
# reset so Kajabi theme styles don't leak in
RESET = (SCOPE + ' :where(h1,h2,h3,h4,p,a,img,video,button,input,label,span,div,section,header,nav,details,summary,table,tr,th,td,small,b,i,em,strong,iframe)'
         '{font-family:inherit;color:inherit;letter-spacing:normal;text-transform:none;text-shadow:none;border:0;box-shadow:none;background:none;float:none;min-height:0}'
         + SCOPE + ' :where(h1,h2,h3,h4){font-weight:900;line-height:1.14}'
         + SCOPE + ' :where(p){margin:1em 0;font-size:inherit;line-height:inherit}'
         + SCOPE + ' :where(a){text-decoration:none}')
scoped = (SCOPE + '{all:initial;display:block;}' + SCOPE + ' *{box-sizing:border-box}' + RESET + scoped
          + SCOPE + ' p{line-height:inherit}' + SCOPE + ' section{display:block}')

loader = '''(function(){
  var root = document.getElementById('avm-meet');
  if (!root) { root = document.createElement('div'); root.id = 'avm-meet'; (document.currentScript && document.currentScript.parentNode || document.body).appendChild(root); }
  if (root.getAttribute('data-ready')) return; root.setAttribute('data-ready', '1');
  if (!document.querySelector('link[href*="family=Heebo"]')) { var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800;900&display=swap'; document.head.appendChild(f); }
  var st = document.createElement('style'); st.textContent = %s; document.head.appendChild(st);
  root.setAttribute('dir', 'rtl'); root.setAttribute('lang', 'he');
  root.innerHTML = %s;
  %s
})();
''' % (json.dumps(scoped, ensure_ascii=False), json.dumps(body, ensure_ascii=False), js)

open(os.path.join(HERE, 'embed.js'), 'w', encoding='utf-8').write(loader)
print('embed.js', len(loader), 'bytes')
