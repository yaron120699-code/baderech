const P = {
  fear: {
    name:"הפחד", line:"אתה יודע מה להגיד. אתה פשוט לא אומר.",
    mirror:"אתה קורא נכון את הרגע. אתה רואה את המבט, ולפעמים אפילו יודע שהיא מעוניינת. אבל בין לדעת לבין לעשות יש משהו שעוצר אותך. זה לא חוסר מיומנות. זה המחיר שאתה מדמיין ל״לא״.",
    tools:[
      {t:"תקטין את ה״לא״", d:"לפני שאתה ניגש, תשאל את עצמך: מה הכי גרוע שיקרה בעשר השניות הבאות? כמעט תמיד התשובה היא ״היא תגיד לא תודה״. זה הכול.", ex:"תכתוב את זה לעצמך פעם אחת. ״לא תודה״ נראה הרבה פחות מפחיד על נייר."},
      {t:"תחליט מראש, לא ברגע", d:"הוויכוח בראש קורה כי אתה מחליט בזמן אמת. תקבע כלל לפני שאתה יוצא מהבית, ואז רק תבצע.", ex:"״אם יש קשר עין פעמיים, אני אומר משפט אחד.״"},
      {t:"המשפט הראשון לא צריך להיות חכם", d:"מה שעוצר אותך הוא לא המילים, זה הצעד. תגיד את מה שאתה רואה, והשיחה תמשיך מעצמה או שלא.", ex:"״ראיתי את הספר שלך. שווה לקרוא?״"}
    ]
  },
  tools: {
    name:"הכלים", line:"אתה רוצה. אתה פשוט לא יודע איך.",
    mirror:"לא חסר לך אומץ. חסר לך מה להגיד אחרי ה״היי״, ואיך לקרוא אם היא מעוניינת. וזו החדשה הטובה: זה נלמד, כמו כל מיומנות.",
    tools:[
      {t:"הערה, לא שאלה", d:"שאלות כמו ״מה את עושה בחיים?״ מרגישות כמו ראיון. הערה על מה שקורה עכשיו פותחת שיחה אמיתית.", ex:"״יש פה יותר אנשים שמחכים לקפה מאשר כאלה ששותים אותו.״"},
      {t:"שאלה עם דעה", d:"תן לה משהו לענות עליו. ניחוש קטן עליה, שהיא יכולה לתקן, מעניין יותר משאלה פתוחה.", ex:"״את נראית כמו מישהי שמזמינה תמיד אותו דבר. נכון?״"},
      {t:"חוט אחד", d:"כשהיא עונה, אל תחפש נושא חדש. תיקח מילה אחת ממה שהיא אמרה, ותמשיך ממנה.", ex:"היא: ״חזרתי עכשיו מטיול.״ אתה: ״טיול כזה שנחים בו, או כזה שצריך חופש ממנו?״"}
    ]
  },
  show: {
    name:"ההצגה", line:"אתה שם. אבל עסוק בלהיראות טוב.",
    mirror:"אתה ניגש, מדבר, לפעמים אפילו מצליח. אבל חלק גדול מהראש שלך בודק איך אתה נראה מהצד. ככה קשה להתחבר, כי היא מדברת עם הגרסה שאתה מציג.",
    tools:[
      {t:"מתעניין, לא מרשים", d:"תשאל משהו שאתה באמת רוצה לדעת עליה. לא כדי להיראות מתעניין, אלא כי זה מעניין אותך.", ex:"״מה גרם לך לבחור דווקא בזה?״"},
      {t:"בלי הסיפור שתמיד עובד", d:"לכל אחד יש סיפור או בדיחה שהוא שולף. תוותר עליהם פעם אחת, ותראה מה קורה כשאין לך מה להופיע איתו.", ex:"במקום הסיפור: ״אין לי מושג מה להגיד עכשיו, וזה די מצחיק.״"},
      {t:"תודה בשטות קטנה", d:"משהו קטן ולא מושלם עליך מוריד את הלחץ משניכם. זה הופך את השיחה לשיחה, ולא להופעה.", ex:"״אני גרוע בדיוק בזה.״"}
    ]
  },
  ledger: {
    name:"החשבון", line:"אתה נחמד. ומחכה שזה ישתלם.",
    mirror:"אתה נותן, עוזר ומקשיב, ובשקט מקווה שזה יקנה לך קרבה. רק שלא אמרת לה מה אתה רוצה. אז כשזה לא קורה, נשארת תחושה של ״נתתי ולא קיבלתי״.",
    tools:[
      {t:"תגיד מה אתה רוצה", d:"משפט אחד ישיר שווה יותר מעשר טובות. הוא מסוכן יותר, וזה בדיוק מה שהופך אותו לאמיתי.", ex:"״אני נהנה לדבר איתך. בא לי לראות אותך שוב.״"},
      {t:"טובה בלי חשבון", d:"לפני שאתה עושה משהו בשבילה, תשאל: הייתי עושה את זה גם אם זה לא יוביל לשום דבר? אם לא, תוותר עליו או תגיד מה אתה רוצה.", ex:"״אני מסיע אותך כי בא לי, לא כי אני מצפה למשהו.״ ואם זה לא נכון, אל תסיע."},
      {t:"לא להסכים פעם אחת", d:"דעה אמיתית, בנימוס. ״לא מסכים״ לא מרחיק, הוא מראה שיש פה מישהו.", ex:"״האמת? הסרט הזה שעמם אותי.״"}
    ]
  }
};
const ORDER = ["fear","tools","show","ledger"];
const KIT = {
  fear:{
    days:["לשאול אדם זר מה השעה, בלי טלפון ביד.","לבקש המלצה ממוכר או מברמן.","להחזיק קשר עין עוד שנייה, עם חיוך.","הערה קטנה למישהי, בלי שום מטרה.","לקבוע כלל לפני שיוצאים, ולבצע אותו פעם אחת.","שיחה של דקה שאתה מסיים בעצמך.","לכתוב: מה הכי גרוע שקרה השבוע, בפועל?"],
    tease:"השבוע תגלה שה״לא״ קטן ממה שחשבת. מה שלא תגלה לבד: למה הגוף עדיין קופא ברגע האמת, גם כשהראש כבר יודע. את זה רואים רק מהצד."
  },
  tools:{
    days:["לשים לב כמה שאלות ״ראיון״ אתה שואל ביום.","בשיחה עם חבר: חוט אחד, שלוש פעמים ברצף.","להחליף שאלה אחת בהערה על הרגע.","שאלה עם דעה למוכר או לקולגה.","שיחה עם מישהי, עם הערה אחת על הרגע.","שיחה אחת עם שלושת הכלים.","לכתוב: איזה כלי הרגיש הכי טבעי, ואיזה הכי זר?"],
    tease:"הכלים פותחים שיחה. השלב הבא הוא לקרוא אותה: לדעת אם היא מעוניינת, ומתי לקחת את זה הלאה. את זה לומדים מול אנשים אמיתיים, לא מטקסט."
  },
  show:{
    days:["לספור בשיחה אחת: כמה שאלתי, וכמה סיפרתי.","שאלה אחת ביום שאתה באמת רוצה לדעת את התשובה עליה.","לוותר פעם אחת על הסיפור שתמיד עובד.","להודות בשטות קטנה עליך.","להקשיב עד הסוף, בלי להכין תשובה.","שיחה שבה אתה שואל יותר ממה שאתה מספר.","לכתוב: מתי הרגשתי שאני ״מופיע״, ומה עצר את זה?"],
    tease:"כשמפסיקים להופיע, נשארת שאלה: מי אתה כשאתה לא מנסה להרשים? זה החלק המעניין באמת, והוא לא נגמר בשבוע."
  },
  ledger:{
    days:["לשים לב לטובה אחת שעשית עם ציפייה בשקט.","להגיד ״לא״ לבקשה קטנה.","להביע דעה שונה פעם אחת, בנימוס.","לפני כל טובה לשאול: הייתי עושה את זה בלי כלום בחזרה?","להגיד למישהו מה אתה רוצה, לא רק מה אתה נותן.","משפט ישיר אחד למישהי, על מה שאתה מרגיש או רוצה.","לכתוב: מה קרה כשאמרתי מה אני רוצה?"],
    tease:"להגיד מה אתה רוצה זה רק ההתחלה. השאלה הגדולה יותר היא למה בכלל למדת שקרבה צריך להרוויח."
  }
};
// התוצאה המקוצרת: בעיה אחת, פתרון אחד. open = הכלי שמוצג במסך התוצאה, השניים האחרים מחכים במתנה.
const SHORT={
  fear:{problem:"אתה מחכה לרגע הנכון. הוא לא מגיע.", open:1},
  tools:{problem:"אתה מחפש את המשפט הנכון, ובינתיים השיחה קורית בלעדיך.", open:0},
  show:{problem:"אתה מכין את המשפט הבא בזמן שהיא מדברת.", open:0},
  ledger:{problem:"אתה מחכה שהיא תנחש מה אתה רוצה.", open:0}
};
const DEBRIEF=["מה עשיתי השבוע שלא עשיתי לפני?","מה חשבתי שיקרה, ומה קרה בפועל?","איזה יום היה הכי קשה, ולמה?"];

