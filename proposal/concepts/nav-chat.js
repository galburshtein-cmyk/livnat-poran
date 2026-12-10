/* Chat as the site's main navigation: a short direct answer + buttons that take you to the right place on the site */
(function(){
var S={svc:'.hs.services',about:'.hs.about',tests:'.hs.tests',quiz:'.hs.quizs',mag:'.hs.mag',contact:'#contact'};
// [keywords, short answer, [[button label, target, service-tile name?]]]
var R=[
[['נדחי','ערעור','ועדה'],'לא נגמר. על החלטת ועדה רפואית אפשר לערער, ויש לזה מועדים קצרים, אז כדאי לבדוק מהר.',[['קביעת פגישה ללא עלות','contact'],['סיפורים של לקוחות שנדחו וזכו','tests'],['איך נקבעים אחוזי נכות','mag']]],
[['מס','פטור'],'אם יש לך 90% נכות רפואית, או 35% לפחות לתקופה של שנה ומעלה, ייתכן שמגיע לך פטור ממס הכנסה, ואפילו החזר עד שש שנים אחורה.',[['פטור ממס הכנסה','svc','פטור ממס הכנסה'],['החזר מס שש שנים אחורה','mag'],['בדיקת זכאות קצרה','quiz']]],
[['עבודה','תאונ','מקצוע'],'פגיעה בעבודה, גם בדרך לעבודה, יכולה לזכות בדמי פגיעה, ואחר כך בקצבת נכות מעבודה.',[['תאונת עבודה','svc','תאונת עבודה'],['מחלת מקצוע','svc','מחלת מקצוע'],['קביעת פגישה ללא עלות','contact']]],
[['סיעוד','אבא','אמא','הורה'],'יש שני מסלולים במקביל: גמלת סיעוד מביטוח לאומי, וסיעוד מחברת הביטוח, אם יש פוליסה.',[['סיעוד ביטוח לאומי','svc','סיעוד ביטוח לאומי'],['סיעוד חברות ביטוח','svc','סיעוד חברות ביטוח'],['קביעת פגישה ללא עלות','contact']]],
[['הריון','ילד','תינוק'],'יש זכויות שמגיעות בהריון ולילד עם צרכים מיוחדים, וכדאי לבדוק אותן מוקדם.',[['שמירת הריון','svc','שמירת הריון'],['ילד נכה','svc','ילד נכה'],['בדיקת זכאות קצרה','quiz']]],
[['מחלה','אובחנ','חלית','סרטן','נכות'],'אבחנה יכולה לפתוח כמה זכויות במקביל: נכות כללית, אובדן כושר עבודה, פנסיית נכות ופטור ממס.',[['נכות כללית','svc','נכות כללית'],['אובדן כושר עבודה','svc','אובדן כושר עבודה'],['בדיקת זכאות קצרה','quiz']]],
[['מי','אתם','לבנת','ניסיון'],'אנחנו מלווים מבוטחים מול ביטוח לאומי, מס הכנסה וחברות הביטוח מאז 2003.',[['מי אנחנו','about'],['סיפורי לקוחות','tests']]]
];
var FALL=['כדי לכוון אותך נכון, הנה המקומות שהכי עוזרים בהתחלה:',[['כל תחומי הפעילות','svc'],['בדיקת זכאות קצרה','quiz'],['קביעת פגישה ללא עלות','contact']]];
var log=document.getElementById('log'),form=document.getElementById('form'),q=document.getElementById('q');
function setAv(n){document.querySelectorAll('img[data-live]').forEach(function(i){i.src='assets/av'+n+'.png'})}
function add(html,who){var d=document.createElement('div');d.className='msg '+who;d.innerHTML=who==='bot'?'<img class="mav" src="assets/av10.png" alt=""><div class="bd">'+html+'</div>':html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function go(t,tile){var el=document.querySelector(S[t]);if(!el)return;
  var y=el.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:y,behavior:'smooth'});
  var hl=el;if(tile){document.querySelectorAll('.sv').forEach(function(s){if(s.textContent.trim()===tile)hl=s})}
  hl.classList.remove('flash');void hl.offsetWidth;hl.classList.add('flash')}
/* ---- search over all the content of medical-rights.co.il (site-kb.js) ---- */
var KB=window.SITE_KB||{p:[],c:[]},STOP={};
('של את על עם או גם כי אם לא כן יש אין זה זו זאת הוא היא הם הן אני אתה את אנחנו מה מי איך למה מתי איפה כמה האם עד כל רק אבל אז כך יותר מאוד לי לך לו לה לנו לכם להם שלי שלך מגיע מגיעה מגיעים אפשר צריך רוצה רוצים יכול יכולה ניתן היה הייתה היו להיות ב ל מ ה ו ש אבא אמא סבא סבתא בעלי אשתי הורה הוריי עושים עכשיו מתחילים').split(' ').forEach(function(w){STOP[w]=1});
function stem(w){if(w.length>3&&/^[והבלמשכ]/.test(w))w=w.slice(1);if(w.length>4&&/(ים|ות)$/.test(w))w=w.slice(0,-2);else if(w.length>4&&/[תה]$/.test(w))w=w.slice(0,-1);return w}
function toks(s){var o=[];(s||'').replace(/[^֐-׿a-zA-Z0-9%]+/g,' ').split(' ').forEach(function(w){if(!w||STOP[w])return;var st=stem(w);if(STOP[st]||st.length<2)return;o.push(st)});return o}
var DOCS=[],DF={},AVG=0;
KB.c.forEach(function(c,i){var tf={},n=0;function addT(s,wt){toks(s).forEach(function(w){tf[w]=(tf[w]||0)+wt;n+=wt})}
  addT(KB.p[c[0]][0],2);addT(c[1],2.5);addT(c[2],1);DOCS.push({tf:tf,n:n});Object.keys(tf).forEach(function(w){DF[w]=(DF[w]||0)+1});AVG+=n});
AVG/=Math.max(1,DOCS.length);
var SYN=[[/נדח|דחו |דחו$|דחה|דחייה/,' ערעור דחייה'],[/נפצע|פציעה/,' פגיעה'],[/חלית|אובחנ/,' מחלה'],[/מס /,' מס הכנסה'],[/כסף|כמה מקבלים|סכום/,' קצבה תשלום']];
function search(q){SYN.forEach(function(x){if(x[0].test(q))q+=x[1]});var qt=toks(q),N=DOCS.length,res=[];
  DOCS.forEach(function(d,i){var s=0,hits=0;qt.forEach(function(w){var f=d.tf[w];if(!f)return;hits++;var idf=Math.log(1+(N-DF[w]+.5)/(DF[w]+.5));s+=idf*f*2.2/(f+1.2*(.25+.75*d.n/AVG))});
    if(s)res.push({i:i,s:s*(.6+.4*hits/qt.length)})});
  res.sort(function(a,b){return b.s-a.s});return {qt:qt,r:res}}
function excerpt(x,qt){if(x.length<=520)return x;var ss=x.match(/[^.!?]+[.!?]?/g)||[x];
  var sc=ss.map(function(s,i){var t=toks(s),v=0;qt.forEach(function(w){if(t.indexOf(w)>-1)v++});return {i:i,v:v}});
  var best=sc.slice().sort(function(a,b){return b.v-a.v||a.i-b.i})[0].i,from=Math.max(0,best-1),out='';
  for(var k=from;k<ss.length&&out.length<420;k++)out+=ss[k];return (from?'… ':'')+out.trim()+(k<ss.length?' …':'')}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var USED={},GENERIC=/^(תקציר|חשוב שתדעו|יכול לעניין|שאלות נפוצות|לסיכום|סיכום|מקורות|הזכויות הרפואיות שלך)/;
function clean(h){return h.replace(/^\s*\d+\s*[.)]\s*/,'').replace(/\s*[:：]\s*$/,'').trim()}
function asQ(h){h=clean(h);return /\?$/.test(h)?h:h+'?'}
/* follow-up questions: other sections of the same page first, then of the closest pages */
function followUps(ci,rest){var c=KB.c[ci],out=[],seenH={};seenH[clean(c[1])]=1;
  function take(j){var x=KB.c[j],h=clean(x[1]);if(out.length>=3||USED[j]||seenH[h]||GENERIC.test(h)||h.length<6||h.length>70||h===KB.p[x[0]][0])return;seenH[h]=1;out.push(j)}
  var same=[];KB.c.forEach(function(x,j){if(x[0]===c[0]&&j!==ci)same.push(j)});
  same.sort(function(a,b){return (/\?/.test(KB.c[b][1])?1:0)-(/\?/.test(KB.c[a][1])?1:0)});
  same.forEach(take);(rest||[]).forEach(function(r){take(r.i)});return out}
