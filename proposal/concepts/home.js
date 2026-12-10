/* Full home-page sections using the firm's existing content, verbatim from medical-rights.co.il */
(function(){
var skip=window.HOME_SKIP||[];
var services=['פטור ממס הכנסה','אובדן כושר עבודה','פנסיית נכות','סיעוד חברות ביטוח','מחלת מקצוע','תאונת עבודה','נכות כללית','שמירת הריון','ילד נכה','שירותים מיוחדים','סיעוד ביטוח לאומי','תג חניה לנכה','זכויות אלמנים ויתומים','תאונות אישיות'];
var icons=['tax','doc','cross','heart','shield','work','user','baby','heart','star','home','wheel','home','shield'];
var tests=[
['אתם לא עוד פרסומת בטלוויזיה, אתם הדבר האמיתי. לא רק שבזכותכם אני מקבל את מה שהגיע לי, אלא ששינתם לי לחלוטין את התפיסה והמחשבה על עצמי כנכה. ראיתם אותי ולא את הנכות שלי. תודה.'],
['לא עוד תיק – בן אדם. לא עוד לקוח – מישהו שהיא באמת רצתה לעזור לו. הצוות שלכם הוא הסיבה שעברתי את התקופה הזו בלי להישבר.'],
['זה לא היה רק מקצועיות – זו הייתה הרגשה שמישהו באמת נלחם בשבילנו. לא ויתרתם, גם כשביטוח לאומי לא ראה את התמונה כמו שצריך.'],
['האמת שכבר הייתי מיואשת, הגעתי אחרי שכבר נדחיתי ולא ממש האמנתי. הרגשתי שאתם איתי בכל צעד שעשינו, הייתי בהלם שהתקשרתם אליי אפילו כדי להזכיר לי על תור לרופא שקבענו. תודה על הכל.'],
['בפגישה גיליתי צוות רגיש ומקצועי, צוות שמכיר את הביורוקרטיה על בוריה, צוות שאכפת לו ממני והוא נחוש לא לוותר. הבנתי שאני יכול לקבל את המגיע לי ולישון בשקט.'],
['הרגשנו שאתם איתנו. לא נתתם לנו לוותר, לא לעצמנו ולא על מה שמגיע לנו. היום קיבלנו את מה שבאמת מגיע לנו וזה בזכותכם.']
];
var arts=[['החזר מס שש שנים אחורה: איך סופרים ועד מתי אפשר לקבל החזר?','tax'],['איך נקבעים אחוזי נכות בביטוח לאומי ומה באמת משפיע על התוצאה?','user'],['העלאת קצבת הנכות ב-2026: תוספת של עשרות עד מאות שקלים בחודש','doc'],['זכויות רפואיות במחלות "שקופות"','heart'],['"מי יכול לעזור לי להגיש תביעה לביטוח לאומי?" - המדריך המלא למימוש זכויות רפואיות','shield'],['כשמחלה פוגשת עבודה: מתי מחלת מקצוע נחשבת פגיעת עבודה?','work']];
var foot=[
['חליתי / נפצעתי, מה עכשיו',['מידע כללי על מחלות וזכויות','מימוש הזכויות שלי','קצבת נכות כללית','ביטוח אי כושר עבודה']],
['פגיעות בעבודה',['נפגעי עבודה מידע כללי','תאונת עבודה ביטוח לאומי','מחשבוני שכר','נפגעי פעולות איבה','נפגעי נובה, פסיידק ומתנדבים']],
['סיעוד ושירותים מיוחדים',['גמלת סיעוד ביטוח לאומי','סיעוד חברות הביטוח','קצבת ילד נכה','תו חניה לנכה משרד התחבורה','פטור ממס הכנסה ותג נכה']]
];
function form(t){return '<form class="lead" onsubmit="this.innerHTML=\'<div class=thanks><i data-i=check></i><b>עשית את הצעד הראשון.</b><span>עכשיו תורנו. בקרוב מאוד נחזור אלייך!</span></div>\';if(window.__icons)__icons();return false"><h3>'+t+'</h3><input placeholder="*שם מלא" required><input placeholder="*טלפון" required><input placeholder="דוא״ל"><label class="chk"><input type="checkbox" required> ידוע לי כי המידע שאמסור יישמר במאגרי המידע של החברה בהתאם למפורט במדיניות הפרטיות</label><label class="chk"><input type="checkbox"> אני מאשר.ת קבלת חומרים שיווקים מלבנת פורן</label><button class="btn coral">צרו קשר</button></form>'}
var h='';
if(skip.indexOf('services')<0)h+='<section class="hs services"><div class="hw"><h2>תחומי פעילות</h2><p class="hsub">לבנת פורן, המומחים למימוש זכויות רפואיות</p><div class="svc">'+services.map(function(s,i){return '<a href="#" class="sv"><i data-i="'+icons[i]+'"></i><span>'+s+'</span></a>'}).join('')+'</div></div></section>';
h+='<section class="hs about"><div class="hw two"><div><span class="eyebrow">מי אנחנו?</span><h2>המובילים במימוש זכויות רפואיות בישראל</h2></div><div class="txt"><p>חברת לבנת פורן הוקמה בשנת 2003 במטרה לסייע לאזרחים במאבק הבירוקרטי מול המוסדות השונים. לאורך למעלה מ-20 שנה, ליווינו מאות אלפי לקוחות בתהליכי מימוש זכויות רפואיות מול המוסד לביטוח לאומי, מס הכנסה, קרנות הפנסיה וחברות הביטוח.</p><p>הצוות שלנו מורכב מרופאים מנוסים ומומחים בעלי ידע רב בתקנונים רפואיים ומשפטיים. אנו מתמחים במגוון רחב של תחומים, ביניהם: פטור ממס הכנסה מטעמי בריאות, קצבאות נכות, אובדן כושר עבודה, מחלות מקצוע ותביעות סיעוד.</p><p>כל אחד מאנשי המקצוע שלנו מחויב למטרה אחת: להבטיח שכל לקוח יקבל את המקסימום המגיע לו על פי חוק, תוך ליווי אישי המקל על העומס הבירוקרטי ומאפשר לנהל את שגרת החיים בכבוד.</p><a class="btn blue" href="#">לקריאה נוספת</a></div></div></section>';
if(skip.indexOf('tests')<0)h+='<section class="hs tests"><div class="hw"><h2>סיפורי לקוחות</h2><div class="ts"><div class="tq">'+tests.map(function(t,i){return '<blockquote'+(i?'':' class="on"')+'>'+t[0]+'</blockquote>'}).join('')+'</div><div class="tn"><button class="tp" aria-label="הקודם"><i data-i="arrow"></i></button><span class="dots">'+tests.map(function(t,i){return '<b'+(i?'':' class="on"')+'></b>'}).join('')+'</span><button class="tx" aria-label="הבא"><i data-i="arrow"></i></button></div></div><a class="btn ghost" href="#">לסיפורי הצלחה נוספים</a></div></section>';
if(skip.indexOf('quiz')<0)h+='<section class="hs quizs"><div class="hw two"><div><h2>רוצה לדעת מה הזכויות הרפואיות העשויות להגיע לך?</h2><p class="hsub">באמצעות מספר שאלות קצרות, ניתן לבדוק היתכנות לזכויות רפואיות</p></div><div class="qbox"><h3>מהו הגיל של מבקש השירות?</h3><button class="opt2">גילאי 0-18</button><button class="opt2">18-גיל פרישה</button><button class="opt2">מעל גיל פרישה</button><a class="btn coral" href="#">כן! אני רוצה לדעת</a></div></div></section>';
h+='<section class="hs mag"><div class="hw"><div class="mh"><h2>מגזין</h2><a href="#" class="all">לכל הכתבות</a></div><div class="ag">'+arts.map(function(a,i){return '<a class="art" href="#"><div class="th"><i data-i="'+a[1]+'"></i></div><div class="tx"><span class="cat">מגזין</span><b>'+a[0]+'</b><em>המשך קריאה</em></div></a>'}).join('')+'</div></div></section>';
h+='<section class="hs comm"><div class="hw cm"><div><h2>הצטרפו לקהילת מחוברים לבריאות</h2><p class="hsub">עקבו אחרינו והשארו מעודכנים!</p></div><a class="btn white" href="#">הצטרפו לקהילה</a></div></section>';
h+='<section class="hs contact" id="contact"><div class="hw two"><div><h2>הזכויות הרפואיות שלך מגיעות לך!</h2><p class="hsub">השאירו פרטים ונחזור אליכם בהקדם.</p><a class="phone big" href="tel:035430302"><i data-i="phone"></i> 03-5430302</a></div>'+form('צרו איתי קשר')+'</div></section>';
h+='<footer class="hs foot"><div class="hw"><div class="fg"><div class="fb"><img src="assets/logo.png" alt="לבנת פורן"><p>דואגים שאף דלת לא תישאר סגורה</p></div>'+foot.map(function(c){return '<div><b>'+c[0]+'</b>'+c[1].map(function(x){return '<a href="#">'+x+'</a>'}).join('')+'</div>'}).join('')+'<div><b>מידע</b><a href="#">מדיניות פרטיות</a><a href="#">הצהרת נגישות</a><a href="#">יצירת קשר</a><a href="#">חברות הביטוח</a><a href="#">תקנון סליקה</a><a href="#">ביטוח סיעודי</a></div></div><div class="cp">© 2023 לבנת פורן</div></div></footer>';
var r=document.getElementById('rest');r.innerHTML=h;if(window.__icons)window.__icons();
/* client stories: one at a time */
var ts=r.querySelector('.ts');if(ts){var q=ts.querySelectorAll('blockquote'),d=ts.querySelectorAll('.dots b'),n=0,tm;
 function show(k){n=(k+q.length)%q.length;q.forEach(function(x,j){x.classList.toggle('on',j===n)});d.forEach(function(x,j){x.classList.toggle('on',j===n)})}
 function auto(){clearInterval(tm);tm=setInterval(function(){show(n+1)},7000)}
 ts.querySelector('.tx').onclick=function(){show(n+1);auto()};ts.querySelector('.tp').onclick=function(){show(n-1);auto()};
 d.forEach(function(x,j){x.onclick=function(){show(j);auto()}});ts.onmouseenter=function(){clearInterval(tm)};ts.onmouseleave=auto;auto()}
})();
