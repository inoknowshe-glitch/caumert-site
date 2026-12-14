(()=>{'use strict';if(window.__CAUMERT_V22__)return;window.__CAUMERT_V22__=true;
const A='/assets/v22/';
const sceneData=[
 {src:A+'01-wrapped-v-belt.webp',kicker:'01 / WRAPPED V-BELT',title:'Wrapped belt surface',alt:'Macro photography reference of wrapped rubber V belt'},
 {src:A+'02-raw-edge-cogged.webp',kicker:'02 / RAW-EDGE & COGGED',title:'Raw-edge and notched construction',alt:'Macro photography reference of raw edge cogged V belt'},
 {src:A+'03-synchronous-tooth.webp',kicker:'03 / SYNCHRONOUS BELT',title:'Tooth-side detail',alt:'Macro photography reference of synchronous belt tooth surface'},
 {src:A+'04-calendering-rollers.webp',kicker:'04 / MANUFACTURING PROCESS',title:'Rubber calendering',alt:'Industrial calender roller machinery visual reference'}
];
const productData=[
 {name:'普通包布 / 窄 V 带',en:'WRAPPED & NARROW V-BELTS',desc:'Classical and narrow wedge profiles',src:A+'01-wrapped-v-belt.webp',url:'/products/narrow/index.html',tag:'A / B / C / SPZ / SPA / SPB'},
 {name:'切边及齿形 V 带',en:'RAW-EDGE / COGGED',desc:'Flexible belt construction for compact drives',src:A+'02-raw-edge-cogged.webp',url:'/products/rawedge/index.html',tag:'AX / BX / XPZ / XPB'},
 {name:'同步带',en:'SYNCHRONOUS BELTS',desc:'Positive drive profiles and pitch families',src:A+'03-synchronous-tooth.webp',url:'/products/curvilinear/index.html',tag:'T / AT / HTD / GT / RPP'},
 {name:'多楔与特殊结构',en:'RIBBED & SPECIALTY BELTS',desc:'Multi-rib, banded and application-led families',src:A+'ribbed-belt-surface.webp',url:'/products/ribbed/index.html',tag:'PJ / PK / PL / PM'}
];
const industryImages={
 agriculture:'https://images.pexels.com/photos/27037548/pexels-photo-27037548.jpeg?auto=compress&cs=tinysrgb&w=1400',
 industrial:'https://images.pexels.com/photos/36397988/pexels-photo-36397988.jpeg?auto=compress&cs=tinysrgb&w=1400',
 automotive:'https://images.pexels.com/photos/8985860/pexels-photo-8985860.jpeg?auto=compress&cs=tinysrgb&w=1200',
 packaging:'https://images.pexels.com/photos/5953729/pexels-photo-5953729.jpeg?auto=compress&cs=tinysrgb&w=1400',
 textile:'https://images.pexels.com/photos/36327497/pexels-photo-36327497.jpeg?auto=compress&cs=tinysrgb&w=1200',
 machine:'https://images.pexels.com/photos/28929510/pexels-photo-28929510.jpeg?auto=compress&cs=tinysrgb&w=1200'
};
const industries=[
 ['农业机械','AGRICULTURE','联合收割机、打捆机、拖拉机与园林设备','agriculture','/applications/agricultural-machinery/index.html'],
 ['工业机械','INDUSTRIAL MACHINERY','工业风机、空压机、水泵与机床','industrial','/applications/industrial-machinery/index.html'],
 ['汽车与动力','AUTOMOTIVE','正时传动、附件传动与维修替换','automotive','/applications/automotive-belt-drives/index.html'],
 ['包装与自动化','PACKAGING & AUTOMATION','输送、定位、包装与自动化设备','packaging','/applications/packaging-and-automation/index.html'],
 ['纺织与木工','TEXTILE & WOODWORKING','纺织、印刷、纸加工与木工设备','textile','/applications/textile-printing-and-woodworking/index.html'],
 ['工程与物料搬运','CONSTRUCTION & HANDLING','工程机械、输送系统与物料搬运','machine','/applications/conveying-and-logistics/index.html']
];
const smallIndustries=[
 ['食品加工','/applications/equipment/food-processing-conveyor-belts/index.html','packaging'],
 ['工业泵类','/applications/equipment/industrial-pump-belts/index.html','machine'],
 ['机床驱动','/applications/equipment/machine-tool-drive-belts/index.html','industrial'],
 ['汽车附件传动','/applications/equipment/automotive-serpentine-belts/index.html','automotive'],
 ['汽车正时系统','/applications/equipment/automotive-timing-belts/index.html','automotive'],
 ['木工设备','/applications/equipment/woodworking-machine-belts/index.html','machine'],
 ['工业风机','/applications/equipment/industrial-fan-belts/index.html','industrial'],
 ['ATV / UTV','/applications/equipment/atv-utv-cvt-belts/index.html','automotive'],
 ['印刷与纸业','/applications/equipment/printing-paper-machine-belts/index.html','textile'],
 ['园林割草机','/applications/equipment/lawn-mower-belts/index.html','agriculture'],
 ['仓储输送','/applications/equipment/warehouse-conveyor-belts/index.html','industrial'],
 ['雪地车传动','/applications/equipment/snowmobile-drive-belts/index.html','automotive'],
 ['空气压缩机','/applications/equipment/air-compressor-belts/index.html','machine'],
 ['纺织机械','/applications/equipment/textile-machine-belts/index.html','textile'],
 ['拖拉机驱动','/applications/equipment/tractor-drive-belts/index.html','agriculture'],
 ['联合收割机','/applications/equipment/combine-harvester-belts/index.html','agriculture'],
 ['踏板车 CVT','/applications/equipment/scooter-cvt-belts/index.html','automotive'],
 ['线性自动化','/applications/equipment/linear-automation-timing-belts/index.html','industrial'],
 ['包装机械','/applications/equipment/packaging-machine-belts/index.html','packaging'],
 ['Powersports CVT','/applications/powersports-cvt/index.html','automotive'],
 ['农业机械','/applications/agricultural-machinery/index.html','agriculture'],
 ['工业机械','/applications/industrial-machinery/index.html','industrial'],
 ['输送与物流','/applications/conveying-and-logistics/index.html','industrial'],
 ['纺织 / 印刷 / 木工','/applications/textile-printing-and-woodworking/index.html','textile'],
 ['汽车与动力传动','/applications/automotive-belt-drives/index.html','automotive'],
 ['包装与自动化','/applications/packaging-and-automation/index.html','packaging'],
 ['联合收割与打捆','/applications/equipment/combine-harvester-belts/index.html','agriculture'],
 ['泵与压缩机','/applications/equipment/industrial-pump-belts/index.html','machine'],
 ['仓储物料搬运','/applications/equipment/warehouse-conveyor-belts/index.html','industrial'],
 ['工程与矿山输送','/applications/conveying-and-logistics/index.html','machine']
];
const el=(tag,attrs={},children=[])=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='html')n.innerHTML=v;else n.setAttribute(k,v)}for(const c of children)n.append(c);return n;};
function panelMarkup(){return `<div class="v22-scene-mosaic" aria-label="Industrial belt and manufacturing scenes">${sceneData.map((x,i)=>`<figure class="v22-scene-panel${i===0?' is-active':''}" tabindex="0" data-v22-scene="${i}"><img src="${x.src}" alt="${x.alt}" ${i===0?'fetchpriority="high" loading="eager"':'loading="lazy"'}><figcaption class="v22-scene-caption"><small>${x.kicker}</small><b>${x.title}</b></figcaption></figure>`).join('')}</div>`;}
function buildHomeHero(){
 const hero=document.getElementById('top');if(!hero||hero.dataset.v22Built)return;hero.dataset.v22Built='1';hero.className='hero v22-home-hero';
 hero.innerHTML=`${panelMarkup()}<div class="v22-hero-copy"><span class="v22-hero-kicker">INDUSTRIAL & AGRICULTURAL POWER TRANSMISSION</span><h1>从胶料到成品<br>专注可靠传动</h1><p>面向工业与农业应用的传动带产品与工程资料。通过结构、尺寸、应用和制造信息，帮助客户更快找到需要核对的型号。</p><div class="v22-hero-actions"><a class="v22-cta" href="#families">浏览产品系列 <span>↗</span></a><a class="v22-cta v22-cta-secondary" href="/manufacturing/index.html">了解制造能力</a></div></div><div class="v22-hero-meta"><span><i></i> MATERIAL / STRUCTURE</span><span>ENGINEERING DETAIL</span><span>APPLICATION VIEW</span></div><div class="v22-hero-scroll">SCROLL TO EXPLORE</div>`;
 bindMosaic(hero.querySelector('.v22-scene-mosaic'));
}
function bindMosaic(root){if(!root||root.dataset.bound)return;root.dataset.bound='1';const panels=[...root.querySelectorAll('.v22-scene-panel')];
 panels.forEach(p=>{p.addEventListener('pointerenter',()=>{panels.forEach(x=>x.classList.toggle('is-active',x===p))});p.addEventListener('focus',()=>{panels.forEach(x=>x.classList.toggle('is-active',x===p))});p.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;panels.forEach(x=>x.classList.toggle('is-active',x===p));const r=p.getBoundingClientRect();const x=((e.clientX-r.left)/r.width)*100;const y=((e.clientY-r.top)/r.height)*100;p.style.setProperty('--v22-x',x+'%');p.style.setProperty('--v22-y',y+'%');p.style.setProperty('--v22-pan-x',((50-x)*.035).toFixed(1)+'px');p.style.setProperty('--v22-pan-y',((50-y)*.025).toFixed(1)+'px')});p.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const r=p.getBoundingClientRect();p.style.setProperty('--v22-click-x',(e.clientX-r.left)+'px');p.style.setProperty('--v22-click-y',(e.clientY-r.top)+'px');const ring=document.createElement('span');ring.className='v22-ripple-ring';p.append(ring);setTimeout(()=>ring.remove(),950)});});
}
function buildProductOverview(){
 const old=document.getElementById('families');if(!old||document.getElementById('v22-featured-products'))return;
 old.id='v22-full-product-directory';old.classList.add('v22-full-product-directory');
 const sec=el('section',{id:'families',class:'v22-section v22-product-overview'});
 sec.innerHTML=`<div class="v22-product-head"><div><span class="v22-section-kicker">PRODUCT SERIES / 产品系列</span><h2 class="v22-section-title">传动带产品系列</h2><p class="v22-section-intro">从经典 V 带到同步带、多楔带及特殊结构，按产品类别进入对应系列与独立尺寸页面。</p></div><a class="v22-link" href="/products/catalog.html">查看全部产品与型号 <span>↗</span></a></div><div class="v22-product-grid">${productData.map(x=>`<a class="v22-product-tile" href="${x.url}"><img src="${x.src}" alt="${x.name} product surface detail" loading="lazy"><div class="v22-product-tile-copy"><small>${x.en}</small><b>${x.name}</b><span>${x.tag}</span><i>↗</i></div></a>`).join('')}</div><div class="v22-product-footer"><span class="v22-section-intro">选择产品系列后，可继续按型号、长度、齿形及尺寸条件查询。</span><a class="v22-link" href="/products/catalog.html">进入产品中心 <span>→</span></a></div>`;
 old.insertAdjacentElement('beforebegin',sec);
 // Move the legacy family directory into a reveal panel; the 23 original family nodes, links and data are retained.
 const all=document.getElementById('v22-full-product-directory');
 if(all&&!all.querySelector('.v22-full-directory')){
   const details=el('details',{class:'v22-full-directory'});const summary=el('summary',{html:'完整产品族与二级系列目录 <small>全部原有分类、国家标准入口及型号导航保留在此</small>'});
   const content=el('div',{class:'v22-full-directory-content'});
   [...all.childNodes].forEach(n=>content.append(n));details.append(summary,content);all.append(details);
 }
 // Ensure menu clicks into a hidden family open the directory before scrolling.
 const openHash=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const target=document.getElementById(id);if(target&&target.closest('.v22-full-directory')){const d=target.closest('.v22-full-directory');d.open=true;setTimeout(()=>target.scrollIntoView({block:'start',behavior:'smooth'}),80)}};
 window.addEventListener('hashchange',openHash);openHash();
}
function buildAdvantageSection(){
 if(document.getElementById('v22-advantages'))return;
 const fam=document.getElementById('families');if(!fam)return;
 const sec=el('section',{id:'v22-advantages',class:'v22-section v22-advantages'});
 sec.innerHTML=`<div class="v22-adv-layout"><div class="v22-adv-copy"><span class="v22-section-kicker">WHY CAUMERT / 制造与服务</span><h2>不止于一条皮带<br>更关注每一个传动细节</h2><p>从材料处理、结构设计到尺寸核对与应用沟通，围绕客户实际工况整理产品信息。图片用于展示产品与工艺细节，具体材料、结构和性能以订单前技术确认结果为准。</p><a class="v22-cta" href="/manufacturing/index.html">了解制造能力 <span>↗</span></a></div><div class="v22-adv-visual v22-zoomable"><img src="${A}04-calendering-rollers.webp" alt="Industrial rubber calender rollers and sheet processing visual reference" loading="lazy"><div class="v22-adv-statline"><span><b>Material</b>材料与复合结构</span><span><b>Process</b>工艺过程控制</span><span><b>Quality</b>尺寸与外观核验</span><span><b>OEM</b>图纸与样品评估</span></div></div></div>`;
 fam.insertAdjacentElement('afterend',sec);
}
function buildIndustrySection(){
 const sec=document.getElementById('applications');if(!sec||sec.dataset.v22Built)return;sec.dataset.v22Built='1';sec.classList.add('v22-section');
 sec.innerHTML=`<div class="v22-product-head"><div><span class="v22-section-kicker">INDUSTRY APPLICATIONS / 行业应用</span><h2 class="v22-section-title">传动带服务多个行业</h2><p class="v22-section-intro">从农业机械到工业自动化，按机器类别、驱动位置和原厂编号查找应用参考；具体匹配仍需核对设备和尺寸。</p></div><a class="v22-link" href="/applications/index.html">查看全部应用 <span>↗</span></a></div><div class="v22-industry-grid">${industries.map(x=>`<a class="v22-industry-tile" href="${x[4]}"><img src="${industryImages[x[3]]}" alt="${x[1]} application visual reference" loading="lazy" onerror="this.src='${A}${({agriculture:'01-wrapped-v-belt.webp',industrial:'04-calendering-rollers.webp',automotive:'ribbed-belt-surface.webp',packaging:'03-synchronous-tooth.webp',textile:'02-raw-edge-cogged.webp',machine:'spa-v-belt-macro.webp'})[x[3]]}'"><div><small>${x[1]}</small><b>${x[0]}</b></div></a>`).join('')}</div><div class="v22-industry-rail" aria-label="更多细分行业横向浏览">${smallIndustries.map(x=>`<a href="${x[1]}"><img src="${industryImages[x[2]]}" alt="" loading="lazy" onerror="this.src='${A}${({agriculture:'01-wrapped-v-belt.webp',industrial:'04-calendering-rollers.webp',automotive:'ribbed-belt-surface.webp',packaging:'03-synchronous-tooth.webp',textile:'02-raw-edge-cogged.webp',machine:'spa-v-belt-macro.webp'})[x[2]]}'"><span>${x[0]}</span></a>`).join('')}</div>`;
}
function enhanceHomeStorySections(){
 const cfg={
  customization:{kicker:'CUSTOMIZATION / OEM',title:'按图纸、样品与工况评估定制方案',copy:'面向非标尺寸、品牌贴牌和特殊应用需求，先核对样品、尺寸基准、带轮结构与使用环境，再确认材料和生产可行性。',img:A+'spa-v-belt-macro.webp',items:['按图纸和样品复核尺寸','OEM 品牌与包装选项','特殊工况技术评估','订单前确认材料与结构']},
  process:{kicker:'MANUFACTURING PROCESS',title:'从混炼、压延到成型与硫化',copy:'将关键工艺节点串联展示：材料准备、胶料混炼、压延与线绳处理、带体成型、硫化及后加工。具体工艺路线按产品结构和订单要求确定。',img:A+'04-calendering-rollers.webp',items:['材料准备与胶料混炼','压延与增强层处理','带体成型与接合','硫化、切割及后加工']},
  quality:{kicker:'QUALITY & INSPECTION',title:'让尺寸、外观与来源信息可核对',copy:'将产品参数、测量基准、外观检查和批次资料放在统一的质量沟通流程中。页面展示来源数据，不把未验证字段标成已确认公差或认证。',img:A+'manufacturing-workbench-visual-reference.webp',items:['截面尺寸与长度基准核对','外观与结构检查','批次及来源记录','异常问题与技术反馈']},
  selection:{kicker:'ENGINEERING SUPPORT',title:'从产品代号到实际应用条件',copy:'先识别截面、齿形、节距和长度基准，再核对带轮、驱动位置、工作环境及原厂编号，降低仅凭名称相似导致的误选。',img:A+'03-synchronous-tooth.webp',items:['截面 / 齿形 / 节距','Li / Ld / La / Lp / Le 等长度基准','线绳与材料结构','OE / 设备编号核验']}
 };
 for(const [id,x] of Object.entries(cfg)){
  const s=document.getElementById(id);if(!s||s.dataset.v22Story)return;s.dataset.v22Story='1';s.classList.add('v22-editorial-section','v22-section');
  s.innerHTML=`<div class="v22-editorial-copy"><span class="v22-section-kicker">${x.kicker}</span><h2>${x.title}</h2><p>${x.copy}</p><div class="v22-editorial-list">${x.items.map(t=>`<span>${t}</span>`).join('')}</div>${id==='process'?'<p><a class="v22-link" href="/manufacturing/index.html">查看制造能力样板 ↗</a></p>':''}</div><div class="v22-editorial-image v22-zoomable"><img src="${x.img}" alt="${x.kicker} industrial visual reference" loading="lazy"></div>`;
 }
}
function reorderHome(){
 const main=document.querySelector('main.wrap');if(!main)return;
 const order=['applications','customization','process','quality','selection','about','contact'];
 let anchor=document.getElementById('v22-advantages');if(!anchor)return;
 for(const id of order){const el=document.getElementById(id);if(el){anchor.insertAdjacentElement('afterend',el);anchor=el;}}
 const oldDir=document.getElementById('v22-full-product-directory');if(oldDir&&anchor){anchor.insertAdjacentElement('afterend',oldDir);anchor=oldDir;}
 const discovery=document.querySelector('.v164-home-discovery');if(discovery&&document.getElementById('families')){document.getElementById('families').insertAdjacentElement('afterend',discovery);}
}
function buildCatalogGallery(){
 if(!location.pathname.includes('/products/catalog.html'))return;const main=document.querySelector('main.container');if(!main||main.querySelector('.v22-catalog-series'))return;
 const hero=main.querySelector('.hero'),search=main.querySelector('.searchbar');if(!hero||!search)return;
 const sec=el('section',{class:'v22-catalog-series'});
 sec.innerHTML=`<div class="v22-catalog-series-head"><div><span class="v22-section-kicker">PRODUCT FAMILY OVERVIEW</span><h2 class="v22-section-title" style="font-size:clamp(23px,2.4vw,32px)">按产品系列浏览</h2><p class="v22-section-intro">先通过产品结构识别系列，再使用下方检索查找具体型号和独立尺寸页面。</p></div></div><div class="v22-catalog-series-grid">${productData.map(x=>`<a class="v22-catalog-series-card" href="${x.url}"><img src="${x.src}" alt="${x.name} macro visual" loading="lazy"><b>${x.name}</b><span>↗</span></a>`).join('')}</div>`;
 search.insertAdjacentElement('beforebegin',sec);
}
function applyModelTemplate(){
 if(!location.pathname.startsWith('/products/'))return;
 const main=document.querySelector('main.container');if(!main)return;
 const hero=main.querySelector('.hero');if(!hero||hero.dataset.v22Built)return;
 const productRecord=document.getElementById('product-record');let rec={};try{rec=JSON.parse(productRecord?.textContent||'{}')}catch(e){}
 const pagePath=window.__V22_PREVIEW_PATH||location.pathname;const recordText=JSON.stringify(rec);const isTiming=/curvilinear|timing|sync|mgt|htd|gt3/i.test(pagePath+' '+(rec.family||'')+' '+(rec.series||'')+' '+(rec.title||'')+' '+recordText);
 const photoSrc=isTiming?A+'03-synchronous-tooth.webp':A+'01-wrapped-v-belt.webp';
 const copy=hero.querySelector(':scope > div');const drawing=hero.querySelector('.detail-drawing');if(!copy||!drawing)return;
 hero.dataset.v22Built='1';hero.classList.add('v22-model-hero');
 copy.classList.add('v22-model-copy');
 copy.querySelector('.kpis')?.remove();
 const visual=el('div',{class:'v22-model-visuals'});
 const figure=el('figure',{class:'v22-product-photo v22-zoomable'});figure.innerHTML=`<img src="${photoSrc}" alt="${isTiming?'Synchronous belt tooth surface':'Wrapped V-belt rubber surface'} visual reference" loading="eager"><figcaption>${isTiming?'SYNCHRONOUS TOOTH-SIDE VISUAL REFERENCE':'WRAPPED V-BELT SURFACE VISUAL REFERENCE'} · NOT A DIMENSION DRAWING</figcaption>`;
 visual.append(figure,drawing);hero.innerHTML='';hero.append(visual,copy);
 const modelTitle=rec.title||hero.querySelector('h1')?.textContent||'';const series=rec.series||'';const family=rec.family||'';
 const story=el('section',{class:'v22-product-story'});
 if(isTiming){story.innerHTML=`<article><small>PRODUCT CONSTRUCTION</small><b>曲线齿同步带 / Synchronous belt</b><p>本页保留原厂目录名称与编号。齿形、节距、齿数、带宽及带轮匹配请以对应目录记录和工程图为准。</p></article><article><small>MATERIAL & CORD</small><b>材料与线绳需订单前确认</b><p>胶料、增强线绳、齿面与带背结构应按样品、工况及可供结构评估；目录代号本身不构成材料确认。</p></article><article><small>APPLICATION</small><b>同步传动设备</b><p>可用于需要同步啮合的工业设备。仅凭名称或长度相似，不足以证明与设备原装带轮兼容。</p></article>`;}
 else{story.innerHTML=`<article><small>PRODUCT CONSTRUCTION</small><b>${series||'SPA'} 包布窄 V 带</b><p>包布外层与楔形截面用于匹配对应 V 型槽轮；本页截面示意只展示结构方向，不代替标准工程图。</p></article><article><small>MATERIAL & CORD</small><b>常规生产基材：CR</b><p>线绳、包布及其他增强结构需按对应型号、样品和使用工况确认；不将通用可选项当成该尺寸已确认配置。</p></article><article><small>APPLICATION</small><b>工业风机、空压机与泵类</b><p>应用为系列级参考。实际设备匹配需核对带轮槽型、测量基准、原机标记和运行条件。</p></article>`;}
 hero.insertAdjacentElement('afterend',story);
 if(!copy.querySelector('.v22-model-actions')){const actions=el('div',{class:'v22-model-actions'});actions.innerHTML='<a class="v22-cta" href="/index.html#contact">咨询此型号 ↗</a><a class="v22-link" href="/products/catalog.html">返回产品中心 →</a>';copy.append(actions)}
 const trust=main.querySelector('.data-trust');if(trust){const optional=el('div',{class:'v22-material-note'});optional.innerHTML='<b>可提出的特殊工况要求（需技术评估）：</b><div class="v22-optional-tags"><span>耐油需求</span><span>耐尘 / 污染</span><span>防静电 / 导电</span><span>耐热</span><span>耐磨</span><span>低温柔性</span><span>低噪声</span></div><div style="margin-top:8px">以上仅为询盘需求选项，不代表该型号默认具备相关性能或已通过认证。</div>';trust.insertAdjacentElement('afterend',optional);}
 const actions=main.querySelector('.actions');if(actions&&!actions.querySelector('.v22-contact-cta')){const a=el('a',{class:'v22-cta v22-contact-cta',href:'/index.html#contact'});a.textContent='咨询此型号 ↗';actions.prepend(a);}
}
function buildManufacturingPage(){
 if(!location.pathname.startsWith('/manufacturing/'))return;document.body.classList.add('v22-manufacturing-page');
 const main=document.querySelector('main.container');if(!main||main.dataset.v22Built)return;main.dataset.v22Built='1';
 main.innerHTML=`<div class="crumb"><a href="/index.html">首页</a><span>/</span><b>制造能力</b></div>
 <section class="v22-manufacturing-hero"><div class="v22-manufacturing-hero-copy"><span class="v22-section-kicker">MANUFACTURING CAPABILITY / 制造能力</span><h1>从材料处理到成品检测<br>把传动细节落到制造过程</h1><p>以胶料准备、增强层处理、带体成型、硫化和后加工等关键工序为主线，呈现工业传动带制造的过程逻辑。实际工艺路线依产品结构和订单要求确认。</p><a class="v22-cta" href="/index.html#contact">咨询定制与生产评估 ↗</a></div><div class="v22-manufacturing-hero-visual"><img src="${A}04-calendering-rollers.webp" alt="Rubber calendering machine and sheet processing visual reference"></div></section>
 <section class="v22-section"><span class="v22-section-kicker">PROCESS SEQUENCE / 关键工艺</span><h2 class="v22-section-title">制造过程的关键节点</h2><p class="v22-section-intro">以下为传动带典型制造流程的展示框架，具体工序由产品类型、材料和结构要求决定。</p><div class="v22-process-grid">
 <article class="v22-process-step"><small>01 / COMPOUNDING</small><h3>材料准备与混炼</h3><p>原材料预处理、配料、混炼与胶料质量控制，为后续成型提供稳定材料基础。</p></article>
 <article class="v22-process-step"><small>02 / CALENDERING</small><h3>压延与增强层处理</h3><p>胶片压延、线绳或织物处理与张力控制，按产品结构组织增强层。</p></article>
 <article class="v22-process-step"><small>03 / BELT BUILDING</small><h3>带体成型</h3><p>依截面、带宽、齿形或联组结构进行成型与复合，保持结构一致性。</p></article>
 <article class="v22-process-step"><small>04 / VULCANIZATION</small><h3>硫化与固化</h3><p>按产品结构和工艺要求控制硫化条件，使橡胶结构达到设定状态。</p></article>
 <article class="v22-process-step"><small>05 / FINISHING</small><h3>切割与后加工</h3><p>完成切边、磨削、修整、分组或其他后加工步骤，整理成可检验产品。</p></article>
 <article class="v22-process-step"><small>06 / INSPECTION</small><h3>尺寸与外观检测</h3><p>核对尺寸基准、关键外观、结构状态与订单要求，记录需确认的偏差项目。</p></article>
 </div></section>
 <section class="v22-section v22-quality-layout"><div><span class="v22-section-kicker">QUALITY CONTROL / 质量控制</span><h2 class="v22-section-title">让每项技术要求都可核对</h2><p class="v22-section-intro">产品尺寸、长度基准、截面结构、材料和工况要求分别管理。目录未列明的字段保持待确认，不用推算值填充。</p><div class="v22-quality-list"><div>截面及关键尺寸核对</div><div>长度测量基准核对</div><div>外观与结构检查</div><div>材料与线绳配置复核</div><div>订单批次信息追溯</div><div>客户异常问题反馈</div></div></div><img src="${A}manufacturing-workbench-visual-reference.webp" alt="Rubber belt close-up on industrial inspection workbench visual reference"></section>
 <section class="v22-manufacturing-cta"><div><span class="v22-section-kicker">OEM / CUSTOM PRODUCTION</span><h2>需要非标尺寸、贴牌或图纸评估？</h2><p class="v22-section-intro">发送型号、图纸、旧带照片或设备信息，由 CAUMERT 进行技术确认。</p></div><a class="v22-cta" href="/index.html#contact">提交技术需求 ↗</a></section>`;
}
function enhanceOtherHomeSections(){
 // Give sections existing menu anchors an editorial layout; preserve their original IDs and navigation routes.
 const home=document.getElementById('top');if(!home)return;
 enhanceHomeStorySections();
}
function setupLightbox(){
 if(document.querySelector('.v22-lightbox'))return;const box=el('div',{class:'v22-lightbox','aria-hidden':'true'});box.innerHTML='<button type="button" aria-label="关闭图片">×</button><img alt="Expanded product image">';document.body.append(box);const img=box.querySelector('img'),close=()=>{box.classList.remove('open');box.setAttribute('aria-hidden','true');img.removeAttribute('src')};box.querySelector('button').addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.addEventListener('click',e=>{const im=e.target.closest('.v22-zoomable img');if(!im)return;e.preventDefault();e.stopPropagation();img.src=im.currentSrc||im.src;img.alt=im.alt||'Expanded image';box.classList.add('open');box.setAttribute('aria-hidden','false')});
}
function injectAssets(){
 if(!document.querySelector('link[href="/assets/v22-visual-system.css"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='/assets/v22-visual-system.css';document.head.append(l)}
 document.body.classList.add('v22-site');
}
function init(){injectAssets();const path=location.pathname;
 if(path==='/'||path==='/index.html'){
  buildHomeHero();buildProductOverview();buildAdvantageSection();buildIndustrySection();enhanceOtherHomeSections();reorderHome();
  // v16.4 shell inserts its discovery path asynchronously; keep it after the visual series intro.
  setTimeout(()=>{const d=document.querySelector('.v164-home-discovery'),p=document.getElementById('families');if(d&&p)p.insertAdjacentElement('afterend',d)},450);
 }
 if(path==='/products/catalog.html')buildCatalogGallery();
 if(path.startsWith('/products/'))applyModelTemplate();
 if(path.startsWith('/manufacturing/'))buildManufacturingPage();
 setupLightbox();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();