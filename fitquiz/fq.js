/* Aviv Malka · club-vsl fit quiz as a popup for other Kajabi pages. Built by fitquiz/build.py from clubvsl/index.html: edit there, then rebuild. */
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
  wrap.innerHTML = '<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;600;700;800&family=Heebo:wght@700;800;900&display=swap" rel="stylesheet"><style>' + "#fq,#fq *{box-sizing:border-box}#fq{direction:rtl;text-align:right;font-family:var(--tf);color:var(--tx)}#fq button{font:inherit;cursor:pointer;border:0}#fq a{text-decoration:none}#fq{\n  --bg:#0A1428;--bg2:#0E1B33;--bg3:#13233F;--line:#22355A;\n  --tx:#FFFFFF;--mut:#B8C4D9;--dim:#7E8DAA;\n  --amb:#FFA826;--amb2:#FFBC52;--ambd:#C97A08;\n  --paper:#F6F1E8;--ink:#0A1428;--red:#FF5A4A;--grn:#3DDC84;\n  --he:'Heebo',system-ui,sans-serif;--tf:'Assistant','Heebo',system-ui,sans-serif;\n  --e:cubic-bezier(.2,.8,.2,1);--eb:cubic-bezier(.34,1.56,.64,1);\n}#fq .ls{--bg:#FAF8F3;--card:#FFFFFF;--line:#E8E3D8;--ink:#121318;--ink2:#2a2c35;--mute:#5F6170;--gold:#F2B705;--gold2:#E08A00;--soft:#FFF6DA;--ok:#16A34A;--okbg:#EEF9F1;\ndirection:rtl;text-align:right;font-family:'Heebo',Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55;-webkit-font-smoothing:antialiased}#fq .ls-tag{font-weight:800;font-size:13px;color:var(--mute);letter-spacing:.1em}#fq .ls-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:16px;padding:19px 18px;cursor:pointer;font-size:20px;font-weight:900;color:#1a1205;text-decoration:none;\nbackground:linear-gradient(180deg,#FFD84D,var(--gold) 50%,var(--gold2));box-shadow:0 14px 30px -10px rgba(224,138,0,.6);animation:lsg 2.6s ease-in-out infinite}#fq .ls-btn.wa{background:linear-gradient(180deg,#3BDC7A,#1FA855);color:#fff;box-shadow:0 14px 30px -10px rgba(31,168,85,.6);animation:none}#fq .ls-done{display:flex;align-items:center;justify-content:center;gap:8px;color:var(--mute);font-size:14px;margin-top:10px}#fq .ls-q{margin:18px 0 0;background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px 18px;box-shadow:0 24px 50px -34px rgba(0,0,0,.35)}#fq .ls-q .lab{font-weight:800;font-size:13px;letter-spacing:.14em;color:var(--gold2);margin:0 0 6px}#fq .ls-q h3{margin:0 0 6px;font-size:23px;font-weight:900;line-height:1.25;text-wrap:balance}#fq .ls-q .intro{margin:0 0 16px;color:var(--mute);font-size:16px}#fq .ls-qbar{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-weight:800;font-size:13.5px;color:var(--mute)}#fq .ls-qbar i{flex:1;height:7px;border-radius:7px;background:#ECE7DA;overflow:hidden}#fq .ls-qbar i b{display:block;height:100%;background:linear-gradient(90deg,var(--gold2),var(--gold));transition:width .35s}#fq .ls-qq{font-size:19px;font-weight:900;margin:0 0 12px;line-height:1.35}#fq .ls-opts{display:grid;gap:9px}#fq .ls-opt{display:flex;align-items:center;gap:12px;width:100%;text-align:right;background:#FBFAF6;border:1.5px solid var(--line);border-radius:14px;padding:14px 15px;font-size:16.5px;font-weight:700;color:var(--ink);cursor:pointer;font-family:inherit;transition:border-color .15s,background .15s}#fq .ls-opt:hover{border-color:var(--gold);background:var(--soft)}#fq .ls-opt .e{font-size:22px;flex:none}#fq .ls-back{background:none;border:0;color:var(--mute);font-size:14px;margin-top:12px;cursor:pointer;font-family:inherit;padding:0}#fq .ls-res{text-align:center}#fq .ls-res h3{margin:6px 0 8px}#fq .ls-res .why{color:var(--ink2);font-size:16.5px;margin:0 auto 14px;max-width:520px}#fq .ls-opt .tx{flex:1}#fq .ls-opt .lv{flex:none;background:var(--soft);border:1px solid #F5D77A;color:#7A5300;border-radius:999px;padding:2px 10px;font-size:13.5px;font-weight:900}#fq .ls-in{width:100%;border:1.5px solid var(--line);border-radius:14px;padding:15px;font-size:17px;font-family:inherit;margin:0 0 10px;background:#FBFAF6;color:var(--ink)}#fq .ls-in:focus{outline:0;border-color:var(--gold)}#fq .ls-err{display:none;color:#B42318;font-weight:700;font-size:14.5px;margin:0 0 10px}#fq .ls-lock{color:var(--mute);font-size:13.5px;text-align:center;margin:10px 0 0 !important}#fq .ls-okbar{background:var(--okbg);color:#14532d;border:1px solid #CBEBD5;border-radius:12px;padding:10px 12px;font-weight:800;font-size:15px;margin:0 0 14px}#fq .ls-q.mini{text-align:center;padding:22px 18px}#fq .ls-q.mini h3{font-size:clamp(26px,6.4vw,32px);margin:0 0 6px}#fq .ls-q.mini .intro{margin:0 0 14px;font-size:16.5px}#fq .ls-q.mini .ls-tease{background:none;border:0;padding:0;margin:0 0 14px}#fq .ls-q.mini .ls-tease div{grid-template-columns:repeat(4,1fr);gap:6px}#fq .ls-q.mini .ls-tease span{flex-direction:column;gap:2px;padding:8px 4px;font-size:12.5px;justify-content:center;text-align:center}#fq .ls-alt{display:block;text-align:center;color:var(--mute);font-size:14.5px;margin-top:12px}#fq .ls-alt a{color:#1FA855;font-weight:800}#fq .ls-fsteps{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:0 0 14px}#fq .ls-fsteps span{display:flex;flex-direction:column;align-items:center;gap:4px;background:#FBFAF6;border:1px solid var(--line);border-radius:12px;padding:9px 4px;font-size:12.5px;font-weight:800;color:var(--ink2);text-align:center}#fq .ls-fsteps i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--gold2),var(--gold));color:#1a1205;font-size:13px;font-weight:900}#fq .ls-who{text-align:center;color:var(--mute);font-size:15px;margin:0 0 10px}#fq .ls-who b{color:var(--ink)}#fq .ls-who button{background:none;border:0;padding:0;font:inherit;color:var(--gold2);font-weight:800;text-decoration:underline;cursor:pointer}#fq .ls-qn{margin:-6px 0 12px;color:var(--mute);font-size:14px}#fq .ls-ta{resize:vertical;min-height:110px;line-height:1.5}#fq .ls-fnext{list-style:none;counter-reset:f;padding:0;margin:0 auto 16px;max-width:460px;text-align:right;display:grid;gap:8px}#fq .ls-fnext li{counter-increment:f;display:grid;grid-template-columns:30px 1fr;column-gap:10px;align-items:center;background:#FBFAF6;border:1px solid var(--line);border-radius:12px;padding:10px 12px}#fq .ls-fnext li:before{content:counter(f);grid-row:span 2;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--okbg);color:#14532d;font-weight:900}#fq .ls-fnext b{font-size:15.5px}#fq .ls-fnext span{color:var(--mute);font-size:13.5px}#fq .ls{--gold:#FFA826;--gold2:#E08A00;--soft:#FFF1D6;background:transparent !important;font-family:'Assistant','Heebo',system-ui,sans-serif}#fq .ls-q{max-width:720px;margin:0 auto !important;padding:30px 26px !important;border:2px solid var(--amb) !important;border-radius:22px !important;box-shadow:0 30px 70px -30px rgba(0,0,0,.7) !important}#fq .ls h3,#fq .ls .ls-qq{color:#121318 !important;font-family:'Heebo',system-ui,sans-serif}#fq .ls-btn{font-family:'Heebo',system-ui,sans-serif;background:var(--amb) !important;color:#0A1428 !important;box-shadow:0 6px 0 var(--ambd) !important;animation:none !important}#fq .ls-btn.wa{background:linear-gradient(180deg,#3BDC7A,#1FA855) !important;color:#fff !important;box-shadow:0 6px 0 #137a3c !important}#fq .qm{position:fixed;inset:0;z-index:95;background:rgba(5,11,23,.86);display:none;align-items:flex-start;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 12px 16px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}#fq .qm.on{display:flex}#fq .qmi{position:relative;width:100%;max-width:720px;margin:auto 0;animation:qmIn .35s var(--e)}@keyframes qmIn{from{opacity:0;transform:translateY(24px) scale(.98)}to{opacity:1;transform:none}}#fq .qx{position:absolute;top:-6px;left:-4px;z-index:3;width:44px;height:44px;border-radius:50%;background:#fff;color:#0A1428;font:900 28px/1 'Heebo',sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);display:grid;place-items:center}#fq .qm .ls-q{margin:14px 0 0 !important}#fq .ls-opt .e{flex:none;width:30px;height:30px;border-radius:50%;background:#0A1428;color:#FFA826;font:900 15px/30px 'Heebo',sans-serif;text-align:center;direction:ltr}#fq .ls-opt:hover .e{background:#FFA826;color:#0A1428}#fq .qinline .ls-q{margin:0 auto !important}#fq .tz-sub{color:#5b5446;font-size:15.5px;margin:0 0 14px;text-align:center}#fq .tz-cards{display:grid;gap:10px;margin:0 0 16px;text-align:right}#fq .tz-card{display:flex;align-items:center;gap:12px;border:1.5px solid #E4DCCB;background:#FBFAF6;border-radius:14px;padding:14px 15px;text-decoration:none;color:#0A1428;cursor:pointer;width:100%;text-align:right;font-family:inherit}#fq .tz-card:hover{border-color:var(--amb)}#fq .tz-card i{flex:0 0 34px;height:34px;border-radius:50%;background:var(--amb);color:#0A1428;font-style:normal;font-weight:900;display:grid;place-items:center;font-size:15px}#fq .tz-card span{display:block;min-width:0}#fq .tz-card b{display:block;font-size:16.5px;line-height:1.3}#fq .tz-card small{display:block;color:#6b6253;font-size:14px;margin-top:2px;line-height:1.4}#fq .tz-link{display:block;text-align:center;color:#6b6253;font-size:14.5px;margin-top:12px;text-decoration:underline}#fq .tz-sub{color:#3d372c !important}#fq .ls-res .tz-p{color:#3d372c;font-size:16.5px;line-height:1.55;margin:0 auto 16px;max-width:520px;background:none;padding:0}" + '#fq .fq-cta,.fq-slot .fq-cta{text-decoration:none!important;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:58px;padding:16px 30px;border-radius:999px;background:#27AE60;color:#fff;font:800 20px/1.2 Heebo,Arial,sans-serif;box-shadow:0 14px 30px -12px rgba(39,174,96,.7);width:min(100%,460px)}#fq .fq-cta:hover,.fq-slot .fq-cta:hover{filter:brightness(1.06)}.fq-slot{text-align:center;padding:8px 0}</style>' + "<div class=\"qm\" id=\"qm\" role=\"dialog\" aria-modal=\"true\" aria-label=\"שאלון ההתאמה\"><div class=\"qmi\"><button class=\"qx\" id=\"qmX\" type=\"button\" aria-label=\"סגירה\">×</button><div class=\"ls\"><div class=\"ls-q\" id=\"lsQ\"></div></div></div></div>";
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

  function fit(where){
    var WA = 'https://wa.me/972528475377?text=' + encodeURIComponent('היי הגעתי ' + (/live-record/.test(location.pathname) ? 'מהקלטת השידור' : 'מהסיור במועדון') + ' ואשמח לתאם שיחה');
    var Q = [
      {k: 'מצב היום', q: 'איפה אתה עומד היום בעולם האיקומרס?', o: [['🌱', 'מתחיל לגמרי, עוד לא ממש מבין איך זה עובד'], ['📚', 'מבין את הבסיס, אבל עוד לא פתחתי חנות'], ['🛍️', 'פתחתי חנות, אבל עוד אין מכירות משמעותיות'], ['📈', 'יש לי חנות שמוכרת, ואני רוצה להגדיל אותה'], ['🏢', 'יש לי עסק אחר, ואני רוצה להוסיף מכירות אונליין']]},
      {k: 'למה עכשיו', q: 'מה קרה שהחלטת להתעניין בתחום הזה דווקא עכשיו?', o: [['💼', 'אני חווה משבר תעסוקתי'], ['📉', 'אני מתמודד עם קושי תזרימי'], ['🕊️', 'אני מרגיש שאין לי מספיק חופש היום'], ['🌍', 'הבנתי שהעולם הולך לכיוון הזה, ואני לא רוצה להישאר מאחור'], ['🤷', 'אין שום סיבה מיוחדת']]},
      {k: 'שם', c: 'name', q: 'איך קוראים לך?', n: 'שם פרטי מספיק', t: 'שם פרטי'},
      {k: 'וואטסאפ', c: 'phone', q: 'מה מספר הוואטסאפ שלך?', n: 'כאן נחזור אליך עם תשובה, אם יש התאמה', t: '050-0000000'},
      {k: 'עיסוק היום', q: 'במה אתה עוסק היום?', t: 'לדוגמה: שכיר בהייטק, עצמאי בשיפוצים, חייל משוחרר, סטודנט...', s: 1},
      {k: 'גיל', q: 'מה טווח הגילאים שלך?', o: [['🎒', 'מתחת ל־18'], ['🎓', '18–24'], ['💼', '25–34'], ['🏡', '35–44'], ['🧭', '45–54'], ['🌿', '55 ומעלה']]},
      {k: 'זמן בשבוע', q: 'כמה זמן בשבוע תוכל להקדיש לבניית העסק?', o: [['⏱️', 'פחות מ־5 שעות'], ['🕐', '5 עד 10 שעות'], ['🕒', '10 עד 20 שעות'], ['🔥', 'יותר מ־20 שעות']]},
      {k: 'מה עצר', q: 'בוא נהיה כנים: מה באמת עצר אותך עד היום?', o: [['🧭', 'לא ידעתי מאיפה מתחילים, אז לא התחלתי בכלל'], ['😰', 'פחד להפסיד כסף'], ['🧱', 'ניסיתי לבד ונתקעתי'], ['📅', 'תירצתי לעצמי שאין לי זמן, ודחיתי']]},
      {k: 'מה חסר', q: 'מה הדבר העיקרי שחסר לך היום כדי להקים חנות, או להגדיל את החנות שלך?', t: 'כתוב במילים שלך, אין תשובה לא נכונה', s: 1, long: 1},
      {k: 'אם כלום לא ישתנה', q: 'מה יקרה אם כלום לא ישתנה בזמן הקרוב?', o: [['🚨', 'אכנס לבעיה כלכלית שתשפיע עליי ועל המשפחה שלי'], ['🔧', 'אצטרך עבודה נוספת כדי לסגור את החודש'], ['🪞', 'ארגיש שלא עשיתי מספיק כדי לקחת אחריות על החיים שלי'], ['🔒', 'לא אוכל לאפשר לעצמי את החיים שאני רוצה'], ['😌', 'לא יקרה שום דבר, די סבבה לי גם עכשיו']]},
      {k: 'עסק אמיתי', q: 'איקומרס הוא עסק לכל דבר, לא "הכנסה פסיבית". הוא דורש זמן, מאמץ וגם הון התחלתי. איך זה מתיישב אצלך?', o: [['💪', 'ברור לי, ואני מוכן לעשות את מה שצריך'], ['🤝', 'אני מוכן, אבל יש לי מגבלות שצריך לבנות סביבן תוכנית'], ['🙅', 'לא, חיפשתי משהו שלא דורש השקעה']]},
      {k: 'תקציב', q: 'כמה אתה יכול להקצות לבניית העסק בחודשים הקרובים (ליווי, כלים ופרסום)?', n: 'התשובה עוזרת לנו להתאים לך את המסלול הנכון', o: [['🪙', 'עד 5,000 ₪'], ['💵', '5,000 עד 10,000 ₪'], ['💰', '10,000 עד 20,000 ₪'], ['🏦', '20,000 עד 50,000 ₪'], ['💎', 'מעל 50,000 ₪'], ['⛔', 'כרגע אין לי סכום פנוי']]},
      {k: 'מי מחליט', q: 'מי מקבל את ההחלטה על כניסה לתהליך כזה?', o: [['🦁', 'רק אני. החיים שלי, האחריות שלי'], ['🤝', 'אני, ויש לי גיבוי מלא מהסביבה'], ['👫', 'בעיקר אני, אבל זה תלוי גם במישהו נוסף (בן או בת זוג, הורים)'], ['🙅', 'כרגע ההחלטה לא בידיים שלי']]},
      {k: 'מוכנות', q: 'אם בשיחה יתברר שהמועדון מתאים לך, כמה אתה מוכן להתחיל?', o: [['🔥', 'לגמרי. בגלל זה אני רוצה את השיחה', '100%'], ['💪', 'כמעט. רק רוצה לוודא שזה מה שאני צריך', '90%'], ['🙂', 'אולי. כנראה אתחיל רק בהמשך', '50%'], ['👀', 'רק בודק כרגע', '10%']]},
      {k: 'שיחת זום', q: 'השלב הבא הוא שיחת התאמה אישית בזום, בלי עלות ובלי התחייבות. מגיעים מהבית, ממקום שקט עם אינטרנט טוב. נחזור אליך לתאם שעה. אתה מתחייב להגיע?', o: [['✅', 'כן. אעלה לזום בזמן, כמה דקות לפני'], ['📅', 'כן, רק צריך לתאם שעה שמתאימה לי'], ['⏸️', 'עדיין לא בטוח שאני רוצה שיחה']]}
    ];
    var N = Q.length, A = [], box = $('lsQ');
    var HOLD = 'https://lead-hold.aviv1988.workers.dev/hold';
    var HOOK = 'https://hook.eu2.make.com/vyco5ocnauh8o7ue72gj2lldn1wfv0xt';
    var lead = {}; try { lead = JSON.parse(localStorage.getItem('alm_lead') || '{}') || {}; } catch(e){}
    var LID = '', direct = false, sentFull = false;
    var stamp = function(){ return new Date().toLocaleString('he-IL', {timeZone: 'Asia/Jerusalem'}); };
    function lines(){ return A.map(function(a, i){ return a && !Q[i].c ? Q[i].k + ': ' + a : ''; }).filter(Boolean); }
    function hold(op, extra){
      if (QA) return Promise.resolve({ok: true});
      var body = {op: op, id: LID, name: lead.name, phone: lead.phone, total: N, where: where, dest: 'dl', lines: lines()};
      for (var k in extra) body[k] = extra[k];
      return fetch(HOLD, {method: 'POST', headers: {'Content-Type': 'text/plain'}, keepalive: true, body: JSON.stringify(body)})
        .then(function(r){ if (!r.ok) throw 0; return r; });
    }
    function toMake(o){ if (QA) return; try { fetch(HOOK, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }
    function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
    function bar(i){ var L = N - i - 1; return '<p style="margin:0 0 6px;font-size:12.5px;font-weight:600;color:#8a7d64;text-align:right">' + (L ? 'שאלה ' + (i + 1) + ' מתוך ' + N + ' · נשארו עוד ' + L : 'שאלה אחרונה') + '</p><div class="ls-qbar"><i><b style="width:' + (i / N * 100) + '%"></b></i></div>'; }
    var FB = 'https://hook.eu2.make.com/e27k6us2snsgxmqpnjkg95ybjg4vew6b';
    var DONE = 'https://hook.eu2.make.com/cayhydtpfqr67wouexp3we6431cv8do6';   /* Make 10253017: quiz finished → phone marked done; pre-meeting answers → hot-leads group */
    function toDone(o){ try { fetch(DONE, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }
    srcRef();   /* remember the source as soon as the quiz code loads */
    function intro(){
      if (PRE){
        box.innerHTML = '<p class="lab">לפני הפגישה שלנו</p>' +
          '<h3>שאלון קצר לפני פגישת ההתאמה</h3>' +
          '<p class="intro">כדי שנגיע מוכנים לפגישה ונתמקד בדיוק במה שחשוב לך, ענה על כמה שאלות קצרות.</p>' +
          '<button class="ls-btn" id="lsQGo">מתחילים ←</button>' +
          '<p class="ls-lock">2 דקות · הפרטים נשמרים רק אצלנו</p>';
        $('lsQGo').onclick = function(){ step(0); };
        return;
      }
      box.innerHTML = '<p class="lab">השלב הבא</p>' +
        '<h3>בדיקת התאמה למועדון האיקומרס</h3>' +
        '<p class="intro">המועדון מתאים לאנשים שמוכנים לבנות עסק אמיתי, ולכן לפני שמתקדמים אנחנו רוצים להכיר אותך.</p>' +
        '<div class="ls-fsteps"><span><i>1</i>שאלון התאמה</span><span><i>2</i>תשובה אם זה מתאים</span></div>' +
        '<button class="ls-btn" id="lsQGo">מתחילים ←</button>' +
        '<p class="ls-lock">2 דקות · הפרטים נשמרים רק אצלנו</p>';
      $('lsQGo').onclick = function(){ step(0); };
    }
    function contactErr(c, v){
      if (c === 'name') return v.replace(/[^A-Za-z֐-׿]/g, '').length < 2 ? 'רק שם פרטי, כדי שנדע איך לפנות אליך' : '';
      return /^(\+?972|0)5\d{8}$/.test(v.replace(/[^\d+]/g, '')) ? '' : 'מספר הוואטסאפ לא נראה מלא';
    }
    function srcRef(){   /* Aviv 20.11: lead source for Fireberry REF: ?ref=… (youtube, instagram…), Meta ads (utm_source=fb) → fb-ads; kept 30 days */
      var r = '';
      try {
        var q = new URLSearchParams(location.search), u = (q.get('utm_source') || '').toLowerCase();
        r = q.get('ref') || (/^(fb|facebook|ig|instagram|meta)$/.test(u) ? 'fb-ads' : u);
        r = (r || '').replace(/[^\w\-֐-׿.]/g, '').slice(0, 40);
        if (r) localStorage.setItem('cv_ref', JSON.stringify({r: r, t: Date.now()}));
        else { var o = JSON.parse(localStorage.getItem('cv_ref') || 'null'); if (o && Date.now() - o.t < 30 * 864e5) r = o.r; }
      } catch(x){}
      return r || PAGE;
    }
    function captured(){   /* once per quiz: going back and forth doesn't send twice */
      try { localStorage.setItem('alm_lead', JSON.stringify(lead)); } catch(x){}
      if (LID) return;
      LID = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
      var name = lead.name, phone = lead.phone;
      window.cvTrack && cvTrack('lead');
      hold('start').catch(function(){ direct = true; toMake({source: 'course-readiness', stage: 'lead', submitted_at: stamp(), name: name, phone: phone, summary: '📝 ליד מ' + where + ': השאיר פרטים באמצע שאלון ההתאמה\n' + name + ' · ' + phone}); });
      try { window.fbq && fbq('track', 'Lead'); } catch(x){}
      if (!QA) replay(name, phone);
      if (!QA) later(function(){ try { fetch(FB, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify({id: LID, payload: {'השם שלך': name, 'טלפון': phone, form_title: 'שאלון התאמה club-vsl', ref: srcRef()}})}); } catch(x){} });
    }
    function next(i){
      if (LID && !direct && !sentFull && i < N - 1) hold('update').catch(function(){});
      i < N - 1 ? step(i + 1, Q[i].c === 'phone') : done();
    }
    function step(i, fresh){
      if (PRE && Q[i] && Q[i].c){   /* pre-meeting link: name and WhatsApp are known, skip them in both directions */
        var j = i + ((step.last != null && step.last > i) ? -1 : 1); if (j < 0) j = i + 1;
        return j > N - 1 ? done() : step(j, false);
      }
      step.last = i;
      window.cvTrack && cvTrack('q', i + 1);
      var q = Q[i], h = (fresh ? '<div class="ls-okbar">תודה ' + esc(lead.name.split(' ')[0]) + ', עוד כמה שאלות קצרות</div>' : '') + bar(i) + '<p class="ls-qq">' + q.q + '</p>' + (q.n ? '<p class="ls-qn">' + q.n + '</p>' : '');
      if (q.t) h += (q.long ? '<textarea class="ls-in ls-ta" id="lsQT" rows="4"' : '<input class="ls-in" id="lsQT"' + (q.c === 'phone' ? ' type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:right"' : q.c === 'name' ? ' autocomplete="given-name"' : '')) + ' placeholder="' + q.t + '">' + (q.long ? '</textarea>' : '') + '<p class="ls-err" id="lsQE"></p><button class="ls-btn" id="lsQNx">המשך ←</button>';
      else h += '<div class="ls-opts">' + q.o.map(function(o, j){ return '<button class="ls-opt" data-j="' + j + '"><span class="e">' + String.fromCharCode(65 + j) + '</span><span class="tx">' + o[1] + '</span>' + (o[2] ? '<span class="lv">' + o[2] + '</span>' : '') + '</button>'; }).join('') + '</div>';
      if (i) h += '<button class="ls-back" id="lsQB">→ חזרה</button>';
      box.innerHTML = h;
      if (q.t){
        var f = $('lsQT'); if (A[i]) f.value = A[i]; else if (q.c) f.value = q.c === 'name' ? (lead.name || '').split(' ')[0] : (lead.phone || '');
        if (!q.long) f.onkeydown = function(e){ if (e.key === 'Enter') $('lsQNx').click(); };
        $('lsQNx').onclick = function(){
          var v = f.value.trim().replace(/\s+/g, ' ');
          if (q.c){ var er = contactErr(q.c, v); if (er){ var e2 = $('lsQE'); e2.textContent = er; e2.style.display = 'block'; return; }
            if (q.c === 'name') lead.name = v.slice(0, 60); else lead.phone = v.replace(/[^\d+]/g, '');
            A[i] = q.c === 'name' ? lead.name : lead.phone; if (q.c === 'phone') captured(); next(i); return; }
          if (v.length < 2){ var e = $('lsQE'); e.textContent = 'כמה מילים מספיקות'; e.style.display = 'block'; return; }
          A[i] = v.slice(0, 280); next(i);
        };
      }
      else [].forEach.call(box.querySelectorAll('.ls-opt'), function(b){ b.onclick = function(){ var o = q.o[+b.getAttribute('data-j')]; A[i] = o[1] + (o[2] ? ' (' + o[2] + ')' : ''); next(i); }; });
      if (i) $('lsQB').onclick = function(){ step(i - 1); };
      box.scrollIntoView({block: 'nearest', behavior: 'smooth'});
    }

    /* ===== hot / warm / cold (Aviv 24.11) ===== */
    var TIERS = !!CFG.TIERS || /[?&]cal=1\b/.test(location.search);
    var BOOK = 'https://aviv.webi-web.com/book';
    var WA_COLD = 'https://wa.me/972528475377?text=' + encodeURIComponent('היי הגעתי ' + (/live-record/.test(location.pathname) ? 'מהקלטת השידור' : 'מהסיור במועדון') + ' ויש לי שאלה');
    function ans(k){
      for (var i = 0; i < N; i++) if (Q[i].k === k){
        var q = Q[i]; if (!q.o || !A[i]) return -1;
        for (var j = 0; j < q.o.length; j++) if (A[i].indexOf(q.o[j][1]) === 0) return j;
        return -1;
      }
      return -1;
    }
    function tierOf(){
      var age = ans('גיל'), bud = ans('תקציב'), biz = ans('עסק אמיתי'), dec = ans('מי מחליט'), rdy = ans('מוכנות'), zm = ans('שיחת זום'),
          tm = ans('זמן בשבוע'), why = ans('למה עכשיו'), nch = ans('אם כלום לא ישתנה');
      var cold = [];
      if (age === 0) cold.push('מתחת ל־18');
      if (bud === 5) cold.push('אין תקציב פנוי');
      if (biz === 2) cold.push('חיפש משהו בלי השקעה');
      if (dec === 3) cold.push('ההחלטה לא בידיים שלו');
      if (rdy === 3) cold.push('רק בודק');
      if (zm === 2) cold.push('לא בטוח שרוצה שיחה');
      if (cold.length) return {t: 'cold', label: 'ליד קר', line: '⚪ ליד קר (' + cold.join(', ') + '): קיבל תכנים + וואטסאפ ל־052-8475377'};
      var miss = [];
      if (!(bud >= 1 && bud <= 4)) miss.push('תקציב עד 5,000');
      if (!(rdy === 0 || rdy === 1)) miss.push('מוכנות 50%');
      if (!(zm === 0 || zm === 1)) miss.push('זום');
      if (!(dec === 0 || dec === 1)) miss.push('תלוי גם במישהו נוסף');
      if (!(tm >= 1)) miss.push('פחות מ־5 שעות בשבוע');
      if (why === 4 || why < 0) miss.push('אין סיבה מיוחדת עכשיו');
      if (nch === 4 || nch < 0) miss.push('סבבה לו גם עכשיו');
      if (!(biz === 0 || biz === 1)) miss.push('עסק אמיתי');
      if (!miss.length) return {t: 'hot', label: 'ליד חם', line: '🔥 ליד חם: קיבל את דף קביעת הפגישה'};
      return {t: 'warm', label: 'ליד פושר', line: '🟡 ליד פושר (' + miss.join(', ') + '): קיבל את דף קביעת הפגישה'};
    }
    function goTo(sel){ closeQuiz(); var el = document.querySelector(sel); if (el) setTimeout(function(){ el.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 80); }
    function card(n, title, sub, attrs){ return '<' + (attrs.href ? 'a' : 'button type="button"') + ' class="tz-card"' + (attrs.href ? ' href="' + attrs.href + '" target="_blank" rel="noopener"' : '') + (attrs.go ? ' data-go="' + attrs.go + '"' : '') + '><i>' + n + '</i><span><b>' + title + '</b><small>' + sub + '</small></span></' + (attrs.href ? 'a' : 'button') + '>'; }
    function wireCards(){ [].forEach.call(box.querySelectorAll('[data-go]'), function(b){ b.onclick = function(){ goTo(b.getAttribute('data-go')); }; }); }
    /* next live webinar: every day at 20:00 Israel time, no Friday. Same rule as webinar/live.js */
    function nextWeb(){
      var p = {}; new Intl.DateTimeFormat('en-GB', {timeZone: 'Asia/Jerusalem', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; });
      var d0 = Date.UTC(+p.year, +p.month - 1, +p.day), t = new Date(d0 + (+p.hour >= 20 ? 864e5 : 0));
      if (t.getUTCDay() === 5) t = new Date(t.getTime() + 864e5);
      var dd = Math.round((t.getTime() - d0) / 864e5), w = t.getUTCDay(), day = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'][w];
      return (dd === 0 ? (w === 6 ? 'הערב, מוצאי שבת' : 'היום, יום ' + day) : dd === 1 ? (w === 6 ? 'מחר, מוצאי שבת' : 'מחר, יום ' + day) : (w === 6 ? 'מוצאי שבת' : 'יום ' + day)) + ' ' + t.getUTCDate() + '.' + (t.getUTCMonth() + 1) + ' בשעה 20:00';
    }
    function tierScreen(TR, name, phone){
      var first = esc(name.split(' ')[0]);
      window.cvTrack && cvTrack('tier', null, TR.t);
      var REF = '?ref=club-vsl-' + TR.t;
      if (TR.t === 'cold'){
        box.innerHTML = '<div class="ls-res"><p class="lab">השאלון התקבל</p><h3>תודה ' + first + ', הצעד הבא שלך הוא הוובינר החינמי</h3>' +
          '<p class="tz-p">שידור חי בזום, עם שאלות ותשובות.<br>השידור הקרוב:<br><b>' + nextWeb() + '</b></p>' +
          '<a class="ls-btn" id="tzWeb" href="https://www.avivmalka.com/webinar-live' + REF + '" target="_blank" rel="noopener">לשמור לי מקום בוובינר</a>' +
          '<p class="tz-p" style="margin:26px auto 12px">עד השידור, שווה לראות:</p>' +
          '<div class="tz-cards">' + card(1, 'הסרטון המלא', 'איך עובד המועדון ומה עושים בו בפועל, 17 דקות', {href: 'https://www.avivmalka.com/club-vsl' + REF}) +
          card(2, 'סיפורים של חברי המועדון', 'אנשים שהתחילו מאותה נקודה שלך', {href: 'https://www.avivmalka.com/club-vsl' + REF + '#voices'}) + '</div>' +
          '<a class="tz-link" id="tzWa" href="' + WA_COLD + '" target="_blank" rel="noopener">מעדיף לדבר איתנו? כתוב לנו בוואטסאפ</a></div>';
        $('tzWa').onclick = function(){ window.cvTrack && cvTrack('wa'); };
        wireCards();
      } else {
        box.innerHTML = '<div class="ls-res"><p class="lab">עברת לשלב הבא</p><h3>' + first + ', בוא נקבע את שיחת ההתאמה</h3>' +
          '<p class="tz-sub">לפי התשובות שלך, יש התאמה לשלב הבא: שיחת התאמה אישית, בלי עלות ובלי התחייבות. בוחרים יום ושעה שנוחים לך, וזהו.</p>' +
          '<a class="ls-btn" id="tzBook" href="' + BOOK + '" target="_blank" rel="noopener">לבחירת יום ושעה לשיחה</a>' +
          '<a class="tz-link" href="' + WA + '" target="_blank" rel="noopener">אף שעה לא מתאימה? כתוב לנו בוואטסאפ</a></div>';
        $('tzBook').onclick = function(){ window.cvTrack && cvTrack('book'); };
      }
      box.scrollIntoView({block: 'start', behavior: 'smooth'});
    }
    function done(){
      if (PRE){
        var TP = TIERS ? tierOf() : null;
        if (!sentFull) toDone({pre: PRE, source: 'club-vsl-pre', profile: TP ? TP.label : '', summary: (TP ? TP.line.split(':')[0] + '\n\n' : '') + lines().join('\n')});
        sentFull = true;
        box.innerHTML = '<div class="ls-res"><p class="lab">השאלון התקבל</p>' +
          '<h3>תודה, קיבלנו את התשובות</h3>' +
          '<p class="why">ככה נגיע מוכנים לפגישה ונוכל להתמקד בדיוק במה שחשוב לך. נתראה בקרוב!</p></div>';
        box.scrollIntoView({block: 'start', behavior: 'smooth'});
        return;
      }
      window.cvTrack && cvTrack('done');
      var name = lead.name, phone = lead.phone, L2 = lines().join('\n');
      var TR = TIERS ? tierOf() : null;
      var summary = (TR ? TR.line + '\n\n' : '') + 'שאלון התאמה למועדון, ' + where + '\n' + name + ' · ' + phone + '\n\n' + L2;
      var full = {source: 'course-readiness', stage: 'full', submitted_at: stamp(), name: name, phone: phone, score: '', profile: TR ? TR.label : 'בדיקת התאמה', answers: Q.map(function(q, i){ return {q: q.k, a: A[i] || ''}; }), summary: summary};
      if (!sentFull && !QA) toDone({pre: '', source: 'club-vsl', name: name, phone: phone, profile: full.profile, summary: (TR ? TR.line + '\n\n' : '') + L2});   /* phone marked done → no reminder before the meeting; summary → Fireberry pcfquizsummary → ToChat note (Aviv 20/12) */
      if (sentFull) {} else if (direct || !LID) toMake(full); else hold('finish', {full: {score: 0, profile: TR ? TR.label : 'בדיקת התאמה', summary: summary}}).catch(function(){ toMake(full); });
      sentFull = true;
      if (TR){ tierScreen(TR, name, phone); return; }
      box.innerHTML = '<div class="ls-res"><p class="lab">השאלון התקבל</p>' +
        '<h3>תודה ' + esc(name.split(' ')[0]) + ', עברת לשלב הבא</h3>' +
        '<p class="why">השלב הבא הוא שיחת התאמה אישית בזום. שלח לנו עכשיו הודעה בוואטסאפ כדי לשריין את המקום שלך, ונחזור אליך לתאם שעה.</p>' +
        '<ol class="ls-fnext"><li><b>שולחים הודעה בוואטסאפ</b><span>בכפתור למטה, ההודעה כבר כתובה</span></li><li><b>מתאמים שעה לשיחה</b><span>נחזור אליך אישית עם זמנים</span></li><li><b>עולים לזום בזמן</b><span>מהבית, ממקום שקט, כמה דקות לפני</span></li></ol>' +
        '<a class="ls-btn wa" href="' + WA + '" target="_blank" rel="noopener">לתיאום שיחת הזום בוואטסאפ</a>' +
        '<p class="ls-done">לוחצים שלח, ונחזור אליך לתאם את השיחה.</p></div>';
      
      box.scrollIntoView({block: 'start', behavior: 'smooth'});
    }
    intro();
  }


  fit(WHERE);
  if (/[?&#](quiz|fitquiz)\b/.test(location.search + location.hash)) setTimeout(openQuiz, 600);
})();
