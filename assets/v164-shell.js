(()=>{
'use strict';
const ROOT='/';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[–—_]/g,'-').replace(/\s+/g,' ').trim();
const FAMILY_ALIASES={
'classical':'v belt v-belt vee belt wrapped belt classical v belt 三角带 普通包布带',
'narrow':'narrow v belt wedge belt narrow wedge belt spz spa spb spc 3v 5v 8v 窄v带 窄楔带',
'rawedge':'raw edge raw-edge cogged v belt notched v belt 切边带 齿形v带',
'banded':'banded v belt joined v belt multi-belt 联组带 联组v带',
'metric-timing':'metric timing synchronous belt t pitch at pitch 梯形齿同步带 公制同步带',
'imperial-timing':'imperial timing xl l h xh xxh 英制同步带 梯形齿同步带',
'curvilinear':'htd std sts gt gt2 gt3 rpp ctd 曲线齿同步带',
'ribbed':'poly v poly-v micro v micro-v ribbed belt pk pj pl 多楔带 蛇形带',
'auto-timing':'automotive timing belt 汽车正时带',
'accessory':'serpentine belt automotive accessory belt 汽车附件带 汽车多楔带',
'agri':'agricultural belt harvester baler mower 农业带 收割机带 打捆机带',
'conveyor':'conveyor belt 输送带',
'powersports-cvt':'atv utv snowmobile cvt belt powersports cvt 沙滩车 雪地车 cvt带',
'double-v':'hexagonal belt double v belt 双面v带 六角带',
'variable-speed':'variable speed variator belt 变速带',
'flat':'flat belt 平皮带',
'round':'round belt o-ring belt 圆带 o形带',
'open-timing':'open ended timing belt 开口同步带',
'elastic':'elastic belt stretch belt 弹性带',
'pu-timing':'polyurethane timing belt pu timing 聚氨酯同步带',
'link-v':'link v belt linked belt 联结式v带',
'rope-drive':'rope drive round rope belt 绳芯带 圆绳带',
'motorcycle-drive':'motorcycle scooter drive belt 摩托车带 踏板车带'
};
let navConfig=null, modelIndex=null, modelLoading=null;
const loadJson=(url)=>fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
function familyLink(f){return `<a class="v164-family-title" href="${esc(f.url)}"><span>${esc(f.name)}</span><small>${esc(navConfig.english?.[f.id]||'PRODUCT FAMILY')}</small></a>`}
function familyBlock(f){const series=(f.series||[]).filter(x=>x.url);return `<details class="v164-mega-family"><summary>${familyLink(f)}<span class="v164-expand-mark">+</span></summary><div class="v164-mega-series">${series.length?series.map(s=>`<a href="${esc(s.url)}">${esc(s.name)}</a>`).join(''):`<a href="${esc(f.url)}">浏览该产品系列</a>`}</div></details>`}
function menuMarkup(){
 const cols=[['核心工业传动带',navConfig.primary],['专用与行业传动带',navConfig.special]];
 const p=cols.map(([heading,arr])=>`<section class="v164-menu-column"><div class="v164-menu-heading">${heading}<small>PRODUCT FAMILIES</small></div>${arr.map(familyBlock).join('')}</section>`).join('');
 const apps=navConfig.apps||[];
 return `<header class="v164-header"><div class="v164-header-inner"><div class="v164-brand-area"><a class="v164-brand" href="/index.html" aria-label="CAUMERT 首页"><img src="/assets/caumert-logo-original.svg" alt="CAUMERT" width="236" height="42"><span>INDUSTRIAL TRANSMISSION SOLUTIONS</span></a><button class="v164-mobile-toggle" type="button" aria-label="打开导航" aria-expanded="false"><i></i><i></i><i></i></button></div><nav class="v164-nav" aria-label="主导航">
 <div class="v164-nav-group" data-menu="products"><button class="v164-nav-trigger" aria-expanded="false">产品中心 <span>⌄</span></button><div class="v164-menu-panel v164-products-panel"><div class="v164-menu-columns">${p}<section class="v164-menu-column v164-menu-tools"><div class="v164-menu-heading">快速入口<small>DIRECT ACCESS</small></div><a class="v164-tool-link" href="/products/catalog.html"><b>全部型号检索</b><small>型号 / 长度 / 系列 / 尺寸档位</small></a><a class="v164-tool-link" href="/applications/index.html"><b>按设备查找传动带</b><small>机器品牌 / 设备型号 / 应用场景</small></a><a class="v164-tool-link" href="/references/"><b>OE 与品牌交叉编号</b><small>设备原配号 / 目录替换号</small></a><div class="v164-featured-series"><span>常用系列</span><a href="/products/narrow/spz/index.html">SPZ</a><a href="/products/narrow/spa/index.html">SPA</a><a href="/products/narrow/spb/index.html">SPB</a><a href="/products/narrow/spc/index.html">SPC</a><a href="/products/curvilinear/htd-5m/index.html">HTD 5M</a></div></section></div></div></div>
 <div class="v164-nav-group" data-menu="applications"><button class="v164-nav-trigger" aria-expanded="false">行业应用 <span>⌄</span></button><div class="v164-menu-panel v164-app-panel"><div class="v164-menu-heading">按设备与行业查找<small>APPLICATIONS</small></div><div class="v164-app-grid">${apps.map(a=>`<a href="${esc(a.url)}"><span>${esc(a.name)}</span><small>设备条件 / 驱动位置 / 原厂编号</small></a>`).join('')}</div></div></div>
 <a class="v164-nav-link" href="/products/catalog.html">型号检索</a><a class="v164-nav-link" href="/references/">OE 交叉库</a>
 <div class="v164-nav-group" data-menu="support"><button class="v164-nav-trigger" aria-expanded="false">技术支持 <span>⌄</span></button><div class="v164-menu-panel v164-support-panel"><a href="/index.html#measurement"><b>长度测量与标识</b><small>Li / Ld / La / Lp / Lw 的识别</small></a><a href="/index.html#vectors"><b>截面与齿形参考</b><small>V 带截面 / 同步带节距与齿形</small></a><a href="/index.html#selection"><b>产品选型指南</b><small>带轮槽型 / 长度基准 / 设备条件</small></a><a href="/index.html#customization"><b>OEM / 定制生产</b><small>样品 / 图纸 / 贴牌支持</small></a></div></div>
 <a class="v164-nav-link" href="/index.html#about">关于 CAUMERT</a>
 </nav><div class="v164-header-actions"><form class="v164-search" role="search" data-v164-global-search><label class="v164-sr-only" for="v164-global-q">搜索产品型号、尺寸、系列或 OE 编号</label><span class="v164-search-icon">⌕</span><input id="v164-global-q" name="q" type="search" autocomplete="off" placeholder="型号 / 尺寸 / OE 编号" aria-label="搜索型号、尺寸或 OE 编号"><button type="submit">检索</button><div class="v164-suggestions" hidden></div></form><a class="v164-contact-btn" href="/index.html#contact">询价联系 <span>↗</span></a></div></div></header>`;
}
function addHomeDiscovery(){
 const hero=$('.hero#top'); if(!hero||$('.v164-home-discovery'))return;
 const el=document.createElement('section');el.className='v164-home-discovery';el.innerHTML=`<div class="v164-discovery-inner"><div class="v164-discovery-intro"><span class="v164-overline">FIND THE RIGHT DRIVE</span><h2>从型号、设备或 OE 编号开始</h2><p>把产品型号库、设备应用和品牌交叉参考连成一条选型路径。</p></div><div class="v164-discovery-cards"><a href="/products/catalog.html"><b>型号与尺寸检索</b><span>按系列、型号、长度和目录记录查询</span><i>01　↗</i></a><a href="/applications/index.html"><b>设备应用查找</b><span>按行业、机器品牌、设备型号定位</span><i>02　↗</i></a><a href="/references/"><b>OE 与替换编号</b><span>核对原厂号、制造商目录交叉记录</span><i>03　↗</i></a></div></div>`;
 hero.insertAdjacentElement('afterend',el);
}
function addPathways(){
 const path=location.pathname.split('/').filter(Boolean); if(!path.length)return;
 const main=$('main'); if(!main||$('.v164-pathways'))return;
 let links=[],label='RELATED NAVIGATION',heading='继续查找相关资料';
 if(path[0]==='products'&&path.length>=2){
   const fid=path[1],family=navConfig.families.find(f=>f.id===fid); if(!family)return;
   links.push({t:'产品大类',u:family.url});
   if(path.length>=3){const series=family.series.find(s=>s.slug===path[2]); if(series){links.push({t:'系列目录',u:series.url}); if(path.length>=4){links.push({t:'当前系列全部型号',u:'/products/catalog.html?q='+encodeURIComponent(series.name)});} }}
   links.push({t:'全部型号尺寸库',u:'/products/catalog.html'});
   links.push({t:'按设备查找',u:'/applications/index.html'});
   links.push({t:'OE / 替换编号',u:'/references/'});
   heading='从产品型号连接到设备与交叉编号';
 } else if(path[0]==='applications'){
   links=[{t:'全部设备应用',u:'/applications/index.html'},{t:'产品与型号库',u:'/products/catalog.html'},{t:'农业机械传动带',u:'/products/agri/index.html'},{t:'工业传动带',u:'/products/narrow/index.html'},{t:'OE / 替换编号',u:'/references/'}];
   heading='从设备应用回到可检索的产品资料';
 } else if(path[0]==='references'){
   links=[{t:'OE 与交叉编号总库',u:'/references/'},{t:'产品型号尺寸库',u:'/products/catalog.html'},{t:'设备应用目录',u:'/applications/index.html'},{t:'联系 CAUMERT 核对',u:'/index.html#contact'}];
   heading='从原厂编号继续核对产品与设备';
 } else return;
 const box=document.createElement('nav');box.className='v164-pathways';box.setAttribute('aria-label','相关资料链接');
 box.innerHTML=`<div class="v164-pathways-label"><span>${label}</span><b>${heading}</b></div><div class="v164-pathways-links">${links.map(x=>`<a href="${esc(x.u)}">${esc(x.t)} <span>↗</span></a>`).join('')}</div>`;
 const crumb=$('.crumb',main); if(crumb)crumb.insertAdjacentElement('afterend',box); else {const first=main.firstElementChild;first?first.insertAdjacentElement('beforebegin',box):main.appendChild(box)}
}
function loadModels(){if(modelIndex)return Promise.resolve(modelIndex);if(!modelLoading)modelLoading=loadJson('/assets/v164-model-index.json').then(rows=>{const names=new Map((navConfig.families||[]).map(f=>[f.id,f.name]));modelIndex=rows.map(r=>({code:r[0],title:r[0],family_id:r[1],family:names.get(r[1])||r[1],series:r[2],url:r[3],indexable:!!r[4],page_type:r[5]}));return modelIndex;}).catch(e=>{modelLoading=null;throw e});return modelLoading;}
function scoreModel(x,q){
 const n=normalize(q), code=normalize(x.code), title=normalize(x.title), series=normalize(x.series), family=normalize(x.family), familyAlias=FAMILY_ALIASES[x.family_id]||'';
 const codeCompact=code.replace(/[^a-z0-9]/g,''), qCompact=n.replace(/[^a-z0-9]/g,'');
 if(code===n)return 1200; if(codeCompact&&codeCompact===qCompact)return 1150;
 if(title===n)return 1100;
 if(code.startsWith(n))return 950; if(codeCompact.startsWith(qCompact)&&qCompact.length>=2)return 900;
 if(series===n)return 850; if(series.startsWith(n))return 800;
 let s=0; if(code.includes(n))s+=240; if(title.includes(n))s+=190; if(series.includes(n))s+=140; if(family.includes(n))s+=100; if(familyAlias.includes(n))s+=60;
 for(const token of n.split(/[\s,;\/]+/).filter(Boolean)){if(token.length<2)continue;if(code.includes(token))s+=45;else if(title.includes(token))s+=30;else if(series.includes(token))s+=20;else if(family.includes(token)||familyAlias.includes(token))s+=10;}
 if(x.indexable)s+=6; if(x.page_type==='sku')s+=10; return s;
}
function wireGlobalSearch(){
 document.querySelectorAll('[data-v164-global-search]').forEach(form=>{
  if(form.dataset.wired)return;form.dataset.wired='1';const input=$('input[name="q"]',form),box=$('.v164-suggestions',form);let active=-1,results=[];
  const close=()=>{box.hidden=true;active=-1;};
  const render=async()=>{const q=input.value.trim();if(q.length<2){close();return;}try{const rows=await loadModels();results=rows.map(x=>({x,s:scoreModel(x,q)})).filter(z=>z.s>0).sort((a,b)=>b.s-a.s).slice(0,7);if(!results.length){box.innerHTML=`<div class="v164-suggest-empty">未找到精确匹配。按 Enter 查看完整检索结果。</div>`;}else{box.innerHTML=results.map(({x},i)=>`<a class="v164-suggestion" href="${esc(x.url)}" data-index="${i}"><span><b>${esc(x.code)}</b><small>${esc(x.family)} · ${esc(x.series)}</small></span><em>${x.indexable?'目录记录':'尺寸参考'}</em></a>`).join('')+`<a class="v164-suggestion-all" href="/products/catalog.html?q=${encodeURIComponent(q)}">查看全部型号结果 →</a><a class="v164-suggestion-all v164-suggestion-cross" href="/references/?q=${encodeURIComponent(q)}">也在 OE / 替换编号库中检索 →</a>`;}box.hidden=false;active=-1;}catch(e){box.innerHTML='<div class="v164-suggest-empty">搜索数据暂时无法载入，请进入完整型号库搜索。</div><a class="v164-suggestion-all" href="/products/catalog.html">打开型号尺寸库 →</a>';box.hidden=false;}};
  let timer;input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(render,120)});input.addEventListener('focus',()=>{if(input.value.trim().length>=2)render()});
  input.addEventListener('keydown',e=>{const links=[...box.querySelectorAll('.v164-suggestion')];if(e.key==='ArrowDown'&&links.length){e.preventDefault();active=Math.min(active+1,links.length-1);links.forEach((a,i)=>a.classList.toggle('active',i===active));}else if(e.key==='ArrowUp'&&links.length){e.preventDefault();active=Math.max(active-1,0);links.forEach((a,i)=>a.classList.toggle('active',i===active));}else if(e.key==='Escape')close();else if(e.key==='Enter'&&active>=0&&links[active]){e.preventDefault();location.href=links[active].href;}});
  form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(q)location.href='/products/catalog.html?q='+encodeURIComponent(q)});
  document.addEventListener('click',e=>{if(!form.contains(e.target))close()});
 });
}
function wireMenus(){
 const groups=[...document.querySelectorAll('.v164-nav-group')];
 const closeAll=except=>groups.forEach(g=>{if(g!==except){g.classList.remove('open');$('.v164-nav-trigger',g)?.setAttribute('aria-expanded','false')}});
 groups.forEach(g=>{const b=$('.v164-nav-trigger',g);if(!b)return;b.addEventListener('click',e=>{e.preventDefault();const desktop=matchMedia('(hover:hover) and (min-width: 1050px)').matches;if(desktop){closeAll(g);g.classList.add('open');b.setAttribute('aria-expanded','true');}else{const opening=!g.classList.contains('open');closeAll(g);g.classList.toggle('open',opening);b.setAttribute('aria-expanded',String(opening));}});g.addEventListener('pointerenter',()=>{if(matchMedia('(hover:hover) and (min-width: 1050px)').matches){closeAll(g);g.classList.add('open');b.setAttribute('aria-expanded','true')}});g.addEventListener('pointerleave',()=>{if(matchMedia('(hover:hover) and (min-width: 1050px)').matches){g.classList.remove('open');b.setAttribute('aria-expanded','false')}})});
 document.addEventListener('click',e=>{if(!e.target.closest('.v164-nav'))closeAll(null)});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll(null)});
 const toggle=$('.v164-mobile-toggle'),nav=$('.v164-nav');toggle?.addEventListener('click',()=>{const open=!nav.classList.contains('mobile-open');nav.classList.toggle('mobile-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'关闭导航':'打开导航')});
}
function addFooterNetwork(){
 if($('.v164-footer-network'))return;
 let footer=$('body > footer, footer.site-footer');
 if(!footer){footer=document.createElement('footer');footer.className='site-footer';document.body.appendChild(footer);}
 const links=[['产品中心','/products/catalog.html'],['普通 V 带 / A、B、C','/products/classical/index.html'],['窄 V 带 / SPZ、SPA、SPB','/products/narrow/index.html'],['同步带系列','/products/curvilinear/index.html'],['设备应用','/applications/index.html'],['OE / 替换编号库','/references/'],['OEM 定制与服务','/index.html#customization'],['联系 CAUMERT','/index.html#contact']];
 footer.insertAdjacentHTML('afterbegin',`<div class="v164-footer-network"><div><span>CAUMERT · EXPLORE</span><b>从产品、型号到设备应用，快速进入相关资料。</b></div><nav>${links.map(x=>`<a href="${x[1]}">${x[0]} ↗</a>`).join('')}</nav></div>`);
}

function ensurePhotoRefinementAssets(){
 if(window.__caumertPhotoAssetsStarted)return;
 window.__caumertPhotoAssetsStarted=true;
 const addCss=(name,marker)=>{if(!document.querySelector(`link[${marker}]`)){const l=document.createElement('link');l.rel='stylesheet';l.href='/assets/'+name;l.setAttribute(marker,'1');document.head.appendChild(l);}};
 addCss('v203-photo-refinement.css','data-v203-photo-refinement');
 addCss('v214-photo-led.css','data-v214-photo-led');
 const loadV214=()=>{
  if(document.querySelector('script[data-v214-photo-led]'))return;
  const v=document.createElement('script');v.src='/assets/v214-photo-led.js';v.async=false;v.setAttribute('data-v214-photo-led','1');document.head.appendChild(v);
 };
 const v203=document.createElement('script');v203.src='/assets/v203-photo-refinement.js';v203.async=false;v203.setAttribute('data-v203-photo-refinement','1');
 v203.addEventListener('load',loadV214,{once:true});v203.addEventListener('error',loadV214,{once:true});
 document.head.appendChild(v203);
}

function init(){
 ensurePhotoRefinementAssets();
 const oldHeader=$('body > header, body > .site-header');
 if(!document.querySelector('.v164-header')){const html=menuMarkup();if(oldHeader)oldHeader.outerHTML=html;else document.body.insertAdjacentHTML('afterbegin',html);}
 wireGlobalSearch();wireMenus();addHomeDiscovery();addPathways();addFooterNetwork();
 document.documentElement.classList.add('v164-ready');
}
loadJson('/assets/v164-navigation.json').then(x=>{navConfig=x;init()}).catch(()=>{navConfig={primary:[],special:[],families:[],apps:[{name:'设备应用目录',url:'/applications/index.html'}],english:{}};init()});
})();