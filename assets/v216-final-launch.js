/* CAUMERT V21.6 — final logo enforcement and graceful touch/navigation affordances */
(()=>{'use strict';const LOGO='/assets/caumert-logo-original.svg';
 function upgradeAnchor(a){if(!a)return;const imgs=[...a.querySelectorAll('img')];if(imgs.length){const img=imgs.find(x=>/caumert|logo/i.test((x.alt||'')+' '+(x.className||'')+' '+(x.src||'')))||imgs[0];img.src=LOGO;img.alt='CAUMERT';img.classList.add('v216-logo-img');a.classList.add('v216-logo-lockup');return;}
  const small=a.querySelector('small');const smallHtml=small?small.outerHTML:'';a.innerHTML='<img class="v216-logo-img" src="'+LOGO+'" alt="CAUMERT" width="190" height="34">'+smallHtml;a.classList.add('v216-logo-lockup');
 }
 function applyLogos(){
  document.querySelectorAll('.v164-brand,.brand-lockup,.brand,.v215-brand').forEach(upgradeAnchor);
  const headers=document.querySelectorAll('header,.v164-header,.site-header,.site-head');
  headers.forEach(h=>{
   const candidates=[...h.querySelectorAll('.v164-brand,.brand-lockup,.brand,.v215-brand,.v216-logo-lockup,.v216-standalone-logo')];
   let keep=candidates.find(x=>x.classList.contains('v164-brand'))||candidates.find(x=>x.classList.contains('brand-lockup'))||candidates.find(x=>x.classList.contains('brand'))||candidates[0];
   if(!keep){keep=document.createElement('a');keep.href='/index.html';keep.className='v216-brand v216-logo-lockup';keep.setAttribute('aria-label','CAUMERT Home');h.insertBefore(keep,h.firstChild);}
   upgradeAnchor(keep);
   candidates.filter(x=>x!==keep).forEach(x=>x.remove());
  });
  if(!document.querySelector('header,.v164-header,.site-header,.site-head')){const h=document.createElement('header');h.className='v216-minimal-header';h.innerHTML='<a href="/index.html" class="v216-logo-lockup" aria-label="CAUMERT Home"><img class="v216-logo-img" src="'+LOGO+'" alt="CAUMERT" width="190" height="34"></a>';document.body?.insertBefore(h,document.body.firstChild);}
 }
 function addRailA11y(){document.querySelectorAll('.v214-industry-rail').forEach(r=>{if(!r.hasAttribute('tabindex'))r.tabIndex=0;r.setAttribute('role','region');if(!r.hasAttribute('aria-label'))r.setAttribute('aria-label','Scrollable industry and equipment applications')});document.querySelectorAll('.v214-rail-controls button[data-scroll]').forEach(b=>{b.setAttribute('aria-controls','caumert-industry-rail');const rail=b.closest('.v214-industries')?.querySelector('.v214-industry-rail');if(rail)rail.id='caumert-industry-rail'});}
 function start(){applyLogos();addRailA11y();const mo=new MutationObserver(()=>{applyLogos();addRailA11y()});if(document.body)mo.observe(document.body,{childList:true,subtree:true});setTimeout(()=>{applyLogos();addRailA11y()},350);setTimeout(()=>{applyLogos();addRailA11y()},1200);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
