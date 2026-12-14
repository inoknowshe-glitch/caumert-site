(()=>{'use strict';
if(document.documentElement.dataset.v182Ready)return;
document.documentElement.dataset.v182Ready='1';
const path=location.pathname.toLowerCase();
const recEl=document.getElementById('product-record');
let rec={};try{rec=JSON.parse(recEl?.textContent||'{}')}catch(e){}
const series=String(rec.series||'').toUpperCase().replace(/\s+/g,'').replace(/[()]/g,'');
const familyText=String(rec.family||'');
const isTiming=/timing|synchronous|同步/.test(familyText)||/curvilinear|timing|synchronous/.test(path);
const isBanded=/banded|联组/.test(familyText)||path.includes('/banded/');
const isRibbed=/ribbed|multi.?rib|多楔/.test(familyText)||/^(PK|PJ|PL|PM|PH)$/.test(series)||path.includes('/ribbed/')||path.includes('/automotive/');
const isRawEdge=/^(X(PZ|PA|PB|PC)|AX|BX|CX|3VX|5VX|8VX)/.test(series)||path.includes('/rawedge/');
const isUSWedge=/^(3V|5V|8V)$/.test(series);
const isNarrow=/^(SPZ|SPA|SPB|SPC)$/.test(series)||familyText.includes('窄 V')||path.includes('/narrow/');
const kind=isTiming?'timing':isBanded?'banded':isRibbed?'ribbed':isRawEdge?'rawedge':isNarrow||isUSWedge?'narrow':'classical';
const familyNames={classical:'普通包布 V 带',narrow:isUSWedge?'美制窄楔包布带':'公制窄楔 V 带',rawedge:'切边齿形 V 带',banded:'联组 V 带',timing:'同步带',ribbed:'多楔带'};
const label=rec.title||rec.designation||document.querySelector('h1')?.textContent||familyNames[kind];
const photo='/assets/v182-'+kind+'-macro.webp';
const hero=document.querySelector('main .hero');
if(hero&&!hero.querySelector('.v182-product-photo')){
 const figure=document.createElement('figure');figure.className='v182-product-photo';
 figure.innerHTML=`<img src="${photo}" alt="${familyNames[kind]}产品微距视觉参考，非尺寸工程图" loading="eager" decoding="async"><figcaption class="v182-photo-caption">CAUMERT / INDUSTRIAL PRODUCT DETAIL<b>${familyNames[kind]} · ${label}</b></figcaption>`;
 const drawing=hero.querySelector('.detail-drawing');
 if(drawing){const stack=document.createElement('div');stack.className='v182-media-stack';drawing.replaceWith(stack);stack.append(figure,drawing)}
 else hero.appendChild(figure);
}
const main=document.querySelector('main.container');
// V18.9: remove repeated generic scene strip from every SKU page; use one family-specific product hero instead.

document.querySelectorAll('.detail-tabs a').forEach(a=>a.addEventListener('click',()=>{
 document.querySelectorAll('.detail-tabs a').forEach(x=>x.classList.remove('is-active'));a.classList.add('is-active');
}));
document.documentElement.dataset.v182ProductKind=kind;
})();