const Q = [
  {q:"בבית קפה היא יושבת בשולחן לידך. המבטים שלכם נפגשים פעמיים.", a:{
    fear:"אני מחכה שהיא תסתכל שוב, ובסוף לא קורה כלום.",
    tools:"בא לי לגשת, אבל אין לי מושג מה להגיד אחרי ה״היי״.",
    show:"אני מתחיל לחשוב איך אני נראה מהצד, ומתיישב קצת יותר זקוף.",
    ledger:"אני מחכה להזדמנות לעזור לה במשהו, ככה זה יבוא טבעי."}},
  {q:"אתה מדבר איתה במסיבה כבר עשר דקות. נופל שקט.", a:{
    fear:"אני מוצא תירוץ ללכת לפני שזה נהיה מביך.",
    tools:"אני מחפש נושא בראש, ושואל משהו כמו ״אז מה את עושה?״.",
    show:"אני זורק בדיחה או סיפור שתמיד עובד.",
    ledger:"אני מציע להביא לה משהו לשתות."}},
  {q:"היא קראה את ההודעה שלך לפני שלוש שעות, ולא ענתה.", a:{
    fear:"אני מתחיל לחשוב שאמרתי משהו לא בסדר.",
    tools:"אני קורא שוב את ההודעה ומנסה להבין אם היא הייתה משעממת.",
    show:"אני אחכה עם התשובה הבאה לפחות כמו שהיא חיכתה.",
    ledger:"אני קצת נעלב. השקעתי בהודעה הזאת.",
    none:"כלום מיוחד. אני ממשיך הלאה עם החיים שלי."}},
  {q:"בישיבה בעבודה יש לך רעיון שונה ממה שכולם כבר הסכימו עליו.", a:{
    fear:"אני שותק. אם אני טועה, כולם יראו.",
    tools:"בא לי להגיד, אבל אני לא יודע איך לנסח את זה בלי להישמע נגד.",
    show:"אני אומר, וחושב בעיקר על איך זה נשמע.",
    ledger:"אני מסכים עכשיו, ומקווה שיזכרו שזרמתי."}},
  {q:"חבר אומר לך: ״היא בבירור רצתה שתבקש את המספר.״", a:{
    fear:"אני יודע. ראיתי את זה. פשוט לא הצלחתי.",
    tools:"באמת? לא ראיתי את זה בכלל.",
    show:"ידעתי, אבל רציתי שהיא תעשה את הצעד הבא.",
    ledger:"הייתי בטוח שאם אהיה נחמד מספיק, היא תציע בעצמה."}},
  {q:"חבר מבקש ממך טובה גדולה, בדיוק כשאין לך זמן.", a:{
    fear:"אני אומר כן. להגיד לא זה לפתוח ויכוח.",
    tools:"אני רוצה לסרב, אבל לא יודע איך לעשות את זה בלי לפגוע.",
    show:"אני אומר כן, ודואג שידעו כמה עזרתי.",
    ledger:"אני אומר כן. ככה גם הוא יהיה שם בשבילי."}},
  {q:"מישהי שהיית מעוניין בה יוצאת עם מישהו אחר.", a:{
    fear:"זה מה שקורה כשמחכים יותר מדי.",
    tools:"הוא כנראה ידע מה להגיד, ואני לא.",
    show:"אני מנסה להבין מה יש בו שאין בי.",
    ledger:"אבל הייתי שם בשבילה כל הזמן."}}
];
// תשובה שלא שייכת לאף דפוס: לא נספרת בתוצאה, ונרשמת בגיליון בשם הזה.
const NEUTRAL = {none:"ממשיך הלאה"};
const FIT = "/fit?src=quiz";
const WA_YARON = "972505494326";
function waGift(name){ return "https://wa.me/"+WA_YARON+"?text="+encodeURIComponent("היי ירון, עשיתי את המבדק ויצא לי ״"+name+"״. אשמח לקבל את המתנה."); }

