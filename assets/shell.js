(function(){var s=document.getElementById('side'),sc=document.getElementById('scrim'),b=document.getElementById('mb');if(!s||!b)return;
function o(){s.classList.add('open');sc.classList.add('open');b.setAttribute('aria-expanded','true')}
function c(){s.classList.remove('open');sc.classList.remove('open');b.setAttribute('aria-expanded','false')}
b.addEventListener('click',function(){s.classList.contains('open')?c():o()});sc.addEventListener('click',c);
document.addEventListener('keydown',function(e){if(e.key==='Escape')c()});
var cur=s.querySelector('[aria-current="page"]');if(cur&&cur.scrollIntoView){try{cur.scrollIntoView({block:'nearest'})}catch(e){}}
})();