function reply(ci,qt,rest){USED[ci]=1;var c=KB.c[ci],pg=KB.p[c[0]];
  var h='<b class="ah">'+esc(clean(c[1]))+'</b><p>'+esc(excerpt(c[2],qt||toks(c[1])))+'</p>';
  h+='<div class="links"><a class="src" href="'+pg[1]+'" target="_blank" rel="noopener">לעמוד המלא באתר: '+esc(pg[0])+' ←</a><a class="meetl" href="#" data-t="contact">פגישה עם מומחה ללא עלות</a></div>';
  var f=followUps(ci,rest);if(f.length)h+='<div class="fu"><span>אפשר לשאול גם:</span>'+f.map(function(j){return '<button data-c="'+j+'">'+esc(asQ(KB.c[j][1]))+'</button>'}).join('')+'</div>';
  return h}
function answer(text){var S=search(text),top=S.r[0];if(!top||top.s<2.2)return null;return reply(top.i,S.qt,S.r.slice(1,30))}
var START=['איך נקבעים אחוזי נכות בביטוח לאומי?','מי זכאי לפטור ממס הכנסה?','מה זה דמי פגיעה?','מה עושים אחרי דחייה בוועדה רפואית?'];
function respond(t,html,ok,me){
  setTimeout(function(){t.querySelector('.bd').innerHTML=html;
    t.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){var j=+b.dataset.c;b.parentNode.querySelectorAll('button').forEach(function(x){x.disabled=true});
      document.body.classList.add('chatting');var m=add(esc(asQ(KB.c[j][1])),'me');setAv(3);var t2=add('<span class="typing"><b></b><b></b><b></b></span>','bot');respond(t2,reply(j,null,search(KB.c[j][1]).r.slice(0,30)),true,m)})});
    t.querySelectorAll('[data-q2]').forEach(function(b){b.addEventListener('click',function(){ask(b.dataset.q2)})});
    t.querySelectorAll('[data-t]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();go(b.dataset.t)})});
    if(window.__icons)__icons();setAv(ok?8:5);setTimeout(function(){setAv(10)},3500);
    log.scrollTop+=(me||t).getBoundingClientRect().top-log.getBoundingClientRect().top-8},800)}
function ask(text){text=(text||'').trim();if(!text)return;document.body.classList.add('chatting');var me=add(esc(text),'me');setAv(3);
  var t=add('<span class="typing"><b></b><b></b><b></b></span>','bot'),found=answer(text);
  respond(t,found||'<p>לא מצאתי על זה תשובה מדויקת באתר. אפשר לנסח אחרת, לבחור אחת מהשאלות האלה, או לדבר עם מומחה בפגישה ללא עלות.</p><div class="links"><a class="meetl" href="#" data-t="contact">פגישה עם מומחה ללא עלות</a></div><div class="fu"><span>אפשר לשאול:</span>'+START.map(function(q){return '<button data-q2="'+q+'">'+q+'</button>'}).join('')+'</div>',!!found,me)}
document.querySelectorAll('.chip[data-q]').forEach(function(c){c.addEventListener('click',function(e){e.preventDefault();ask(c.dataset.q)})});
form.addEventListener('submit',function(e){e.preventDefault();ask(q.value);q.value=''});
setAv(10);
})();