// ---------- רישום לגיליון "בדרך - מבדק" (Apps Script נפרד, הקוד ב-quiz/apps-script.gs) ----------
const SUBMIT_ENDPOINT='https://script.google.com/macros/s/AKfycbzE1Ll-8RAYuEgrylZ-oqWmVDduo7q9rgpg1B6SL81AOZVJaCkB9DQa_4W7u7cPklsP/exec';
function anonId(){
  const key='baderech_quiz_anon_id';
  try{let id=localStorage.getItem(key); if(!id){id='q_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8); localStorage.setItem(key,id)} return id}
  catch(e){return 'q_'+Date.now().toString(36)}
}
function newCode(){const abc='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let c='';for(let i=0;i<4;i++)c+=abc.charAt(Math.floor(Math.random()*abc.length));return c}
function rawSource(){
  const src=(new URLSearchParams(location.search)).get('src'); if(src) return src;
  try{
    if(!document.referrer) return 'direct';
    const h=new URL(document.referrer).hostname.replace(/^www\./,'');
    if(h===location.hostname) return 'site';
    if(/instagram\.com$/.test(h)) return 'instagram';
    if(/facebook\.com$|fb\.com$/.test(h)) return 'facebook';
    if(/whatsapp\.com$|wa\.me$/.test(h)) return 'whatsapp';
    if(/(^|\.)google\./.test(h)) return 'google';
    if(/spotify\.com$/.test(h)) return 'spotify';
    return h;
  }catch(e){return 'direct'}
}
function sourceOf(){const s=rawSource(); return window.baderechMe?'test-'+s:s}
function post(p){
  if(!SUBMIT_ENDPOINT) return;
  try{fetch(SUBMIT_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p),keepalive:true}).catch(()=>{})}catch(e){}
}
function logClick(action){ if(state.result&&state.result.code) post({type:'quiz_click',code:state.result.code,action}) }
const app = document.getElementById("app");
let state = {i:0, ans:[], order:[], result:null, view:null};
const store = {
  get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function toTop(){window.scrollTo({top:0,behavior:"instant"in window?"instant":"auto"})}

function intro(){
  const saved=store.get("bd_result"); const has=saved&&P[saved.main];
  app.innerHTML = `<section class="screen">
    <span class="lab">מבדק · בדרך</span>
    <h1><span class="ln">מפחד,</span> <span class="ln">או פשוט לא יודע?</span></h1>
    <p class="lead">רוב התוכן על דייטינג מניח שכולם תקועים באותו מקום. <span class="mk">זה לא נכון.</span></p>
    <p>יש מי שיודע בדיוק מה להגיד ולא אומר, ויש מי שפשוט לא יודע מה להגיד. שבע סיטואציות, רובן עם נשים וחלקן לא, יעזרו לך לראות איפה אתה.</p>
    <div class="get">${giftSvg('sm')}<span class="lab">מה תקבל בסוף</span><ul><li><b>הדפוס המרכזי שלך.</b> אחד, לא רשימה.</li><li><b>מתנה: שלושה כלים קטנים</b> בדיוק בשבילו.</li></ul></div>
    <p class="hw">תענה מה שהיית עושה באמת.</p>
    <button class="btn full" id="go">בוא נתחיל</button>
    <p class="small">שבע שאלות · שלוש דקות</p>
    ${has?`<div class="saved"><span class="small">כבר עשית את המבדק. יצא לך <b>${P[saved.main].name}</b>.</span><button class="link" id="mine">לראות את התוצאה שלי</button></div>`:''}
  </section>`;
  document.getElementById("go").onclick = ()=>{state={i:0,ans:[],order:Q.map(x=>shuffle(Object.keys(x.a))),result:null};question()};
  const mine=document.getElementById("mine"); if(mine) mine.onclick=()=>{state.result=saved; result(saved.main)};
  toTop();
}

function question(){
  const i=state.i, item=Q[i];
  const prog = Q.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join("");
  app.innerHTML = `<section class="screen">
    <div class="prog" aria-label="שאלה ${i+1} מתוך ${Q.length}">${prog}</div>
    <span class="lab">${i+1} מתוך ${Q.length}</span>
    <p class="q">${esc(item.q)}</p>
    <div class="opts" role="radiogroup">${state.order[i].map(k=>`<button class="opt${state.ans[i]===k?' sel':''}" role="radio" aria-checked="${state.ans[i]===k}" data-k="${k}">${esc(item.a[k])}</button>`).join("")}</div>
    <div class="qnav">${i>0?'<button class="link" id="back">חזרה</button>':'<span></span>'}<span class="small">אין תשובה נכונה</span></div>
  </section>`;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    state.ans[i]=b.dataset.k;
    app.querySelectorAll(".opt").forEach(o=>{o.classList.toggle("sel",o===b);o.setAttribute("aria-checked",o===b)});
    const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sc=app.querySelector('.screen');
    if(!reduce) setTimeout(()=>{ if(sc) sc.classList.add('leaving') }, 420);
    setTimeout(()=>{ if(i<Q.length-1){state.i++;question()} else finish() }, reduce?220:680);
  });
  const back=document.getElementById("back"); if(back) back.onclick=()=>{state.i--;question()};
  toTop();
}

