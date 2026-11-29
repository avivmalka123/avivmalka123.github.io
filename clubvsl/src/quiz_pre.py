# Aviv 28.11.2026: "שאלון לפני פגישה". An hour before every booked meeting, Make 10253017's sister scenario
# (תזכורת שאלון שעה לפני פגישה) WhatsApps everyone who hasn't finished this quiz a link: club-vsl?pre=<Fireberry account id>.
# On that link the quiz opens right away, skips name + WhatsApp (we already have them in Fireberry) and the answers
# go to Make 10253017, which posts them to the "לידים רותחים טפסים/וובינר" group titled "🗓️ זה שאלון לפני פגישת התאמה".
# Every normal finish on the page is reported to the same hook too, so that phone is marked done (no reminder).
# PRE visits count as QA: no A/B stats, no Lead pixel, no new Fireberry lead, no lead-hold message.

DONE = 'https://hook.eu2.make.com/cayhydtpfqr67wouexp3we6431cv8do6'

INTRO_PRE = r"""      if (PRE){
        box.innerHTML = '<p class="lab">לפני הפגישה שלנו</p>' +
          '<h3>שאלון קצר לפני פגישת ההתאמה</h3>' +
          '<p class="intro">כדי שנגיע מוכנים לפגישה ונתמקד בדיוק במה שחשוב לך, ענה על כמה שאלות קצרות.</p>' +
          '<button class="ls-btn" id="lsQGo">מתחילים ←</button>' +
          '<p class="ls-lock">2 דקות · הפרטים נשמרים רק אצלנו</p>';
        $('lsQGo').onclick = function(){ step(0); };
        return;
      }
"""

DONE_PRE = r"""      if (PRE){
        var TP = TIERS ? tierOf() : null;
        if (!sentFull) toDone({pre: PRE, source: 'club-vsl-pre', profile: TP ? TP.label : '', summary: (TP ? TP.line.split(':')[0] + '\n\n' : '') + lines().join('\n')});
        sentFull = true;
        box.innerHTML = '<div class="ls-res"><p class="lab">השאלון התקבל</p>' +
          '<h3>תודה, קיבלנו את התשובות</h3>' +
          '<p class="why">ככה נגיע מוכנים לפגישה ונוכל להתמקד בדיוק במה שחשוב לך. נתראה בקרוב!</p></div>';
        box.scrollIntoView({block: 'start', behavior: 'smooth'});
        return;
      }
"""


def apply(fit):
    """quiz part (runs after quiz_contact + quiz_tiers)."""
    def R(a, b, n=1):
        nonlocal fit
        assert fit.count(a) == n, (fit.count(a), a[:80])
        fit = fit.replace(a, b)
    i = fit.index("    var FB = '"); j = fit.index('\n', i) + 1
    fit = (fit[:j] + "    var DONE = '" + DONE + "';   /* Make 10253017: quiz finished → phone marked done; pre-meeting answers → hot-leads group */\n"
           "    function toDone(o){ try { fetch(DONE, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }\n" + fit[j:])
    R("    function intro(){\n", "    function intro(){\n" + INTRO_PRE)
    R("    function step(i, fresh){\n",
      "    function step(i, fresh){\n"
      "      if (PRE && Q[i] && Q[i].c){   /* pre-meeting link: name and WhatsApp are known, skip them in both directions */\n"
      "        var j = i + ((step.last != null && step.last > i) ? -1 : 1); if (j < 0) j = i + 1;\n"
      "        return j > N - 1 ? done() : step(j, false);\n"
      "      }\n"
      "      step.last = i;\n")
    R("    function done(){\n", "    function done(){\n" + DONE_PRE)
    R("      if (sentFull) {} else if (direct || !LID) toMake(full);",
      "      if (!sentFull && !QA) toDone({pre: '', source: 'club-vsl', name: name, phone: phone, profile: full.profile, summary: ''});   /* phone marked done → no reminder before the meeting */\n"
      "      if (sentFull) {} else if (direct || !LID) toMake(full);")
    return fit


QA_OLD = "  var QA = /[?&](qa=1|ab=[ab]|test=1)\\b/i.test(location.search) || /kajabi\\.com/.test(document.referrer);   /* Kajabi editor/preview visits don't count */\n"
QA_NEW = QA_OLD + ("  var PRE = (new URLSearchParams(location.search).get('pre') || '').replace(/[^A-Za-z0-9\\-]/g, '').slice(0, 64);   /* pre-meeting link (quiz_pre.py) */\n"
                   "  if (PRE) QA = true;\n")
OPEN_OLD = "  if (/[#&?](quiz|cvQuiz)\\b/.test(location.hash + location.search)) setTimeout(function(){ window.cvOpenQuiz('url'); }, 600);"
OPEN_NEW = "  if (PRE || /[#&?](quiz|cvQuiz)\\b/.test(location.hash + location.search)) setTimeout(function(){ window.cvOpenQuiz(PRE ? 'pre' : 'url'); }, 600);"


def apply_our(our):
    """page part: the PRE flag next to QA, and open the quiz right away on a pre-meeting link."""
    assert our.count(QA_OLD) == 1 and our.count(OPEN_OLD) == 1
    return our.replace(QA_OLD, QA_NEW).replace(OPEN_OLD, OPEN_NEW)
