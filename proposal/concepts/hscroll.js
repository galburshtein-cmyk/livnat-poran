/* Horizontal illustrated site: intro + journey + content sections (variant a/b/c), with Livnat walking alongside. */
(function(){
var I=ILLO,CH=I.CH,P=I.P,V=window.VARIANT||'a';
var services=['פטור ממס הכנסה','אובדן כושר עבודה','פנסיית נכות','סיעוד חברות ביטוח','מחלת מקצוע','תאונת עבודה','נכות כללית','שמירת הריון','ילד נכה','שירותים מיוחדים','סיעוד ביטוח לאומי','תג חניה לנכה','זכויות אלמנים ויתומים','תאונות אישיות'];
var sic=['tax','doc','cross','heart','shield','work','user','baby','heart','star','home','wheel','home','shield'];
var tests=['אתם לא עוד פרסומת בטלוויזיה, אתם הדבר האמיתי. ראיתם אותי ולא את הנכות שלי. תודה.','לא עוד תיק – בן אדם. לא עוד לקוח – מישהו שהיא באמת רצתה לעזור לו.','זה לא היה רק מקצועיות – זו הייתה הרגשה שמישהו באמת נלחם בשבילנו.','האמת שכבר הייתי מיואשת, הגעתי אחרי שכבר נדחיתי. הרגשתי שאתם איתי בכל צעד.','צוות שמכיר את הביורוקרטיה על בוריה. הבנתי שאני יכול לקבל את המגיע לי ולישון בשקט.','לא נתתם לנו לוותר. היום קיבלנו את מה שבאמת מגיע לנו וזה בזכותכם.'];
var arts=['החזר מס שש שנים אחורה: איך סופרים ועד מתי אפשר לקבל החזר?','איך נקבעים אחוזי נכות בביטוח לאומי ומה באמת משפיע על התוצאה?','העלאת קצבת הנכות ב-2026: תוספת של עשרות עד מאות שקלים בחודש','זכויות רפואיות במחלות "שקופות"','"מי יכול לעזור לי להגיש תביעה לביטוח לאומי?" - המדריך המלא','כשמחלה פוגשת עבודה: מתי מחלת מקצוע נחשבת פגיעת עבודה?'];
var aic=['tax','user','doc','heart','shield','work'];
var about1='חברת לבנת פורן הוקמה בשנת 2003 במטרה לסייע לאזרחים במאבק הבירוקרטי מול המוסדות השונים. לאורך למעלה מ-20 שנה, ליווינו מאות אלפי לקוחות בתהליכי מימוש זכויות רפואיות מול המוסד לביטוח לאומי, מס הכנסה, קרנות הפנסיה וחברות הביטוח.';
var about2='הצוות שלנו מורכב מרופאים מנוסים ומומחים בעלי ידע רב בתקנונים רפואיים ומשפטיים. כל אחד מאנשי המקצוע שלנו מחויב למטרה אחת: להבטיח שכל לקוח יקבל את המקסימום המגיע לו על פי חוק.';
var titles=['הבעיה','פגישה ללא עלות','חוות דעת רפואית','ועדה רפואית','התוצאה'],types=['trigger','meeting','doctor','committee','result'];
var stepSay=['ככה זה מתחיל אצל הרבה אנשים.','הפגישה הראשונה איתנו לא עולה כלום.','הרופאים שלנו יודעים בדיוק מה הוועדה מחפשת.','אף אחד לא נכנס לוועדה לבד.','ככה זה נראה כשמקבלים את מה שמגיע.'];
function svgPeople(list,vb){return '<svg viewBox="'+(vb||'0 0 1000 500')+'" preserveAspectRatio="xMidYMax meet">'+list.map(function(p){return I.person(p)}).join('')+'</svg>'}
function form(t){return '<form class="lead" onsubmit="this.innerHTML=\'<h3>עשית את הצעד הראשון.</h3><p>עכשיו תורנו. בקרוב מאוד נחזור אלייך!</p>\';return false"><h3>'+t+'</h3><input placeholder="*שם מלא" required><input placeholder="*טלפון" required><input placeholder="דוא״ל"><label class="chk"><input type="checkbox" required> ידוע לי כי המידע שאמסור יישמר במאגרי המידע של החברה בהתאם למפורט במדיניות הפרטיות</label><button class="btn coral">צרו קשר</button></form>'}
var footer='<div class="foot"><span>© 2023 לבנת פורן</span><a href="#">מדיניות פרטיות</a><a href="#">הצהרת נגישות</a><a href="#">תקנון סליקה</a><span>דואגים שאף דלת לא תישאר סגורה</span></div>';
var quizQ='<h3 class="qq">מהו הגיל של מבקש השירות?</h3>',ages=['גילאי 0-18','18-גיל פרישה','מעל גיל פרישה'];

/* ===== variant sections ===== */
var S={};
/* A: every section is an illustrated scene */
S.a=function(){var h='';
 h+='<section class="pan va-svc" data-m="תחומי פעילות" data-say="אלה התחומים שבהם אנחנו מלווים אתכם. בחרו שלט."><div class="txt" style="right:60px"><span class="badge">תחומי פעילות</span><div class="h2">לאן הולכים מכאן?</div><p class="sub">לבנת פורן, המומחים למימוש זכויות רפואיות</p></div><div class="posts">'+services.map(function(s,i){return '<a href="#" class="post" style="--h:'+[170,250,200,280,190,235][i%6]+'px"><span class="sign"><i data-i="'+sic[i]+'"></i>'+s+'</span><span class="stick"></span></a>'}).join('')+'</div></section>';
 h+='<section class="pan va-about" data-m="מי אנחנו" data-say="נעים להכיר. זה הצוות שעובד בשבילכם."><div class="txt" style="right:60px;max-width:560px"><span class="badge">מי אנחנו?</span><div class="h2">המובילים במימוש זכויות רפואיות בישראל</div><p class="sub">'+about1+'</p><div class="stat-row"><div><b>2003</b><span>שנת הקמה</span></div><div><b>20+</b><span>שנות ניסיון</span></div><div><b>מאות אלפי</b><span>לקוחות שליווינו</span></div></div></div><div class="art">'+svgPeople([
  {x:120,y:490,s:1.05,coat:true,top:'#9CB7DE',hs:'short',hair:'#6B4026',skin:'#E0A97E',glasses:true},{x:230,y:490,s:1.02,coat:true,top:'#3BA59B',hs:'bun',hair:'#2B1E16',skin:'#B97A52'},{x:340,y:490,s:1.06,top:'#FFFFFF',jacket:'#16306B',hs:'short',hair:'#1B1B1B',beard:true},{x:450,y:490,s:1,top:'#E57B86',jacket:'#2F4A7A',hs:'long',hair:'#6B4026'},{x:560,y:490,s:1.04,coat:true,top:'#7C6BB0',hs:'bald',hair:'#9A9A9A',glasses:true,skin:'#F1C7A7'},{x:670,y:490,s:1,top:'#F2C14E',jacket:'#3E6FB0',hs:'curly',hair:'#2B1E16',skin:'#8A5636'}],'-280 -120 1260 620')+'</div></section>';
 var cl=[{top:P.cloth[1],hs:'long',hair:P.hair[2],skin:P.skin[4]},{top:P.cloth[2],hs:'short',hair:P.hair[0],skin:P.skin[2],beard:true},{top:P.cloth[3],hs:'bun',hair:P.hair[3],skin:P.skin[0],glasses:true,skirt:true,pants:P.cloth[4]},{top:P.cloth[4],hs:'curly',hair:P.hair[5],skin:P.skin[3]},{top:P.cloth[0],hs:'bald',hair:P.hair[3],glasses:true,cane:true},{top:P.cloth[8],hs:'pony',hair:P.hair[1],skin:P.skin[1]}];
 h+='<section class="pan va-tests" data-m="סיפורי לקוחות" data-say="אל תסמכו רק עליי. תשמעו מהם."><div class="txt" style="right:60px"><span class="badge">סיפורי לקוחות</span><div class="h2">מה אומרים עלינו</div></div><div class="tcols">'+tests.map(function(t,i){return '<div class="tc"><blockquote>'+t+'</blockquote><svg viewBox="-60 -330 120 336" preserveAspectRatio="xMidYMax meet">'+I.person(Object.assign({x:0,y:0,s:1,pants:P.cloth[5]},cl[i]))+'</svg></div>'}).join('')+'</div></section>';
 h+='<section class="pan va-quiz" data-say="שלוש דלתות. בחרו את שלכם, ונבדוק מה מגיע לכם."><div class="txt" style="right:60px;max-width:520px"><span class="badge">בדיקה קצרה</span><div class="h2">רוצה לדעת מה הזכויות הרפואיות העשויות להגיע לך?</div><p class="sub">מהו הגיל של מבקש השירות? בחרו דלת.</p></div><div class="doors">'+ages.map(function(a,i){return '<button class="door" style="--c:'+['#3BA59B','#0B5FDF','#E59A3B'][i]+'"><span class="lbl">'+a+'</span><span class="frame"><span class="leaf"><b></b></span><span class="in">כן! אני רוצה לדעת</span></span></button>'}).join('')+'</div></section>';
 h+='<section class="pan va-mag" data-m="מגזין" data-say="כל המידע, בשפה פשוטה. תלוי כאן על הלוח."><div class="txt" style="right:60px"><span class="badge">מגזין</span><div class="h2">כתבות ומדריכים</div></div><div class="board"><div class="cork">'+arts.map(function(a,i){return '<a href="#" class="note" style="--r:'+[-2,1.5,-1,2,-1.5,1][i]+'deg;--c:'+['#FFF6C9','#FFFFFF','#E7F0FF','#FFFFFF','#FFE9E1','#FFFFFF'][i]+'"><em></em><span>מגזין</span><b>'+a+'</b></a>'}).join('')+'</div><i class="leg l1"></i><i class="leg l2"></i></div></section>';
 h+='<section class="pan va-contact" data-m="צור קשר" data-say="השאירו פרטים, ואני דואגת שיחזרו אליכם."><div class="txt" style="right:60px;max-width:460px"><div class="h2">הזכויות הרפואיות שלך מגיעות לך!</div><p class="sub">השאירו פרטים ונחזור אליכם בהקדם.</p><a class="bigphone" href="#">03-5430302</a>'+footer+'</div><div class="desk">'+form('צרו איתי קשר')+'<svg viewBox="-200 -190 400 196" preserveAspectRatio="xMidYMax meet"><rect x="-190" y="-120" width="380" height="14" rx="4" fill="#7E6047"/><rect x="-170" y="-106" width="340" height="106" fill="#9A7A5D"/><rect x="-60" y="-80" width="120" height="40" rx="6" fill="#FF5A5F"/><text x="0" y="-53" text-anchor="middle" font-family="Assistant" font-weight="800" font-size="18" fill="#fff">קבלה</text>'+I.plant(150,-120,.6)+'</svg></div></section>';
 return h};
/* B: clean floating cards with spot illustrations */
S.b=function(){var h='';
 function card(m,say,w,inner,spot){return '<section class="pan vb" style="width:'+w+'"'+(m?' data-m="'+m+'"':'')+' data-say="'+say+'"><div class="card">'+inner+'</div>'+(spot?'<div class="spot">'+spot+'</div>':'')+'</section>'}
 function sp(o){return '<svg viewBox="-60 -330 120 336" preserveAspectRatio="xMidYMax meet">'+I.person(o)+'</svg>'}
 h+=card('תחומי פעילות','אלה התחומים שלנו. לחצו על כל אחד.','max(100vw,1100px)','<span class="badge">תחומי פעילות</span><div class="h2">לבנת פורן, המומחים למימוש זכויות רפואיות</div><p class="sub">מול ביטוח לאומי, מס הכנסה, קרנות הפנסיה, חברות הביטוח ומשרד הרישוי.</p><div class="svc">'+services.map(function(s,i){return '<a class="sv" href="#"><i data-i="'+sic[i]+'"></i>'+s+'</a>'}).join('')+'</div>');
 h+=card('מי אנחנו','נעים להכיר.','max(100vw,1100px)','<div class="two"><div><span class="badge">מי אנחנו?</span><div class="h2">המובילים במימוש זכויות רפואיות בישראל</div><p class="sub">'+about1+'</p><p class="sub">'+about2+'</p></div><div class="stats"><div><b>2003</b><span>שנת הקמה</span></div><div><b>20+</b><span>שנות ניסיון</span></div><div><b>מאות אלפי</b><span>לקוחות שליווינו</span></div></div></div>',sp({coat:true,top:'#9CB7DE',hs:'short',hair:'#6B4026',skin:'#E0A97E',glasses:true}));
 h+=card('סיפורי לקוחות','תשמעו את זה מהם.','max(100vw,1100px)','<span class="badge">סיפורי לקוחות</span><div class="h2">מה אומרים עלינו</div><div class="tg">'+tests.map(function(t){return '<blockquote>'+t+'</blockquote>'}).join('')+'</div>');
 h+=card('','שלוש שאלות קצרות, וזהו.','max(100vw,1100px)','<div class="two"><div><span class="badge">בדיקה קצרה</span><div class="h2">רוצה לדעת מה הזכויות הרפואיות העשויות להגיע לך?</div><p class="sub">באמצעות מספר שאלות קצרות, ניתן לבדוק היתכנות לזכויות רפואיות</p></div><div>'+quizQ+ages.map(function(a){return '<button class="opt2">'+a+'</button>'}).join('')+'<a class="btn coral" href="#">כן! אני רוצה לדעת</a></div></div>',sp({top:P.cloth[2],hs:'pony',hair:P.hair[1],skin:P.skin[1],short:true,pants:P.cloth[5]}));
 h+=card('מגזין','כל המידע, בשפה פשוטה.','max(100vw,1100px)','<span class="badge">מגזין</span><div class="h2">כתבות ומדריכים</div><div class="ag">'+arts.map(function(a,i){return '<a class="ar" href="#"><span class="th"><i data-i="'+aic[i]+'"></i></span><span class="k">מגזין</span><b>'+a+'</b><em>המשך קריאה</em></a>'}).join('')+'</div>');
 h+=card('צור קשר','השאירו פרטים, ואני דואגת שיחזרו אליכם.','max(100vw,1100px)','<div class="two"><div><div class="h2">הזכויות הרפואיות שלך מגיעות לך!</div><p class="sub">השאירו פרטים ונחזור אליכם בהקדם.</p><a class="bigphone" href="#">03-5430302</a><p class="sub" style="margin-top:18px">הצטרפו לקהילת מחוברים לבריאות</p>'+footer+'</div>'+form('צרו איתי קשר')+'</div>');
 return h};
/* C: Livnat talks - every section is her speech bubble */
S.c=function(){var h='';
 function bub(m,w,inner){return '<section class="pan vc" style="width:'+w+'"'+(m?' data-m="'+m+'"':'')+' data-say=""><div class="bub">'+inner+'</div></section>'}
 h+=bub('תחומי פעילות','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">במה אני יכולה לעזור לך?</div><div class="pills">'+services.map(function(s,i){return '<a href="#" class="pill"><i data-i="'+sic[i]+'"></i>'+s+'</a>'}).join('')+'</div>');
 h+=bub('מי אנחנו','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">נעים להכיר.</div><p class="lede">'+about1+'</p><p class="lede">'+about2+'</p><a class="btn blue" href="#">לקריאה נוספת</a>');
 h+=bub('סיפורי לקוחות','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">אל תסמכו רק עליי. הנה מה שלקוחות כתבו לנו:</div><div class="qslide"><blockquote id="cq">'+tests[0]+'</blockquote><div class="qnav"><button id="qp" aria-label="הקודם">→</button><span id="qn">1 / '+tests.length+'</span><button id="qx" aria-label="הבא">←</button></div></div>');
 h+=bub('','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">רוצה לדעת מה מגיע לך? רק כמה שאלות.</div>'+quizQ+'<div class="replies">'+ages.map(function(a){return '<button class="reply">'+a+'</button>'}).join('')+'</div>');
 h+=bub('מגזין','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">כתבתי לכם מדריכים, בשפה פשוטה:</div><div class="rows">'+arts.map(function(a,i){return '<a href="#" class="row"><i data-i="'+aic[i]+'"></i><b>'+a+'</b><em>←</em></a>'}).join('')+'</div>');
 h+=bub('צור קשר','max(100vw,1100px)','<small>לבנת פורן</small><div class="big">השאירו לי פרטים, ונחזור אליכם בהקדם.</div><div class="two">'+form('צרו איתי קשר')+'<div><a class="bigphone" href="#">03-5430302</a><p class="lede" style="margin-top:12px">או התקשרו. הזכויות הרפואיות שלך מגיעות לך!</p>'+footer+'</div></div>');
 return h};

/* ===== intro + journey ===== */
function crowd(){var s='<svg class="crowd" viewBox="0 -30 2300 600" preserveAspectRatio="xMidYMax meet">',ex=[
{x:120,top:P.cloth[6],hs:'long',hair:P.hair[2],skin:P.skin[4]},{x:200,top:P.cloth[3],hs:'pony',hair:P.hair[1],short:true},{x:420,top:P.cloth[8],hs:'curly',hair:P.hair[5],skin:P.skin[3],pants:P.cloth[0]},{x:520,top:'#FFFFFF',jacket:P.cloth[5],hs:'short',hair:P.hair[0],kippah:true,beard:true,pants:'#22283A'},{x:620,top:P.cloth[4],hs:'short',hair:P.hair[1],beard:true},{x:700,top:P.cloth[6],hs:'long',hair:P.hair[4],skin:P.skin[4],skirt:true,pants:P.cloth[2]},{x:1080,top:P.cloth[0],jacket:P.cloth[7],hs:'short',hair:P.hair[2]},{x:1180,top:P.cloth[9],hs:'bun',hair:P.hair[0],skin:P.skin[2],skirt:true,pants:P.cloth[7]},{x:1250,top:'#FFFFFF',hs:'curly',hair:P.hair[0],skin:P.skin[3],short:true,pants:P.cloth[0]},{x:1420,top:P.cloth[1],hs:'short',hair:P.hair[3],glasses:true},{x:1660,top:P.cloth[2],hs:'long',hair:P.hair[0],skin:P.skin[1],pants:P.cloth[4]},{x:1760,top:P.cloth[4],hs:'bald',hair:P.hair[3],beard:true,cane:true,pants:'#3A3F52'},{x:1880,top:P.cloth[7],hs:'curly',hair:P.hair[1],skin:P.skin[2],pants:P.cloth[5],wave:true},{x:2000,top:P.cloth[5],hs:'long',hair:P.hair[2],skin:P.skin[0],pants:P.cloth[6]},{x:2120,top:P.cloth[3],jacket:P.cloth[0],hs:'short',hair:P.hair[5],skin:P.skin[3]}],pos={avi:270,moshe:780,rachel:1300,michal:1540};
 var all=ex.map(function(e){return Object.assign({pants:P.cloth[5]},e)});CH.forEach(function(c){all.push(Object.assign({},c.look,{x:pos[c.id],cls:'pick',id:c.id,tag:[c.name,c.sub]}))});
 all.sort(function(a,b){return a.x-b.x});all.forEach(function(e,i){s+=I.person(Object.assign({y:i%2?496:508,s:i%2?1.2:1.3},e))});return s+'</svg>'}
var cur='moshe',tr;
function build(){
 var c=CH.filter(function(x){return x.id===cur})[0],h='';
 h+='<section class="pan p-intro" data-m="בית" data-say="היי, אני לבנת פורן. גללו, ואני אראה לכם איך אנחנו עובדים."><div class="txt t1"><span class="badge"><i data-i="heart"></i> זכויות רפואיות</span><h1>חלית? נפצעת? אנחנו נדאג שאף דלת לא תישאר סגורה בפניך.</h1></div><div class="txt t2"><p>חברת לבנת פורן הוקמה בשנת 2003 כדי לסייע לאזרחים במאבק הבירוקרטי מול המוסדות. לאורך יותר מ-20 שנה ליווינו מאות אלפי לקוחות.</p></div><div class="txt t3"><p>כל סיפור מתחיל אחרת. לחצו על אחת הדמויות, או פשוט המשיכו לגלול.</p></div><div class="art">'+crowd()+'</div></section>';
 c.steps.forEach(function(t,i){h+='<section class="pan p-step" '+(i===0?'data-m="המסע" ':'')+'data-say="'+stepSay[i]+'"><div class="txt">'+(i===0?'<span class="badge">המסע של '+c.name+'</span><br>':'')+'<div class="step-n"><b>'+(i+1)+'</b>'+titles[i]+'</div><p>'+t+'</p></div><div class="art">'+I.scene(types[i],c,{noLiv:true}).replace(/<rect width="800" height="500"[^>]*\/>/,'').replace(/<rect y="4\d\d" width="800"[^>]*\/>/g,'')+'</div></section>'});
 h+=S[V]();
 tr.innerHTML=h;window.__icons&&__icons();wire();
}
function wire(){
 document.querySelectorAll('.crowd .pick').forEach(function(p){p.onclick=function(){cur=p.dataset.id;build();pans()[1].scrollIntoView({behavior:'smooth',inline:'start'})}});
 document.querySelectorAll('.opt2,.reply').forEach(function(o){o.onclick=function(){o.parentNode.querySelectorAll('.opt2,.reply').forEach(function(x){x.classList.remove('sel')});o.classList.add('sel')}});
 document.querySelectorAll('.door').forEach(function(d){d.onclick=function(){document.querySelectorAll('.door').forEach(function(x){x.classList.toggle('open',x===d)})}});
 var qi=0,cq=document.getElementById('cq');if(cq){var f=function(d){qi=(qi+d+tests.length)%tests.length;cq.style.opacity=0;setTimeout(function(){cq.textContent=tests[qi];cq.style.opacity=1;document.getElementById('qn').textContent=(qi+1)+' / '+tests.length},200)};document.getElementById('qx').onclick=function(){f(1)};document.getElementById('qp').onclick=function(){f(-1)}}
 var ms=[].slice.call(document.querySelectorAll('[data-m]'));
 document.getElementById('menu').innerHTML=ms.map(function(m,i){return '<button data-i="'+i+'">'+m.dataset.m+'</button>'}).join('');
 document.querySelectorAll('#menu button').forEach(function(b){b.onclick=function(){ms[+b.dataset.i].scrollIntoView({behavior:'smooth',inline:'start'})}});
 onScroll();
}
function pans(){return [].slice.call(tr.querySelectorAll('.pan'))}
/* companion: Livnat in profile, walking with the visitor. Her stride is driven by the scroll. */
var WK={ph:0,amp:0,tgt:0,raf:0},SKIN='#F3CDB2',SKD='#E2B394',HAIR='#D9A85A',HAIRD='#BE8C43',RED='#D8262F',REDD='#A81C24',PANT='#1E1E24',PANTD='#121216',SHOE='#2A2A33';
function walker(){return '<g class="wk">'+
 '<ellipse cx="0" cy="-1" rx="26" ry="4.5" fill="#16306B" opacity=".08" class="sh"/>'+
 '<g class="body">'+
 '<path class="armB" stroke="'+REDD+'" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle class="handB" r="5.2" fill="'+SKD+'"/>'+
 '<path class="legB" stroke="'+PANTD+'" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="shoeB" fill="'+SHOE+'"/>'+
 '<path class="legA" stroke="'+PANT+'" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="shoeA" fill="'+SHOE+'"/>'+
 /* hair behind the body */
 '<path d="M0 -288C20 -288 26 -268 24 -250C27 -238 22 -228 14 -228C6 -226 2 -232 0 -238Z" fill="'+HAIRD+'"/>'+
 /* blazer, side view (facing left) */
 '<path d="M-12 -238Q-19 -236 -19 -224L-21 -196Q-19 -182 -17 -168L-21 -134Q0 -129 21 -134L18 -168Q22 -198 18 -224Q16 -240 5 -240Z" fill="'+RED+'"/>'+
 '<path d="M5 -240Q16 -240 18 -224Q22 -198 18 -168L21 -134Q14 -132 7 -132L8 -200Z" fill="'+REDD+'" opacity=".5"/><path d="M-17 -168L-6 -166" stroke="'+REDD+'" stroke-width="2" opacity=".6"/><circle cx="-12" cy="-190" r="1.8" fill="'+REDD+'"/><circle cx="-12" cy="-176" r="1.8" fill="'+REDD+'"/>'+
 '<path d="M-14 -238L-5 -238L-10 -210Z" fill="#fff"/>'+
 /* neck + head in profile */
 '<path d="M-5 -252H4V-236Q0 -232 -5 -236Z" fill="'+SKD+'"/>'+
 '<ellipse cx="0" cy="-266" rx="13.5" ry="16" fill="'+SKIN+'"/>'+
 '<path d="M-12 -270Q-17 -266 -13 -262" fill="'+SKIN+'"/>'+
 '<path d="M-13 -271L-17 -264L-12.5 -262Z" fill="'+SKIN+'"/>'+
 '<circle cx="-7" cy="-269" r="1.6" fill="#22252E"/><path d="M-11 -276Q-8 -278 -4 -276.5" stroke="#8A6A40" stroke-width="1.3" fill="none" stroke-linecap="round"/>'+
 '<path d="M-12 -257Q-9 -255.5 -6.5 -257" stroke="#B44A45" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
 '<ellipse cx="3" cy="-265" rx="2.6" ry="4" fill="'+SKD+'"/><circle cx="3" cy="-259" r="1.8" fill="#F5EEDC"/>'+
 /* hair front: blonde waves over the top and down the back */
 '<path d="M-14 -268C-18 -292 6 -298 16 -284C22 -276 22 -262 18 -250C20 -242 16 -236 10 -236C14 -246 10 -256 8 -262C6 -270 2 -276 -4 -278C-8 -276 -12 -272 -14 -268Z" fill="'+HAIR+'"/>'+
 '<path d="M10 -248C14 -244 13 -238 9 -236" stroke="'+HAIRD+'" stroke-width="2" fill="none" stroke-linecap="round"/>'+
 '<path class="armA" stroke="'+RED+'" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle class="handA" r="5.2" fill="'+SKIN+'"/>'+
 '</g></g>'}
function rad(d){return d*Math.PI/180}
function limb2(x,y,l1,a1,l2,a2){/* angles in deg from straight down, positive swings forward (towards -x) */
 var kx=x-l1*Math.sin(rad(a1)),ky=y+l1*Math.cos(rad(a1)),ex=kx-l2*Math.sin(rad(a2)),ey=ky+l2*Math.cos(rad(a2));return [kx,ky,ex,ey]}
function pose(){var p=WK.ph,A=WK.amp,G=guide;
 function leg(q){var a=26*Math.sin(q)*A,k=Math.max(0,Math.cos(q))*42*A;return limb2(0,-140,70,a,68,a-k)}
 var L1=leg(p),L2=leg(p+Math.PI),drop=-Math.max(L1[3],L2[3]);/* keep the lowest foot on the floor */
 function draw(cls,L,shoe){G.querySelector('.'+cls).setAttribute('d','M0 -140L'+L[0].toFixed(1)+' '+L[1].toFixed(1)+'L'+L[2].toFixed(1)+' '+L[3].toFixed(1));
  var fx=L[2],fy=L[3];G.querySelector('.'+shoe).setAttribute('d','M'+(fx+7)+' '+(fy-6)+'L'+(fx-6)+' '+(fy-7)+'Q'+(fx-17)+' '+(fy-5)+' '+(fx-18)+' '+(fy+3)+'L'+(fx+8)+' '+(fy+3)+'Z')}
 draw('legA',L1,'shoeA');draw('legB',L2,'shoeB');
 function arm(cls,hand,q){var b=-22*Math.sin(q)*A,M=limb2(0,-226,44,b,40,b-14-8*A);G.querySelector('.'+cls).setAttribute('d','M0 -226L'+M[0].toFixed(1)+' '+M[1].toFixed(1)+'L'+M[2].toFixed(1)+' '+M[3].toFixed(1));var h=G.querySelector('.'+hand);h.setAttribute('cx',M[2].toFixed(1));h.setAttribute('cy',(M[3]+3).toFixed(1))}
 arm('armA','handA',p);arm('armB','handB',p+Math.PI);
 G.querySelector('.body').setAttribute('transform','translate(0 '+(drop+0).toFixed(1)+') rotate('+(-3*A)+' 0 -140)')}
function tick(){WK.amp+=(WK.tgt-WK.amp)*.18;pose();if(Math.abs(WK.tgt-WK.amp)>.005||WK.tgt)WK.raf=requestAnimationFrame(tick);else{WK.amp=WK.tgt;pose();WK.raf=0}}
function step(dx){WK.ph+=Math.abs(dx)/34;WK.tgt=1;if(!WK.raf)WK.raf=requestAnimationFrame(tick);clearTimeout(walkT);walkT=setTimeout(function(){WK.tgt=0;if(!WK.raf)WK.raf=requestAnimationFrame(tick)},160)}
/* companion */
var guide,walkT,lastX=0;
function onScroll(){
 var m=tr.scrollWidth-tr.clientWidth,f=m?Math.abs(tr.scrollLeft)/m:0;document.getElementById('pb').style.width=(f*100)+'%';
 var ms=[].slice.call(document.querySelectorAll('[data-m]')),on=0;ms.forEach(function(x,i){if(x.getBoundingClientRect().right>window.innerWidth*0.5)on=i});
 document.querySelectorAll('#menu button').forEach(function(b,i){b.classList.toggle('on',i===on)});
 if(on!==window.__lastOn){window.__lastOn=on;var ob=document.querySelectorAll('#menu button')[on];if(ob&&window.innerWidth<761)ob.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
 var x=tr.scrollLeft;if(x!==lastX){guide.classList.toggle('back',x>lastX);step(x-lastX)}lastX=x;
}
document.addEventListener('DOMContentLoaded',function(){
 document.body.classList.add('v-'+V);
 tr=document.getElementById('track');
 guide=document.createElement('div');guide.className='guide';guide.innerHTML='<svg viewBox="-70 -330 140 336" preserveAspectRatio="xMidYMax meet">'+walker()+'</svg>';document.body.appendChild(guide);pose();
 build();
 window.addEventListener('wheel',function(e){if(e.target.closest&&e.target.closest('input'))return;e.preventDefault();tr.scrollBy({left:-(Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:-e.deltaX)*1.1})},{passive:false});
 window.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;if(e.key==='ArrowLeft'||e.key==='PageDown')tr.scrollBy({left:-window.innerWidth*.8,behavior:'smooth'});if(e.key==='ArrowRight'||e.key==='PageUp')tr.scrollBy({left:window.innerWidth*.8,behavior:'smooth'})});
 document.getElementById('next').onclick=function(){tr.scrollBy({left:-window.innerWidth*.8,behavior:'smooth'})};
 document.getElementById('prev').onclick=function(){tr.scrollBy({left:window.innerWidth*.8,behavior:'smooth'})};
 tr.addEventListener('scroll',onScroll);
});
})();
