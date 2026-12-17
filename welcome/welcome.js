/* Welcome-to-the-club page (Kajabi welcome-to-the-club-v2): 5 steps + in-page onboarding quiz + 45-day roadmap.
   Answers → club-welcome worker → Google Sheet "שאלון היכרות ומידע מועדון האיקומרס (Responses)", tab "שאלון חדש". */
(function () {
  var API = 'https://club-welcome.aviv1988.workers.dev/save';
  var WA_GROUP = 'https://chat.whatsapp.com/K1Ry0AmG3lJ7Awxr89BmnF';
  var LOGIN = 'https://www.avivmalka.com/login';
  var MENTOR = 'https://wa.me/972524084701?text=' + encodeURIComponent('היי, אני חדש/ה במועדון האיקומרס ויש לי גישה לתוכן');
  var CLUB = 'https://secure.cardcom.solutions/EA/EA5/9qXOPl1DWkGF2fAoMzPLVw/Intro';
  var KEY = 'wc_v1';

  var root = document.getElementById('wc-root');
  if (!root) return;

  var S = load();
  if (!S.id) { S.id = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); save(); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {d: {}, done: {}}; } catch (e) { return {d: {}, done: {}}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- styles ---------- */
  var css = "@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800;900&display=swap');" +
    "#wc-root{direction:rtl;font-family:Heebo,Arial,sans-serif;color:#fff;max-width:620px;margin:0 auto;padding:0 14px 40px}" +
    "#wc-root *{box-sizing:border-box}" +
    ".wc-box{background:#0e0e10;border-radius:26px;padding:26px 20px 24px;box-shadow:0 18px 50px rgba(0,0,0,.25)}" +
    ".wc-h{font-size:30px;font-weight:900;line-height:1.15;text-align:center;margin:0}" +
    ".wc-g{color:#f5c542}" +
    ".wc-sub{font-size:16px;color:#bdbdbd;text-align:center;margin:8px 0 18px;line-height:1.5}" +
    ".wc-pr{font-size:13.5px;color:#a9a9a9;display:flex;justify-content:space-between;margin:2px 0 7px}" +
    ".wc-bar{height:8px;background:#26262a;border-radius:9px;overflow:hidden;margin-bottom:16px}" +
    ".wc-bar b{display:block;height:100%;background:#f5c542;border-radius:9px;transition:width .4s}" +
    ".wc-st{display:flex;gap:13px;align-items:center;background:#17171a;border:1px solid #2b2b30;border-radius:15px;padding:13px 14px;margin-bottom:10px;cursor:pointer;text-decoration:none;color:#fff;transition:border-color .2s}" +
    ".wc-st:hover{border-color:#5a5a60}" +
    ".wc-n{flex:0 0 32px;height:32px;border-radius:50%;border:2px solid #55555b;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}" +
    ".wc-st.done .wc-n{background:#2e9e5b;border-color:#2e9e5b}" +
    ".wc-st.now{border:2px solid #f5c542;background:#211e11}" +
    ".wc-st.now .wc-n{background:#f5c542;color:#111;border-color:#f5c542}" +
    ".wc-st b{display:block;font-size:16.5px}.wc-st small{display:block;font-size:13.5px;color:#a9a9a9;margin-top:2px;line-height:1.4}" +
    ".wc-st .wc-go{margin-right:auto;color:#f5c542;font-size:20px;font-weight:800}" +
    ".wc-tag{display:inline-block;background:#f5c542;color:#111;font-size:11.5px;font-weight:800;border-radius:20px;padding:1px 9px;margin-right:6px;vertical-align:2px}" +
    ".wc-btn{display:block;width:100%;border:0;text-align:center;background:#f5c542;color:#111;font-family:inherit;font-weight:900;font-size:18px;border-radius:13px;padding:15px;margin-top:10px;cursor:pointer;text-decoration:none}" +
    ".wc-btn:disabled{opacity:.45;cursor:default}" +
    ".wc-link{display:block;text-align:center;color:#a9a9a9;font-size:14px;margin-top:12px;cursor:pointer;background:none;border:0;font-family:inherit;width:100%}" +
    ".wc-note{font-size:13.5px;color:#9a9a9a;text-align:center;margin-top:14px;line-height:1.5}" +
    ".wc-q{font-size:24px;font-weight:800;line-height:1.3;margin:6px 0 6px}" +
    ".wc-qs{font-size:14.5px;color:#a9a9a9;margin:0 0 14px}" +
    ".wc-o{display:flex;justify-content:space-between;align-items:center;width:100%;border:1.5px solid #3a3a40;border-radius:13px;padding:14px 16px;margin-bottom:9px;font-size:17px;background:#151517;color:#fff;font-family:inherit;text-align:right;cursor:pointer;transition:all .15s}" +
    ".wc-o:hover{border-color:#77777d}" +
    ".wc-o.sel{border-color:#f5c542;background:#2a2410}" +
    ".wc-o.sel:after{content:'✓';color:#f5c542;font-weight:900}" +
    ".wc-in{width:100%;background:#151517;border:1.5px solid #3a3a40;border-radius:12px;color:#fff;font-family:inherit;font-size:17px;padding:13px 14px;margin-bottom:10px;outline:none}" +
    ".wc-in:focus{border-color:#f5c542}" +
    "textarea.wc-in{min-height:110px;resize:vertical;line-height:1.5}" +
    ".wc-lab{font-size:14px;color:#bdbdbd;margin:0 0 5px;display:block}" +
    ".wc-err{color:#ff8a80;font-size:14px;min-height:20px}" +
    ".wc-card{background:#17171a;border:1px solid #2b2b30;border-radius:15px;padding:14px 16px;margin-top:11px}" +
    ".wc-card h4{margin:0 0 5px;font-size:15px;color:#f5c542}" +
    ".wc-card p{margin:0;font-size:15.5px;line-height:1.55;color:#eee}" +
    ".wc-card.warn{border-color:#6b5a1d;background:#1f1b0d}" +
    ".wc-quote{border-right:3px solid #f5c542;padding:2px 12px 2px 0;font-size:17px;color:#e6e6e6;margin:14px 0 4px;line-height:1.5}" +
    ".wc-chk{display:flex;gap:10px;align-items:center;font-size:16.5px;margin-top:14px;cursor:pointer}" +
    ".wc-chk input{width:22px;height:22px;accent-color:#f5c542}" +
    ".wc-ltr{direction:ltr;unicode-bidi:isolate}" +
    "#wc-root h2,#wc-root p,#wc-root a,#wc-root button,#wc-root input,#wc-root textarea,#wc-root label{font-family:Heebo,Arial,sans-serif;letter-spacing:normal;text-transform:none}" +
    "#wc-root h2.wc-h{color:#fff;font-weight:900}#wc-root .wc-g{color:#f5c542}#wc-root .wc-card h4{color:#f5c542}" +
    "@media(max-width:420px){.wc-h{font-size:26px}.wc-q{font-size:21px}}";
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- quiz ---------- */
  var Q = [
    {k: 'contact', type: 'contact', q: 'קודם כל, איך קוראים לך?', s: 'כדי שהמנטור ידע מי אתה ויוכל לחזור אליך'},
    {k: 'sex', q: 'מין', o: ['גבר', 'אישה']},
    {k: 'age', q: 'מה הגיל שלך?', o: ['עד 17', '18–24', '25–34', '35–44', '45–54', '55–64', '65 ומעלה']},
    {k: 'parent', q: 'ההורים שלך יודעים ומאשרים את ההצטרפות?', s: 'מתחת לגיל 18 צריך אישור של הורה', o: ['כן, ההורים יודעים ומאשרים', 'עוד לא'], when: function (d) { return d.age === 'עד 17'; }},
    {k: 'now', q: 'מה המצב שלך היום?', o: ['שכיר/ה', 'עצמאי/ת', 'חייל/ת או סטודנט/ית', 'תלמיד/ת', 'מחפש/ת עבודה', 'פנסיונר/ית', 'כבר יש לי חנות']},
    {k: 'exp', q: 'מה הניסיון שלך באיקומרס?', o: ['אף פעם לא ניסיתי', 'ניסיתי לבד ונתקעתי', 'יש לי חנות בלי מכירות', 'יש לי חנות עם מכירות']},
    {k: 'hours', q: 'כמה שעות בשבוע אתה יכול להשקיע?', o: ['פחות מ-5', '5–10', '10–20', '20 ומעלה']},
    {k: 'budget', q: 'כמה תקציב יש לך לפרסום בחודשים הראשונים?', s: 'זה עוזר למנטור לבנות לך תוכנית שמתאימה לך', o: ['עד 1,000 ₪', '1,000–3,000 ₪', 'מעל 3,000 ₪', 'עוד לא יודע/ת']},
    {k: 'goal', q: 'מה המטרה שלך ל-45 הימים הראשונים?', o: ['לסיים את הבסיס ולהקים חנות', 'להגיע למכירה ראשונה', 'להגיע ל-10 מכירות', 'להתחיל לבנות מותג']},
    {k: 'source', q: 'איך שמעת עלינו בפעם הראשונה?', o: ['מודעה בפייסבוק / אינסטגרם', 'יוטיוב', 'גוגל', 'טיקטוק', 'המלצה מחבר/ה', 'אחר']},
    {k: 'rep', q: 'עם מי דיברת מהצוות לפני ההצטרפות?', o: ['עידן', 'הדר', 'סער', 'אביתר', 'רועי', 'עומר', 'אביב', 'לא דיברתי עם נציג']},
    {k: 'decided', q: 'מה הכי הכריע אותך להצטרף?', o: ['אביב והדרך שהוא מסביר', 'הליווי והמנטורים', 'הוובינר', 'השיחה עם הנציג', 'תלמידים שהצליחו', 'האפשרות לשלם בתשלומים']},
    {k: 'fear', q: 'ומה הכי מפחיד אותך עכשיו?', s: 'אין תשובה לא נכונה. זה עוזר לנו לעזור לך', o: ['לבזבז כסף', 'שלא אמצא מוצר', 'הטכנולוגיה', 'שלא יהיה לי זמן', 'שהסביבה לא מאמינה בי', 'שאוותר באמצע', 'שום דבר, אני מוכן/ה']},
    {k: 'support', q: 'מי בבית יודע שהצטרפת?', o: ['כולם יודעים ותומכים', 'יודעים אבל מפקפקים', 'עוד לא סיפרתי']},
    {k: 'vision', type: 'text', q: 'תשלים את המשפט:', s: '"בעוד שנה אני רוצה ש..."'},
    {k: 'commit', type: 'commit', q: 'רגע לפני המפה שלך'}
  ];

  function visible() { return Q.filter(function (x) { return !x.when || x.when(S.d); }); }

  var queue = Promise.resolve();
  function push(final) {
    if (!S.d.name || !S.d.phone) return;
    var body = JSON.stringify({id: S.id, final: !!final, d: S.d});
    queue = queue.then(function () {
      return fetch(API, {method: 'POST', headers: {'Content-Type': 'text/plain'}, body: body, keepalive: true}).catch(function () {});
    });
  }

  /* ---------- views ---------- */
  var view = S.quizDone ? 'steps' : 'steps';
  var qi = 0;

  function el(html) {
    root.innerHTML = '<div class="wc-box">' + html + '</div>';
    /* number ranges like 5–10 must read left-to-right inside Hebrew text */
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, list = [];
    while ((t = w.nextNode())) if (/\d–\d/.test(t.nodeValue) && !t.parentNode.classList.contains('wc-ltr')) list.push(t);
    list.forEach(function (n) {
      var span = document.createElement('span');
      span.innerHTML = esc(n.nodeValue).replace(/(\d[\d,]*–\d[\d,]*)/g, '<span class="wc-ltr">$1</span>');
      n.parentNode.replaceChild(span, n);
    });
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function top() { var r = root.getBoundingClientRect(); if (r.top < 0) window.scrollTo({top: window.scrollY + r.top - 20, behavior: 'smooth'}); }

  function steps() {
    var list = [
      {k: 'wa', t: 'להצטרף לקבוצת הוואטסאפ', s: 'הקבוצה של תלמידי המועדון', href: WA_GROUP},
      {k: 'quiz', t: 'שאלון היכרות · 2 דקות', s: 'בסוף מקבלים מפת דרכים אישית ל-45 הימים הראשונים', tag: 'חשוב'},
      {k: 'login', t: 'כניסה לקורס', s: 'תוך שעה יגיע מייל עם גישה. לא הגיע? לוחצים כאן ו"שכחתי סיסמה"', href: LOGIN},
      {k: 'mentor', t: 'הודעה למנטור בוואטסאפ', s: 'נפתחת הודעה מוכנה: "היי, אני חדש/ה במועדון..."', href: MENTOR},
      {k: 'club', t: '30 יום במועדון ב-1 ₪', s: 'הלינק הייחודי שלך. המערכת תצרף אותך אוטומטית', href: CLUB}
    ];
    if (S.quizDone) S.done.quiz = 1;
    var n = list.filter(function (x) { return S.done[x.k]; }).length;
    var firstOpen = list.filter(function (x) { return !S.done[x.k]; })[0];
    var h = '<h2 class="wc-h">ברוך הבא למועדון' + (S.d.name ? ', <span class="wc-g">' + esc(S.d.name.split(' ')[0]) + '</span>' : '') + ' 🎉</h2>' +
      '<p class="wc-sub">5 צעדים קצרים ואתה בפנים. הכי חשוב: השאלון של 2 דקות.</p>' +
      '<div class="wc-pr"><span>ההתקדמות שלך</span><span>' + n + ' מתוך 5</span></div><div class="wc-bar"><b style="width:' + (n * 20) + '%"></b></div>';
    list.forEach(function (x, i) {
      var cls = S.done[x.k] ? 'done' : (firstOpen && firstOpen.k === x.k ? 'now' : '');
      var attrs = x.href ? ' href="' + x.href + '" target="_blank" rel="noopener"' : ' href="#"';
      h += '<a class="wc-st ' + cls + '" data-k="' + x.k + '"' + attrs + '><div class="wc-n">' + (S.done[x.k] ? '✓' : i + 1) + '</div><div><b>' + x.t + (x.tag && !S.done[x.k] ? '<span class="wc-tag">' + x.tag + '</span>' : '') + '</b><small>' + x.s + '</small></div><span class="wc-go">‹</span></a>';
    });
    h += S.quizDone ? '<button class="wc-btn" data-a="map">למפת הדרכים שלי ←</button>' : '<button class="wc-btn" data-a="quiz">להתחיל את השאלון ←</button>';
    h += '<p class="wc-note">קיבלת חשבונית למייל. שאלות? כותבים למנטור בוואטסאפ <span class="wc-ltr">052-4084701</span></p>';
    el(h);
    root.querySelectorAll('.wc-st').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var k = a.getAttribute('data-k');
        if (k === 'quiz') { e.preventDefault(); return startQuiz(); }
        S.done[k] = 1; save(); setTimeout(steps, 300);
      });
    });
    var b = root.querySelector('[data-a]');
    b.addEventListener('click', function () { b.getAttribute('data-a') === 'map' ? roadmap() : startQuiz(); });
  }

  function startQuiz() { qi = 0; if (S.d.name && S.d.phone) qi = 1; ask(); top(); }

  function ask() {
    var V = visible(); if (qi >= V.length) return finish();
    var x = V[qi];
    var pct = Math.round(qi / V.length * 100);
    var left = V.length - qi;
    var h = '<div class="wc-pr"><span>שאלה ' + (qi + 1) + ' מתוך ' + V.length + '</span><span>' + (left <= 3 ? 'כמעט סיימנו ✨' : 'פחות מ-2 דקות') + '</span></div><div class="wc-bar"><b style="width:' + pct + '%"></b></div>';
    h += '<p class="wc-q">' + x.q + '</p>' + (x.s ? '<p class="wc-qs">' + x.s + '</p>' : '');
    if (x.type === 'contact') {
      h += '<label class="wc-lab">שם מלא</label><input class="wc-in" id="wc-name" autocomplete="name" value="' + esc(S.d.name) + '">' +
        '<label class="wc-lab">טלפון</label><input class="wc-in wc-ltr" id="wc-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="050-0000000" value="' + esc(S.d.phone) + '" style="text-align:right">' +
        '<label class="wc-lab">המייל שאיתו נרשמת</label><input class="wc-in wc-ltr" id="wc-email" type="email" autocomplete="email" value="' + esc(S.d.email) + '" style="text-align:right">' +
        '<div class="wc-err" id="wc-err"></div><button class="wc-btn" id="wc-next">המשך ←</button>';
    } else if (x.type === 'text') {
      h += '<textarea class="wc-in" id="wc-t" placeholder="למשל: שתהיה לי הכנסה נוספת קבועה מהחנות ואוכל לעבוד פחות שעות">' + esc(S.d.vision) + '</textarea>' +
        '<button class="wc-btn" id="wc-next">המשך ←</button>';
    } else if (x.type === 'commit') {
      var hrs = {'פחות מ-5': 4, '5–10': 7, '10–20': 12, '20 ומעלה': 20}[S.d.hours] || 7;
      h = h.replace('wc-q">', 'wc-q">') + '<p class="wc-qs">מי שמתחייב בכתב מתמיד הרבה יותר. כמה שעות בשבוע אתה מתחייב להשקיע ב-45 הימים הקרובים?</p>' +
        '<input class="wc-in wc-ltr" id="wc-h" type="number" min="1" max="60" value="' + (parseInt(S.d.commit) || hrs) + '" style="text-align:center;font-size:24px;font-weight:800">' +
        '<label class="wc-chk"><input type="checkbox" id="wc-c"> אני מתחייב/ת להשקיע את השעות האלה כל שבוע</label>' +
        '<button class="wc-btn" id="wc-next" disabled>לקבל את מפת הדרכים שלי 🗺️</button>';
    } else {
      x.o.forEach(function (o) { h += '<button class="wc-o' + (S.d[x.k] === o ? ' sel' : '') + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'; });
    }
    if (qi > (S.d.name ? 1 : 0)) h += '<button class="wc-link" id="wc-back">→ חזרה</button>';
    el(h);
    var back = root.querySelector('#wc-back'); if (back) back.onclick = function () { qi--; ask(); };
    if (x.type === 'contact') {
      root.querySelector('#wc-next').onclick = function () {
        var nm = root.querySelector('#wc-name').value.trim(), ph = root.querySelector('#wc-phone').value.replace(/[^\d+]/g, ''), em = root.querySelector('#wc-email').value.trim();
        var err = root.querySelector('#wc-err');
        if (nm.length < 2) { err.textContent = 'נא למלא שם'; return; }
        if (!/^(\+?972|0)5\d{8}$/.test(ph) && !/^\+\d{9,13}$/.test(ph)) { err.textContent = 'נא למלא מספר נייד תקין'; return; }
        if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { err.textContent = 'המייל לא נראה תקין'; return; }
        S.d.name = nm; S.d.phone = ph; S.d.email = em; save(); push(); qi++; ask();
      };
    } else if (x.type === 'text') {
      root.querySelector('#wc-next').onclick = function () { S.d.vision = root.querySelector('#wc-t').value.trim(); save(); push(); qi++; ask(); };
    } else if (x.type === 'commit') {
      var c = root.querySelector('#wc-c'), nx = root.querySelector('#wc-next');
      c.onchange = function () { nx.disabled = !c.checked; };
      nx.onclick = function () { S.d.commit = (parseInt(root.querySelector('#wc-h').value) || 0) + ' שעות בשבוע'; save(); qi++; ask(); };
    } else {
      root.querySelectorAll('.wc-o').forEach(function (b) {
        b.onclick = function () {
          root.querySelectorAll('.wc-o').forEach(function (z) { z.classList.remove('sel'); }); b.classList.add('sel');
          S.d[x.k] = b.getAttribute('data-v');
          if (x.k === 'age' && S.d.age !== 'עד 17') delete S.d.parent;
          save(); push(); setTimeout(function () { qi++; ask(); }, 220);
        };
      });
    }
    var f = root.querySelector('input.wc-in,textarea'); if (f && x.type !== 'commit' && window.innerWidth > 700) f.focus();
  }

  function finish() { S.quizDone = 1; S.done.quiz = 1; save(); push(true); roadmap(); top(); }

  /* ---------- 45-day roadmap ---------- */
  var FEAR = {
    'לבזבז כסף': 'כסף לפרסום נכנס רק אחרי שהחנות והמוצר עברו את המנטור. מתחילים בתקציב קטן ומגדילים רק את מה שעובד.',
    'שלא אמצא מוצר': 'בחירת מוצר היא חלק מהבסיס, ולפני שמשקיעים שקל המנטור עובר איתך על הבחירה.',
    'הטכנולוגיה': 'לא צריך רקע טכני. כל צעד מצולם מול העיניים, ואם נתקעים שולחים צילום מסך בקבוצה.',
    'שלא יהיה לי זמן': 'מה שעושה את ההבדל זה קביעות, לא כמות. תשבץ ביומן כבר היום את השעות שהתחייבת אליהן.',
    'שהסביבה לא מאמינה בי': 'זה טבעי שבהתחלה הסביבה מפקפקת. ההתקדמות שלך תדבר בשבילך, ובקהילה יש מאות אנשים שעברו בדיוק את זה.',
    'שאוותר באמצע': 'כמעט כולם מרגישים את זה בשלב כלשהו. בשביל זה יש מנטור וקבוצה: כשזה קורה, כותבים לנו לפני שמחליטים משהו.',
    'שום דבר, אני מוכן/ה': 'מעולה. תשמור על האנרגיה הזאת ותתחיל כבר היום.'
  };
  var PACE = {
    'פחות מ-5': 'בפחות מ-5 שעות בשבוע זה אפשרי, רק לאט יותר. אם תמצא עוד שעה-שעתיים בשבוע, תרגיש את ההבדל.',
    '5–10': 'בקצב של 5–10 שעות בשבוע אתה בדיוק במסלול של המפה.',
    '10–20': 'בקצב שלך אפשר לסיים את הבסיס כבר בשבוע הראשון.',
    '20 ומעלה': 'עם 20+ שעות בשבוע תוכל לרוץ מהר. רק אל תדלג על השלבים, הם בנויים אחד על השני.'
  };
  function roadmap() {
    var d = S.d, first = esc((d.name || '').split(' ')[0]);
    var h = '<div style="text-align:center;font-size:42px;line-height:1">🗺️</div>' +
      '<h2 class="wc-h" style="margin-top:8px">מפת הדרכים שלך, ' + first + '<br><span class="wc-g">ל-45 הימים הראשונים</span></h2>';
    if (d.vision) h += '<div class="wc-quote">"בעוד שנה אני רוצה ש' + esc(d.vision.replace(/^ש/, '')) + '"</div>';
    if (PACE[d.hours]) h += '<p class="wc-sub" style="text-align:right;margin:10px 0 0">' + PACE[d.hours] + '</p>';
    h += '<div class="wc-card"><h4>ימים 1–3 · מתחילים</h4><p>נכנסים לקורס, מצטרפים לקבוצה, שולחים הודעה למנטור וצופים בשיעורים הראשונים.</p></div>' +
      '<div class="wc-card"><h4>ימים 4–14 · הבסיס</h4><p>מסיימים את שיעורי הבסיס ובוחרים נישה ומוצר ראשון יחד עם המנטור.</p></div>' +
      '<div class="wc-card"><h4>ימים 15–30 · הקמה</h4><p>בונים את החנות ומכינים את הקריאייטיב הראשון.</p></div>' +
      '<div class="wc-card warn"><h4>⚠️ שים לב: ימים 20–30</h4><p>זה השלב שבו הכי הרבה אנשים מרגישים שזה לא בשבילם. זה נורמלי ומתוכנן מראש. מי שממשיך פה, עובר. בשביל הרגע הזה יש לך מנטור.</p></div>' +
      '<div class="wc-card"><h4>ימים 31–45 · עולים לאוויר</h4><p>קמפיין ראשון, קוראים את הנתונים עם המנטור ומשפרים.</p></div>';
    if (d.goal) h += '<div class="wc-card"><h4>🎯 המטרה שבחרת ל-45 יום</h4><p>' + esc(d.goal) + '</p></div>';
    if (FEAR[d.fear]) h += '<div class="wc-card"><h4>💬 על מה שמפחיד אותך</h4><p>' + FEAR[d.fear] + '</p></div>';
    if (d.commit) h += '<div class="wc-card"><h4>✍️ ההתחייבות שלך</h4><p>☑ ' + esc(d.commit) + ' ב-45 הימים הקרובים</p></div>';
    h += '<p class="wc-note">צלם את המסך הזה ושמור אותו. המנטור שלך יקבל את התשובות שלך.</p>' +
      '<button class="wc-btn" id="wc-back2">חזרה לצעדים ←</button>';
    el(h);
    root.querySelector('#wc-back2').onclick = function () { steps(); top(); };
  }

  steps();
})();
