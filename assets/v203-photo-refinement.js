(()=>{'use strict';
const ROOT='/assets/';
const photo={
 classical:{main:'v182-classical-macro.webp',alt:'Classical wrapped V-belt fabric surface close-up',secondary:'v203-vbelt-cord-detail.webp'},
 narrow:{main:'v182-narrow-macro.webp',alt:'Narrow V-belt surface and loop close-up',secondary:'v203-colored-belt-detail.webp'},
 rawedge:{main:'v182-rawedge-macro.webp',alt:'Raw edge cogged V-belt close-up',secondary:'v203-vbelt-cord-detail.webp'},
 banded:{main:'v182-banded-macro.webp',alt:'Banded V-belt multi-rib profile close-up',secondary:'v182-classical-macro.webp'},
 timing:{main:'v182-timing-macro.webp',alt:'Synchronous timing belt inner tooth close-up',secondary:'v203-timing-teeth-detail.webp'},
 ribbed:{main:'v182-ribbed-macro.webp',alt:'Multi-rib belt groove surface close-up',secondary:'v203-colored-belt-detail.webp'},
 colored:{main:'v203-colored-belt-detail.webp',alt:'Muted burgundy and slate-blue belt surface reference',secondary:'v203-belt-workbench-hero.webp'},
 factory:{main:'v182-classical-factory-macro.webp',alt:'Industrial belt production environment visual reference',secondary:'v182-manufacturing-macro.png'}
};
const familyMap={
 'family-classical':'classical','family-narrow':'narrow','family-rawedge':'rawedge','family-banded':'banded',
 'family-timing':'timing','family-imperial-timing':'timing','family-curvilinear':'timing','family-pu-timing':'timing','family-open-timing':'timing','family-auto-timing':'timing',
 'family-ribbed':'ribbed','family-accessory':'ribbed','family-motorcycle-drive':'ribbed',
 'family-agri':'colored','family-variable-speed':'colored'
};
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function imgUrl(name){return ROOT+name}
function familyFromPath(path,rec){
 const txt=[path,rec?.family,rec?.series,rec?.title,rec?.key].join(' ').toLowerCase();
 if(/banded|联组|joined/.test(txt))return 'banded';
 if(/ribbed|multi.?rib|多楔|serpentine/.test(txt))return 'ribbed';
 if(/raw.?edge|cogged|cut.?edge|切边|齿形v/.test(txt))return 'rawedge';
 if(/narrow|wedge|窄v|spz|spa|spb|spc|3v|5v|8v/.test(txt))return 'narrow';
 if(/timing|synchronous|curvilinear|同步|gt[234]?|htd|rpp|mxl|t10|at10|14mgt/.test(txt))return 'timing';
 if(/agri|farm|农业|harvest|mower|baler/.test(txt))return 'colored';
 if(/conveyor|flat|round|rope|输送|平带|圆带|绳芯|powersports|cvt/.test(txt))return null;
 return 'classical';
}
function addFamilyPhotography(){
 document.querySelectorAll('#families .family[id^="family-"]').forEach(card=>{
  const visual=card.querySelector('.family-section-visual'); if(!visual||visual.querySelector('img'))return;
  const key=familyMap[card.id]; const p=photo[key]; if(!p)return;
  visual.classList.add('v203-photo-visual');
  const im=document.createElement('img');im.src=imgUrl(p.main);im.alt=p.alt;im.loading='lazy';im.decoding='async';
  visual.replaceChildren(im);
 });
}
function addHomeHeroPhoto(){
 const hero=document.querySelector('.home-hero-media');if(!hero)return;
 const main=hero.querySelector('.home-hero-main img');
 if(main){main.src=imgUrl('v203-belt-workbench-hero.webp');main.alt='Close-up of industrial power transmission belts with visible textile texture and timing teeth';main.loading='eager';main.decoding='async';}
 const mainLink=hero.querySelector('.home-hero-main'); if(mainLink){mainLink.href='#families';mainLink.removeAttribute('target');mainLink.removeAttribute('rel');}
 const caption=hero.querySelector('figcaption');if(caption)caption.textContent='BELT PRODUCT VISUAL · SUPPORTING INDUSTRIAL PHOTO REFERENCES';
}
function catalogNav(){
 const path=location.pathname.toLowerCase();if(!path.endsWith('/products/catalog.html')&&!path.endsWith('/products/catalog/'))return;
 const hero=document.querySelector('main .hero');if(!hero||document.querySelector('.v203-catalog-photo-nav'))return;
 const cards=[
  ['Classical V-Belts','A / B / C / D / E / Z','classical','/products/classical/index.html'],
  ['Narrow V-Belts','SPZ / SPA / SPB / SPC','narrow','/products/narrow/index.html'],
  ['Raw Edge V-Belts','AX / BX / XPZ / XPB','rawedge','/products/rawedge/index.html'],
  ['Banded V-Belts','Multi-belt / joined construction','banded','/products/banded/index.html'],
  ['Timing Belts','MXL / XL / T / AT / HTD / GT','timing','/products/curvilinear/index.html'],
  ['Ribbed Belts','PH / PJ / PK / PL / PM','ribbed','/products/ribbed/index.html'],
  ['Agricultural Belts','Harvester / baler / mower drives','colored','/products/agri/index.html'],
  ['Special Belt Types','Special / customized belt requirements','colored','/products/conveyor/index.html']
 ];
 const sec=document.createElement('section');sec.className='v203-catalog-photo-nav';
 sec.innerHTML=`<div class="v203-catalog-photo-head"><div><span>PRODUCT FAMILY OVERVIEW</span><h2>按产品系列浏览 / Explore Belt Families</h2></div><p>从产品外观、截面结构和系列名称进入目录；具体规格请以对应型号页为准。</p></div><div class="v203-catalog-photo-grid">${cards.map(([title,desc,key,url])=>`<a class="v203-catalog-photo-card" href="${url}"><img src="${imgUrl(photo[key].main)}" alt="${esc(photo[key].alt)}" loading="lazy"><div><b>${title}</b><small>${desc}</small><em>浏览系列　↗</em></div></a>`).join('')}</div>`;
 hero.insertAdjacentElement('afterend',sec);
}
function addProductPagePhoto(){
 const path=location.pathname.toLowerCase();
 if(!path.startsWith('/products/')||path.includes('/catalog'))return;
 const hero=document.querySelector('main .hero, body main .hero, .hero');if(!hero||document.querySelector('.v203-product-photo-feature'))return;
 // The existing V19 photo gallery uses temporary third-party product images. Replace it with local visual references.
 document.querySelectorAll('.v190-product-gallery').forEach(x=>x.remove());
 let rec=null;const record=document.querySelector('#product-record');if(record){try{rec=JSON.parse(record.textContent)}catch(e){}}
 const key=familyFromPath(path,rec);if(!key)return;const p=photo[key];if(!p)return;
 const sec=document.createElement('section');sec.className='v203-product-photo-feature';
 sec.innerHTML=`<figure class="v203-product-photo-main"><img src="${imgUrl(p.main)}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></figure><div class="v203-product-photo-aside"><img class="v203-product-photo-small" src="${imgUrl(p.secondary||p.main)}" alt="Additional belt construction detail" loading="lazy" decoding="async"><div class="v203-product-photo-copy"><span>PRODUCT DETAIL / VISUAL REFERENCE</span><h2>产品外观与结构特写</h2><p>通过表面纹理、带体轮廓与齿形近照辅助识别产品。具体尺寸、截面和结构以本页技术资料及确认样品为准。</p><div class="v203-photo-note">图片为网站视觉参考素材，不替代工程截面图、尺寸图或实物样品确认。</div></div></div>`;
 hero.insertAdjacentElement('afterend',sec);
}
function init(){
 addHomeHeroPhoto();addFamilyPhotography();catalogNav();addProductPagePhoto();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();