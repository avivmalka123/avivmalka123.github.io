/* Aviv Malka course page: lesson (loaded from Kajabi; the original sections stay in the DOM so forms/webhooks keep working) */
(function(){
 var root=document.getElementById('ls-root'); if(!root){root=document.createElement('div');root.id='ls-root';document.body.appendChild(root);}
 try{ document.body.style.background='#FAF8F3'; document.querySelectorAll('[data-section-id], section.section, header.header, footer.footer').forEach(function(el){ if(!el.contains(root)){ el.style.position='absolute'; el.style.left='-9999px'; el.style.height='0'; el.style.overflow='hidden'; } }); }catch(e){}
 root.innerHTML="<!-- ===== Aviv Malka · free course lesson pages hinam1-5 (one script, lesson number from ?l=) · new brand ===== -->\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800;900&display=swap\" rel=\"stylesheet\">\n<style>\n.ls{--bg:#FAF8F3;--card:#FFFFFF;--line:#E8E3D8;--ink:#121318;--ink2:#2a2c35;--mute:#5F6170;--gold:#F2B705;--gold2:#E08A00;--soft:#FFF6DA;--ok:#16A34A;--okbg:#EEF9F1;\ndirection:rtl;text-align:right;font-family:'Heebo',Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55;-webkit-font-smoothing:antialiased}\n.ls *{box-sizing:border-box}.ls img{max-width:100%;display:block}\n#ls h1,#ls h2,#ls h3,#ls h4,#ls p,#ls li,#ls span,#ls b,#ls a,#ls button,#ls small{font-family:'Heebo',Arial,sans-serif;letter-spacing:normal;text-transform:none}\n#ls h1,#ls h2,#ls h3,#ls h4{color:var(--ink)}\n.ls-w{max-width:760px;margin:0 auto;padding:0 18px}\n.ls-top{display:flex;align-items:center;justify-content:space-between;padding:18px 0 0}\n.ls-brand{font-weight:900;font-size:18px}.ls-brand i{font-style:normal;color:var(--gold2)}\n.ls-tag{font-weight:800;font-size:13px;color:var(--mute);letter-spacing:.1em}\n.ls-steps{display:flex;gap:6px;margin:18px 0 0}\n.ls-steps a,.ls-steps span{flex:1;display:flex;flex-direction:column;gap:6px;text-decoration:none;color:var(--mute);font-size:12.5px;font-weight:800;text-align:center}\n.ls-steps i{height:7px;border-radius:7px;background:#ECE7DA}\n.ls-steps .done i{background:var(--ok)}.ls-steps .done{color:var(--ok)}\n.ls-steps .now i{background:linear-gradient(90deg,var(--gold2),var(--gold))}.ls-steps .now{color:var(--ink)}\n.ls-head{padding:22px 0 0;text-align:center}\n.ls-pill{display:inline-block;background:var(--soft);border:1px solid #F5D77A;color:#7A5300;border-radius:999px;padding:6px 14px;font-weight:800;font-size:14.5px;margin:0 0 12px}\n#ls h1{font-size:clamp(27px,6.8vw,42px);line-height:1.14;font-weight:900;margin:0 0 10px;text-wrap:balance}\n#ls h1 em{font-style:normal;background:linear-gradient(180deg,transparent 58%,#FFE07A 58%);padding:0 2px}\n.ls-sub{color:var(--mute);font-size:clamp(16px,4vw,19px);max-width:600px;margin:0 auto 18px;text-wrap:balance}\n.ls-video{position:relative;border-radius:20px;overflow:hidden;background:#000;box-shadow:0 30px 60px -30px rgba(30,20,0,.5),0 0 0 1px var(--line)}\n.ls-video .yt{position:relative;padding-top:56.25%}.ls-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}\n.ls-tools{display:grid;gap:10px;margin:16px 0 0}\n.ls-tool{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;text-decoration:none;color:var(--ink);box-shadow:0 12px 30px -26px rgba(0,0,0,.4)}\n.ls-tool .ic{flex:none;width:46px;height:46px;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;font-size:24px}\n.ls-tool b{display:block;font-size:17px}.ls-tool small{color:var(--mute);font-size:14px}\n.ls-tool .go{margin-right:auto;font-weight:900;color:#1a1205;background:linear-gradient(180deg,#FFD84D,var(--gold) 50%,var(--gold2));border-radius:10px;padding:8px 12px;font-size:14.5px;white-space:nowrap}\n.ls-next{margin:22px 0 0;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:20px;box-shadow:0 18px 40px -30px rgba(0,0,0,.3)}\n.ls-next .lab{font-weight:800;font-size:13px;letter-spacing:.14em;color:var(--gold2);margin:0 0 6px}\n.ls-next h3{margin:0 0 6px;font-size:21px;font-weight:900;line-height:1.3}\n.ls-next p{margin:0 0 16px;color:var(--mute);font-size:16px}\n.ls-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:16px;padding:19px 18px;cursor:pointer;font-size:20px;font-weight:900;color:#1a1205;text-decoration:none;\nbackground:linear-gradient(180deg,#FFD84D,var(--gold) 50%,var(--gold2));box-shadow:0 14px 30px -10px rgba(224,138,0,.6);animation:lsg 2.6s ease-in-out infinite}\n@keyframes lsg{0%,100%{box-shadow:0 14px 30px -10px rgba(224,138,0,.6)}50%{box-shadow:0 14px 40px -6px rgba(224,138,0,.85)}}\n.ls-btn.wa{background:linear-gradient(180deg,#3BDC7A,#1FA855);color:#fff;box-shadow:0 14px 30px -10px rgba(31,168,85,.6);animation:none}\n.ls-done{display:flex;align-items:center;justify-content:center;gap:8px;color:var(--mute);font-size:14px;margin-top:10px}\n.ls-final{margin:22px 0 0;background:linear-gradient(160deg,#FFF6DA,#FFFDF5);border:1px solid #F5D77A;border-radius:22px;padding:22px 20px}\n.ls-final p{margin:0 0 10px;font-size:17.5px;color:#3a3220}\n.ls-final b{color:#7A5300}\n.ls-sec{padding:46px 0 0}\n#ls h2{font-size:clamp(24px,5.8vw,32px);font-weight:900;margin:0 0 14px;line-height:1.15;text-wrap:balance}\n.ls-eye{display:block;color:var(--gold2);font-weight:800;font-size:13.5px;letter-spacing:.14em;margin:0 0 6px}\n.ls-ba{display:grid;gap:12px}\n.ls-story{background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -32px rgba(0,0,0,.35)}\n.ls-story-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 0}\n.ls-story-h b{font-size:20px;font-weight:900}\n.ls-story-h span{background:var(--okbg);color:var(--ok);border-radius:10px;padding:3px 10px;font-weight:800;font-size:14.5px}\n.ls-bae{display:grid;grid-template-columns:1fr 34px 1fr;gap:6px;padding:12px 16px 16px}\n.ls-bae div{border-radius:14px;padding:12px;font-size:15.5px;line-height:1.45}\n.ls-bae .b{background:#F6F4EF;color:var(--mute)}.ls-bae .a{background:var(--okbg);color:#14532d}\n.ls-bae i{display:block;font-style:normal;font-weight:900;font-size:12.5px;letter-spacing:.1em;margin-bottom:4px}\n.ls-bae .ar{display:flex;align-items:center;justify-content:center;color:var(--gold2);font-weight:900;font-size:22px;padding:0;background:none}\n.ls-vg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}\n.ls-vc{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;min-width:0}\n.ls-play{position:relative;display:block;width:100%;aspect-ratio:16/9;max-width:100%;border:0;padding:0;cursor:pointer;background:#111}\n.ls-play img{width:100%;height:100%;object-fit:cover}\n.ls-play:after{content:\"\";position:absolute;left:10px;bottom:10px;width:46px;height:46px;border-radius:50%;background:rgba(242,183,5,.95) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M8 5v14l11-7z' fill='%231a1205'/%3E%3C/svg%3E\") center/22px no-repeat}\n.ls-vc .c{padding:10px 12px 12px}.ls-vc b{font-size:15.5px}.ls-vc small{display:block;color:var(--mute);font-size:13.5px}\n.ls-shots{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;margin-top:12px;scroll-snap-type:x mandatory}\n.ls-shots img{flex:none;width:170px;height:260px;object-fit:cover;object-position:top;border-radius:14px;border:1px solid var(--line);scroll-snap-align:start;cursor:zoom-in;background:#fff}\n.ls-small{color:#8a8c98;font-size:12.5px;margin:8px 0 0}\n.ls-foot{color:#8a8c98;font-size:12px;text-align:center;padding:40px 18px 30px}\n.ls-lb{position:fixed;inset:0;z-index:10000;background:rgba(10,10,14,.92);display:none;align-items:center;justify-content:center;padding:18px}\n.ls-lb.on{display:flex}.ls-lb .v{width:min(960px,96vw);aspect-ratio:16/9}.ls-lb .v.tall{width:min(420px,92vw);aspect-ratio:9/16}\n.ls-lb iframe{width:100%;height:100%;border:0;border-radius:12px;background:#000}.ls-lb img{max-height:92vh;border-radius:12px}\n.ls-q{margin:18px 0 0;background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px 18px;box-shadow:0 24px 50px -34px rgba(0,0,0,.35)}\n.ls-q .lab{font-weight:800;font-size:13px;letter-spacing:.14em;color:var(--gold2);margin:0 0 6px}\n.ls-q h3{margin:0 0 6px;font-size:23px;font-weight:900;line-height:1.25;text-wrap:balance}\n.ls-q .intro{margin:0 0 16px;color:var(--mute);font-size:16px}\n.ls-qbar{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-weight:800;font-size:13.5px;color:var(--mute)}\n.ls-qbar i{flex:1;height:7px;border-radius:7px;background:#ECE7DA;overflow:hidden}.ls-qbar i b{display:block;height:100%;background:linear-gradient(90deg,var(--gold2),var(--gold));transition:width .35s}\n.ls-qq{font-size:19px;font-weight:900;margin:0 0 12px;line-height:1.35}\n.ls-opts{display:grid;gap:9px}\n.ls-opt{display:flex;align-items:center;gap:12px;width:100%;text-align:right;background:#FBFAF6;border:1.5px solid var(--line);border-radius:14px;padding:14px 15px;font-size:16.5px;font-weight:700;color:var(--ink);cursor:pointer;font-family:inherit;transition:border-color .15s,background .15s}\n.ls-opt:hover{border-color:var(--gold);background:var(--soft)}\n.ls-opt .e{font-size:22px;flex:none}\n.ls-scale{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}\n.ls-scale .ls-opt{justify-content:center;font-size:19px;font-weight:900;padding:14px 0}\n.ls-scl{display:flex;justify-content:space-between;color:var(--mute);font-size:13px;margin-top:8px}\n.ls-back{background:none;border:0;color:var(--mute);font-size:14px;margin-top:12px;cursor:pointer;font-family:inherit;padding:0}\n.ls-res{text-align:center}\n.ls-ring{width:150px;height:150px;margin:4px auto 10px;position:relative}\n.ls-ring svg{width:100%;height:100%;transform:rotate(-90deg)}\n.ls-ring .n{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:40px;line-height:1}\n.ls-ring .n small{font-size:13px;color:var(--mute);font-weight:800;margin-top:4px}\n.ls-res h3{margin:6px 0 8px}\n.ls-res .why{color:var(--ink2);font-size:16.5px;margin:0 auto 14px;max-width:520px}\n.ls-gap{background:var(--soft);border:1px solid #F5D77A;border-radius:16px;padding:16px 16px 14px;text-align:right;margin:0 0 16px;font-size:16px;color:#3a3220;line-height:1.6}\n.ls-gap p{margin:0 0 8px}.ls-gap .t{font-weight:900;font-size:17px;color:var(--ink)}.ls-gap .m b{color:#7A5300}\n.ls-gap .ask{margin:10px 0 0;padding:10px 12px;background:#fff;border-right:4px solid var(--gold);border-radius:10px;font-weight:800;color:var(--ink)}\n.ls-prof{display:flex;align-items:center;gap:14px;text-align:right;background:linear-gradient(160deg,#FFF6DA,#FFFDF5);border:1px solid #F5D77A;border-radius:16px;padding:14px 16px;margin:6px 0 14px}\n.ls-prof .ic{flex:none;width:54px;height:54px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 6px 16px -10px rgba(0,0,0,.3)}\n.ls-prof small{display:block;color:var(--gold2);font-weight:800;font-size:12.5px;letter-spacing:.08em}.ls-prof b{display:block;font-size:22px;font-weight:900;line-height:1.2}\n.ls-prof p{margin:2px 0 0;color:var(--ink2);font-size:15px;line-height:1.5}\n.ls-opt .tx{flex:1}.ls-opt .lv{flex:none;background:var(--soft);border:1px solid #F5D77A;color:#7A5300;border-radius:999px;padding:2px 10px;font-size:13.5px;font-weight:900}\n.ls-in{width:100%;border:1.5px solid var(--line);border-radius:14px;padding:15px;font-size:17px;font-family:inherit;margin:0 0 10px;background:#FBFAF6;color:var(--ink)}\n.ls-in:focus{outline:0;border-color:var(--gold)}\n.ls-err{display:none;color:#B42318;font-weight:700;font-size:14.5px;margin:0 0 10px}\n.ls-tease{background:#FBFAF6;border:1px dashed #E3C766;border-radius:16px;padding:12px 14px;margin:0 0 14px}\n.ls-tease p{margin:0 0 8px !important;font-weight:900;font-size:15px;color:var(--ink)}\n.ls-tease div{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.ls-tease span{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:9px 10px;font-weight:800;font-size:15px;filter:blur(2.2px);user-select:none}\n.ls-tease i{font-style:normal;font-size:20px;filter:none}\n.ls-lock{color:var(--mute);font-size:13.5px;text-align:center;margin:10px 0 0 !important}\n.ls-gap .quote{margin:0 0 10px;padding:10px 12px;background:#fff;border-radius:10px;font-size:15.5px}\n.ls-okbar{background:var(--okbg);color:#14532d;border:1px solid #CBEBD5;border-radius:12px;padding:10px 12px;font-weight:800;font-size:15px;margin:0 0 14px}\n.ls-hint{display:block;text-align:center;color:var(--mute);font-weight:700;font-size:15px;margin:12px 0 0}\n.ls-hint b{color:var(--ink)}\n.ls-next.simple{padding:16px 18px;text-align:center}\n.ls-next.simple .nx{color:var(--mute);font-size:15px;margin:0 0 12px}\n.ls-next.simple .nx b{color:var(--ink)}\n.ls-next.simple .ok{display:none;font-weight:900;font-size:19px;color:var(--ok);margin:0 0 10px}\n.ls-next.simple.done{border:2px solid #BFE6CB;background:var(--okbg)}\n.ls-next.simple.done .ok{display:block}\n.ls-sticky{position:fixed;left:12px;right:12px;bottom:12px;z-index:9997;max-width:560px;margin:0 auto;display:none}\n.ls-sticky.show{display:block;animation:lsup .3s ease}@keyframes lsup{from{transform:translateY(120%)}to{transform:none}}\n.ls-sticky .ls-btn{padding:16px;font-size:18px}\n.ls-q.mini{text-align:center;padding:22px 18px}\n.ls-q.mini h3{font-size:clamp(26px,6.4vw,32px);margin:0 0 6px}\n.ls-q.mini .intro{margin:0 0 14px;font-size:16.5px}\n.ls-q.mini .ls-tease{background:none;border:0;padding:0;margin:0 0 14px}\n.ls-q.mini .ls-tease div{grid-template-columns:repeat(4,1fr);gap:6px}\n.ls-q.mini .ls-tease span{flex-direction:column;gap:2px;padding:8px 4px;font-size:12.5px;justify-content:center;text-align:center}\n.ls-alt{display:block;text-align:center;color:var(--mute);font-size:14.5px;margin-top:12px}\n.ls-alt a{color:#1FA855;font-weight:800}\n#ls.full .ls-w{max-width:940px}\n#ls.full .ls-tools{max-width:760px;margin:20px auto 0}\n#ls.full .ls-cta{max-width:760px;margin:12px auto 0}\n#ls.full .ls-q{max-width:760px;margin:20px auto 0}\n.ls-fsteps{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:0 0 14px}\n.ls-fsteps span{display:flex;flex-direction:column;align-items:center;gap:4px;background:#FBFAF6;border:1px solid var(--line);border-radius:12px;padding:9px 4px;font-size:12.5px;font-weight:800;color:var(--ink2);text-align:center}\n.ls-fsteps i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--gold2),var(--gold));color:#1a1205;font-size:13px;font-weight:900}\n.ls-who{text-align:center;color:var(--mute);font-size:15px;margin:0 0 10px}.ls-who b{color:var(--ink)}.ls-who button{background:none;border:0;padding:0;font:inherit;color:var(--gold2);font-weight:800;text-decoration:underline;cursor:pointer}\n.ls-qn{margin:-6px 0 12px;color:var(--mute);font-size:14px}\n.ls-ta{resize:vertical;min-height:110px;line-height:1.5}\n.ls-fnext{list-style:none;counter-reset:f;padding:0;margin:0 auto 16px;max-width:460px;text-align:right;display:grid;gap:8px}\n.ls-fnext li{counter-increment:f;display:grid;grid-template-columns:30px 1fr;column-gap:10px;align-items:center;background:#FBFAF6;border:1px solid var(--line);border-radius:12px;padding:10px 12px}\n.ls-fnext li:before{content:counter(f);grid-row:span 2;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--okbg);color:#14532d;font-weight:900}\n.ls-fnext b{font-size:15.5px}.ls-fnext span{color:var(--mute);font-size:13.5px}\n@media (max-width:540px){.ls-vg{grid-template-columns:1fr}.ls-steps span{font-size:0}.ls-steps a{font-size:0}}\n\n/* 4.12 (Aviv): the club-vsl quiz (hot / warm / cold end screens) on the course page */\n.ls-cnt{margin:0 0 6px;font-size:13px;font-weight:700;color:var(--mute);text-align:right}\n#lsQ .ls-opt .e{flex:none;width:30px;height:30px;border-radius:50%;background:#121318;color:#F2B705;font:900 15px/30px 'Heebo',sans-serif;text-align:center;direction:ltr}\n.tz-p{color:var(--ink2);font-size:16.5px;line-height:1.55;margin:0 auto 16px;max-width:520px}\n.tz-sub{color:var(--ink2);font-size:16px;margin:0 auto 16px;max-width:520px;text-align:center}\n.tz-cards{display:grid;gap:10px;margin:0 0 16px;text-align:right}\n.tz-card{display:flex;align-items:center;gap:12px;border:1.5px solid var(--line);background:#FBFAF6;border-radius:14px;padding:14px 15px;text-decoration:none;color:var(--ink);width:100%;font-family:inherit}\n.tz-card i{flex:none;width:30px;height:30px;border-radius:50%;background:#121318;color:#F2B705;font:900 15px/30px 'Heebo',sans-serif;text-align:center}\n.tz-card b{display:block;font-size:16.5px}.tz-card small{color:var(--mute);font-size:14px}\n.tz-link{display:block;text-align:center;color:var(--mute);font-size:14.5px;margin-top:12px;text-decoration:underline}\n</style>\n\n<div class=\"ls\" id=\"ls\">\n  <div class=\"ls-w\">\n    <div class=\"ls-top\"><span class=\"ls-brand\">אביב מלכה<i>.</i></span><span class=\"ls-tag\">קורס המתחילים · חינם</span></div>\n    <div class=\"ls-steps\" id=\"lsSteps\"></div>\n    <section class=\"ls-head\">\n      <span class=\"ls-pill\" id=\"lsPill\"></span>\n      <h1 id=\"lsTitle\"></h1>\n      <p class=\"ls-sub\" id=\"lsSub\"></p>\n      <div class=\"ls-video\" id=\"lsVideo\"></div>\n      <div class=\"ls-tools\" id=\"lsTools\"></div>\n      <div id=\"lsNext\"></div>\n    </section>\n    <section class=\"ls-sec\">\n      <span class=\"ls-eye\" id=\"lsProofEye\">לפני ואחרי</span>\n      <h2 id=\"lsProofHead\"></h2>\n      <div class=\"ls-ba\" id=\"lsStories\"></div>\n      <div class=\"ls-vg\" id=\"lsVideos\"></div>\n      <div class=\"ls-shots\" id=\"lsShots\"></div>\n      <p class=\"ls-small\">סיפורים וצילומי מסך אמיתיים של תלמידים. התוצאות משתנות מאדם לאדם.</p>\n    </section>\n  </div>\n  <p class=\"ls-foot\">© אביב מלכה · מועדון האיקומרס</p>\n  <div class=\"ls-lb\" id=\"lsLb\"></div>\n</div>\n\n";
})();

