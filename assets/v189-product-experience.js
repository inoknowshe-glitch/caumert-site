
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s);
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[–—_]/g,'-').replace(/\s+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function detail(){
 const el=$('#product-record');if(!el)return;
 let item;try{item=JSON.parse(el.textContent)}catch(e){return}
 const panel=$('#v186-technical-profile');
 // V18.6 panel is the single source of technical fields; enrich it rather than append a second table.
 if(panel){
   panel.querySelectorAll('.v188-detail-grid,.v188-duplicate-panel').forEach(x=>x.remove());
   const head=panel.querySelector('.v186-tech-head');
   if(head&&!$('.v188-source-chip',head)){const chip=document.createElement('span');chip.className='v188-source-chip';chip.textContent='来源记录优先 · 缺失字段不推算';head.append(chip)}
   const mats=panel.querySelector('.v186-material-grid');
   if(mats&&!$('.v188-cr-note',panel)){const note=document.createElement('p');note.className='v188-cr-note';note.textContent='CAUMERT 当前已确认生产胶料为 CR；其他胶料或增强材料须按实际产品系列与订单资料确认。';mats.insertAdjacentElement('afterend',note)}
   const values=Array.isArray(item.values)?item.values:[];
   const source=panel.querySelector('.v186-source');
   if(source){source.textContent=`数据来源：${item.source||'当前页面目录记录'}。型号：${item.title||item.key||''}；系列：${item.series||''}。字段缺失或长度基准未明确时不换算、不补造。`}
 }
}
function catalog(){
 const q=$('#q'),fam=$('#family'),typ=$('#type'),dataEl=$('#catalog-data'),results=$('#results');
 if(!q||!fam||!typ||!dataEl||!results)return;
 const bar=$('.searchbar');if(!bar||$('.v189-length-filter'))return;
 const lab=document.createElement('label');lab.className='v189-length-filter';lab.innerHTML='<span>长度 / 尺寸精确筛选</span><input id="v189-length" type="search" placeholder="输入长度数字，如 1100 / 2000">';
 bar.append(lab);
 const length=$('#v189-length');
 // Correct token-AND matching in the existing catalogue renderer by wrapping the original renderer's data with an explicit filter.
 const script=[...document.scripts].find(x=>(x.src||'').includes('v164-catalog.js'));
 // If the legacy catalogue script owns rendering, dispatch its normal input event after composing query tokens.
 const basePlaceholder=q.placeholder;
 function apply(){const base=q.dataset.baseQuery??q.value.replace(/\s+\b\d{3,6}\b/g,'').trim();q.dataset.baseQuery=base;const tokens=[base,length.value.trim()].filter(Boolean);q.value=tokens.join(' ');q.dispatchEvent(new Event('input',{bubbles:true}));}
 q.addEventListener('input',()=>{q.dataset.baseQuery=q.value.replace(/\s+\b\d{3,6}\b/g,'').trim()});
 length.addEventListener('input',apply);
 fam.addEventListener('change',()=>{q.dataset.baseQuery=q.value.trim()});
 // Clarify that the catalogue uses the existing renderer; no separate count-only filter is installed.
}
function globalNav(){
 const host=$('.site-head');if(!host||$('.v189-nav'))return;
 const links=[['产品中心','/products/catalog.html'],['应用行业','/applications/index.html'],['制造能力','/manufacturing/index.html'],['质量检测','/quality/index.html'],['品牌介绍','/about/index.html'],['技术支持','/support/index.html'],['下载中心','/downloads/index.html'],['联系询价','/contact/index.html']];
 const nav=document.createElement('nav');nav.className='v189-nav';nav.setAttribute('aria-label','全站栏目');
 links.forEach(([t,u])=>{const a=document.createElement('a');a.href=u;a.textContent=t;nav.append(a)});
 host.insertAdjacentElement('afterend',nav);
}
// The site-wide header is supplied once by v164-shell.js; a second legacy nav bar would duplicate it.
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.v189-nav').forEach(n=>n.remove());detail();catalog()});
})();
