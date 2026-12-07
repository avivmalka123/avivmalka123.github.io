"""Build fitquiz/fq.js: the club-vsl fit quiz (same questions, tiers and end screens) as a popup
for other Kajabi pages (Aviv 07/12/2026: ecom-club-insider, live-record).

Source of truth = clubvsl/index.html: its quiz CSS and its fit() function are copied as is,
then a few page-specific lines are patched (see PATCHES). Re-run after changing the club-vsl quiz:
    python3 fitquiz/build.py && node --check fitquiz/fq.js

Kajabi embed (page Settings > custom code, or a Custom Code block):
    <script src="https://avivmalka123.github.io/fitquiz/fq.js" data-page="live-record" defer></script>
  data-page      page key, used as the Fireberry REF when the visit has no ?ref= / utm_source
  data-where     text for the WhatsApp alerts (must keep "club-vsl" so the daily sheet counts it)
  data-replay    optional: webhook of Make 5982681 ("לידים הקלטה"). When set, the quiz sends it the
                 same payload the Kajabi form "צפייה בהקלטה שידור חי" sends (replay WhatsApp + Fireberry).
  data-cta       button text (default "מלאו פרטים לשאלון התאמה")
  data-replace   css selector of an element to replace with the quiz button (live-record: the Kajabi form)
Any link to #fitquiz opens the quiz, and so does ?quiz / #quiz in the address.
"""
import re, os, json

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
s = open(D + 'clubvsl/index.html', encoding='utf-8').read()
css = re.search(r'<style>(.*?)</style>', s, re.S).group(1)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)

# --- top-level CSS blocks (brace aware), keep the quiz ones
def blocks(text):
    out, i, n = [], 0, len(text)
    while i < n:
        j = text.find('{', i)
        if j < 0: break
        sel = text[i:j].strip(); depth, k = 1, j + 1
        while depth and k < n:
            depth += {'{': 1, '}': -1}.get(text[k], 0); k += 1
        out.append((sel, text[j + 1:k - 1])); i = k
    return out

QUIZ = re.compile(r'(\.qm\b|\.qmi\b|\.qx\b|\.ls\b|\.ls-|\.tz-|#lsQ|#qm)')
def scope(sel):
    parts = []
    for x in sel.split(','):
        x = x.strip()
        if not x: continue
        if re.match(r'^(from|to|\d+%)$', x): parts.append(x); continue
        parts.append('#fq ' + x)
    return ','.join(parts)

out = []
for sel, body in blocks(css):
    if sel.startswith('@keyframes'):
        if sel.split()[1] in ('qmIn',): out.append(sel + '{' + body + '}')
        continue
    if sel.startswith('@media'):
        inner = [scope(a) + '{' + b + '}' for a, b in blocks(body) if QUIZ.search(a)]
        if inner: out.append(sel + '{' + ''.join(inner) + '}')
        continue
    if sel.startswith(':root'):
        out.append('#fq{' + body + '}'); continue
    if QUIZ.search(sel): out.append(scope(sel) + '{' + body + '}')
CSS = ('#fq,#fq *{box-sizing:border-box}#fq{direction:rtl;text-align:right;font-family:var(--tf);color:var(--tx)}'
       '#fq button{font:inherit;cursor:pointer;border:0}#fq a{text-decoration:none}' + ''.join(out))
assert '#fq .ls-q' in CSS and '#fq .qm.on' in CSS and '#fq .tz-card' in CSS, 'quiz css not found'

# --- the quiz function, copied from the club-vsl page
i = s.index('  function fit(where){'); j = s.index('  fit(WHERE);')
FIT = s[i:j]
PATCHES = [
    # lead source: the page key when the visit has no ?ref=/utm_source (club-vsl uses "ליד ישיר")
    ("return r || 'ליד ישיר';", "return r || PAGE;"),
    # QA visits (?qa=1, Kajabi editor) send nothing at all (club-vsl still posts the group alert)
    ("    function toMake(o){ try {", "    function toMake(o){ if (QA) return; try {"),
    ("      var body = {op: op, id: LID,", "      if (QA) return Promise.resolve({ok: true});\n      var body = {op: op, id: LID,"),
    # the Fireberry lead: like club-vsl, but sent 12 s after the replay webhook, so the club-vsl level (💎) is the last one written
    ("      if (!QA) try { fetch(FB,", "      if (!QA) replay(name, phone);\n      if (!QA) later(function(){ try { fetch(FB,"),
    ("form_title: 'שאלון התאמה club-vsl', ref: srcRef()}})}); } catch(x){}", "form_title: 'שאלון התאמה club-vsl', ref: srcRef()}})}); } catch(x){} });"),
    # cold end screen: the VSL and the voices are on the club-vsl page, not on this one
    ("card(1, 'הסרטון המלא', 'איך עובד המועדון ומה עושים בו בפועל, 17 דקות', {go: '#cvVsl'})",
     "card(1, 'הסרטון המלא', 'איך עובד המועדון ומה עושים בו בפועל, 17 דקות', {href: 'https://www.avivmalka.com/club-vsl' + REF})"),
    ("card(2, 'סיפורים של חברי המועדון', 'אנשים שהתחילו מאותה נקודה שלך', {go: '#voices'})",
     "card(2, 'סיפורים של חברי המועדון', 'אנשים שהתחילו מאותה נקודה שלך', {href: 'https://www.avivmalka.com/club-vsl' + REF + '#voices'})"),
]
for a, b in PATCHES:
    assert FIT.count(a) == 1, 'patch not found: ' + a[:60]
    FIT = FIT.replace(a, b)