function finish(){
  const c={fear:0,tools:0,show:0,ledger:0}; const first={};
  state.ans.forEach((k,idx)=>{if(!(k in c)) return; c[k]++; if(first[k]===undefined) first[k]=idx});
  const ranked=ORDER.slice().sort((a,b)=>c[b]-c[a]||(first[a]??99)-(first[b]??99));
  const main=ranked[0]; const sec=(c[ranked[1]]===c[ranked[0]])?ranked[1]:null;
  const code=newCode();
  state.result={main,sec,code};
  store.set("bd_result",state.result);
  post({type:'quiz',code,id:anonId(),submitted_at:new Date().toISOString(),
    pattern:P[main].name,second:sec?P[sec].name:'',
    answers:state.ans.map(k=>P[k]?P[k].name:NEUTRAL[k]).join(', '),source:sourceOf()});
  result(main);
}

// ציור קווי של מתנה, באותו סגנון של האיורים בדף הבית: קו דיו וסרט חימר.
const giftSvg=c=>`<svg class="gift-art ${c}" viewBox="0 0 120 112" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M18 52h84v52H18z" fill="#FBFAF6"/><path class="rib" d="M52 52h16v52H52z"/><g class="lid"><path d="M10 34h100v18H10z" fill="#FBFAF6"/><path class="rib" d="M52 34h16v18H52z"/><path class="rib" d="M60 34C44 34 28 28 31 16c3-11 23-7 29 18z"/><path class="rib" d="M60 34c16 0 32-6 29-18-3-11-23-7-29 18z"/></g></svg>`;
const toolHtml=(t,k)=>`<div class="tool"><span class="n">${k+1}</span><div><b>${esc(t.t)}</b><p>${esc(t.d)}</p><p class="ex">${esc(t.ex)}</p></div></div>`;

