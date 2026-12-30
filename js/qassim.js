/* Qassim only */
(function(){
'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
/* the auction counter */
var m=$('[data-more]'),c=$('#soum'),n=1;if(m&&c)m.addEventListener('click',function(){n++;c.textContent=n});
/* the month you are in */
var mo=String(new Date(Date.now()+108e5).getUTCMonth()+1);$$('.cal li').forEach(function(x){if((x.dataset.m||'').split(' ').indexOf(mo)>-1)x.classList.add('on')});
/* klija mould */
var b=$('#mo');if(!b)return;
var P=JSON.parse(b.dataset.parts),k=$('#mo-d'),g=$('g',k),s={h:'rose',a:'dia',b:'leaf'};
function draw(){g.innerHTML=P.h[s.h]+P.a[s.a]+P.b[s.b];['h','a','b'].forEach(function(q){$$('[data-'+q+']',b).forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset[q]===s[q]))})});k.classList.add('hit');setTimeout(function(){k.classList.remove('hit')},170)}
b.addEventListener('click',function(e){var x=e.target.closest('.chip');if(!x)return;['h','a','b'].forEach(function(q){if(x.dataset[q])s[q]=x.dataset[q]});draw()});
$('#mo-f').addEventListener('submit',function(e){e.preventDefault();var o=s.h+s.a+s.b;do{['h','a','b'].forEach(function(q){var z=Object.keys(P[q]);s[q]=z[Math.floor(Math.random()*z.length)]})}while(s.h+s.a+s.b===o);draw()});
})();
