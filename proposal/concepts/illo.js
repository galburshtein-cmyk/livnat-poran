/* Flat illustration kit (gematik-inspired): slim proportions, small heads, bent limbs, one-side shading. Origin = feet, ~300 units tall. */
(function(){
var P={bg:'#DDE6F7',floor:'#C5D3EE',wall:'#E9EFFB',navy:'#16306B',blue:'#0B5FDF',coral:'#FF5A5F',
 cloth:['#3E6FB0','#E59A3B','#3BA59B','#E57B86','#7C6BB0','#2F4A7A','#9CB7DE','#F2C14E','#5C8F5A','#C45A3B'],
 skin:['#F1C7A7','#E0A97E','#B97A52','#8A5636','#F6D2B8'],
 hair:['#2B1E16','#6B4026','#C9A063','#9A9A9A','#E3B25E','#1B1B1B']};
function shade(h,a){var n=parseInt(h.slice(1),16),r=(n>>16)+a,g=(n>>8&255)+a,b=(n&255)+a;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function limb(d,col,w){return '<path d="'+d+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'}
function person(o){
 var c=Object.assign({x:0,y:0,s:1,skin:P.skin[0],hair:P.hair[0],top:P.cloth[0],pants:P.cloth[5],shoes:'#22283A',hs:'short',wave:false,glasses:false,beard:false,coat:false,belly:false,sling:false,helmet:false,cane:false,blazer:false,jacket:null,skirt:false,flip:false,kippah:false,short:false,cls:'',tag:null,id:''},o);
 var sk=c.skin,skD=shade(sk,-22),top=c.top,topD=shade(top,-26),pa=c.pants,paD=shade(pa,-20),hr=c.hair,hrD=shade(hr,-18);
 var outer=c.blazer?top:(c.jacket||null),sleeve=c.coat?'#F7F9FC':(outer||top),sleeveD=shade(sleeve,-24),g='';
 g+='<g class="pp '+c.cls+'"'+(c.id?' data-id="'+c.id+'"':'')+' transform="translate('+c.x+' '+c.y+') scale('+(c.flip?-c.s:c.s)+' '+c.s+')">';
 g+='<ellipse cx="0" cy="-1" rx="30" ry="5" fill="#16306B" opacity=".08"/>';
 /* hair back */
 if(c.hs==='long')g+='<path d="M-17 -276C-22 -296 22 -298 18 -276C22 -258 21 -240 19 -226C8 -222 -8 -222 -19 -226C-21 -240 -22 -258 -17 -276Z" fill="'+hrD+'"/>';
 if(c.hs==='wavy')g+='<path d="M-17 -278C-24 -300 24 -300 18 -278C24 -266 26 -250 22 -238C26 -232 22 -226 16 -228C10 -224 4 -228 0 -226C-4 -228 -10 -224 -16 -228C-22 -226 -26 -232 -22 -238C-26 -250 -24 -266 -17 -278Z" fill="'+hrD+'"/>';
 if(c.hs==='pony')g+='<path d="M10 -282C26 -280 28 -250 20 -232C26 -252 22 -268 10 -272Z" fill="'+hrD+'"/>';
 /* legs */
 if(c.skirt){g+=limb('M-7 -120L-8 -14',sk,8)+limb('M7 -120L8 -14',skD,8)+'<path d="M-21 -150H21L30 -86Q0 -80 -30 -86Z" fill="'+pa+'"/><path d="M6 -150H21L30 -86Q18 -83 8 -82Z" fill="'+paD+'"/>';}
 else g+='<path d="M-21 -144H0L-3 -12H-15Z" fill="'+pa+'"/><path d="M0 -144H21L15 -12H3Z" fill="'+paD+'"/>';
 g+='<path d="M-16 -14H-3V-3H-24C-24 -9 -21 -13 -16 -14Z" fill="'+c.shoes+'"/><path d="M16 -14H3V-3H24C24 -9 21 -13 16 -14Z" fill="'+shade(c.shoes,10)+'"/>';
 /* back arm (left) */
 var la=c.short?[limb('M-23 -226L-29 -196',sleeve,11),limb('M-29 -196L-31 -178L-29 -140',sk,8)]:[limb('M-23 -226L-29 -180L-28 -142',sleeve,11)];
 g+=la.join('')+'<circle cx="-28" cy="-136" r="5.5" fill="'+sk+'"/>';
 /* torso */
 g+='<path d="M-24 -226Q-24 -240 -12 -240H12Q24 -240 24 -226L21 -142H-21Z" fill="'+top+'"/><path d="M6 -240H12Q24 -240 24 -226L21 -142H8Z" fill="'+topD+'"/>';
 if(c.belly)g+='<path d="M-10 -200C14 -204 30 -176 24 -156C20 -146 6 -142 -12 -144Z" fill="'+shade(top,10)+'"/>';
 if(outer&&!c.coat){g+='<path d="M-24 -226Q-24 -240 -12 -240H-5L-3 -196L-6 -140H-21Z" fill="'+outer+'"/><path d="M24 -226Q24 -240 12 -240H5L3 -196L6 -140H21Z" fill="'+shade(outer,-22)+'"/>';
  g+='<path d="M-5 -240L-10 -214L-3 -206Z" fill="'+shade(outer,-38)+'"/><path d="M5 -240L10 -214L3 -206Z" fill="'+shade(outer,-48)+'"/>';
  if(c.blazer)g+='<path d="M-5 -240H5L3 -200H-3Z" fill="#FFFFFF"/>';}
 if(c.coat){g+='<path d="M-25 -226Q-25 -241 -12 -241H-5L-4 -170L-8 -96H-27Z" fill="#F7F9FC"/><path d="M25 -226Q25 -241 12 -241H5L4 -170L8 -96H27Z" fill="#E3E8F1"/>';
  g+='<path d="M-12 -232C-16 -206 -12 -186 0 -186" stroke="#2F4A7A" stroke-width="2.5" fill="none"/><circle cx="0" cy="-186" r="3.5" fill="#2F4A7A"/><rect x="10" y="-208" width="9" height="11" rx="1.5" fill="#9CB7DE"/>';}
 /* neck + head */
 g+='<path d="M-5 -256H5V-238Q0 -234 -5 -238Z" fill="'+skD+'"/>';
 g+='<ellipse cx="0" cy="-268" rx="13.5" ry="16" fill="'+sk+'"/><path d="M4 -283A13.5 16 0 0 1 4 -253A16 16 0 0 0 4 -283Z" fill="'+skD+'" opacity=".55"/>';
 g+='<ellipse cx="-13" cy="-266" rx="2.6" ry="4" fill="'+sk+'"/><ellipse cx="13" cy="-266" rx="2.6" ry="4" fill="'+skD+'"/>';
 /* hair front */
 if(c.hs==='short')g+='<path d="M-14 -268C-17 -290 -2 -292 4 -291C15 -290 17 -280 14 -268C12 -276 6 -280 -2 -279C-8 -279 -12 -275 -14 -268Z" fill="'+hr+'"/>';
 if(c.hs==='long'||c.hs==='pony')g+='<path d="M-15 -266C-17 -290 16 -292 15 -268C10 -280 0 -282 -6 -276C-10 -272 -13 -270 -15 -266Z" fill="'+hr+'"/>';
 if(c.hs==='wavy')g+='<path d="M-16 -262C-19 -292 18 -294 16 -266C12 -278 4 -282 -2 -274C-6 -280 -14 -276 -16 -262Z" fill="'+hr+'"/><path d="M-16 -262C-20 -252 -16 -246 -19 -238" stroke="'+hr+'" stroke-width="5" stroke-linecap="round" fill="none"/>';
 if(c.hs==='bun')g+='<circle cx="2" cy="-289" r="7" fill="'+hrD+'"/><path d="M-14 -266C-16 -288 15 -290 14 -266C10 -278 -8 -280 -14 -266Z" fill="'+hr+'"/>';
 if(c.hs==='bald')g+='<path d="M-14 -262C-15 -272 -13 -276 -11 -274V-258ZM14 -262C15 -272 13 -276 11 -274V-258Z" fill="'+hr+'"/>';
 if(c.hs==='curly')g+='<g fill="'+hr+'"><circle cx="-11" cy="-280" r="7"/><circle cx="-3" cy="-287" r="7.5"/><circle cx="7" cy="-286" r="7.5"/><circle cx="13" cy="-277" r="6.5"/><circle cx="-15" cy="-270" r="5"/><circle cx="15" cy="-268" r="5"/></g>';
 if(c.kippah)g+='<path d="M-6 -284Q0 -290 6 -284Z" fill="#16306B"/>';
 if(c.helmet)g+='<path d="M-16 -272C-16 -296 16 -296 16 -272Z" fill="#F2C14E"/><path d="M2 -295C12 -292 16 -284 16 -272H6Z" fill="#E0A82E"/><rect x="-19" y="-274" width="38" height="4" rx="2" fill="#E0A82E"/>';
 /* face */
 g+='<circle cx="-5" cy="-268" r="1.5" fill="#22252E"/><circle cx="5" cy="-268" r="1.5" fill="#22252E"/><path d="M0 -266L-1.5 -261H1" stroke="'+skD+'" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M-3.5 -257Q0 -254.5 3.5 -257" stroke="#7A3B32" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
 if(c.glasses)g+='<g fill="none" stroke="#22252E" stroke-width="1.3"><circle cx="-5.5" cy="-268" r="4"/><circle cx="5.5" cy="-268" r="4"/><path d="M-1.5 -268H1.5"/></g>';
 if(c.beard)g+='<path d="M-13 -266C-14 -248 -6 -244 0 -244C6 -244 14 -248 13 -266C10 -258 6 -255 0 -255C-6 -255 -10 -258 -13 -266Z" fill="'+hr+'"/>';
 if(c.blazer)g+='<circle cx="-13" cy="-259" r="2" fill="#F5EEDC"/><circle cx="13" cy="-259" r="2" fill="#F5EEDC"/>';
 /* front arm (right) */
 if(c.wave)g+=limb('M23 -226L40 -250L46 -288',sleeve,11)+'<circle cx="47" cy="-294" r="5.5" fill="'+sk+'"/>';
 else if(c.sling)g+=limb('M23 -226L28 -186L6 -176',sleeve,11)+'<circle cx="2" cy="-176" r="5.5" fill="'+sk+'"/><path d="M-20 -236L26 -160" stroke="#FFFFFF" stroke-width="5"/><path d="M-4 -186H30L26 -168H0Z" fill="#FFFFFF"/>';
 else{g+=(c.short?limb('M23 -226L29 -196',sleeveD,11)+limb('M29 -196L31 -178L29 -140',skD,8):limb('M23 -226L29 -180L28 -142',sleeveD,11))+'<circle cx="28" cy="-136" r="5.5" fill="'+skD+'"/>';}
 if(c.cane)g+='<path d="M30 -138V-4" stroke="#6B4B2E" stroke-width="3.5" stroke-linecap="round"/><path d="M30 -138Q30 -146 22 -144" stroke="#6B4B2E" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 if(c.tag){var w=Math.max(c.tag[0].length,c.tag[1].length)*6.6+30;g+='<g class="tag" transform="translate(0 -318) scale('+(c.flip?-1:1)+' 1)"><rect x="'+(-w/2)+'" y="-34" width="'+w+'" height="42" rx="10" fill="#fff"/><path d="M-6 8L0 15L6 8Z" fill="#fff"/><text x="0" y="-16" text-anchor="middle" direction="rtl" font-family="Assistant" font-weight="800" font-size="15" fill="'+P.navy+'">'+c.tag[0]+'</text><text x="0" y="1" text-anchor="middle" direction="rtl" font-family="Assistant" font-size="12" fill="#55607A">'+c.tag[1]+'</text></g>';}
 return g+'</g>'}
function livnat(o){return person(Object.assign({skin:'#F3CDB2',hair:'#D9A85A',hs:'wavy',top:'#D8262F',pants:'#1E1E24',blazer:true},o))}
/* props */
function plant(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -40C-30 -60 -34 -96 -20 -118C-8 -96 -4 -70 0 -40Z" fill="#5C8F5A"/><path d="M0 -40C26 -64 34 -100 18 -126C6 -100 2 -70 0 -40Z" fill="#4A7D49"/><path d="M0 -40C-6 -76 0 -112 6 -132C12 -108 10 -72 0 -40Z" fill="#6FA56B"/><path d="M-18 -42H18L14 0H-14Z" fill="#E59A3B"/><path d="M4 -42H18L14 0H4Z" fill="#C98326"/></g>'}
function win(x,y,w,h){return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="#FFFFFF"/><rect x="'+(x+7)+'" y="'+(y+7)+'" width="'+(w-14)+'" height="'+(h-14)+'" rx="2" fill="#CFE2FA"/><path d="M'+(x+w*0.25)+' '+(y+h-7)+'L'+(x+w*0.55)+' '+(y+7)+'" stroke="#E3EEFC" stroke-width="10"/><path d="M'+(x+w/2)+' '+(y+7)+'V'+(y+h-7)+'" stroke="#fff" stroke-width="5"/></g>'}
function bubble(x,y,icon,col){return '<g transform="translate('+x+' '+y+')"><circle r="38" fill="#fff"/><path d="M-14 32L-22 52L2 36Z" fill="#fff"/><g transform="translate(-18 -18) scale(1.5)" fill="none" stroke="'+(col||P.coral)+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+ICON[icon]+'</g></g>'}
var ICON={
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
tax:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2"/>',
home:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>',
baby:'<circle cx="12" cy="9" r="5"/><path d="M9 20c0-2 1.5-3 3-3s3 1 3 3"/>',
check:'<path d="M5 12l5 5 9-10"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
cross:'<path d="M12 4v16M4 12h16"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'};
function desk(x,y,w){return '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="12" rx="3" fill="#7E6047"/><rect x="'+(x+10)+'" y="'+(y+12)+'" width="10" height="'+(430-y-12)+'" fill="#6B5040"/><rect x="'+(x+w-20)+'" y="'+(y+12)+'" width="10" height="'+(430-y-12)+'" fill="#6B5040"/><rect x="'+(x+30)+'" y="'+(y+12)+'" width="'+(w-60)+'" height="60" fill="#9A7A5D"/></g>'}
function room(wall){return '<rect width="800" height="500" fill="'+(wall||P.wall)+'"/><rect y="430" width="800" height="70" fill="'+P.floor+'"/><rect y="426" width="800" height="6" fill="#B6C6E6"/>'}
function papers(x,y){return '<g transform="translate('+x+' '+y+')"><rect x="-24" y="-32" width="48" height="62" rx="3" fill="#fff" transform="rotate(-6)"/><rect x="-20" y="-28" width="48" height="62" rx="3" fill="#fff" stroke="#DCE3F1"/><path d="M-11 -13H18M-11 -2H18M-11 9H8" stroke="#9CB7DE" stroke-width="3.5" stroke-linecap="round"/></g>'}
function lamp(x){return '<g><path d="M'+x+' 0V60" stroke="#9AA6C0" stroke-width="2"/><path d="M'+(x-26)+' 86Q'+x+' 50 '+(x+26)+' 86Z" fill="#F2C14E"/><ellipse cx="'+x+'" cy="86" rx="26" ry="4" fill="#E0A82E"/></g>'}
function chair(x,y){return '<g><rect x="'+(x-22)+'" y="'+(y-90)+'" width="44" height="54" rx="8" fill="#3BA59B"/><rect x="'+(x-26)+'" y="'+(y-42)+'" width="52" height="12" rx="5" fill="#2F8F86"/><path d="M'+(x-20)+' '+(y-30)+'V'+y+'M'+(x+20)+' '+(y-30)+'V'+y+'" stroke="#2A3550" stroke-width="4"/></g>'}
/* scenes: 800x500 */
function scene(type,ch,opt){
 var L=(opt&&opt.noLiv)?function(o){return person(Object.assign({skin:"#E0A97E",hair:"#2B1E16",hs:"long",top:"#FFFFFF",jacket:"#16306B",pants:"#2F4A7A"},o))}:livnat;
 var s='<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">';
 var who=Object.assign({},ch.look);
 if(type==='trigger'){s+=room('#E9EFFB')+win(90,80,150,170)+lamp(560)+plant(710,430,1)+chair(250,430)+person(Object.assign(who,{x:420,y:430,s:1.18}))+bubble(540,140,ch.icon);}
 if(type==='meeting'){s+=room('#FFF1EA')+win(560,70,170,150)+'<rect x="290" y="80" width="130" height="90" rx="6" fill="#fff"/><path d="M355 105C343 92 322 108 355 140C388 108 367 92 355 105Z" fill="'+P.coral+'"/>'+L({x:240,y:430,s:1.12,wave:true})+person(Object.assign(who,{x:610,y:430,s:1.12,flip:true}))+desk(130,330,540)+papers(400,320)+plant(740,430,.8);}
 if(type==='doctor'){s+=room('#E6F4EC')+'<rect x="80" y="80" width="230" height="160" rx="8" fill="#fff"/><path d="M110 118H280M110 148H258M110 178H236" stroke="#BFD2F4" stroke-width="9" stroke-linecap="round"/><circle cx="276" cy="208" r="20" fill="#2DB36B"/><path d="M266 208L273 215L287 200" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+person({x:470,y:430,s:1.15,coat:true,top:'#9CB7DE',pants:'#2F4A7A',hs:'short',hair:'#6B4026',skin:'#E0A97E',glasses:true})+person(Object.assign(who,{x:640,y:430,s:1.12,flip:true}))+papers(560,210)+plant(90,430,.9);}
 if(type==='committee'){s+=room('#ECE8F7')+'<rect x="150" y="60" width="500" height="40" rx="8" fill="#fff"/><text x="400" y="88" text-anchor="middle" direction="rtl" font-family="Assistant" font-weight="800" font-size="20" fill="'+P.navy+'">ועדה רפואית</text>'+person({x:170,y:410,s:1,top:'#7C6BB0',hs:'bald',hair:'#9A9A9A',glasses:true,jacket:'#2F4A7A'})+person({x:260,y:410,s:1,top:'#FFFFFF',jacket:'#3BA59B',hs:'bun',hair:'#2B1E16',skin:'#B97A52'})+person({x:350,y:410,s:1,top:'#9CB7DE',jacket:'#16306B',hs:'short',hair:'#1B1B1B',beard:true})+desk(110,310,300)+papers(240,300)+L({x:540,y:430,s:1.1,flip:true})+person(Object.assign(who,{x:660,y:430,s:1.1,flip:true}));}
 if(type==='result'){s+='<rect width="800" height="500" fill="#DDEBFF"/><circle cx="650" cy="110" r="52" fill="#FFE08A"/><path d="M0 430C140 360 280 384 420 430Z" fill="#CFE8C8"/><path d="M380 430C520 370 680 380 800 420V430Z" fill="#BFE0B8"/><rect y="430" width="800" height="70" fill="#A9D3A1"/>';
  var cf='';for(var i=0;i<24;i++){cf+='<rect x="'+(40+i*31)+'" y="'+(30+(i*53)%170)+'" width="8" height="14" rx="2" fill="'+P.cloth[i%10]+'" transform="rotate('+(i*37%90)+' '+(44+i*31)+' '+(37+(i*53)%170)+')"/>'}
  s+=cf+person(Object.assign(who,{x:420,y:430,s:1.2,wave:true,sling:false}))+'<g transform="translate(230 270)"><rect x="-66" y="-44" width="132" height="88" rx="8" fill="#fff"/><path d="M-66 -38L0 4L66 -38" stroke="#BFD2F4" stroke-width="4" fill="none"/><circle cx="44" cy="28" r="24" fill="#2DB36B"/><path d="M33 28L41 36L57 18" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>';}
 return s+'</svg>'}
var CH=[
{id:'avi',name:'אבי, 58',sub:'סכרת ולחץ דם',icon:'tax',look:{skin:'#E0A97E',hair:'#9A9A9A',hs:'bald',top:'#9CB7DE',jacket:'#2F4A7A',pants:'#3A3F52',glasses:true},
 steps:['אבי מרצה באוניברסיטה וחי עם סכרת, יתר לחץ דם ובעיות אורטופדיות. כל השנים המשיך לעבוד כאילו הוא בריא לחלוטין.','בפגישה ללא עלות מסבירים לאבי שמצבו הרפואי עשוי לזכות אותו בפטור ממס הכנסה, ואפילו בהחזר על שנים קודמות.','רופאי החברה עוברים על התיק הרפואי ומכינים חוות דעת שמתאימה בדיוק לקריטריונים.','מלווים את אבי לוועדה הרפואית, עם כל המסמכים במקום.','אבי מקבל החזר מס על השנים האחרונות, ופטור לצמיתות.']},
{id:'moshe',name:'משה, 46',sub:'נפגע בעבודה',icon:'work',look:{skin:'#B97A52',hair:'#1B1B1B',hs:'short',top:'#E59A3B',pants:'#2F4A7A',helmet:true,sling:true,short:true},
 steps:['משה נפצע בעבודה. ועדות של ביטוח לאומי כבר דחו אותו בעבר, והוא כמעט ויתר.','חבר אמר לו: "כמו שלא הולכים לבית משפט בלי עורך דין, לא הולכים לוועדה רפואית בלי מומחים". הוא קובע פגישה ללא עלות.','משה נשלח לבדיקות מקיפות, ורופאי החברה מכינים חוות דעת שכוללת את כל הבעיות הרפואיות שנובעות מהפגיעה.','מצויד בחומר הזה, משה ניגש שוב לוועדות שדחו אותו בעבר.','משה מוכר כנפגע עבודה. "הייתי מאוד סקפטי, אבל ניצחתי!"']},
{id:'rachel',name:'רחל, 82',sub:'צריכה עזרה ביומיום',icon:'home',look:{skin:'#F6D2B8',hair:'#D9D9D9',hs:'bun',top:'#E57B86',jacket:'#7C6BB0',pants:'#5A4C8C',skirt:true,cane:true,glasses:true},
 steps:['רחל גרה לבד, וקשה לה יותר להתלבש, להתרחץ ולצאת מהבית. הבת שלה דואגת.','בפגישה ללא עלות בודקים יחד את הזכאות לגמלת סיעוד מביטוח לאומי, ואת פוליסת הסיעוד בחברת הביטוח.','מכינים את רחל ואת הבת לביקור של האחות מביטוח לאומי, ומסדרים את כל המסמכים הרפואיים.','מלווים את המשפחה מול ביטוח לאומי ומול חברת הביטוח במקביל.','רחל מקבלת שעות עזרה בבית, והבת יכולה לנשום.']},
{id:'michal',name:'מיכל, 31',sub:'בשמירת הריון',icon:'baby',look:{skin:'#F1C7A7',hair:'#6B4026',hs:'pony',top:'#3BA59B',pants:'#2F4A7A',belly:true,short:true},
 steps:['הרופא של מיכל קבע שהיא צריכה שמירת הריון. היא לא יודעת מה מגיע לה ואיך מתחילים.','בפגישה ללא עלות מסבירים לה את ההבדל בין שמירת הריון לחופשת לידה, ומה היא צריכה להגיש.','מסדרים את האישורים הרפואיים ובודקים שתקופת הביטוח שלה מספיקה.','מגישים את התביעה לביטוח לאומי ומלווים עד לתשובה.','מיכל מקבלת דמי שמירת הריון, ויכולה להתמקד בעצמה ובתינוק.']}
];
window.ILLO={P:P,person:person,livnat:livnat,scene:scene,plant:plant,win:win,CH:CH,ICON:ICON,shade:shade};
})();