function result(main,peek){
  const p=P[main], S=SHORT[main], T=p.tools[S.open];
  app.innerHTML = `<section class="screen res">
    <div class="res-h">
      <span class="lab">${peek?'דפוס':'הדפוס המרכזי שלך'}</span>
      <span class="pattern xl">${p.name}</span>
      <h2>${esc(p.line)}</h2>
    </div>

    <div class="ps">
      <div class="ps-p"><span class="k">הבעיה</span><p>${esc(S.problem)}</p></div>
      <div class="ps-s"><span class="k">הפתרון</span><p><span class="mk">${esc(T.t)}.</span></p><p class="ex">${esc(T.ex)}</p></div>
    </div>

    ${peek?`<button class="btn ghost" id="backRes">חזרה לתוצאה שלי</button>`:`
    <div class="task gift">
      ${giftSvg('big')}
      <div class="gift-h"><span class="hw">יש לי מתנה בשבילך</span><h3>שלושה כלים ל״${p.name}״</h3></div>
      <ul>${p.tools.map(t=>`<li>${esc(t.t)}</li>`).join("")}</ul>
      <p>דף אחד, עם דוגמה לכל כלי. <b>איך לשלוח לך?</b></p>
      <a class="btn full" href="${waGift(p.name)}" data-act="whatsapp_gift" target="_blank" rel="noopener">לקבל את המתנה בוואטסאפ</a>
      <button class="btn ghost full" id="mailOpen" aria-expanded="false" aria-controls="mailForm">לקבל את המתנה במייל</button>
      <form id="mailForm" novalidate hidden>
        <label class="small" for="mail">לאיזו כתובת?</label>
        <input id="mail" type="email" inputmode="email" autocomplete="email" dir="ltr" maxlength="120" placeholder="name@gmail.com">
        <button class="btn full" type="submit" id="mailGo">לשלוח לי</button>
        <p class="small">הכתובת נשמרת אצלי, רק בשביל המתנה. בלי דיוור.</p>
      </form>
      <p class="toast" id="mailMsg" role="status"></p>
      <p class="small" id="waNote">בוואטסאפ נפתחת הודעה מוכנה, ואני שולח לך את המתנה בעצמי, בדרך כלל עוד באותו יום.</p>
    </div>

    <div class="green fitbox">
      <h3>רוצה לבדוק אם הליווי מתאים לך?</h3>
      <p>כלים אפשר לקרוא. את הרגע שבו אתה קופא, רק מישהו שעומד לידך בשטח רואה.</p>
      <a class="btn" href="${FIT}" data-act="fit">לבדיקת התאמה <span class="arr">←</span></a>
    </div>

    <div class="sec all">
      <span class="lab">שאר הדפוסים</span>
      ${ORDER.filter(k=>k!==main).map(k=>`<button class="link" data-peek="${k}">${P[k].name}: ${esc(P[k].line)}</button>`).join("")}
      <button class="link" id="friend">יש לך חבר שזה בדיוק הוא? העתק קישור</button>
      <button class="link" id="again">לעשות את המבדק מחדש</button>
      <p class="toast" id="toast" role="status"></p>
      <p class="small">זה דפוס אפשרי, לא תווית. הדרך היחידה לדעת היא לבדוק.</p>
    </div>`}
  </section>`;

  const $=id=>document.getElementById(id);
  const toast=m=>{const t=$("toast"); if(t){t.textContent=m; setTimeout(()=>t.textContent="",2600)}};
  const copy=(txt,okMsg)=>{
    const done=()=>toast(okMsg);
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(()=>fallback(txt,okMsg))} else fallback(txt,okMsg);
  };
  const fallback=(txt,okMsg)=>{const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast(okMsg)}catch(e){toast("לא הצלחתי להעתיק. אפשר לסמן ולהעתיק ידנית.")}ta.remove()};
  app.querySelectorAll("a[data-act]").forEach(a=>a.addEventListener("click",()=>logClick(a.dataset.act)));
  app.querySelectorAll("[data-peek]").forEach(b=>b.onclick=()=>result(b.dataset.peek,true));
  if($("friend")) $("friend").onclick=()=>{logClick("friend");copy(`תעשה את זה, שלוש דקות: מפחד, או פשוט לא יודע?\n${location.origin}/quiz`,"הקישור הועתק. עכשיו רק לשלוח לו.")};
  if($("backRes")) $("backRes").onclick=()=>result(state.result.main);
  if($("again")) $("again").onclick=intro;
  if($("mailOpen")) $("mailOpen").onclick=()=>{$("mailForm").hidden=false;$("mailOpen").hidden=true;$("mail").focus()};
  if($("mailForm")) $("mailForm").onsubmit=async e=>{
    e.preventDefault();
    const email=$("mail").value.trim(), msg=$("mailMsg"), go=$("mailGo");
    if(!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(email)){msg.textContent="משהו חסר בכתובת. תבדוק שוב?";$("mail").focus();return}
    go.disabled=true; msg.textContent="שולח...";
    const res=await sendGift(email,state.result.code);
    go.disabled=false;
    if(res==="sent"){$("mailForm").hidden=true;msg.textContent="נשלח. אם זה לא הגיע תוך כמה דקות, תבדוק בספאם."}
    else if(res==="already") msg.textContent="המתנה כבר נשלחה מהמבדק הזה. לא הגיעה? אפשר לקבל בוואטסאפ.";
    else msg.textContent="המייל לא נשלח. אפשר לנסות שוב, או לקבל בוואטסאפ.";
  };
  revealResult();
  toTop();
}