(function(){
  var $ = function(id){ return document.getElementById(id); };
  var me = document.currentScript || [].slice.call(document.scripts).filter(function(s){ return /course\/lesson\.js/.test(s.src); }).pop();
  var L = +((me && (me.src.match(/[?&]l=(\d)/) || [])[1]) || (location.pathname.match(/hinam(\d)/) || [])[1] || 1);
  var IMG = 'https://avivmalka123.github.io/club/img/';
  var BASE = 'https://aviv.mykajabi.com/hinam';
  var LESSONS = {
    1: {full: true, pill: '🎬 הקורס המלא · חינם', title: 'כיצד להתחיל עסק רווחי בעולם האיקומרס <em>והאונליין</em>', sub: 'הקורס המלא, צעד אחר צעד, למתחילים מאפס.',
        video: {vid: 'mar6sKuvtJMwsUSJ'},
        tools: [['🛍️', 'בניית החנות שלכם בחינם', 'תבנית חנות מוכנה ומוצרים להעלאה לשופיפיי', 'https://www.avivmalka.com/free-store', 'לבנייה ←'],
                ['🤖', 'הבוט למציאת מוצרים', 'סוכן GPT שעוזר לכם למצוא מוצר מנצח', 'https://chatgpt.com/g/g-6860eaaecc108191a6f5a1f5efe3a3b1-mmn-mvtsr-rshvn-bdrvpshypyng', 'לבוט ←']],
        wa: 'https://wa.me/972539415600?text=' + encodeURIComponent('היי, צפיתי בקורס החינמי של אביב ואשמח לשמוע על המשך ליווי')},
    2: {pill: 'שיעור 2', title: 'למה 90% מהאנשים <em>נופלים</em> בקורסים דיגיטליים', sub: 'ומה עליכם לעשות כדי לא להיות כמו אותם האנשים.',
        video: {yt: 'cCz0oGBcDIY'}, next: ['בשיעור הבא', 'איך מקימים חנות דיגיטלית מאפס, בלי ידע קודם', 'בעזרת בינה מלאכותית שתקצר לכם את הדרך, ותייצר לכם מודל דומה לחנות שמייצרת 100,000 ש״ח בחודש.'], href: BASE + '3'},
    3: {pill: 'שיעור 3', title: 'איך להקים חנות דיגיטלית מאפס <em>עם בינה מלאכותית</em>', sub: 'בלי ידע קודם, עם מודל דומה לחנות שמייצרת 100,000 ש״ח בחודש.',
        video: {vid: '9S02JNxg12Dzzxa3'}, tools: [['🛠️', 'הכלי לבניית האתר', 'הכלי שאני משתמש בו בשיעור', 'https://www.buildyourstore.ai/aviv-malka/', 'לכלי ←']],
        next: ['בשיעור הבא', 'הדבר החשוב ביותר: פסיכולוגיה צרכנית', 'בעוד כולם מחפשים מוצרים שיש להם תוצאות באלי אקספרס, הם מפספסים את העיקרון החשוב ביותר. נתעמק בו, ונמצא מוצר מנצח בעזרת השיטה.'], href: BASE + '4'},
    4: {pill: 'שיעור 4', title: 'פסיכולוגיה צרכנית <em>+ מציאת מוצר</em>', sub: 'העיקרון שרוב מי שמחפש מוצרים באלי אקספרס מפספס, ואיך מוצאים מוצר מנצח בעזרתו.',
        video: {yt: 'KOTHkQxhjY8'}, tools: [['🤖', 'הסוכן האישי', 'סוכן ה־GPT שעוזר לך למצוא מוצר', 'https://chatgpt.com/g/g-6860eaaecc108191a6f5a1f5efe3a3b1-mmn-mvtsr-rshvn-bdrvpshypyng', 'לסוכן ←']],
        next: ['בשיעור הבא, האחרון', 'הצעד הבא שלך', 'איך ממשיכים מכאן לחנות שמוכרת, ומה מפריד בין מי שמצליח למי שנשאר בחוץ.'], href: BASE + '5'},
    5: {pill: 'שיעור 5 · סיום', title: 'חשוב לי <em>שתדעו מראש</em>', sub: 'אחוזי ההצלחה שלנו מטורפים, ואנחנו רוצים לשמר אותם.',
        video: {yt: 'eD0cN1hTcsU'}, final: true,
        href: 'https://api.whatsapp.com/send/?phone=972525535537&text=%D7%94%D7%99%D7%99+%D7%90%D7%91%D7%99%D7%91+%D7%A1%D7%99%D7%99%D7%9E%D7%AA%D7%99+%D7%9C%D7%A6%D7%A4%D7%95%D7%AA+%D7%91%D7%A7%D7%95%D7%A8%D7%A1+%D7%91%D7%9E%D7%95%D7%A2%D7%93%D7%95%D7%9F+%D7%94%D7%A1%D7%92%D7%95%D7%A8+%D7%95%D7%90%D7%A0%D7%99+%D7%A8%D7%95%D7%A6%D7%94+%D7%9C%D7%93%D7%91%D7%A8+%D7%90%D7%99%D7%AA%D7%9A+%D7%9C%D7%92%D7%91%D7%99+%D7%94%D7%9E%D7%A9%D7%9A+%D7%AA%D7%94%D7%9C%D7%99%D7%9A+%D7%90%D7%99%D7%A9%D7%99&type=phone_number&app_absent=0'}
  };
  var ST = {
    roi: ['רואי', '118,000 ש״ח בחצי שנה', 'בלי ניסיון בתחום, לא ידע מאיפה מתחילים', 'חנות שמוכרת כל יום'],
    niven: ['ניבין', '27,000 ש״ח ב־3 חודשים', 'ניסתה לפתוח חנות לבד, ולא היו מכירות', 'מכירות קבועות, אחרי שמישהו ראה את הטעויות'],
    raviv: ['רביד', '5,397 ש״ח ב־30 יום', 'התחיל מאפס, בלי חנות ובלי מוצר', 'מוכר כל חודש, וכבר בונה מותג שני'],
    daniel: ['דניאל', '3 ההזמנות הראשונות', 'ראה את כולם מוכרים, ולא העז להתחיל', '"לאט ובזהירות", וההזמנות התחילו להגיע']
  };
  var VD = {
    roi: ['9jwg71zrya', 'poster-roi.jpg', 'רואי', '118,000 ש״ח בחצי שנה'],
    niven: ['5mntv13f3k', 'poster-niven.jpg', 'ניבין', '27,000 ש״ח ב־3 חודשים'],
    v1: ['4vf0nnjrq6', 'poster-1.jpg', 'תלמידים מספרים', '"עשיתי את זה מהבית"', 1],
    v2: ['uso5vl68e1', 'poster-2.jpg', 'תלמידים מספרים', '"הלוואי שהייתי מתחיל קודם"'],
    v3: ['6ujyzfnt0y', 'poster-3.jpg', 'תלמידים מספרים', '"זה מה שעשה את ההבדל"', 1]
  };
  /* a different mix of proof on every lesson */
  var PROOF = {
    1: {head: 'הם התחילו בדיוק כמוך, מהשיעור הראשון', st: ['daniel', 'niven'], vd: ['v1', 'niven'], sh: ['chat-daniel.jpg', 'orders-1.jpg', 'sales-22k.jpg', 'chat-75k.jpg']},
    2: {head: 'מה עשו אלה שלא נפלו באמצע', st: ['niven', 'raviv'], vd: ['v2', 'roi'], sh: ['chat-raviv.jpg', 'sales-778k.jpg', 'orders-2.jpg', 'chat-daniel.jpg']},
    3: {head: 'אתרים שהוקמו בדיוק בשיטה הזו', st: ['raviv', 'roi'], vd: ['roi', 'v3'], sh: ['sales-22k.jpg', 'orders-1.jpg', 'chat-75k.jpg', 'sales-778k.jpg']},
    4: {head: 'מוצר נכון שינה להם הכל', st: ['roi', 'daniel'], vd: ['niven', 'v1'], sh: ['sales-778k.jpg', 'chat-raviv.jpg', 'orders-2.jpg', 'sales-22k.jpg']},
    5: {head: 'ככה זה נראה כשממשיכים', st: ['roi', 'niven', 'raviv'], vd: ['roi', 'niven', 'v2', 'v3'], sh: ['chat-75k.jpg', 'sales-778k.jpg', 'orders-1.jpg', 'chat-daniel.jpg', 'sales-22k.jpg']}
  };

  /* lesson 5: readiness test (5 questions → personal score → WhatsApp with the answers prefilled) */
  function readiness(waHref, where){
    where = where || 'שיעור 5 בקורס החינמי';
    var WA = 'https://wa.me/972525535537?text=';
    /* 7 questions (22.10, Aviv's pre-sales-call PDF merged in). Max weights add up to 100. */
    var Q = [
      {k: 'למה עכשיו', q: 'מה קרה שהחלטת להתעניין בתחום הזה דווקא עכשיו?', o: [['💼', 'אני חווה משבר תעסוקתי', 15], ['📉', 'אני מתמודד עם קושי תזרימי', 15], ['🕊️', 'אני מרגיש שאין לי מספיק חופש היום', 14], ['🌍', 'הבנתי שהעולם הולך לכיוון הזה, ואני לא רוצה להישאר מאחור', 13], ['🤷', 'אין שום סיבה מיוחדת', 3]],
       gap: ['סיבה חזקה', 'בלי "למה" חזק, כל מכשול קטן נראה כמו סיבה טובה לעצור. האנשים שמצליחים לא בהכרח מוכשרים יותר, יש להם סיבה שהם לא מוכנים לוותר עליה.', 'מה ישתנה בחיים שלך ביום שהחנות שלך תכניס את המשכורת הראשונה?']},
      {k: 'מה ניסיתי', q: 'מה כבר עשית או בדקת עד היום?', o: [['🛍️', 'כבר פתחתי חנות או עסק דיגיטלי, ועכשיו אני רוצה מכירות', 10], ['🎓', 'עשיתי הכשרה בתחום (גם הקורס הזה נחשב)', 9], ['🔎', 'בדקתי תכניות ליווי אחרות בתחום', 10], ['📺', 'רק צפיתי בתוכן, בלי לנסות בפועל', 6], ['🌱', 'עוד לא ניסיתי או בדקתי כלום', 4]],
       gap: ['ניסיון בפועל', 'ידע שלא מיושם מרגיש כמו התקדמות, אבל הוא לא מזיז את המספרים. ההבדל בין מי שצופה לבין מי שמוכר הוא צעד אחד בפועל, גם אם הוא לא מושלם.', 'מה הצעד הקטן ביותר שאתה יכול לעשות כבר השבוע?']},
      {k: 'מה עצר', q: 'בוא נהיה כנים: מה באמת עצר אותך עד היום?', o: [['🧭', 'לא ידעתי מאיפה מתחילים, אז לא התחלתי בכלל', 12], ['😰', 'פחד להפסיד כסף, אבל אני יודע שאני צריך להתגבר', 10], ['🧱', 'ניסיתי לבד ונתקעתי, ואני לא מוכן לוותר', 15], ['📅', 'תירצתי לעצמי שאין לי זמן, ודחיתי', 8]],
       gap: ['להפסיק לדחות', 'כמה פעמים כבר אמרת לעצמך "בחודש הבא"? כל חודש שעובר בלי להתחיל הוא חודש שבו מישהו אחר מוכר את המוצר שאתה יכולת למכור. התירוץ מרגיש אמיתי, אבל המחיר שלו אמיתי עוד יותר.', 'אם תמשיך בדיוק כמו עכשיו, איפה תהיה בעוד שנה?']},
      {k: 'אם כלום לא ישתנה', q: 'מה יקרה אם כלום לא ישתנה בזמן הקרוב?', o: [['🚨', 'אכנס לבעיה כלכלית חמורה שתשפיע עליי ועל המשפחה שלי', 15], ['🔧', 'אצטרך להתחיל עבודה נוספת כדי לסגור את החודש', 15], ['🪞', 'ארגיש שלא עשיתי מספיק כדי לקחת אחריות על החיים שלי', 14], ['🔒', 'לא אוכל לאפשר לעצמי את החיים שאני רוצה', 14], ['😌', 'לא יקרה שום דבר. די סבבה לי גם עכשיו', 2]],
       gap: ['מחיר ההמתנה', 'הנוחות של היום היא בדיוק מה שמשאיר אנשים באותו מקום גם בעוד חמש שנים. כשלא כואב מספיק דוחים, ובינתיים השוק זז בלעדיך.', 'איך היית רוצה שהחיים שלך ייראו בעוד שנה, ומה צריך לקרות כדי שזה יקרה?']},
      {k: 'השקעה בעצמי', q: 'כשאתה מוצא את הדרך הנכונה, איך אתה מתייחס להשקעה בעצמך?', o: [['🚀', 'אם אני רואה שזה עובד, אני משקיע בעצמי בלי לחשוב פעמיים', 15], ['💰', 'יש לי סכום בצד שמחכה בדיוק להזדמנות כזו', 15], ['🧮', 'אני משקיע, אבל רק אחרי שאני בטוח שזה מתאים לי', 11], ['⛔', 'כרגע אין לי שום אפשרות להשקיע בעצמי', 2]],
       gap: ['השקעה בעצמך', 'על מה הכסף שלך באמת הולך היום? על דברים שמקדמים אותך, או על דברים שנגמרים בסוף החודש? רוב האנשים משקיעים בטלפון חדש, בחופשה ובבילויים, ואף פעם לא בדבר היחיד שיכול להכפיל את ההכנסה שלהם: הם עצמם.', 'מה היית יכול לשנות כבר עכשיו, כדי לבנות לעצמך נכס דיגיטלי שעובד בשבילך גם כשאתה ישן, בחודשים הקרובים?']},
      {k: 'מי מחליט', q: 'מי מקבל את ההחלטה על כניסה לתהליך כזה?', o: [['🦁', 'רק אני. החיים שלי, האחריות שלי', 15], ['🤝', 'זו החלטה שלי, ויש לי גיבוי מלא מהסביבה', 15], ['👫', 'בעיקר אני, אבל זה תלוי גם במישהו נוסף (בן או בת זוג, בוס וכו׳)', 10], ['⚖️', 'גם אני וגם מישהו נוסף, באופן שווה', 8], ['🙅', 'כרגע ההחלטה לא בידיים שלי', 2]],
       gap: ['החלטה משותפת', 'החלטות גדולות קל יותר לקבל כשמי שחשוב לך מבין מה אתה בונה ולמה. מי שמשתף את בן או בת הזוג מההתחלה מקבל שותף, לא מחסום.', 'מי עוד צריך להיות שותף להחלטה, ומה הוא יצטרך לשמוע כדי להגיד כן?']},
      {k: 'רצינות', q: 'כמה אתה רציני להתחיל ב־30 הימים הקרובים?', o: [['🔥', 'מאוד רציני: אני מתחיל השבוע, לא משנה מה', 15, '10/10'], ['💪', 'רציני: רק צריך תוכנית ברורה ומישהו שיוביל', 13, '8/10'], ['🙂', 'רוצה, אבל עוד לא החלטתי סופית', 7, '5/10'], ['👀', 'רק בודק כרגע', 3, '2/10']],
       gap: ['מחויבות', 'דמיין שתי גרסאות שלך בעוד שנה: אחת שהתחילה החודש, ואחת שעדיין "בודקת". המרחק בין שתי התמונות האלה הוא המחיר של לחכות.', 'איזו מהשתיים אתה רוצה לפגוש בעוד שנה?']}
    ];
    var N = Q.length;
    var PROF = [
      ['המחפש', '🧭', 'הרצון כבר שם, חסרה לך רק מפה. מי שמקבל מפה ברורה מתקדם אצלנו הכי מהר.'],
      ['המחושב', '🧠', 'אתה לא מהמר, אתה מחשב. זה יתרון ענק באיקומרס, בתנאי שיש לך שיטה שמורידה את הסיכון.'],
      ['הלוחם', '🥊', 'נפלת, קמת, ואתה עדיין פה. רוב האנשים מוותרים בדיוק בנקודה שבה אתה נמצא עכשיו.'],
      ['הדחיין המוכשר', '⏳', 'יש לך את היכולת, ואתה יודע את זה. מה שחסר זה רגע אחד של החלטה.']
    ];
    var A = [], box = $('lsQ');
    function bar(i){ return '<div class="ls-qbar"><span>' + (i + 1) + '/' + N + '</span><i><b style="width:' + (i / N * 100) + '%"></b></i></div>'; }
    /* lead first (22.10, Aviv): name + phone → held 5 min on lead-hold worker → quiz.
       Finished within 5 min = one full message; otherwise name, phone + answers so far go out at 5 min. */
    var HOLD = 'https://lead-hold.aviv1988.workers.dev/hold';
    var HOOK = 'https://hook.eu2.make.com/aos52nvubr4hbal7r1a9a9i7tvfjqcny';
    var lead = {}; try { lead = JSON.parse(localStorage.getItem('alm_lead') || '{}') || {}; } catch(e){}
    var LID = '', direct = false, sentFull = false;
    function lines(){ return A.filter(Boolean).map(function(a, i){ return Q[i].k + ': ' + a.t; }); }
    function hold(op, extra){
      var body = {op: op, id: LID, name: lead.name, phone: lead.phone, total: N, lines: lines()};
      for (var k in extra) body[k] = extra[k];
      return fetch(HOLD, {method: 'POST', headers: {'Content-Type': 'text/plain'}, keepalive: true, body: JSON.stringify(body)})
        .then(function(r){ if (!r.ok) throw 0; return r; });
    }
    function toMake(o){ try { fetch(HOOK, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }
    function intro(){
      box.innerHTML = '<p class="lab">🎓 סיימת את הקורס</p>' +
        '<h3>איזה יזם אתה?</h3>' +
        '<p class="intro">7 שאלות, דקה אחת, ותקבל את הפרופיל היזמי שלך ואת ציון המוכנות שלך.</p>' +
        '<div class="ls-tease"><div>' + PROF.map(function(p){ return '<span><i>' + p[1] + '</i>' + p[0] + '</span>'; }).join('') + '</div></div>' +
        '<input class="ls-in" id="lsQN" placeholder="השם שלך" autocomplete="name">' +
        '<input class="ls-in" id="lsQP" type="tel" inputmode="tel" placeholder="פלאפון" autocomplete="tel" dir="ltr" style="text-align:right">' +
        '<p class="ls-err" id="lsQE"></p><button class="ls-btn" id="lsQGo">גלה איזה יזם אני ←</button>' +
        '<p class="ls-lock">🔒 הפרטים נשמרים רק אצלנו</p>';
      $('lsQN').value = lead.name || ''; $('lsQP').value = lead.phone || '';
      $('lsQGo').onclick = function(){
        var name = $('lsQN').value.trim(), phone = $('lsQP').value.replace(/[^\d+]/g, ''), e = $('lsQE');
        var bad = name.length < 2 ? 'רק שם, כדי שנדע איך לפנות אליך' : !/^(\+?972|0)5\d{8}$/.test(phone) ? 'מספר הפלאפון לא נראה מלא' : '';
        if (bad){ e.textContent = bad; e.style.display = 'block'; return; }
        lead.name = name; lead.phone = phone;
        try { localStorage.setItem('alm_lead', JSON.stringify(lead)); } catch(x){}
        LID = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
        /* if the hold server is down, Aviv still gets the lead right away */
        hold('start').catch(function(){ direct = true; toMake({source: 'course-readiness', stage: 'lead', submitted_at: new Date().toLocaleString('he-IL', {timeZone: 'Asia/Jerusalem'}), name: name, phone: phone, summary: '📝 ליד מ' + where + ': השאיר פרטים לפני המבחן\n' + name + ' · ' + phone}); });
        try { window.fbq && fbq('track', 'Lead'); } catch(x){}
        step(0, true);
      };
    }
    function step(i, fresh){
      var q = Q[i], h = (fresh ? '<div class="ls-okbar">✅ הבקשה שלך נקלטה, ' + lead.name.split(' ')[0] + '. עכשיו בוא נגלה איזה יזם אתה</div>' : '') + bar(i) + '<p class="ls-qq">' + q.q + '</p>';
      h += '<div class="ls-opts">' + q.o.map(function(o, j){ return '<button class="ls-opt" data-j="' + j + '" data-v="' + o[2] + '" data-t="' + o[1] + '"><span class="e">' + o[0] + '</span><span class="tx">' + o[1] + '</span>' + (o[3] ? '<span class="lv">' + o[3] + '</span>' : '') + '</button>'; }).join('') + '</div>';
      if (i) h += '<button class="ls-back" id="lsQB">→ חזרה</button>';
      box.innerHTML = h;
      [].forEach.call(box.querySelectorAll('.ls-opt'), function(b){ b.onclick = function(){
        A[i] = {v: +b.getAttribute('data-v'), t: b.getAttribute('data-t'), j: +b.getAttribute('data-j')};
        if (!direct && !sentFull && i < N - 1) hold('update').catch(function(){});
        i < N - 1 ? step(i + 1) : result(lead.name, lead.phone);
      }; });
      if (i) $('lsQB').onclick = function(){ step(i - 1); };
      box.scrollIntoView({block: 'nearest', behavior: 'smooth'});
    }
    function result(name, phone){
      var score = Math.min(100, A.reduce(function(s, a){ return s + a.v; }, 0));
      var mx = function(i){ return Math.max.apply(null, Q[i].o.map(function(o){ return o[2]; })); };
      var low = 0; A.forEach(function(a, i){ if (a.v / mx(i) < A[low].v / mx(low)) low = i; });
      var tier = score >= 75 ? ['אתה מוכן. באמת.', 'יש לך את הזמן, את הרצון ואת הבסיס. מי שמגיע לציון כזה בדרך כלל לא צריך עוד מידע, הוא צריך תוכנית ומישהו שיחזיק איתו את הקצב.', 'שלח לאביב את התוצאה, ובוא נבנה לך תוכנית']
        : score >= 50 ? ['אתה קרוב. נשאר דבר אחד.', 'הבסיס קיים. יש נקודה אחת שעוצרת אותך, וברגע שהיא נפתרת הדרך פתוחה.', 'שלח לאביב את התוצאה, ונפתור את זה יחד']
        : ['עוד לא הזמן, וזה בסדר.', 'כרגע חסרים כמה דברים כדי להתחיל בצורה בטוחה. שיחה קצרה תעזור לך להבין מה הצעד הנכון בשבילך, בלי התחייבות.', 'שלח לאביב את התוצאה, ונמצא לך את הצעד הנכון'];
      var pr = PROF[A[2].j] || PROF[0], g = Q[low].gap;
      var lines = Q.map(function(q, i){ return q.k + ': ' + A[i].t; }).join('\n');
      var msg = 'היי אביב סיימתי לצפות בקורס במועדון הסגור ואני רוצה לדבר איתך לגבי המשך תהליך אישי\n\nהפרופיל שלי: ' + pr[0] + ' ' + pr[1] + ' · מוכנות ' + score + '%\n' + lines;
      var summary = 'מבחן מוכנות, ' + where + ' (' + score + '%, ' + pr[0] + ')\n' + name + ' · ' + phone + '\n\n🔥 למה עכשיו: ' + A[0].t + '\n💸 אם כלום לא ישתנה: ' + A[3].t + '\n\n' + lines + '\n\nהכי חסר: ' + g[0];
      var full = {source: 'course-readiness', stage: 'full', submitted_at: new Date().toLocaleString('he-IL', {timeZone: 'Asia/Jerusalem'}), name: name, phone: phone, score: score, profile: pr[0], answers: Q.map(function(q, i){ return {q: q.k, a: A[i].t}; }), summary: summary};
      if (sentFull) {} else if (direct || !LID) toMake(full); else hold('finish', {full: {score: score, profile: pr[0], summary: summary}}).catch(function(){ toMake(full); });
      sentFull = true;
      var R = 64, C = 2 * Math.PI * R;
      box.innerHTML = '<div class="ls-res"><p class="lab">התוצאה שלך</p><div class="ls-ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="#ECE7DA" stroke-width="12"/><circle id="lsArc" cx="75" cy="75" r="' + R + '" fill="none" stroke="url(#lsg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" style="transition:stroke-dashoffset 1.2s ease-out"/><defs><linearGradient id="lsg"><stop offset="0" stop-color="#E08A00"/><stop offset="1" stop-color="#F2B705"/></linearGradient></defs></svg><div class="n"><span id="lsNum">0%</span><small>מוכנות</small></div></div>' +
        '<div class="ls-prof"><span class="ic">' + pr[1] + '</span><div><small>הפרופיל היזמי שלך</small><b>' + pr[0] + '</b><p>' + pr[2] + '</p></div></div>' +
        '<h3>' + tier[0] + '</h3><p class="why">' + tier[1] + '</p>' +
        '<div class="ls-gap"><p class="t">🧠 חומר למחשבה עד השיחה</p>' + (A[3].v > 5 ? '<p class="quote">כששאלתי מה יקרה אם כלום לא ישתנה, ענית: <b>"' + A[3].t + '"</b>. תזכור את המשפט הזה.</p>' : '') + '<p class="m">מה הכי חסר לך עכשיו: <b>' + g[0] + '</b></p><p>' + g[1] + '</p><p class="ask">' + g[2] + '</p></div>' +
        '<a class="ls-btn wa" href="' + WA + encodeURIComponent(msg) + '" target="_blank" rel="noopener">💬 ' + tier[2] + '</a>' +
        '<p class="ls-done">👆 ההודעה עם התשובות שלך כבר כתובה. לוחצים שלח, ונחזור אליך אישית עם הצעד הבא.</p>' +
        '<button class="ls-back" id="lsQR">↺ לעשות שוב</button></div>';
      setTimeout(function(){ $('lsArc').style.strokeDashoffset = C * (1 - score / 100); var n = 0, t = setInterval(function(){ n = Math.min(score, n + 2); $('lsNum').textContent = n + '%'; if (n >= score) clearInterval(t); }, 20); }, 60);
      $('lsQR').onclick = function(){ A = []; step(0); };
      box.scrollIntoView({block: 'start', behavior: 'smooth'});
    }
    intro();
    if (waHref) $('lsNext').insertAdjacentHTML('beforeend', '<p class="ls-alt">מעדיפים לדלג על המבחן? <a href="' + waHref + '" target="_blank" rel="noopener">לבדיקת התאמה לתהליך אישי</a></p>');
  }

  /* hinam1 (17.11, Aviv): fit check for the club. Name + phone first (lead-hold, 5-min partial),
     13 questions (Daniel Mol's typeform structure, our own wording + our sales questions),
     then a Zoom-call screen with one WhatsApp button. Every answer goes to Aviv through Make. */
  function fit(where){
    var WA = 'https://wa.me/972525535537?text=' + encodeURIComponent('היי אביב, אני רוצה לעבור התאמה למועדון האיקומרס ולקבוע שיחת זום.');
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
    var HOOK = 'https://hook.eu2.make.com/aos52nvubr4hbal7r1a9a9i7tvfjqcny';
    var lead = {}; try { lead = JSON.parse(localStorage.getItem('alm_lead') || '{}') || {}; } catch(e){}
    var KNOWN = (lead.name || '').trim().length >= 2 && /^(\+?972|0)5\d{8}$/.test(String(lead.phone || '').replace(/[^\d+]/g, ''));
    var QA = /[?&](qa=1|test=1)\b/i.test(location.search) || /kajabi\.com/.test(document.referrer);   /* test visits send nothing */
    var LID = '', direct = false, sentFull = false;
    var stamp = function(){ return new Date().toLocaleString('he-IL', {timeZone: 'Asia/Jerusalem'}); };
    function lines(){ return A.map(function(a, i){ return a && !Q[i].c ? Q[i].k + ': ' + a : ''; }).filter(Boolean); }
    function hold(op, extra){
      var body = {op: op, id: LID, name: lead.name, phone: lead.phone, total: N, where: where, lines: lines()};
      for (var k in extra) body[k] = extra[k];
      if (QA) return Promise.resolve({ok: true});
      return fetch(HOLD, {method: 'POST', headers: {'Content-Type': 'text/plain'}, keepalive: true, body: JSON.stringify(body)})
        .then(function(r){ if (!r.ok) throw 0; return r; });
    }
    function toMake(o){ if (QA) return; try { fetch(HOOK, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }
    function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
    function bar(i){
      var M = KNOWN ? N - 2 : N, p = i; if (KNOWN) for (var z = 0; z < i; z++) if (Q[z].c) p--;
      var L = M - p - 1;
      return '<p class="ls-cnt">' + (L ? 'שאלה ' + (p + 1) + ' מתוך ' + M + ' · נשארו עוד ' + L : 'שאלה אחרונה') + '</p><div class="ls-qbar"><i><b style="width:' + (p / M * 100) + '%"></b></i></div>';
    }
    var DONE = 'https://hook.eu2.make.com/cayhydtpfqr67wouexp3we6431cv8do6';   /* Make 10253017: quiz finished → phone marked done; pre-meeting answers → hot-leads group */
    function toDone(o){ try { fetch(DONE, {method: 'POST', headers: {'Content-Type': 'application/json'}, keepalive: true, body: JSON.stringify(o)}); } catch(x){} }
    function intro(){
      box.innerHTML = '<p class="lab">השלב הבא</p>' +
        '<h3>בדיקת התאמה למועדון האיקומרס</h3>' +
        '<p class="intro">המועדון מתאים לאנשים שמוכנים לבנות עסק אמיתי, ולכן לפני שמתקדמים אנחנו רוצים להכיר אותך.</p>' +
        '<div class="ls-fsteps"><span><i>1</i>שאלון התאמה</span><span><i>2</i>תשובה אם זה מתאים</span></div>' +
        (KNOWN ? '<p class="ls-who" id="lsQW">ממלאים בתור <b>' + esc(lead.name) + '</b> · <button type="button" id="lsQX">לא אתה?</button></p>' : '') +
        '<button class="ls-btn" id="lsQGo">מלאו שאלון לבדיקת התאמה ←</button>' +
        '<p class="ls-lock">2 דקות · הפרטים נשמרים רק אצלנו</p>';
      if (KNOWN) $('lsQX').onclick = function(){ KNOWN = false; lead = {}; $('lsQW').hidden = true; };
      $('lsQGo').onclick = function(){ if (KNOWN) captured(); step(0); };
    }
    function contactErr(c, v){
      if (c === 'name') return v.replace(/[^A-Za-z֐-׿]/g, '').length < 2 ? 'רק שם פרטי, כדי שנדע איך לפנות אליך' : '';
      return /^(\+?972|0)5\d{8}$/.test(v.replace(/[^\d+]/g, '')) ? '' : 'מספר הוואטסאפ לא נראה מלא';
    }
    function captured(){   /* once per quiz: going back and forth doesn't send twice */
      try { localStorage.setItem('alm_lead', JSON.stringify(lead)); } catch(x){}
      if (LID) return;
      LID = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
      var name = lead.name, phone = lead.phone;
      
      hold('start').catch(function(){ direct = true; toMake({source: 'course-readiness', stage: 'lead', submitted_at: stamp(), name: name, phone: phone, summary: '📝 ליד מ' + where + ': השאיר פרטים באמצע שאלון ההתאמה\n' + name + ' · ' + phone}); });
      try { window.fbq && fbq('track', 'Lead'); } catch(x){}
    }
    function next(i){
      if (LID && !direct && !sentFull && i < N - 1) hold('update').catch(function(){});
      i < N - 1 ? step(i + 1, Q[i].c === 'phone') : done();
    }
    function step(i, fresh){
      if (KNOWN && Q[i] && Q[i].c){   /* name and WhatsApp came from the course sign-up form: skip them in both directions */
        var j = i + ((step.last != null && step.last > i) ? -1 : 1); if (j < 0) j = i + 1;
        return j > N - 1 ? done() : step(j, false);
      }
      step.last = i;
      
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
    var TIERS = true;
    var BOOK = 'https://aviv.webi-web.com/book';
    var WA_COLD = 'https://wa.me/972539415600?text=' + encodeURIComponent('היי, אני רוצה לעבור התאמה למועדון האיקומרס ולקבוע שיחת זום.');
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
      if (cold.length) return {t: 'cold', label: 'ליד קר', line: '⚪ ליד קר (' + cold.join(', ') + '): קיבל תכנים + וואטסאפ ל־053-9415600'};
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
    function card(n, title, sub, attrs){ return '<' + (attrs.href ? 'a' : 'button type="button"') + ' class="tz-card"' + (attrs.href ? ' href="' + attrs.href + '" target="_blank" rel="noopener"' : '') + (attrs.go ? ' data-go="' + attrs.go + '"' : '') + '><i>' + n + '</i><span><b>' + title + '</b><small>' + sub + '</small></span></' + (attrs.href ? 'a' : 'button') + '>'; }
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
      
      var REF = '?ref=hinam1-' + TR.t;
      if (TR.t === 'cold'){
        box.innerHTML = '<div class="ls-res"><p class="lab">השאלון התקבל</p><h3>תודה ' + first + ', הצעד הבא שלך הוא הוובינר החינמי</h3>' +
          '<p class="tz-p">שידור חי בזום, עם שאלות ותשובות.<br>השידור הקרוב:<br><b>' + nextWeb() + '</b></p>' +
          '<a class="ls-btn" id="tzWeb" href="https://www.avivmalka.com/webinar-live' + REF + '" target="_blank" rel="noopener">לשמור לי מקום בוובינר</a>' +
          '<p class="tz-p" style="margin:26px auto 12px">עד השידור, שווה לראות:</p>' +
          '<div class="tz-cards">' + card(1, 'איך עובד המועדון', 'הסרטון המלא: מה עושים במועדון בפועל, 17 דקות', {href: 'https://www.avivmalka.com/club-vsl' + REF}) + '</div>' +
          '<a class="tz-link" id="tzWa" href="' + WA_COLD + '" target="_blank" rel="noopener">מעדיף לדבר איתנו? כתוב לנו בוואטסאפ</a></div>';
        $('tzWa').onclick = function(){ window.cvTrack && cvTrack('wa'); };
      } else {
        box.innerHTML = '<div class="ls-res"><p class="lab">עברת לשלב הבא</p><h3>' + first + ', בוא נקבע את שיחת ההתאמה</h3>' +
          '<p class="tz-sub">לפי התשובות שלך, יש התאמה לשלב הבא: שיחת התאמה אישית, בלי עלות ובלי התחייבות. בוחרים יום ושעה שנוחים לך, וזהו.</p>' +
          '<a class="ls-btn" id="tzBook" href="' + BOOK + '" target="_blank" rel="noopener">לבחירת יום ושעה לשיחה</a>' +
          '<a class="tz-link" href="' + WA + '" target="_blank" rel="noopener">אף שעה לא מתאימה? כתוב לנו בוואטסאפ</a></div>';
              }
      box.scrollIntoView({block: 'start', behavior: 'smooth'});
    }
    function done(){
      
      var name = lead.name, phone = lead.phone, L2 = lines().join('\n');
      var TR = TIERS ? tierOf() : null;
      var summary = (TR ? TR.line + '\n\n' : '') + 'שאלון התאמה למועדון, ' + where + '\n' + name + ' · ' + phone + '\n\n' + L2;
      var full = {source: 'course-readiness', stage: 'full', submitted_at: stamp(), name: name, phone: phone, score: '', profile: TR ? TR.label : 'בדיקת התאמה', answers: Q.map(function(q, i){ return {q: q.k, a: A[i] || ''}; }), summary: summary};
      if (!sentFull && !QA) toDone({pre: '', source: 'hinam1', name: name, phone: phone, profile: full.profile, summary: ''});   /* phone marked done → no reminder before the meeting */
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

  var c = LESSONS[L] || LESSONS[1], P = PROOF[L] || PROOF[1];

  if (c.full) { $('lsSteps').style.display = 'none'; $('ls').classList.add('full'); }
  else $('lsSteps').innerHTML = [1, 2, 3, 4, 5].map(function(n){
    var cls = n < L ? 'done' : n === L ? 'now' : '';
    var lab = n < L ? '✓ שיעור ' + n : 'שיעור ' + n;
    return n < L ? '<a class="' + cls + '" href="' + BASE + n + '"><i></i>' + lab + '</a>' : '<span class="' + cls + '"><i></i>' + lab + '</span>';
  }).join('');
  $('lsPill').textContent = c.full ? c.pill : 'שיעור ' + L + ' מתוך 5' + (L === 5 ? ' · האחרון' : ''); $('lsTitle').innerHTML = c.title; $('lsSub').textContent = c.sub;

  var finished = function(){};   /* set below: unlocks the next lesson when the video ends */
  if (c.video.yt) {
    $('lsVideo').innerHTML = '<div class="yt"><iframe id="lsYt" src="https://www.youtube.com/embed/' + c.video.yt + '?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin) + '" title="שיעור ' + L + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    var hook = function(){ try { var pl = window.__lsYT = new YT.Player('lsYt', {events: {onStateChange: function(e){ if (e.data === 0) finished(); }}}); setInterval(function(){ try { var d = pl.getDuration(), t = pl.getCurrentTime(); if (d && t / d > 0.92) finished(); } catch(x){} }, 4000); } catch(x){} };
    if (window.YT && YT.Player) hook(); else { var prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = function(){ if (prev) try { prev(); } catch(x){} hook(); }; var ys = document.createElement('script'); ys.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(ys); }
  }
  else if (document.getElementById('vidalytics_embed_' + c.video.vid)) {
    /* the original Kajabi section already embeds this player (same element id): move it into the new design instead of embedding twice */
    $('lsVideo').appendChild(document.getElementById('vidalytics_embed_' + c.video.vid));
  }
  else {
    $('lsVideo').innerHTML = '<div id="vidalytics_embed_' + c.video.vid + '" style="width:100%;position:relative;padding-top:56.25%;"></div>';
    (function (v, i, d, a, l, y, t, cc, s) {
      y='_'+d.toLowerCase();cc=d+'L';if(!v[d]){v[d]={};}if(!v[cc]){v[cc]={};}if(!v[y]){v[y]={};}var vl='Loader',vli=v[y][vl],vsl=v[cc][vl + 'Script'],vlf=v[cc][vl + 'Loaded'],ve='Embed';
      if (!vsl){vsl=function(u,cb){if(t){cb();return;}s=i.createElement("script");s.type="text/javascript";s.async=1;s.src=u;
        if(s.readyState){s.onreadystatechange=function(){if(s.readyState==="loaded"||s.readyState=="complete"){s.onreadystatechange=null;vlf=1;cb();}};}else{s.onload=function(){vlf=1;cb();};}
        i.getElementsByTagName("head")[0].appendChild(s);};}
      vsl(l+'loader.min.js',function(){if(!vli){var vlc=v[cc][vl];vli=new vlc();}vli.loadScript(l+'player.min.js',function(){var vec=v[d][ve];t=new vec();t.run(a);});});
    })(window, document, 'Vidalytics', 'vidalytics_embed_' + c.video.vid, 'https://fast.vidalytics.com/embeds/YxS8sQvf/' + c.video.vid + '/');
  }
  /* 18.11: visitors who hit the 60-second lock on course-hadira continue from the same point (alm_resume, valid 12 h) */
  try {
    var rs = JSON.parse(localStorage.getItem('alm_resume') || 'null');
    if (c.video.vid && rs && rs.vid === c.video.vid && rs.t > 5 && Date.now() - rs.at < 12 * 3600e3){
      var rsI = setInterval(function(){
        var v = document.querySelector('#lsVideo video'); if (!v || v.paused || v.muted) return;
        clearInterval(rsI); try { localStorage.removeItem('alm_resume'); } catch(e){}
        if (v.currentTime < rs.t - 3){ try { v.currentTime = rs.t; } catch(e){} }
        var tt = document.createElement('div'); tt.textContent = '▶️ ממשיכים מהנקודה שעצרת';
        tt.style.cssText = 'position:absolute;top:12px;right:12px;z-index:30;background:rgba(18,19,24,.88);color:#fff;font:700 15px Heebo,Arial,sans-serif;padding:8px 14px;border-radius:999px;pointer-events:none;transition:opacity .6s';
        var box = $('lsVideo'); if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
        box.appendChild(tt); setTimeout(function(){ tt.style.opacity = '0'; setTimeout(function(){ tt.remove(); }, 700); }, 3500);
      }, 300);
      setTimeout(function(){ clearInterval(rsI); }, 30 * 60e3);
    }
  } catch(e){}
  $('lsTools').innerHTML = (c.tools || []).map(function(t){
    return '<a class="ls-tool" href="' + t[3] + '" target="_blank" rel="noopener"><span class="ic">' + t[0] + '</span><span><b>' + t[1] + '</b><small>' + t[2] + '</small></span><span class="go">' + t[4] + '</span></a>';
  }).join('');
  if (c.full){
    /* 16.11 (Aviv): the readiness quiz from hinam5 sits above the WhatsApp button */
    $('lsNext').innerHTML = '<div class="ls-q mini" id="lsQ"></div>';   /* 17.11 (Aviv): no separate WhatsApp button, only the quiz */
    fit('הקורס המלא בחינם (hinam1)');   /* 17.11: fit check for the club instead of the readiness test */
  } else if (c.final){
    $('lsNext').innerHTML = '<div class="ls-q mini" id="lsQ"></div>';
    readiness(c.href);
  } else {
    $('lsVideo').insertAdjacentHTML('afterend', '<p class="ls-hint">▶ צפו עד הסוף, ובסיום עוברים ל<b>שיעור ' + (L + 1) + '</b></p>');
    $('lsNext').innerHTML = '<div class="ls-next simple" id="lsNx"><p class="ok">✅ סיימת את שיעור ' + L + '!</p><p class="nx">הבא בתור · <b>שיעור ' + (L + 1) + ': ' + c.next[1] + '</b></p><a class="ls-btn" href="' + c.href + '">לשיעור ' + (L + 1) + ' ←</a></div>' +
      '<div class="ls-sticky" id="lsSticky"><a class="ls-btn" href="' + c.href + '">✅ סיימת! לשיעור ' + (L + 1) + ' ←</a></div>';
    finished = function(){
      if (finished.done) return; finished.done = true;
      $('lsNx').classList.add('done'); $('lsSticky').classList.add('show');
      try { var d = JSON.parse(localStorage.getItem('alm_course_done') || '[]'); if (d.indexOf(L) < 0) d.push(L); localStorage.setItem('alm_course_done', JSON.stringify(d)); } catch(x){}
      try { window.fbq && fbq('trackCustom', 'LessonDone', {lesson: L}); } catch(x){}
    };
  }

  if (L < 5) { var ps = $('lsProofHead').closest('section'); if (ps) ps.style.display = 'none'; }
  $('lsProofHead').textContent = P.head;
  $('lsStories').innerHTML = P.st.map(function(k){ var s = ST[k];
    return '<div class="ls-story"><div class="ls-story-h"><b>' + s[0] + '</b><span>' + s[1] + '</span></div><div class="ls-bae"><div class="b"><i>לפני</i>' + s[2] + '</div><div class="ar">←</div><div class="a"><i>אחרי</i>' + s[3] + '</div></div></div>'; }).join('');
  $('lsVideos').innerHTML = P.vd.map(function(k){ var v = VD[k];
    return '<div class="ls-vc"><button class="ls-play" data-w="' + v[0] + '"' + (v[4] ? ' data-tall' : '') + ' aria-label="צפייה: ' + v[2] + '"><img src="' + IMG + v[1] + '" alt="' + v[2] + '" loading="lazy"></button><div class="c"><b>' + v[2] + '</b><small>' + v[3] + '</small></div></div>'; }).join('');
  $('lsShots').innerHTML = P.sh.map(function(f){ return '<img src="' + IMG + f + '" alt="צילום מסך של תלמיד" loading="lazy">'; }).join('');

  var lb = $('lsLb'); var close = function(){ lb.classList.remove('on'); lb.innerHTML = ''; };
  lb.onclick = close; document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
  document.addEventListener('click', function(e){
    var p = e.target.closest && e.target.closest('#ls .ls-play');
    if (p){ lb.innerHTML = '<div class="v' + (p.hasAttribute('data-tall') ? ' tall' : '') + '"><iframe src="https://fast.wistia.net/embed/iframe/' + p.getAttribute('data-w') + '?autoPlay=true&playerColor=F2B705" allow="autoplay; fullscreen" allowfullscreen></iframe></div>'; lb.classList.add('on'); return; }
    var im = e.target.closest && e.target.closest('#ls .ls-shots img');
    if (im){ lb.innerHTML = '<img src="' + im.src + '" alt="">'; lb.classList.add('on'); }
  });
})();
