(()=>{'use strict';
const PHOTO_NOTICE='图片取自 CAUMERT 视觉素材库，用于工艺节点、产品结构与版式示意；不代表特定工厂实拍、检测设备或认证声明。';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HOME=[
 {title:'车间全景参考',url:'/assets/v183-manufacturing-scene.webp',alt:'橡胶传动带生产车间全景参考'},
 {title:'成品仓储参考',url:'/assets/v182-classical-factory-macro.webp',alt:'传动带成品仓库参考'},
 {title:'包装细节参考',url:'/assets/v203-belt-workbench-hero.webp',alt:'传动带出口包装参考'}
];
const MANUFACTURING=[
 {title:'切边齿形带打磨工序',url:'/assets/v183-manufacturing-scene.webp'},
 {title:'模具与工装车间',url:'/assets/v182-classical-factory-macro.webp'},
 {title:'齿形带硫化工序',url:'/assets/v203-belt-workbench-hero.webp'},
 {title:'包布带模具工位',url:'/assets/v182-classical-macro.webp'},
 {title:'包布工序特写',url:'/assets/v203-vbelt-cord-detail.webp'},
 {title:'带体硫化设备',url:'/assets/v203-colored-belt-detail.webp'},
 {title:'生产线现场',url:'/assets/v183-manufacturing-scene.webp'}
];
const QUALITY=[
 {title:'耐磨测试设备参考',url:'/assets/v183-quality-inspection.webp'},
 {title:'粘合强度测试参考',url:'/assets/v182-classical-factory-macro.webp'},
 {title:'热老化测试参考',url:'/assets/v203-belt-workbench-hero.webp'},
 {title:'硬度检测参考',url:'/assets/v203-vbelt-cord-detail.webp'},
 {title:'耐臭氧测试设备参考',url:'/assets/v203-colored-belt-detail.webp'},
 {title:'原材料性能检测参考',url:'/assets/v182-classical-macro.webp'},
 {title:'V 带疲劳寿命测试参考',url:'/assets/v183-quality-inspection.webp'},
 {title:'带体表面检查参考',url:'/assets/v203-vbelt-cord-detail.webp'},
 {title:'皮带测试装置参考',url:'/assets/v203-belt-workbench-hero.webp'}
];
const ABOUT=[
 {title:'生产现场拼图参考',url:'/assets/v183-manufacturing-scene.webp'},
 {title:'工厂环境参考',url:'/assets/v183-quality-inspection.webp'}
];
const PRODUCT={
 classical:{title:'普通包布 V 带外观细节',url:'/assets/v182-classical-macro.webp'},
 narrow:{title:'窄 V 带外观细节',url:'/assets/v182-narrow-macro.webp'},
 rawedge:{title:'切边齿形带截面结构特写',url:'/assets/v182-rawedge-macro.webp'},
 banded:{title:'联组 V 带结构特写',url:'/assets/v182-banded-macro.webp'},
 timing:{title:'同步带齿形与带体细节',url:'/assets/v182-timing-macro.webp'},
 ribbed:{title:'多楔带外观细节',url:'/assets/v182-ribbed-macro.webp'}
};
function section(title,sub,items,cls=''){
 const el=document.createElement('section');el.className='v190-photo-section '+cls;
 el.innerHTML=`<div class="v190-photo-head"><div><div class="v190-kicker">INDUSTRIAL PHOTO REFERENCES</div><h2>${esc(title)}</h2><p>${esc(sub||PHOTO_NOTICE)}</p></div><span class="v190-reference-flag">CAUMERT VISUAL REFERENCE</span></div><div class="v190-photo-grid"></div><div class="v190-photo-foot">${esc(PHOTO_NOTICE)}</div>`;
 const grid=$('.v190-photo-grid',el);
 items.forEach((x,i)=>{
   const fig=document.createElement('figure');fig.className='v190-photo-card';
   const img=document.createElement('img');img.src=x.url;img.alt=x.alt||x.title;img.loading='lazy';img.decoding='async';
   img.addEventListener('error',()=>{fig.classList.add('is-unavailable');img.remove();const f=document.createElement('div');f.className='v190-photo-fallback';f.textContent='图片暂不可用 · 可替换为新品实拍';fig.prepend(f)});
   const cap=document.createElement('figcaption');cap.innerHTML=`<span>视觉素材 / 结构示意</span><b>${esc(x.title)}</b>`;
   fig.append(img,cap);grid.append(fig);
 });
 return el;
}
function familyKind(item){
 const family=String(item.family||'').toLowerCase(),series=String(item.series||'').toUpperCase(),path=location.pathname.toLowerCase();
 if(/timing|synchronous|同步/.test(family)||/timing|synchronous/.test(path))return 'timing';
 if(/banded|联组/.test(family)||path.includes('/banded/'))return 'banded';
 if(/ribbed|multi.?rib|多楔/.test(family)||/^(PK|PJ|PL|PM|PH)$/.test(series))return 'ribbed';
 if(/raw.?edge|cogged|切边|齿形/.test(family)||/^(X(PZ|PA|PB|PC)|AX|BX|CX|3VX|5VX|8VX)$/.test(series)||path.includes('/rawedge/'))return 'rawedge';
 if(/narrow|窄/.test(family)||/^(SPZ|SPA|SPB|SPC|3V|5V|8V)$/.test(series)||path.includes('/narrow/'))return 'narrow';
 return 'classical';
}
function markReferenceRecord(item){
 const gridType=(Array.isArray(item.values)?item.values:[]).some(v=>/目录记录类型/.test(String(v[0]||''))&&/interval grid|区间/i.test(String(v[1]||'')));
 const sourceText=Array.from(document.querySelectorAll('.source-card')).map(x=>x.textContent).join(' ');
 const brandRef=/\b(Gates|Optibelt|Megadyne|PIX|Goodyear|Mitsuboshi|Bando|SKF)\b/i.test(sourceText+' '+String(item.title||''));
 if(!gridType&&!brandRef)return;
 const host=$('.hero');if(!host)return;
 const note=document.createElement('div');note.className='v190-data-status';
 note.textContent=gridType?'本页属于系列目录长度区间参考条目，不等同于已确认库存 SKU；长度基准以本页原始标记为准。':'本页包含第三方品牌目录/订货号参考信息，不代表该品牌授权关系，也不自动代表 CAUMERT 已确认 SKU 或库存。';
 host.append(note);
}
function home(){
 const hero=$('.hero');if(!hero)return;
 // Keep the existing warm-gray hero composition. External reference photography belongs in the labeled gallery below, not as a background overlay.
 if(!$('.v190-home-gallery'))hero.insertAdjacentElement('afterend',section('工厂、仓储与交付场景','不同照片分别对应生产、仓储与包装内容；均为第三方临时参考。',HOME,'v190-home-gallery'));
}
function landing(kind){
 const hero=$('.hero');if(!hero)return;
 const specs={
  manufacturing:['制造工序与设备参考','按工艺节点分配图片：打磨、模具、包布、硫化与生产线；不是 CAUMERT 自有工厂实拍。',MANUFACTURING],
  quality:['检测设备与检验场景参考','展示耐磨、粘合、老化、硬度、耐臭氧与疲劳测试等外部图片参考；不构成 CAUMERT 已具备相同设备/认证的声明。',QUALITY],
  about:['品牌与工厂环境参考','用不同来源的工厂环境和现场拼图辅助说明；后续应替换为 CAUMERT 自有厂区及员工照片。',ABOUT]
 }[kind];
 if(specs&&!$('.v190-'+kind+'-gallery'))hero.insertAdjacentElement('afterend',section(specs[0],specs[1],specs[2],'v190-'+kind+'-gallery'));
}
function product(){
 const el=$('#product-record');if(!el)return;
 let item;try{item=JSON.parse(el.textContent)}catch(e){return}
 // Remove the V18.6 repeated technical panel. Original specifications and source record remain the authoritative page fields.
 $('#v186-technical-profile')?.remove();
 // Remove any legacy repeated scene reference if it remains on a SKU page.
 document.querySelectorAll('.scene-reference.scene-reference-small').forEach(x=>x.remove());
 markReferenceRecord(item);
 const hero=$('.hero');if(!hero||$('.v190-product-gallery'))return;
 const kind=familyKind(item),photo=PRODUCT[kind];
 const title=(item.title||item.key||kind);
 const extra={title:photo.title,url:photo.url,alt:photo.title+'；第三方产品外观或结构参考图，非 CAUMERT 自有产品实拍'};
 const sub='按产品系列匹配外观/结构近照。图片仅供结构识别与页面版式核对，不作为 CAUMERT 产品实拍、尺寸图或材料证明。';
 hero.insertAdjacentElement('afterend',section('产品外观与结构特写',sub,[extra],'v190-product-gallery'));
 const note=$('.v190-product-gallery .v190-photo-head p');if(note)note.textContent=sub;
}
document.addEventListener('DOMContentLoaded',()=>{
 const p=location.pathname.toLowerCase();
 if(p==='/'||p==='/index.html')home();
 else if(p.includes('/manufacturing/'))landing('manufacturing');
 else if(p.includes('/quality/'))landing('quality');
 else if(p.includes('/about/'))landing('about');
 else product();
});
})();