HTML = ('<div class="qm" id="qm" role="dialog" aria-modal="true" aria-label="שאלון ההתאמה"><div class="qmi">'
        '<button class="qx" id="qmX" type="button" aria-label="סגירה">×</button>'
        '<div class="ls"><div class="ls-q" id="lsQ"></div></div></div></div>')

JS = r'''/* Aviv Malka · club-vsl fit quiz as a popup for other Kajabi pages. Built by fitquiz/build.py from clubvsl/index.html: edit there, then rebuild. */
(function(){
  if (window.fqLoaded) return; window.fqLoaded = true;
  var me = document.currentScript || document.querySelector('script[src*="fitquiz/fq.js"]') || {getAttribute: function(){ return null; }};
  var opt = function(k, d){ var v = me.getAttribute('data-' + k); return v == null || v === '' ? d : v; };
  var PAGE = opt('page', location.pathname.replace(/^\/+|\/+$/g, '') || 'kajabi').replace(/[^\w\-]/g, '').slice(0, 40);
  var REPLAY = opt('replay', '');
  var CTA = opt('cta', 'מלאו פרטים לשאלון התאמה');
  var CFG = {TIERS: true};
  var QA = /[?&](qa=1|test=1)\b/i.test(location.search) || /kajabi\.com/.test(document.referrer);   /* Kajabi editor/preview visits don't count */
  var PRE = '';
  var WHERE = opt('where', 'דף ' + PAGE + ' (club-vsl)');
  var $ = function(id){ return document.getElementById(id); };
  var later = function(f){   /* run f in 12 s, or right away if the visitor leaves first */
    var t = setTimeout(go, 12000), done = false;
    function go(){ if (done) return; done = true; clearTimeout(t); removeEventListener('pagehide', go); f(); }
    addEventListener('pagehide', go);
  };
  var replay = function(name, phone){   /* same payload as the Kajabi form "צפייה בהקלטה שידור חי" → Make 5982681 */
    if (!REPLAY) return;
    var p = String(phone).replace(/[^\d+]/g, ''); if (/^0\d{9}$/.test(p)) p = '+972' + p.slice(1); else if (/^972/.test(p)) p = '+' + p;
    try { fetch(REPLAY, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify({id: 'fq-' + Date.now().toString(36), event: 'form_submission.created', payload: {'השם שלך': name, 'מייל': '', 'פלאפון': p, 'אני מאשר קבלת דיוור וחומר פרסומי': '0', form_title: 'צפייה בהקלטה שידור חי', source: 'fit-quiz ' + PAGE}})}); } catch(x){}
  };

  var wrap = document.createElement('div'); wrap.id = 'fq';
  wrap.innerHTML = '<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&family=Heebo:wght@700;800;900&display=swap" rel="stylesheet"><style>' + __CSS__ + '#fq .fq-cta,.fq-slot .fq-cta{text-decoration:none!important;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:58px;padding:16px 30px;border-radius:999px;background:#27AE60;color:#fff;font:800 20px/1.2 Heebo,Arial,sans-serif;box-shadow:0 14px 30px -12px rgba(39,174,96,.7);width:min(100%,460px)}#fq .fq-cta:hover,.fq-slot .fq-cta:hover{filter:brightness(1.06)}.fq-slot{text-align:center;padding:8px 0}</style>' + __HTML__;
  document.body.appendChild(wrap);

  var qm = $('qm');
  function openQuiz(){ qm.classList.add('on'); document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden'; qm.scrollTop = 0;
    try { (window.dataLayer = window.dataLayer || []).push({event: 'quiz_open', page: PAGE}); } catch(x){}
    setTimeout(function(){ var f = qm.querySelector('.ls-btn, .ls-opt, input'); try { f && f.focus({preventScroll: true}); } catch(x){} }, 350); }
  function closeQuiz(){ qm.classList.remove('on'); document.documentElement.style.overflow = ''; document.body.style.overflow = ''; }
  window.fqOpen = openQuiz;
  $('qmX').onclick = closeQuiz;
  qm.addEventListener('click', function(e){ if (e.target === qm) closeQuiz(); });
  addEventListener('keydown', function(e){ if (e.key === 'Escape' && qm.classList.contains('on')) closeQuiz(); });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href$="#fitquiz"], [data-fitquiz]');
    if (a){ e.preventDefault(); e.stopPropagation(); openQuiz(); }
  }, true);

  /* data-replace: put the quiz button where the given element was (live-record: the Kajabi form) */
  var rep = opt('replace', '');
  if (rep){ var swap = function(){ var el = document.querySelector(rep); if (!el) return false;
      var slot = document.createElement('div'); slot.className = 'fq-slot';
      slot.innerHTML = '<a class="fq-cta" href="#fitquiz" data-fitquiz="1">' + CTA + '</a>';
      el.parentNode.insertBefore(slot, el); el.style.display = 'none'; return true; };
    if (!swap()) document.addEventListener('DOMContentLoaded', swap); }

__FIT__
  fit(WHERE);
  if (/[?&#](quiz|fitquiz)\b/.test(location.search + location.hash)) setTimeout(openQuiz, 600);
})();
'''
JS = JS.replace('__CSS__', json.dumps(CSS, ensure_ascii=False)).replace('__HTML__', json.dumps(HTML, ensure_ascii=False)).replace('__FIT__', FIT)
open(D + 'fitquiz/fq.js', 'w', encoding='utf-8').write(JS)
print('fitquiz/fq.js', len(JS), 'bytes')
