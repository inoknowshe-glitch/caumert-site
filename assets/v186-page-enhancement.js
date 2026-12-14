/* CAUMERT V18.6 page enrichment: source-faithful fields only */
(()=> {
  const $=(s,r=document)=>r.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const recordEl=$('#product-record');
  if(!recordEl) return;
  let item; try{item=JSON.parse(recordEl.textContent)}catch(e){return}
  if($('#v186-technical-profile')) return;
  const values=Array.isArray(item.values)?item.values:[];
  const valueMap=new Map(values.map(v=>[String(v[0]||'').trim(),String(v[1]??'').trim()]));
  const exact=values.map(v=>({label:String(v[0]||'').trim(),value:String(v[1]??'').trim()})).filter(v=>v.label&&v.value);
  const source=String(item.source||'本页目录记录');
  const family=String(item.family||'工业传动带');
  const series=String(item.series||'');
  const designation=String(item.title||item.key||'');
  const dimensionRows=exact.length?exact.map(v=>`<div class="v186-tech-item"><span>${esc(v.label)}</span><b>${esc(v.value)}</b></div>`).join(''):'<div class="v186-tech-item"><span>尺寸数据</span><b>当前页面来源未提供可核实尺寸</b></div>';
  const mats=[
    ['带体胶料','需按该原厂产品线/具体料号核验'],
    ['抗拉线绳材质','需按该原厂产品线/具体料号核验'],
    ['线绳捻合与排列结构','原厂未披露时不推测'],
    ['齿面布 / 包布','按具体结构及原厂资料核验'],
    ['背面材料 / 覆盖层','按具体产品结构核验'],
    ['增强纤维 / 表面处理','仅录入原厂明确披露项目']
  ];
  const matRows=mats.map(x=>`<div class="v186-material"><b>${esc(x[0])}</b>${esc(x[1])}</div>`).join('');
  const panel=document.createElement('section');
  panel.className='v186-tech-panel section';
  panel.id='v186-technical-profile';
  panel.innerHTML=`
    <div class="v186-tech-head"><div><div class="v186-tech-kicker">CAUMERT / ENGINEERING DATA</div><h2 class="v186-tech-title">技术参数与材料结构</h2></div><span class="v186-tech-note">按当前页面可追溯来源展示</span></div>
    <div class="v186-tech-subhead">型号与尺寸 / Dimensional Data</div>
    <div class="v186-tech-grid">${dimensionRows}</div>
    <div class="v186-tech-subhead">材料与内部结构 / Materials & Construction</div>
    <div class="v186-material-grid">${matRows}</div>
    <div class="v186-crossref"><p><strong>跨品牌替代型号核对</strong>可提交 Gates、Optibelt、Continental、Megadyne 等原厂品牌和完整料号，逐项核对齿形/截面、尺寸、材料、线绳及适用工况。仅型号相似或长度相同，不代表直接互换。</p><a href="${esc(item.rootUrl||'/index.html')}?subject=${encodeURIComponent('Cross-reference: '+designation)}#contact">提交替代型号核对 →</a></div>
    <div class="v186-source">数据来源：${esc(source)}。材料、线绳、齿面布、性能及公差等未获本条来源明确支持的字段保持待核验，不以行业惯例补值。系列：${esc(series)}。</div>`;
  const inquiry=$('#inquiry');
  if(inquiry) inquiry.parentNode.insertBefore(panel,inquiry);
  else {
    const footer=$('footer');
    if(footer) footer.parentNode.insertBefore(panel,footer);
    else document.body.appendChild(panel);
  }
  // Add an in-page jump link only where there is an existing detail tab bar.
  const tabs=$('.detail-tabs');
  if(tabs && !$('a[href="#v186-technical-profile"]',tabs)){
    const a=document.createElement('a');a.href='#v186-technical-profile';a.textContent='技术参数与材料';tabs.appendChild(a);
  }
})();