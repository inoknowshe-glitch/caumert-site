/* CAUMERT V21.4 photo-led homepage, industry rail and annotated model pages */
(()=>{'use strict';if(window.__CAUMERT_V214_PHOTO_LED__)return;window.__CAUMERT_V214_PHOTO_LED__=true;
const PHOTO={"classical":["/assets/v182-classical-macro.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-belt-workbench-hero.webp"],"narrow":["/assets/v182-narrow-macro.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-colored-belt-detail.webp"],"rawedge":["/assets/v182-rawedge-macro.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-belt-workbench-hero.webp"],"banded":["/assets/v182-banded-macro.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-colored-belt-detail.webp"],"timing":["/assets/v182-timing-macro.webp","/assets/v203-timing-teeth-detail.webp","/assets/v203-belt-workbench-hero.webp"],"ribbed":["/assets/v182-ribbed-macro.webp","/assets/v203-colored-belt-detail.webp","/assets/v203-belt-workbench-hero.webp"],"agri":["/assets/v182-banded-macro.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-belt-workbench-hero.webp"],"conveyor":["/assets/v203-belt-workbench-hero.webp","/assets/v203-colored-belt-detail.webp","/assets/v203-vbelt-cord-detail.webp"],"factory":["/assets/v183-manufacturing-scene.webp","/assets/v183-quality-inspection.webp","/assets/v182-classical-factory-macro.webp"],"warehouse":["/assets/v203-belt-workbench-hero.webp","/assets/v183-manufacturing-scene.webp","/assets/v182-classical-factory-macro.webp"],"packaging":["/assets/v203-belt-workbench-hero.webp","/assets/v203-colored-belt-detail.webp","/assets/v183-manufacturing-scene.webp"],"colored":["/assets/v203-colored-belt-detail.webp","/assets/v203-vbelt-cord-detail.webp","/assets/v203-belt-workbench-hero.webp"]};
const LOCAL={"classical":"/assets/v182-classical-macro.webp","narrow":"/assets/v182-narrow-macro.webp","rawedge":"/assets/v182-rawedge-macro.webp","banded":"/assets/v182-banded-macro.webp","timing":"/assets/v182-timing-macro.webp","ribbed":"/assets/v182-ribbed-macro.webp","agri":"/assets/v182-banded-macro.webp","conveyor":"/assets/v203-belt-workbench-hero.webp","factory":"/assets/v183-manufacturing-scene.webp","warehouse":"/assets/v203-belt-workbench-hero.webp","packaging":"/assets/v203-belt-workbench-hero.webp","colored":"/assets/v203-colored-belt-detail.webp"};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p=(k,i=0)=>((PHOTO[k]||[])[i]||(PHOTO[k]||[])[0]||'');
function setRemote(img,url,fallback){if(!img||!url)return;img.loading=img.dataset.v214Eager==='1'?'eager':(img.loading||'lazy');img.decoding='async';img.referrerPolicy='no-referrer';img.dataset.v214Fallback=fallback||LOCAL.general;img.onerror=()=>{if(!img.dataset.v214FallbackUsed){img.dataset.v214FallbackUsed='1';img.src=img.dataset.v214Fallback}else img.classList.add('v214-image-missing')};img.src=url;}
function familyKey(card){const id=(card?.id||'').toLowerCase();if(/rawedge/.test(id))return'rawedge';if(/narrow/.test(id))return'narrow';if(/banded/.test(id))return'banded';if(/timing|curvilinear|imperial/.test(id))return'timing';if(/ribbed|accessory|motorcycle/.test(id))return'ribbed';if(/agri|variable/.test(id))return'agri';if(/conveyor|rope|flat/.test(id))return'conveyor';return'classical'}
function homeHero(){
 const hero=document.querySelector('body>.hero#top,.hero#top');if(!hero)return;
 document.body.classList.add('v214-home');
 hero.querySelectorAll('.home-hero-media').forEach(x=>x.remove());
 let bg=hero.querySelector('.v214-hero-bg');if(!bg){bg=document.createElement('div');bg.className='v214-hero-bg';bg.innerHTML='<img alt="Close-up rubber transmission belts on an industrial workshop bench" loading="eager" fetchpriority="high">';hero.insertBefore(bg,hero.firstChild)}
 const im=bg.querySelector('img');setRemote(im,'/assets/v214-home-fullbleed.webp','/assets/v203-belt-workbench-hero.webp');
 const wrap=hero.querySelector('.wrap');if(wrap&&!wrap.querySelector('.v214-hero-actions'))wrap.insertAdjacentHTML('beforeend','<div class="v214-hero-actions"><a class="primary" href="/products/catalog.html">Explore Products <span>↗</span></a><a class="secondary" href="/index.html#about">About CAUMERT <span>↗</span></a></div>');
 document.querySelectorAll('.v164-home-discovery,.v190-home-gallery').forEach(x=>x.remove());
 // Keep quick directory links, but move them below the visual product-family grid so the flow is hero → products.
 const familyGrid=document.getElementById('familyGrid');const lookupLinks=[...document.querySelectorAll('#families>.v160-size-directory-link')];if(familyGrid&&lookupLinks.length)lookupLinks.forEach(x=>familyGrid.insertAdjacentElement('afterend',x));
}
function homeFamilyPhotos(){
 document.querySelectorAll('#families .family[id^="family-"]').forEach((card,idx)=>{
  const key=familyKey(card),vis=card.querySelector('.family-section-visual');if(!vis)return;
  let img=vis.querySelector('img');if(!img){img=document.createElement('img');vis.replaceChildren(img)}
  img.alt=(card.querySelector('h3')?.textContent||'Belt family')+' rubber surface detail reference';
  const list=PHOTO[key]||PHOTO.classical;setRemote(img,list[idx%list.length],LOCAL[key]);
  img.classList.add('v214-clickable-photo');
 });
}
function homeFamilyOverview(){
 const section=document.getElementById('families');if(!section||!document.body.classList.contains('v214-home'))return;
 const keep=new Set(['family-classical','family-narrow','family-rawedge','family-banded','family-timing','family-curvilinear','family-ribbed','family-agri','family-conveyor']);
 const cards=[...section.querySelectorAll('#familyGrid .family[id^="family-"]')];
 cards.forEach(card=>{card.style.display=keep.has(card.id)?'':'none';});
 const title=section.querySelector('h2');if(title)title.textContent='产品系列 / Product Families';
 const paras=[...section.querySelectorAll(':scope>p.sub')];
 paras.forEach((p,i)=>{if(i===0){p.textContent='Explore CAUMERT belt families by construction and application. Select a series to review its model groups and technical references.';p.classList.add('v214-family-intro')}else p.style.display='none'});
 const filters=section.querySelector('.filters');if(filters)filters.style.display='none';
 const grid=section.querySelector('#familyGrid');
 if(grid&&!section.querySelector('.v214-all-products-link')){
  const more=document.createElement('a');more.className='v214-all-products-link';more.href='/products/catalog.html';more.innerHTML='<span><b>Explore the complete product directory</b><small>Search all recorded models, dimensions and additional belt families.</small></span><i>View all products ↗</i>';
  grid.insertAdjacentElement('afterend',more);
 }
 // Keep the two existing application/size directory shortcuts, but style them as quiet editorial links.
 section.querySelectorAll(':scope>.v160-size-directory-link').forEach((el,i)=>el.classList.add(i===0?'v214-size-link':'v214-application-link'));
}
function advantagesAndIndustries(){
 const fam=document.getElementById('families'),main=document.querySelector('body>main,body main');if(!fam||!main)return;
 let adv=document.querySelector('.v214-advantages');if(!adv){adv=document.createElement('section');adv.className='v214-advantages';adv.innerHTML=`<div class="v214-advantages-head"><div><span class="v214-section-kicker">CAUMERT / WHAT WE FOCUS ON</span><h2>Built around the details<br>that keep drives moving.</h2></div><p>From belt construction and material review to OEM identification and application support, we focus on practical transmission requirements—not just model numbers.</p></div><div class="v214-adv-grid"><article class="v214-adv-card"><img alt="Industrial belt production process reference photo" loading="eager" data-v214-eager="1"><div class="v214-adv-copy"><small>01 / PRODUCTION KNOW-HOW</small><h3>Integrated manufacturing focus</h3><p>Mixing, calendaring, forming, vulcanization and finishing processes—presented around real production details.</p></div></article><article class="v214-adv-card"><img alt="Belt finishing and inspection reference photo" loading="eager" data-v214-eager="1"><div class="v214-adv-copy"><small>02 / OEM & CUSTOMIZATION</small><h3>Made to drawing or sample</h3><p>Model identification, construction review and private-label support based on confirmed requirements.</p></div></article><article class="v214-adv-card"><img alt="Finished belt warehouse and packaging reference photo" loading="eager" data-v214-eager="1"><div class="v214-adv-copy"><small>03 / TECHNICAL SUPPORT</small><h3>Specification-led communication</h3><p>Clear dimensions, application details and technical confirmation before quotation.</p></div></article></div>`;fam.insertAdjacentElement('afterend',adv)}
  const advImgs=adv.querySelectorAll('img');[['factory',1,'/assets/v182-manufacturing-macro.png'],['factory',6,'/assets/v183-quality-inspection.webp'],['warehouse',0,'/assets/v203-colored-belt-detail.webp']].forEach(([k,i,f],n)=>{advImgs[n].dataset.v214Eager='1';setRemote(advImgs[n],p(k,i),f)});
 let app=document.getElementById('applications');if(!app){app=document.createElement('section');app.id='applications';main.append(app)}
 app.classList.add('v214-industries');
 app.innerHTML=`<div class="v214-industries-head"><div><span class="v214-section-kicker">APPLICATIONS / INDUSTRIES & EQUIPMENT</span><h2>Power transmission<br>across working environments.</h2></div><p>Explore the main sectors first, then browse the equipment types and specialist applications in the image rail.</p></div>
 <div class="v214-major-industries">
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Agriculture"><img alt="Harvester working in agricultural field" loading="eager" data-v214-eager="1"><span>Agriculture</span></a>
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Industrial Machinery"><img alt="Industrial belt production machinery" loading="eager" data-v214-eager="1"><span>Industrial Machinery</span></a>
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Construction & Mining"><img alt="Construction and mining equipment" loading="eager" data-v214-eager="1"><span>Construction & Mining</span></a>
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Conveying & Logistics"><img alt="Industrial conveying system" loading="eager" data-v214-eager="1"><span>Conveying & Logistics</span></a>
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Automotive"><img alt="Automotive drive belt application" loading="eager" data-v214-eager="1"><span>Automotive</span></a>
 <a class="v214-industry-card" href="/applications/index.html" data-industry="Textile & Packaging"><img alt="Industrial textile and packaging equipment" loading="eager" data-v214-eager="1"><span>Textile & Packaging</span></a>
 </div><div class="v214-industry-rail-head"><b>More equipment & specialist applications</b><div class="v214-rail-controls"><button type="button" data-scroll="prev" aria-label="Scroll industries left">‹</button><button type="button" data-scroll="next" aria-label="Scroll industries right">›</button></div></div><div class="v214-industry-rail" tabindex="0" aria-label="Scrollable list of industrial applications"></div>`;
 const major=app.querySelectorAll('.v214-major-industries img');
 [[p('agri',0),'/assets/v182-banded-macro.webp'],[p('factory',0),'/assets/v182-manufacturing-macro.png'],['/assets/v183-manufacturing-scene.webp','/assets/v182-rawedge-macro.webp'],[p('conveyor',0),'/assets/v203-belt-workbench-hero.webp'],['/assets/v203-belt-workbench-hero.webp','/assets/v182-ribbed-macro.webp'],['/assets/v203-colored-belt-detail.webp','/assets/v183-quality-inspection.webp']].forEach(([url,fallback],i)=>{major[i].dataset.v214Eager='1';setRemote(major[i],url,fallback)});
 const mini=[
 ['Combine Harvester',p('agri',0)],['Tractor Drives','/assets/v182-classical-factory-macro.webp'],['Balers','/assets/v203-vbelt-cord-detail.webp'],['Mowers',p('agri',1)],['Rice Milling','/assets/v183-quality-inspection.webp'],['Air Compressors',p('narrow',2)],['Industrial Fans','/assets/v183-manufacturing-scene.webp'],['Pumps',p('classical',0)],['Machine Tools',p('factory',2)],['Textile Machines','/assets/v203-belt-workbench-hero.webp'],['Packaging Lines',p('packaging',0)],['Printing & Paper',p('factory',3)],['Woodworking',p('factory',4)],['Warehouse Conveyors',p('conveyor',1)],['Food Processing',p('conveyor',0)],['HVAC & Ventilation','/assets/v203-colored-belt-detail.webp'],['Cement Plants',p('banded',0)],['Crushers','/assets/v182-classical-factory-macro.webp'],['Steel & Metal Processing',p('factory',5)],['Oil & Gas',p('factory',8)],['Automotive Accessories','/assets/v203-vbelt-cord-detail.webp'],['Engine Timing',p('timing',0)],['ATV / UTV CVT',p('colored',0)],['Snowmobiles',p('colored',1)],['Scooters',p('ribbed',0)],['Material Handling',p('conveyor',0)],['Elevators & Lifts',p('conveyor',1)],['Agricultural Processing',p('agri',2)],['General Machinery',p('factory',9)],['Belt Packaging & Logistics',p('packaging',1)]];
 const rail=app.querySelector('.v214-industry-rail');rail.innerHTML=mini.map(([name,url])=>`<a class="v214-industry-mini" href="/applications/index.html" data-industry="${esc(name)}"><img alt="${esc(name)} application reference" loading="lazy"><span>${esc(name)}</span></a>`).join('');
 [...rail.querySelectorAll('img')].forEach((im,i)=>{const n=mini[i][0].toLowerCase();let fb='/assets/v182-rawedge-macro.webp';if(/harvester|tractor|baler|mower|rice|agricultur/.test(n))fb='/assets/v182-banded-macro.webp';else if(/timing|engine/.test(n))fb='/assets/v182-timing-macro.webp';else if(/automotive|atv|snowmobile|scooter/.test(n))fb='/assets/v182-ribbed-macro.webp';else if(/conveyor|handling|elevator|lift/.test(n))fb='/assets/v203-belt-workbench-hero.webp';else if(/packaging|textile|printing|food/.test(n))fb='/assets/v183-quality-inspection.webp';else if(/machine|fan|pump|compressor|cement|crusher|steel|oil|woodworking|machinery/.test(n))fb='/assets/v182-manufacturing-macro.png';setRemote(im,mini[i][1],fb)});
 app.querySelectorAll('[data-scroll]').forEach(b=>b.addEventListener('click',()=>rail.scrollBy({left:(b.dataset.scroll==='next'?1:-1)*rail.clientWidth*.75,behavior:'smooth'})));
 // Move the application overview immediately after the advantages section, as requested.
 adv.insertAdjacentElement('afterend',app);
}
function catalogPhotoOverrides(){
 let root=document.querySelector('.v203-catalog-photo-nav');
 const isCatalog=location.pathname.toLowerCase().includes('/products/catalog')||!!document.querySelector('#catalog-data');
 if(!root&&isCatalog){
  const hero=document.querySelector('main .hero,.hero');
  if(hero){const cardData=[['Classical V-Belts','A / B / C / D / E / Z','classical','/products/classical/index.html'],['Narrow V-Belts','SPZ / SPA / SPB / SPC','narrow','/products/narrow/index.html'],['Raw Edge V-Belts','AX / BX / XPZ / XPC','rawedge','/products/rawedge/index.html'],['Banded V-Belts','Joined / multi-belt construction','banded','/products/banded/index.html'],['Timing Belts','MXL / XL / T / AT / HTD / GT','timing','/products/curvilinear/index.html'],['Ribbed Belts','PH / PJ / PK / PL / PM','ribbed','/products/ribbed/index.html'],['Agricultural Belts','Harvester / baler / mower drives','agri','/products/agri/index.html'],['Special Belt Types','Special and custom requirements','conveyor','/products/conveyor/index.html']];
   root=document.createElement('section');root.className='v203-catalog-photo-nav';root.innerHTML='<div class="v203-catalog-photo-head"><div><span>PRODUCT FAMILY OVERVIEW</span><h2>按产品系列浏览 / Explore Belt Families</h2></div><p>以产品表面摄影识别系列；具体截面与尺寸以独立型号工程标注为准。</p></div><div class="v203-catalog-photo-grid">'+cardData.map(([a,b,k,u])=>'<a class="v203-catalog-photo-card" href="'+u+'"><img alt="" loading="lazy"><div><b>'+a+'</b><small>'+b+'</small><em>Explore series ↗</em></div></a>').join('')+'</div>';
   hero.insertAdjacentElement('afterend',root);
  }
 }
 if(!root)return;
 const map=[['classical',0],['narrow',0],['rawedge',0],['banded',0],['timing',0],['ribbed',0],['agri',0],['conveyor',0]];
 root.querySelectorAll('.v203-catalog-photo-card').forEach((card,i)=>{const [key,idx]=map[i]||map[0];const im=card.querySelector('img');if(im){im.alt=(card.querySelector('b')?.textContent||'Belt series')+' real belt surface photo reference';setRemote(im,p(key,idx),LOCAL[key])}});
}
function readRecord(){const el=document.getElementById('product-record');if(!el)return null;try{return JSON.parse(el.textContent)}catch(e){return null}}
function detectFamily(rec){const s=[rec?.family,rec?.series,rec?.title,location.pathname].join(' ').toLowerCase();if(/banded|联组|joined/.test(s))return'banded';if(/ribbed|multi.?rib|多楔|serpentine/.test(s))return'ribbed';if(/raw.?edge|cogged|cut.?edge|切边|齿形v/.test(s))return'rawedge';if(/narrow|wedge|窄v|spz|spa|spb|spc|3v|5v|8v/.test(s))return'narrow';if(/timing|synchronous|同步|gt[234]?|htd|rpp|mxl|t10|at10|14mgt/.test(s))return'timing';if(/agri|farm|农业|harvest|mower|baler/.test(s))return'agri';if(/conveyor|flat|round|rope|输送|平带|圆带/.test(s))return'conveyor';return'classical'}
function valuesMap(rec){const out={};(rec?.values||[]).forEach(row=>{if(Array.isArray(row)&&row.length>1)out[String(row[0]).toLowerCase()]=String(row[1])});return out}
function findVal(vals,regex){for(const [k,v] of Object.entries(vals))if(regex.test(k))return v;return ''}
function numberFrom(s){const m=String(s||'').replace(/,/g,'').match(/-?\d+(?:\.\d+)?/);return m?m[0]:''}
function profileSvg(kind,top,height,pitch){
 let shape='';let labels='';
 if(['classical','narrow','rawedge','banded'].includes(kind)){
  shape='<path d="M115 55 L285 55 L250 190 L150 190 Z" fill="#242b28" stroke="#101715" stroke-width="2"/><path d="M121 61 L279 61 L273 76 L127 76 Z" fill="#68746c" opacity=".55"/><path d="M137 83 L263 83" stroke="#b5c2ba" stroke-width="2" stroke-dasharray="3 5"/>';
  labels=`<path d="M115 34V48 M285 34V48 M115 40H285" stroke="#9d332b" stroke-width="1.5"/><path d="M115 40l7 -4v8z M285 40l-7 -4v8z" fill="#9d332b"/><text x="200" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#9d332b">${top?`Top width: ${esc(top)}`:'Top width'}</text><path d="M305 55H326 M305 190H326 M318 55V190" stroke="#9d332b" stroke-width="1.5"/><path d="M318 55l-4 7h8z M318 190l-4 -7h8z" fill="#9d332b"/><text x="338" y="126" font-size="13" fill="#9d332b" font-weight="700">${height?`H: ${esc(height)}`:'Height'}</text>`;
 }else if(kind==='timing'){
  shape='<path d="M72 82H328V174H72Z" fill="#252d29"/><path d="M82 82v-32h24v32 M132 82V50h24v32 M182 82V50h24v32 M232 82V50h24v32 M282 82V50h24v32" fill="#252d29" stroke="#17231f" stroke-width="2"/><path d="M82 92h230" stroke="#98a59c" stroke-width="2" stroke-dasharray="4 5"/>';
  labels=`<path d="M94 34H118 M94 34v10 M118 34v10" stroke="#9d332b" stroke-width="1.5"/><text x="106" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#9d332b">${pitch?`Pitch ${esc(pitch)}`:'Pitch'}</text><text x="200" y="208" text-anchor="middle" font-size="12" fill="#64716a">Tooth profile — schematic only</text>`;
 }else if(kind==='ribbed'){
  shape='<path d="M72 72H328V170H72Z" fill="#252d29"/><path d="M95 72l10 -28h19l10 28 M150 72l10 -28h19l10 28 M205 72l10 -28h19l10 28 M260 72l10 -28h19l10 28" fill="#252d29" stroke="#18221e" stroke-width="2"/>';
  labels='<text x="200" y="207" text-anchor="middle" font-size="12" fill="#65716a">Longitudinal rib profile — schematic only</text>';
 }else{shape='<rect x="72" y="64" width="256" height="112" fill="#252d29"/><path d="M72 64H328" stroke="#8c9990" stroke-width="4"/>';labels='<text x="200" y="207" text-anchor="middle" font-size="12" fill="#65716a">Belt cross-section — schematic only</text>'}
 return `<svg class="v214-profile-svg" viewBox="0 0 400 235" role="img" aria-label="Annotated belt section schematic"><rect width="400" height="235" fill="#f8f8f4"/>${shape}${labels}<text x="18" y="225" font-size="9" fill="#8b958e">REFERENCE DIAGRAM · NOT TO SCALE</text></svg>`;
}
function modelDetail(){
 const rec=readRecord();if(!rec)return;
 document.body.classList.add('v214-model-page');
 let hero=document.querySelector('main .hero,.hero');
 if(!hero){
  const main=document.querySelector('main');if(!main)return;
  const h1=main.querySelector('h1');if(!h1)return;
  hero=document.createElement('section');hero.className='hero v215-generated-hero';
  const copy=document.createElement('div');copy.className='v215-generated-hero-copy';
  const eyebrow=document.createElement('div');eyebrow.className='eyebrow';eyebrow.textContent='INDIVIDUAL SIZE DETAIL / '+(rec.series||'BELT');
  copy.append(eyebrow);copy.append(h1);
  const next=h1.nextElementSibling;if(next&&next.tagName==='P')copy.append(next);
  const summary=document.createElement('p');summary.textContent='独立型号与尺寸页面 · 查看规格信息、相关尺寸和询盘选项。';copy.append(summary);
  hero.append(copy);main.insertBefore(hero,main.querySelector('.spec,.note,.source,.section')||main.firstChild);
 }
 document.querySelectorAll('.v203-product-photo-feature,.v190-product-gallery').forEach(x=>x.remove());
 const kind=detectFamily(rec),vals=valuesMap(rec),top=numberFrom(findVal(vals,/顶宽|top.?width|belt.?width|宽度/)),height=numberFrom(findVal(vals,/高度|belt.?height|section.?height/)),pitch=numberFrom(findVal(vals,/节距|pitch/));
 const gallery=document.createElement('section');gallery.className='v214-model-gallery';
 const sets=PHOTO[kind]||PHOTO.classical;gallery.innerHTML=`<div class="v214-model-gallery-main"><img alt="${esc(rec.title||'Belt')} rubber texture and profile detail" loading="eager"></div><div class="v214-gallery-side"><button type="button" aria-label="Preview belt detail image"><img alt="Belt surface macro detail" loading="lazy"></button><button type="button" aria-label="Preview related product reference"><img alt="Related belt product visual reference" loading="lazy"></button></div>`;
 hero.insertAdjacentElement('afterend',gallery);
 const detailFallbacks=kind==='timing'?['/assets/v182-timing-macro.webp','/assets/v203-timing-teeth-detail.webp','/assets/v203-colored-belt-detail.webp']:[LOCAL[kind],'/assets/v203-colored-belt-detail.webp','/assets/v203-belt-workbench-hero.webp'];
 setRemote(gallery.querySelector('.v214-model-gallery-main img'),p(kind,0),detailFallbacks[0]);setRemote(gallery.querySelectorAll('.v214-gallery-side img')[0],p(kind,Math.min(1,sets.length-1)),detailFallbacks[1]);setRemote(gallery.querySelectorAll('.v214-gallery-side img')[1],p(kind,Math.min(2,sets.length-1)),detailFallbacks[2]);
 gallery.querySelectorAll('img').forEach(im=>im.classList.add('v214-clickable-photo'));
 const before=document.querySelector('.detail-tabs,.data-trust,main .section');
 const mod=document.createElement('section');mod.className='v214-profile-conditions';
 const sectorMap={classical:['Industrial machinery','Agricultural equipment','General power drives'],narrow:['Industrial fans','Air compressors','Pumps & machine tools'],rawedge:['Compact industrial drives','Agricultural machinery','General machinery'],banded:['Combine harvesters','Heavy-duty agricultural drives','Crusher & processing equipment'],timing:['Packaging machinery','Textile machinery','Synchronous motion systems'],ribbed:['Automotive accessories','Compact machinery','HVAC equipment'],agri:['Harvesters','Balers & mowers','Agricultural processing'],conveyor:['Material handling','Warehousing','Process conveying']};
 const features={classical:['Wrapped fabric construction','Trapezoidal friction drive','Common industrial section families'],narrow:['Narrow-section wedge design','Compact pulley arrangement','Section and datum length matching'],rawedge:['Raw-edge construction','Cogged profile where specified','Flexible drive layout'],banded:['Joined belt construction','Matched belt group','For multi-groove drive layouts'],timing:['Toothed synchronous engagement','Pitch and tooth-count matching','Profile-specific pulley compatibility'],ribbed:['Multiple longitudinal ribs','Compact serpentine routing','Rib profile matching'],agri:['Application-specific belt construction','Equipment reference matching','Length and section verification'],conveyor:['Continuous conveying surface','Application-specific width and construction','System-level specification review']};
 const sectors=sectorMap[kind]||sectorMap.classical,feats=features[kind]||features.classical;
 const hasOriginalProfile=!!document.querySelector('.drawing,.detail-drawing');
 const profileValues=[top?['Top width',top+' mm']:null,height?['Height',height+' mm']:null,pitch?['Pitch',pitch+' mm']:null].filter(Boolean);
 const profilePanel=hasOriginalProfile
  ? `<div class="v214-profile-block"><span class="v214-section-kicker">PROFILE / DIMENSION REFERENCE</span><h3>截面标注与关键尺寸</h3><p>截面工程示意已在本页主视觉区展示；以下只汇总当前目录记录中明确提供的尺寸。</p><div class="v214-material-top">${profileValues.length?profileValues.map(([a,b])=>`<div class="v214-fact"><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join(''):'<div class="v214-fact"><span>尺寸资料</span><b>请提供原厂图纸或样品核对</b></div>'}</div><div class="v214-profile-caption">标注值来自当前型号资料；未提供的底宽、角度、公差或齿形尺寸不作推算。</div></div>`
  : `<div class="v214-profile-block"><span class="v214-section-kicker">ENGINEERING REFERENCE</span><h3>截面结构与尺寸标注</h3><p>以当前型号可核实的参数标注；未提供的尺寸不作推算。</p>${profileSvg(kind,top?top+' mm':'',height?height+' mm':'',pitch?pitch+' mm':'')}<div class="v214-profile-caption">示意图用于识别结构。准确角度、齿形、底宽与公差应以对应标准/原厂工程图和样品为准。</div></div>`;
 mod.innerHTML=`${profilePanel}<div class="v214-material-block"><span class="v214-section-kicker">MATERIAL / FEATURES / APPLICATION</span><h3>材料、产品特点与行业应用</h3><div class="v214-material-top"><div class="v214-fact"><span>当前已确认生产基材</span><b>CR · Chloroprene Rubber</b></div><div class="v214-fact"><span>具体型号材料</span><b>按型号及工况确认</b></div></div><div class="v214-conditions-title">产品结构特点 / Typical Characteristics</div><div class="v214-sector-tags">${feats.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="v214-conditions-title">典型行业应用 / Typical Applications</div><div class="v214-sector-tags">${sectors.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="v214-conditions-title">可提出的特殊工况要求 / Optional Performance Requirements</div><div class="v214-chip-list">${['Oil resistance','Dust / contamination resistance','Anti-static / conductive','Heat resistance','Abrasion resistance','Low-temperature flexibility','Moisture resistance','Low-noise requirement'].map(x=>`<label class="v214-condition-chip"><input type="checkbox" value="${esc(x)}">${esc(x)}</label>`).join('')}</div><p class="v214-conditions-note">以上特殊性能为客户可提出的工况要求，不代表该型号默认具备或已通过相关认证。需进一步确认橡胶配方、标准、测试条件及生产可行性；当前已确认的常规生产基材为 CR，最终以技术评估及书面确认为准。</p><a class="v214-inquiry-link" href="/contact/index.html">Submit an Inquiry ↗</a></div>`;
 if(before)before.insertAdjacentElement('beforebegin',mod);else hero.insertAdjacentElement('afterend',mod);
 // pass selected operating conditions to the one shared inquiry form
 mod.querySelector('.v214-inquiry-link').addEventListener('click',e=>{e.preventDefault();const chosen=[...mod.querySelectorAll('input:checked')].map(x=>x.value);const u=new URL('/contact/index.html',location.origin);u.searchParams.set('model',rec.title||rec.key||'');u.searchParams.set('series',rec.series||'');u.searchParams.set('family',rec.family||'');u.searchParams.set('source',location.pathname);if(chosen.length)u.searchParams.set('requirements',chosen.join('; '));location.href=u.toString()});
}
function zoomModal(){
 if(document.querySelector('.v214-zoom'))return;const z=document.createElement('div');z.className='v214-zoom';z.innerHTML='<button type="button" aria-label="Close preview">×</button><img alt="Enlarged product photo preview">';document.body.append(z);
 const close=()=>z.classList.remove('open');z.addEventListener('click',e=>{if(e.target===z||e.target.tagName==='BUTTON')close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.addEventListener('click',e=>{const im=e.target.closest('.v214-clickable-photo');if(!im)return;z.querySelector('img').src=im.currentSrc||im.src;z.querySelector('img').alt=im.alt||'Product image preview';z.classList.add('open')});
}
function init(){
 homeHero();homeFamilyPhotos();if(document.body.classList.contains('v214-home')){homeFamilyOverview();advantagesAndIndustries();}catalogPhotoOverrides();modelDetail();zoomModal();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