// מציג הצלחה רק אם הסקריפט ענה ״sent״. גרסה ישנה של הסקריפט עונה ״ok״, וזה נחשב כישלון.
async function sendGift(email,code){
  try{
    const r=await fetch(SUBMIT_ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'quiz_gift',code,email})});
    return (await r.text()).trim();
  }catch(e){return 'error'}
}

// דף המתנה: /quiz?gift=fear. לשם מוביל המייל, ואת הקישור הזה ירון שולח בוואטסאפ.
function giftPage(main){
  const p=P[main];
  app.innerHTML=`<section class="screen res">
    <div class="res-h">${giftSvg('big')}<span class="lab">המתנה שלך</span><span class="pattern xl">${p.name}</span><h2>${esc(p.line)}</h2><p class="mirror">${esc(p.mirror)}</p></div>
    <div class="sec"><span class="lab">שלושה כלים</span>${p.tools.map(toolHtml).join("")}</div>
    <p class="hw">תתחיל מאחד. השבוע.</p>
  </section>`;
  revealResult(); toTop();
}

// שבעה ימים בשטח: /quiz?week=fear. לא מופיע במבדק. ירון שולח את זה כהמשך, אחרי שהמתנה נקראה.
function weekPage(main){
  const p=P[main], K=KIT[main], doneKey="bd_days_"+main, done=store.get(doneKey)||[];
  app.innerHTML=`<section class="screen res">
    <div class="res-h"><span class="lab">השלב הבא אחרי הכלים</span><span class="pattern">${p.name}</span><h2>שבעה ימים בשטח</h2></div>
    <div class="task">
      <div class="task-h"><b>בדיקה בשטח</b><span class="lab" id="cnt">${done.length}/7</span></div>
      <div class="meter" aria-hidden="true"><i style="width:${Math.round(done.length/7*100)}%"></i></div>
      <p class="small">משימה קטנה ביום, מהקל לקשה. מסמנים כשעשית.</p>
      ${K.days.map((w,k)=>`<label class="chk"><input type="checkbox" data-k="${k}" ${done.includes(k)?'checked':''}><span><b class="day">יום ${k+1}</b> ${esc(w)}</span></label>`).join("")}
      <div class="debrief"><b>בסוף השבוע, שלוש שאלות:</b><ol>${DEBRIEF.map(d=>`<li>${esc(d)}</li>`).join("")}</ol></div>
    </div>
    <div class="green"><p class="tease">${esc(K.tease)}</p>
      <a class="btn" href="/fit?src=quiz-week">לבדיקת התאמה לליווי <span class="arr">←</span></a></div>
  </section>`;
  app.querySelectorAll('.chk input').forEach(cb=>cb.onchange=()=>{
    const s=new Set(store.get(doneKey)||[]); const k=+cb.dataset.k;
    cb.checked?s.add(k):s.delete(k); const arr=[...s]; store.set(doneKey,arr);
    document.getElementById("cnt").textContent=arr.length+"/7";
    app.querySelector(".meter i").style.width=Math.round(arr.length/7*100)+"%";
  });
  revealResult(); toTop();
}

// גרסה 4: בתוצאה, כל מה שאחרי הפתיחה נכנס כשמגיעים אליו בגלילה (הכלים ושבעת הימים בהדרגה).
// תצוגה בלבד: לא משנה תוכן, לחיצות או רישום. בלי IntersectionObserver או עם פחות תנועה, הכול גלוי מיד.
function revealResult(){
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)) return;
  const items=[...app.querySelectorAll('.res>*')].slice(1);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  items.forEach(el=>{el.classList.add('q-rv');io.observe(el)});
}

// תמיד נפתח מהמבדק. מי שכבר עשה אותו רואה בפתיחה קישור לתוצאה השמורה שלו.
// קישור ישיר לתוצאה: /quiz#result
const saved=store.get("bd_result");
const params=new URLSearchParams(location.search), gift=params.get("gift"), week=params.get("week");
if(ORDER.includes(gift)) giftPage(gift);
else if(ORDER.includes(week)) weekPage(week);
else if(location.hash==="#result"&&saved&&P[saved.main]){state.result=saved; result(saved.main)} else intro();
