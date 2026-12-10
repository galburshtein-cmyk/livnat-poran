/* Chat hero behaviour: first question switches the hero into chat mode; the rest of the site stays below */
(function(){
var b=document.body,form=document.getElementById('form'),q=document.getElementById('q');
function go(){b.classList.add('chatting')}
form&&form.addEventListener('submit',function(){if(q.value.trim())go()},true);
document.querySelectorAll('.chip[data-q]').forEach(function(c){c.addEventListener('click',go,true)});
document.querySelectorAll('[data-back]').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();b.classList.remove('chatting');window.scrollTo({top:0})})});
document.querySelectorAll('[data-ask]').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});setTimeout(function(){q.focus()},450)})});
var top=document.querySelector('.top'),dock=document.querySelector('.dock'),hc=document.querySelector('.hc');
function sc(){var y=window.scrollY;top&&top.classList.toggle('sc',y>10);dock&&dock.classList.toggle('on',y>hc.offsetHeight-120)}
window.addEventListener('scroll',sc,{passive:true});sc();
})();
