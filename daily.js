// UI shared by today's dashboard, meal plan, journal and food atlas.
let planDay = '', atlasQuery = '', atlasState = '全部', chartMode = 'solid';
function offsetDate(date,n) {
  const d=new Date(date+'T12:00:00');
  d.setDate(d.getDate()+n);
  return localDate(d);
}
function weekOf(date) {
  const start=(new Date(date+'T12:00:00').getDay()+6)%7;
  return Array.from({length:7},(_,i)=>offsetDate(date,i-start));
}
function dateStrip(dates,selected,journal=false,marks=null) {
  return `<div class="date-strip">${dates.map((d,i)=>{
    const today=d===todayStr(), hit=journal?marks.has(d):curRec.mealPlans[d];
    return `<button ${journal?'data-date':'data-day'}="${d}" aria-label="${d}" aria-pressed="${d===selected}" ${journal&&d>todayStr()?'disabled':''}><span>${today?'今':'一二三四五六日'[i]}</span><b>${Number(d.slice(-2))}</b><i class="${hit?'marked':''}"></i></button>`;
  }).join('')}</div>`;
}
function foodNames(log) {
  return (log.foods||log.items?.map(v=>v.food)||[log.food]).filter(Boolean);
}
function foodKey(raw) {
  const name=String(raw).trim().replace(/^自制/,'').replace(/泥[罐袋]?$/,'');
  return ({'猪肝粉/猪肝':'猪肝','猪瘦肉':'猪肉','熟蛋黄':'蛋黄','猪肝粉或':'猪肝','猪肝粉':'猪肝','婴标猪肝粉':'猪肝','燕麦糊':'燕麦','高铁米粉':'强化铁米粉','成品小米糊':'小米糊'})[name]||name;
}
function atlasEntries(){
  const entries=[], byName=new Map();
  function add(f,name,id) {
    const key=foodKey(name);
    if(!key) return;
    const entry={...f,name,id,original:f,logs:[],key,aliases:new Set([name,key])};
    entries.push(entry);
    byName.set(key,entry);
    return entry;
  }
  for(const f of [...F.getFoodsForMonth(profile.month,profile.foodPrep),...curRec.customFoods]) {
    const names=f.isCustom||f.id==='f_liver'?[f.name]:f.name.split('/');
    if(names.length>1 && curRec.foodMeta[f.id]) add(f,f.name,f.id);
    names.forEach((name,i)=>add(f,name,names.length>1?f.id+'_'+i:f.id));
    if(f.id==='f_liver') byName.set('猪肝',entries.at(-1));
  }
  for(const [id,meta] of Object.entries(curRec.foodMeta||{})){
    if(id.startsWith('log_')&&meta.displayName&&!byName.has(foodKey(meta.displayName))) add({cat:'其他',fromLog:true},meta.displayName,id);
  }
  for(const log of curRec.logs.filter(l=>l.type==='solid').sort((a,b)=>b.ts-a.ts)){
    for(const food of foodNames(log)) {
      const key=foodKey(food);
      if(!key) continue;
      const entry=byName.get(key)||add({cat:'其他',fromLog:true},food,'log_'+encodeURIComponent(key));
      entry.aliases.add(food);
      if(entry.logs.at(-1)!==log) entry.logs.push(log);
    }
  }
  entries.forEach(f=>{
    f.days=new Set(f.logs.map(l=>l.date)).size;
    f.status=foodStatus[f.id]||0;
    f.reactions=f.logs.filter(l=>l.reaction==='有异常'||l.symptoms?.length);
    f.review=f.reactions.some(l=>!(curRec.foodMeta[f.id]?.reviewed||[]).includes(l.id));
  });
  return entries.sort((a,b)=>(b.logs[0]?.ts||0)-(a.logs[0]?.ts||0));
}
function atlasIcon(f){
  const pair=[['南瓜','🎃'],['胡萝卜','🥕'],['西兰花','🥦'],['番茄','🍅'],['牛油果','🥑'],['香蕉','🍌'],['苹果','🍎'],['梨','🍐'],['蓝莓','🫐'],['草莓','🍓'],['蛋','🥚'],['鸡肉','🍗'],['牛肉','🥩'],['鱼','🐟'],['虾','🦐'],['土豆','🥔'],['红薯','🍠'],['面','🍜'],['花生','🥜'],['牛奶','🥛']];
  return pair.find(([name])=>f.name.includes(name))?.[1]||({'主食谷物':'🍚','蔬菜':'🥬','水果':'🍊','肉蛋水产豆':'🍖'}[f.cat]||'🥣');
}
const atlasLabels=['未标记','观察中','已通过','过敏'];
function atlasDetail(f){
  const meta=curRec.foodMeta[f.id]||{}, id=esc(f.id);
  const guide=!f.fromLog&&F.getFoodGuide?.(f.original,profile.foodPrep);
  return `<section class="card atlas-info">
    <div class="row-between"><button class="text-link" data-atlas="">‹ 食材图鉴</button><span class="desc">${esc(f.cat)}</span></div>
    <div class="atlas-title"><span>${atlasIcon(f)}</span><div><h2>${esc(f.name)}</h2><small>${f.days?'吃过 '+f.days+' 天 · '+f.logs.length+' 餐':'还没有进食记录'}${f.allergen?' · 常见过敏原':''}</small></div></div>
    <div class="btn-row"><button class="secondary-btn" data-add-plan="${esc(f.name)}" ${f.status===3?'disabled':''}>加入今日计划</button><button class="primary-btn" data-log-food="${esc(f.name)}">记一餐</button></div>
    ${f.reactions.length?`<button class="reaction-link" data-journal="${f.reactions[0].date}">${ico('red',17)} ${f.reactions.length} 餐有异常 · ${esc(f.reactions[0].symptoms?.join('、')||'查看记录')} ›</button>`:''}
    <h3>排敏标记</h3><div class="state-switch">${atlasLabels.map((name,i)=>`<button data-state="${i}" data-id="${id}" aria-pressed="${i===f.status}">${name}</button>`).join('')}</div>
    <div class="desc">${f.review?'这餐的反应不代表对该食材过敏。确认通过前暂停智能选用。':'吃过自动统计，排敏由家长确认。'}</div>
    <div class="form-grid-2"><label class="field-lbl">观察开始日期<input type="date" class="mini-input food-date-in" data-fid="${id}" value="${esc(meta.startDate||'')}"></label>
    <label class="field-lbl">食材备注<input class="mini-input food-note-in" data-fid="${id}" placeholder="补充说明" maxlength="80" value="${esc(meta.note||'')}"></label></div>
    ${guide?`<details class="acc"><summary>做法与切法 <span>⌄</span></summary><div class="acc-body">${esc((profile.foodPrep==='commercial'?f.cTip:'')||f.tip||'')}<ol class="step-list">${guide.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${guide.cuts.map(s=>`<p>${esc(s)}</p>`).join('')}</div></details>`:''}
    ${f.isCustom?`<button class="ghost-btn del-custom-food" data-fid="${id}">删除自定义食材</button>`:''}
    </section><section class="card"><h2 class="section-title">进食时间线</h2>
    ${f.logs.length?`<div class="desc">首次 ${f.logs.at(-1).date} · 最近 ${f.logs[0].date} · 分量和反馈按整餐显示</div>`:'<p class="desc">实际记录后，这里会按日期显示。</p>'}
    ${f.logs.map(log=>`<button class="story" data-journal="${esc(log.date)}"><time>${shortDate(log.date)}<small>${log.backfill?'补记':fmtTime(log.ts)}</small></time><span>${esc(logLabel(log))}</span>›</button>`).join('')}</section>`;
}
function renderAtlas(){
  const list=atlasEntries(), focus=list.find(f=>f.id===expandedFoodId);
  if(focus) return atlasDetail(focus);
  const filters=['全部','吃过','未记录','观察中','已通过','过敏','有异常'];
  return `<section class="card atlas"><div class="row-between"><h2 class="section-title">食材图鉴</h2><button class="text-link" id="openCustomFoodBtn">＋ 添加食材</button></div>
    <div class="atlas-stats">${[['吃过',list.filter(f=>f.days).length],['观察中',list.filter(f=>f.status===1).length],['过敏',list.filter(f=>f.status===3).length]].map(([name,n])=>`<button data-filter="${name}"><strong>${n}</strong>${name}</button>`).join('')}</div>
    <input id="atlasSearch" class="mini-input" type="search" placeholder="按食材或菜名查找" aria-label="搜索食材" value="${esc(atlasQuery)}">
    <div class="atlas-cats">${['全部',...F.FOOD_CATS,'其他'].map(c=>`<button data-fcat="${c}" aria-pressed="${c===foodCatFilter}">${({'主食谷物':'主食','肉蛋水产豆':'肉蛋豆'})[c]||c}</button>`).join('')}</div>
    <div class="row-between"><small id="atlasCount"></small><select id="atlasFilter" aria-label="记录和排敏状态">${filters.map(s=>`<option ${s===atlasState?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="atlas-grid">${list.map(f=>`<button data-atlas="${esc(f.id)}" data-name="${esc([...f.aliases].join(' '))}" data-cat="${esc(f.cat)}" data-tried="${f.days?'吃过':'未记录'}" data-flag="${atlasLabels[f.status]}" data-reaction-flag="${f.reactions.length?'有异常':''}">
      <span>${atlasIcon(f)}</span><b>${esc(f.name)}</b><small>${f.days?f.days+' 天 · '+f.logs.length+' 餐':'未记录'}</small>
      ${f.review&&f.status!==3?'<em class="pending">有异常</em>':f.status?`<em>${atlasLabels[f.status]}</em>`:''}</button>`).join('')}</div>
    <p class="desc">只统计已保存的辅食记录。组合菜保留原名，不推断其中的食材。</p>
    <details class="acc"><summary>管理标记 <span>⌄</span></summary><div class="acc-body"><button id="resetFoods" class="ghost-btn">清空排敏标记与食材备注</button></div></details>
  </section>`;
}

function goAtlas(id=''){
  closeSheet(); currentView='feed';feedTab='foods';expandedFoodId=id;
  if(!id){atlasState='全部';foodCatFilter='全部';atlasQuery='';}
  render();window.scrollTo(0,0);
}
function flaggedFoods(){
  const keys=new Set();
  for(const [id,meta] of Object.entries(curRec.foodMeta||{})){
    if(+meta.status!==3)continue;
    const name=meta.displayName||[...F.FOODS,...curRec.customFoods].find(f=>f.id===id)?.name;
    if(name){keys.add(foodKey(name));name.split('/').forEach(n=>keys.add(foodKey(n)));}
  }
  return keys;
}
function plannedDay(date,home=false){
  const custom=curRec.mealPlans[date], text=custom||mealForDate(date).suggestion;
  const flagged=flaggedFoods();
  const pending=new Set(atlasEntries().filter(f=>f.review&&f.status!==3).map(f=>f.key));
  const alerts=text.split('\n').flatMap(s=>splitLine(s).items).map(item=>parts(item)[0]).filter(name=>flagged.has(foodKey(name)));
  const check=text.split('\n').flatMap(s=>splitLine(s).items).map(item=>parts(item)[0]).filter(name=>pending.has(foodKey(name)));
  const logs=curRec.logs.filter(l=>l.date===date&&l.type==='solid').sort((a,b)=>b.ts-a.ts);
  const today=date===todayStr(), future=date>todayStr();
  return `<section class="card day-menu">
    <div class="row-between"><h2 class="section-title">${home?'今天吃什么':today?'今天的计划':shortDate(date)+' 的计划'}</h2>
    ${home?'<button id="openWeek" class="text-link">一周食谱 ›</button>':`<span class="desc">${custom?'自定义':'月龄参考'}</span>`}</div>
    ${alerts.length?`<div class="alert-err">已标记过敏 · ${esc(alerts.join('、'))}，请核对计划</div>`:''}
    ${check.length?`<button class="reaction-link" data-atlas="${esc(atlasEntries().find(f=>f.key===foodKey(check[0])).id)}">${ico('red',16)} ${esc(check[0])} · 曾同餐有异常，查看 ›</button>`:''}
    ${text?`<div class="daily-dishes" data-plan-row="${date}">${menuSummary(text,date,false)}</div>`:'<p class="desc">还没安排食谱，可直接选食材。</p>'}
    <div class="meal-cta"><button class="secondary-btn" data-plan-row="${date}">${text?'改计划':'选食材'}</button>
    ${future?'<button class="secondary-btn" data-atlas="">看食材图鉴</button>':`<button class="primary-btn" data-record="${date}">${ico('solid',18)} ${today?(logs.length?'再记一餐':'记录这餐'):'补记辅食'}</button>`}</div>
    ${logs.length?`<button class="meal-saved" data-journal="${date}"><b>已记 ${logs.length} 餐</b><span>${esc(solidLabel(logs[0]))}</span>›</button>`:''}
  </section>`;
}
function planView(plan,month,prepLabel){
  const dates=weekDates(mealWeek);
  const date=dates.includes(planDay)?planDay:dates.includes(todayStr())?todayStr():dates[0];
  const week=month===6?Array.from('一二三四五六日',d=>['周'+d,'待安排']):plan.week;
  return `<section class="card plan-strip">
    <div class="row-between"><h2 class="section-title">一周食谱</h2><button class="text-link" data-atlas="">食材图鉴 ›</button></div>
    <div class="row-between plan-nav"><button class="text-link" data-week="-1">‹ 上周</button><button class="text-link" data-week="0">${shortDate(dates[0])} – ${shortDate(dates[6])} · ${mealWeek?'回今天':'本周'}</button><button class="text-link" data-week="1">下周 ›</button></div>
    ${dateStrip(dates,date)}
    <div class="row-between"><small class="desc">● 已自定义</small><button class="smart-btn" id="smartWeek">${ico('bolt',16)} 智能排一周</button></div>
    </section>
    ${plannedDay(date)}
    <details class="card overview"><summary>查看整周菜单 <span>⌄</span></summary>${renderWeek({...plan,week},month,dates)}</details>`;
}
function milkInterval(ts){
  const min=Math.max(0,Math.floor((Date.now()-ts)/60000));
  if(!min)return '刚刚喂过';
  if(min>=1440)return '已过 '+Math.floor(min/1440)+' 天';
  return '已过 '+(min>=60?Math.floor(min/60)+'小时':'')+(min%60?min%60+'分':'');
}
function homeRecords(tiles,allMilk,milkMl,feedCnt,activeTimers,awakeTxt,hasSleep) {
  const latest=allMilk.find(l=>!l.backfill&&l.ts<=Date.now()), day=todayStr();
  const last=latest&&!latest.backfill?(latest.date===day?'':shortDate(latest.date)+' ')+fmtTime(latest.ts):'';
  const duration=last?milkInterval(latest.ts):'';
  const shortcuts=tiles.slice(1);
  const keys=curRec.pinned||['solid','diaper','sleep','vitamin'];
  const pinned=shortcuts.filter(t=>keys.includes(t[0]));
  const other=shortcuts.filter(t=>!keys.includes(t[0]));
  const tile=([key,label,value,sheet,mode])=>`<button class="record-tile open-sh kpi-${key}" data-sh="${sheet}" data-mode="${mode||''}"><span>${ico(key,17)} ${label}</span><strong>${esc(value)}</strong>${key==='sleep'&&hasSleep?`<small>${esc(awakeTxt)}</small>`:''}</button>`;
  return `<section class="card home-dash">
    <div class="row-between"><h2 class="section-title">今日记录</h2><button class="text-link diary-open open-sh" data-sh="timeline">${ico('calendar',16)} ${shortDate(day)} · 记录日历 ›</button></div>
    ${milkPanel(latest,last,duration,milkMl,feedCnt)}
    ${activeTimers}
    <div class="pinned">${pinned.map(tile).join('')}</div>
    <div class="row-between dash-links"><button class="text-link trend-link" id="openTrends">${ico("who",16)} 喂养趋势</button><button class="text-link" data-atlas="">${profile.month>=6?'食材图鉴 ›':'喂养安排 ›'}</button>
    <button class="text-link" id="editPins">更多记录 ›</button></div>
    <div id="extraRecords" class="hidden"><div class="pinned">${other.map(tile).join('')}</div><div class="desc">常用入口 · 最多选 4 项</div>
    <div class="wrap-row">${shortcuts.map(([k,name])=>`<button class="pill-mini ${keys.includes(k)?'active':''}" data-pin="${k}">${name}</button>`).join('')}</div></div>
    </section>`;
}
let trendDays=7;
function solidCounts(rows){
  const totals={g:0,ml:0};
  for(const l of rows)for(const x of l.items?.length?l.items:[l]){
    const u=String(x.unit||'').toLowerCase(),v=Number(x.amount);
    if(v>0&&Number.isFinite(v)){
      if(['g','克'].includes(u))totals.g+=v;
      if(['ml','毫升'].includes(u))totals.ml+=v;
    }
  }
  return Object.fromEntries(Object.entries(totals).map(([k,v])=>[k,+v.toFixed(2)]));
}
function solidTotal(rows){
  const {g,ml}=solidCounts(rows);
  return [g&&g+' g',ml&&ml+' ml'].filter(Boolean).join('\n')||rows.length+' 次';
}
function chartWeek(date) {
  const metrics={milk:['瓶喂','ml'],feeds:['喂奶','次'],solid:['辅食','餐'],g:['辅食 g','g'],ml:['辅食 ml','ml'],sleep:['睡眠','分'],diaper:['尿布','次'],vitamin:['AD/D3','天']};
  const dates=Array.from({length:trendDays},(_,i)=>offsetDate(date,i+1-trendDays));
  const [label,unit]=metrics[chartMode];
  const byDay=new Map(dates.map(d=>[d,[]]));
  for(const l of curRec.logs)byDay.get(l.date)?.push(l);
  const values=dates.map(d=>{
    if(chartMode==='vitamin')return supplementOn(d)?1:0;
    const type=chartMode==='feeds'?'milk':['ml','g'].includes(chartMode)?'solid':chartMode;
    const rows=byDay.get(d).filter(l=>l.type===type);
    if(['ml','g'].includes(chartMode))return solidCounts(rows)[chartMode];
    if(chartMode==='milk'||chartMode==='sleep')return rows.reduce((a,l)=>a+(Number(chartMode==='milk'?l.ml:l.durMin)||0),0);
    return rows.length;
  });
  const max=Math.max(...values,1),total=+values.reduce((a,b)=>a+b,0).toFixed(2),n=values.filter(Boolean).length;
  const format=v=>chartMode==='sleep'?fmtDurMin(v):v+' '+unit;
  return `<div class="chart-panel">
    <div class="row-between"><small>${shortDate(dates[0])} – ${shortDate(date)}</small><div class="state-switch periods">${[7,30].map(k=>`<button data-period="${k}" aria-pressed="${trendDays===k}">${k} 天</button>`).join('')}</div></div>
    <div class="trend-modes">${Object.entries(metrics).map(([id,[name]])=>`<button data-chart="${id}" aria-pressed="${id===chartMode}">${name}</button>`).join('')}</div>
    <div class="trend-total"><strong>${n?format(total):'暂无记录'}</strong><small>${n?'记录 '+n+' 天'+(chartMode==='vitamin'?'':' · 日均 '+format(+(total/n).toFixed(chartMode==='sleep'?0:1))):''}</small></div>
    <div class="bars ${trendDays===30?'dense':''}">${dates.map((d,i)=>`<button data-hist="${d}" aria-label="${d} ${label} ${values[i]?format(values[i]):'未记'}"><b>${values[i]||'–'}</b><i style="height:${values[i]?Math.max(3,Math.round(values[i]/max*64)):2}px"></i><small>${trendDays===7||[0,7,14,21,29].includes(i)?Number(d.slice(-2))+'日':''}</small></button>`).join('')}</div>
    <small>点柱查看当天记录${chartMode!=='vitamin'?' · 仅按有记录的天数平均':''}</small></div>`;
}
function bindLinked(main){
  const on=(sel,fn)=>main.querySelectorAll(sel).forEach(b=>b.onclick=()=>fn(b));
  on('#openTrends',()=>{chartMode=profile.milkMode==='breast'?'feeds':'milk';openSheet('timeline',{layout:'trend'});});
  on('#smartWeek',()=>openSheet('smart',{dates:weekDates(mealWeek),seed:0,count:1}));
  on('#dashPrefs',()=>openSheet('dashboard'));
  on('[data-journal]',b=>openSheet('timeline',{date:b.dataset.journal}));
  on('[data-record]',b=>openSheet('timeline',{mode:'solid',date:b.dataset.record,quick:true}));
  on('[data-day]',b=>{planDay=b.dataset.day;render();});
  on('[data-atlas]',b=>{
    if(profile.month<6){currentView='feed';feedTab='plan';render();window.scrollTo(0,0);return;}
    if(currentView==='feed'&&feedTab==='foods'){expandedFoodId=b.dataset.atlas;render();window.scrollTo(0,0);}
    else goAtlas(b.dataset.atlas);
  });
  on('#editPins',b=>{const hidden=main.querySelector('#extraRecords').classList.toggle('hidden');b.textContent=hidden?'更多记录 ›':'收起';});
  on('[data-pin]',b=>{
    const pinned=[...main.querySelectorAll('[data-pin].active')].map(v=>v.dataset.pin), key=b.dataset.pin;
    if(!pinned.includes(key)&&pinned.length>=4)return showToast('先取消一项，再选择新入口');
    curRec.pinned=pinned.includes(key)?pinned.filter(k=>k!==key):[...pinned,key];
    saveAll();render();main.querySelector('#editPins').click();
  });
  on('[data-add-plan]',b=>openMealEditor(todayStr(),b.dataset.addPlan));
  on('[data-log-food]',b=>{
    openSheet('timeline',{mode:'solid'});
    const form=document.getElementById('diaryForm');
    const btn=[...form.querySelectorAll('[data-food]')].find(opt=>opt.dataset.food===b.dataset.logFood);
    if(btn)btn.click();else{form.querySelector('details').open=true;form.elements.food.value=b.dataset.logFood;form.elements.food.oninput();}
  });
  on('[data-state]',b=>{const id=b.dataset.id;
    const f=atlasEntries().find(x=>x.id===id);
    if(+b.dataset.state===2&&f?.review){
      if(!confirm('有进食异常记录，确认将此食材标为已通过并允许智能排餐？'))return;
      curRec.foodMeta[id]={...curRec.foodMeta[id],reviewed:f.reactions.map(l=>l.id)};
    }
    curRec.foodMeta[id]={...curRec.foodMeta[id],displayName:main.querySelector('.atlas-title h2').textContent};setFoodStatus(id,+b.dataset.state);render();});
  const search=main.querySelector('#atlasSearch');
  if(!search)return;
  const filter=main.querySelector('#atlasFilter');
  function update(){
    let n=0;
    main.querySelectorAll('.atlas-grid button').forEach(b=>{
      const d=b.dataset;
      b.hidden=!(foodCatFilter==='全部'||foodCatFilter===d.cat)||!(atlasState==='全部'||[d.tried,d.flag,d.reactionFlag].includes(atlasState))||!d.name.includes(atlasQuery.trim());
      if(!b.hidden)n++;
    });
    main.querySelector('#atlasCount').textContent=n?'共 '+n+' 项':'没有匹配项';
  }
  search.oninput=()=>{atlasQuery=search.value;update();};
  filter.onchange=()=>{atlasState=filter.value;update();};
  on('[data-fcat]',b=>{foodCatFilter=b.dataset.fcat;render();});
  on('[data-filter]',b=>{atlasState=b.dataset.filter;foodCatFilter='全部';atlasQuery='';render();});
  update();
}

// Care and growth overview cards share the same records as their detail views.
function recentMeasurements(){
  return [...curRec.growth].reverse().sort((a,b)=>Number(b.month)-Number(a.month)||String(b.date||'').localeCompare(String(a.date||'')));
}
function growthOverview(){
  const latest=recentMeasurements()[0];
  const key=M.checkpointForMonth(profile.month), cp=M.CHECKPOINTS[key];
  const checked=getCheckedSet(key);
  const count=cp.items.filter(item=>checked.has(item.id)).length;
  const shots=G.VACCINES.filter(v=>curRec.vaccines.includes(v.id)).length;
  const visit=curRec.nextVisit;
  return `<section class="card growth-stats">
    <div class="row-between"><h2 class="section-title">最近体检</h2><button class="open-sh text-link" data-sh="growth_add">＋ 记体检</button></div>
    <div class="measure-grid">${[['weight','体重','kg'],['height','身长','cm'],['head','头围','cm']].map(([k,label,unit])=>`<button data-metric="${k}"><span>${label} ›</span><strong>${esc(latest?.[k]||'—')} <small>${unit}</small></strong></button>`).join('')}</div>
    <div class="row-between"><span class="desc">${latest?esc(latest.date||'')+' · '+esc(latest.month)+' 月龄':'记录测量值后查看变化'}</span><button class="text-link" data-grow="who">生长曲线 ›</button></div>
    </section>
    <div class="grow-links">
      <button data-grow="check">${ico('food_track',22)}<strong>发育自查</strong><span>${esc(cp.label)}龄 · 已勾 ${count}/${cp.items.length}</span><i><i style="width:${100*count/cp.items.length}%"></i></i></button>
      <button data-grow="vax">${ico('vax',22)}<strong>疫苗记录</strong><span>已记录 ${shots} 项</span><small>${visit?'预约 '+esc(visit.date):'填写预约 ›'}</small></button>
    </div>`;
}
function appointmentCard(){
  const visit=curRec.nextVisit;
  return `<section class="card visit-card">
    <div class="row-between"><h2 class="section-title">接种预约</h2><small>个人备忘</small></div>
    ${visit?`<strong>${esc(visit.date)} ${esc(visit.time||'')}</strong><span>${esc(visit.note||'')}</span>`:''}
    <details class="acc"><summary>${visit?'修改预约':'＋ 填写下次预约'}<span>⌄</span></summary><form class="acc-body" id="visitForm">
      <div class="form-grid-2"><label class="field-lbl">日期<input type="date" name="date" class="mini-input" required value="${esc(visit?.date||'')}"></label><label class="field-lbl">时间（选填）<input type="time" name="time" class="mini-input" value="${esc(visit?.time||'')}"></label></div>
      <input name="note" class="mini-input" maxlength="80" aria-label="预约备注" placeholder="疫苗名称、门诊等（选填）" value="${esc(visit?.note||'')}">
      <p class="desc">只在本机保存，不会向门诊提交预约。</p><button class="primary-btn">保存备忘</button>
      ${visit?'<button type="button" id="removeVisit" class="ghost-btn">移除备忘</button>':''}
    </form></details>
  </section>`;
}
function careActions(){
  const last=[...curRec.feverLogs].sort((a,b)=>b.ts-a.ts)[0];
  return `<div class="care-shortcuts">
    <button data-health="fever">${ico('fever',22)}<b>体温记录</b><span>${last?esc(last.temp)+' ℃ · '+shortDate(localDate(new Date(last.ts))):'查看趋势'}</span></button>
    <button data-health="care">${ico('empty_log',22)}<b>常见病</b><span>查护理方法</span></button>
    <button class="open-sh" data-sh="sos">${ico('sos',22)}<b>哭闹安抚</b><span>按表现查找</span></button>
  </div>`;
}
function bindCareGrowth(main){
  main.dataset.screen=currentView;
  const jump=(tab)=>{render();window.scrollTo(0,0);};
  main.querySelectorAll('[data-health]').forEach(b=>b.onclick=()=>{healthTab=b.dataset.health;careSub='breath';jump();});
  main.querySelectorAll('[data-grow],[data-metric]').forEach(b=>b.onclick=()=>{
    guideMonth=null;
    growTab=b.dataset.grow||'who';
    if(b.dataset.metric)whoMetric=b.dataset.metric;
    if(growTab==='check')manualCheckKey=null;
    if(growTab==='vax')vaxFilter='recent';
    if(growTab==='psych')psychSub='focus';
    jump();
  });
  const month=main.querySelector('#readMonth');
  if(month)month.onchange=()=>{guideMonth=+month.value===profile.month?null:+month.value;jump();};
  const visit=main.querySelector('#visitForm');
  if(visit)visit.onsubmit=e=>{e.preventDefault();curRec.nextVisit=Object.fromEntries(new FormData(visit));saveAll();render();showToast('已保存预约备忘');};
  const clear=main.querySelector('#removeVisit');
  if(clear)clear.onclick=()=>{delete curRec.nextVisit;saveAll();render();};
  const filters=main.querySelectorAll('[data-urgent]');
  filters.forEach(b=>b.onclick=()=>{
    filters.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    main.querySelectorAll('[data-signal]').forEach(card=>card.hidden=b.dataset.urgent!=='all'&&card.dataset.signal!==b.dataset.urgent);
  });
  const search=main.querySelector('#careSearch');
  if(search)search.oninput=()=>{
    const q=search.value.trim();
    let hits=0;
    main.querySelectorAll('.symptom-list details').forEach(card=>{card.hidden=q?!card.textContent.toLowerCase().includes(q.toLowerCase().replace('幼儿急诊','幼儿急疹')):card.dataset.group!==careSub;if(!card.hidden)hits++;});
    main.querySelector('#noCareHits').hidden=hits>0;
  };
}

function routineSymbol(s){
  if(/滴剂|维生素|补充|AD|D3/.test(s))return 'vitamin';
  if(/辅食|餐|饭|粥|水果|主食|米糊|生熟|食物|过敏|致敏/.test(s))return 'solid';
  if(/奶|乳/.test(s))return 'milk';
  if(/睡|夜|醒/.test(s))return 'sleep';
  return 'baby';
}
function routineView(plan,m){
  return `<section class="card"><div class="row-between"><h2 class="section-title">参考作息</h2><button class="text-link open-sh" data-sh="timeline">${ico('calendar',16)} 记录日历 ›</button></div>
  <div class="rhythm">${plan.schedule.map(([k,v])=>{
    const kind=routineSymbol(v+k), cut=v.search(/[（(，：]/);
    return `<div class="moment"><b>${esc(k)}</b><i class="symbol ${kind}">${ico(kind,19)}</i><div><strong>${showAmounts(cut>0?v.slice(0,cut):v)}</strong>${cut>0?`<p class="desc">${showAmounts(v.slice(cut).replace(/^（([^）]+)）$/,'$1').replace(/^[，：+ ]+/,''))}</p>`:''}</div></div>`;
  }).join('')}</div></section>`;
}
function reminderView(rules,m){
  return [['重点留意',['err','warn']],['日常喂养',['info','ok']]].map(([title,tags])=>{
    const list=rules.filter(r=>tags.includes(r.tag));
    return list.length?`<section class="card"><h2 class="section-title">${title}</h2><div class="chip-list">${list.map(r=>{
      const kind=r.tag==='err'?'red':r.tag==='warn'?'bolt':routineSymbol(r.title);
      return `<details class="acc cue"><summary><i class="symbol ${kind}">${ico(kind,19)}</i><span>${esc(r.title)}</span><span class="chev">▾</span></summary><div class="acc-body body-text">${esc(r.text)}</div></details>`;
    }).join('')}</div></section>`:'';
  }).join('');
}

function careArt(n,label){
  return `<span class="care-art" role="img" aria-label="${esc(label)}示意图" style="background-position:${n%4*100/3}% ${Math.floor(n/4)*100/3}%"></span>`;
}
function illnessRow(c,group){
  const n=group==='breath'?M.FEVER_COLD_CARDS.indexOf(c):8+M.SKIN_GI_CARDS.indexOf(c);
  const label=n===5?'手足口病手掌':c.title;
  const art=c.diagramKey?renderComicThumb(c.diagramKey,c.title):careArt(n,label);
  const ref=n===1?'oral-thrush-mouth-thrush':n===2?'roseola':'';
  const title=c.title.split('（');
  return `<details class="acc" data-group="${group}" data-illness="${esc(c.title)}" ${group===careSub?'':'hidden'}>
    <summary><span class="care-thumb">${art}</span><span>${esc(title[0])}${title[1]?`<small>${esc(title[1].replace('）',''))}</small>`:''}</span><span class="chev">▾</span></summary>
    <div class="acc-body care-detail">
    <p class="body-text alert-warn"><strong>何时就医</strong>${esc(c.doc)}</p>
    ${c.diagramKey?renderComic(c.diagramKey,c.title):`<figure>${art}<figcaption>${n===5?'手足口病手掌示意':'科普示意图'} · 不能用于诊断${ref?` · <a href="https://www.nhs.uk/conditions/${ref}/" target="_blank" rel="noopener noreferrer">NHS 图文</a>`:''}</figcaption></figure>`}
    <p class="body-text"><strong>常见症状</strong>${esc(c.sym)}</p>
    <p class="body-text"><strong>怎么护理</strong>${esc(c.care)}</p>
    <p class="body-text alert-err"><strong>避免这些做法</strong>${esc(c.avoid)}</p></div></details>`;
}
function careBrowser(breath,skin,kit,bans){
  const tabs=[['breath','发热感染','fever'],['skin','皮肤肠胃','baby'],['med','家庭药箱','vitamin']];
  return `<div class="care-cats">${tabs.map(([k,v,i])=>`<button class="csub-btn ${careSub===k?'active':''}" data-cs="${k}">${ico(i,21)}${v}</button>`).join('')}</div>`+
    (careSub==='med'?`<div class="chip-list"><h3 class="section-title">${ico('red')} 用药禁忌</h3>${bans.map(b=>`<p class="body-text alert-err">${esc(b.text)}</p>`).join('')}
    <h3 class="section-title kit-title">${careArt(15,'家庭药箱')}常备药品与用品</h3>${kit.map(x=>`<details class="acc"><summary>${esc(x.name)}<span class="chev">▾</span></summary><div class="acc-body body-text">${esc(x.note)}</div></details>`).join('')}</div>`
    :`<input id="careSearch" type="search" class="mini-input" placeholder="跨分类搜症状，如白斑、出疹" aria-label="搜索常见病"><p id="noCareHits" class="desc" hidden>当前月龄暂无匹配，试试其他关键词。</p><div class="chip-list symptom-list">${breath.map(c=>illnessRow(c,'breath')).join('')}${skin.map(c=>illnessRow(c,'skin')).join('')}</div>`);
}

function cryChoice(s){
  const [icon,text]=({
    hungry:['milk','距上次喂奶较久'],gas:['baby','脸红蹬腿、肚子紧'],evening:['sleep','傍晚定时哭闹'],
    putdown:['sleep','放床就醒'],tired:['sleep','揉眼哈欠、怕吵'],teeth:['baby','流口水、啃手抓耳'],
    sep:['sos','分开或认生时哭'],skill:['who','夜里翻爬扶站卡住'],sleepreg:['sleep','突然拒睡或夜醒'],
    sayno:['psych','总说不、想自己来'],hit:['bolt','打人咬人、抢玩具'],tantrum:['bolt','打滚或失控大哭'],
    fear:['sleep','害怕或噩梦惊醒'],potty:['diaper','抗拒马桶、憋便'],school:['baby','放学后情绪爆发']
  })[s.id]||['baby',s.label];
  return `<span class="cry-label">${ico(icon,20)}${esc(text)}</span>`;
}

function milkPanel(latest,last,duration,ml,feeds){
  const breast=profile.milkMode==='breast',pref=curRec.dashPrefs||{};
  const target=breast?0:pref.goal;
  const timed=curRec.logs.filter(l=>l.type==='milk'&&!l.backfill&&l.ts<=Date.now()&&l.date>=todayStr(-7)).sort((a,b)=>b.ts-a.ts).slice(0,10);
  const gaps=timed.slice(1).map((l,i)=>timed[i].date===l.date?Math.round((timed[i].ts-l.ts)/60000):0).filter(v=>v>0).sort((a,b)=>a-b);
  const gap=pref.interval||(gaps.length>=3?gaps[Math.floor(gaps.length/2)]:0);
  const next=gap&&latest?latest.ts+gap*60000:0;
  const nextLabel=next&&next>=Date.now()&&!curRec.activeFeed?(localDate(new Date(next))>todayStr()?'明天 ':'')+fmtTime(next):'';
  const prev=curRec.logs.filter(l=>l.type==='milk'&&l.date===todayStr(-1));
  const yesterday=breast?prev.length:prev.reduce((a,l)=>a+Number(l.ml||0),0);
  const value=breast?feeds:ml,unit=breast?'次':'ml',base=target||yesterday;
  return `<div class="milk-focus dash-milk">
    <div class="row-between"><div><span>${breast?'今日喂奶':'今日瓶喂 · 共喂 '+feeds+' 次'}</span>
    <strong>${value} ${unit}${target?`<small> / ${target} ml</small>`:''}</strong></div>
    <button class="open-sh" data-sh="milk">${ico('milk',20)} 记喂奶</button></div>
    ${base?`<div class="meter"><i style="width:${Math.min(100,value/base*100)}%"></i></div>`:''}
    <div class="row-between"><small>${last?`上次 ${last} · <span id="milkElapsed">${duration}</span>`:'还没有喂奶时间'}</small>
    <button id="dashPrefs" aria-label="喂奶目标和间隔设置">${target?'调整目标':yesterday?'对比昨天 '+yesterday+' '+unit:breast?'设置间隔':'设置目标'} ›</button></div>
    ${nextLabel?`<div class="next-hint" data-next="${next}">${ico('calendar',15)} 下次参考 ${nextLabel}<small>${pref.interval?'自定间隔':'按近期记录估算'}</small></div>`:''}
  </div>`;
}
function dashboardSettings(){
  const pref=curRec.dashPrefs||{};
  return `<div class="row-between"><h2 class="section-title">喂奶显示</h2><button class="sh-close ghost-btn">取消</button></div>
    <form id="dashForm" class="chip-list">
    ${profile.milkMode==='breast'?'':`<label class="field-lbl">每日瓶喂目标 · ml<input type="number" min="1" max="9999" name="goal" class="mini-input" value="${pref.goal||''}" placeholder="留空与昨天比较"></label>`}
    <label class="field-lbl">下次喂奶间隔 · 分钟<input type="number" min="1" max="1440" name="interval" class="mini-input" value="${pref.interval||''}" placeholder="留空按近期 3 个以上同日间隔估算"></label>
    <p class="desc">仅作个人时间参考，不会发送通知。亲喂只计次数。</p>
    <button class="primary-btn">保存设置</button></form>`;
}
function bindDashboard(sheet){
  sheet.querySelector('#dashForm').onsubmit=e=>{
    e.preventDefault();
    const f=e.target.elements;
    curRec.dashPrefs={goal:Number(f.goal?.value||0),interval:Number(f.interval.value)};
    saveAll();if(!window.storageFailed){closeSheet();render();}
  };
}

function smartFoods(){
  const list=atlasEntries(),blocked=flaggedFoods();
  for(const f of list)if(f.status===1||f.status===3||f.review)blocked.add(f.key);
  for(const [id,meta] of Object.entries(curRec.foodMeta)){
    if(Number(meta.status)!==1)continue;
    const name=meta.displayName||F.FOODS.find(f=>f.id===id)?.name;
    name?.split('/').forEach(n=>blocked.add(foodKey(n)));
  }
  // Keep related variants out of automatic suggestions when a related ingredient is flagged.
  const families=[/蛋黄|蛋白|全蛋|鸡蛋/,/牛奶|酸奶|芝士|奶酪|乳制品/,/小麦|面片|挂面|碎碎面|面粉/,/花生/,/虾/,/鱼/,/豆腐|黄豆|大豆/,/猪肝/];
  const avoid=families.filter(re=>[...blocked].some(key=>re.test(key)));
  const eligible=list.filter(f=>!f.fromLog&&!f.isCustom&&!f.name.includes('/')&&!blocked.has(f.key)&&!avoid.some(re=>re.test(f.key))&&F.FOOD_CATS.includes(f.cat));
  return eligible.filter((f,i)=>eligible.findIndex(x=>x.key===f.key)===i);
}
function smartPreview(payload){
  const {dates,count,seed}=payload,foods=smartFoods();
  const selected=payload.selected??foods.filter(f=>f.status===2||f.days).map(f=>f.id);
  payload.selected=selected;
  const pool=foods.filter(f=>selected.includes(f.id));
  const groups=[0,3,1,2].map(i=>pool.filter(f=>f.cat===F.FOOD_CATS[i]));
  const lines=dates.map((date,i)=>Array.from({length:count},(_,j)=>{
    const n=i*count+j+seed;
    const shift=groups[0].length>1?Math.floor(n/groups[0].length):0;
    const picks=groups.slice(0,2).map((group,k)=>group[(n+k*shift)%group.length]);
    const both=groups[2].length&&groups[3].length;
    const produce=both?(n%3===2?groups[3]:groups[2]):groups[2].concat(groups[3]);
    const index=both?(n%3===2?Math.floor(n/3):n-Math.floor(n/3)):n;
    picks.push(produce[index%produce.length]);
    return picks.filter(Boolean).map(f=>f.name).join(' + ');
  }).join('\n'));
  payload.lines=lines;
  const existing=dates.filter(d=>curRec.mealPlans[d]).length;
  return `<div class="row-between"><h2 class="section-title">${shortDate(dates[0])} – ${shortDate(dates[6])}</h2><button class="ghost-btn sh-close">取消</button></div>
    <div class="row-between"><strong>智能排餐</strong><div class="state-switch portions-select">${[1,2,3].map(k=>`<button data-courses="${k}" aria-pressed="${k===count}">${k} 餐</button>`).join('')}</div></div>
    <details class="acc smart-choices" ${!selected.length||payload.expand?'open':''}><summary>${profile.month} 月龄 · 已选 ${pool.length} 种食材 <span>调整 ⌄</span></summary>
    <div class="acc-body"><p class="desc">默认选吃过或已通过的食材。可补选熟悉的食材，仅本次使用。</p>
    ${F.FOOD_CATS.map(cat=>foods.filter(f=>f.cat===cat)).filter(arr=>arr.length).map(arr=>`<div class="wrap-row">${arr.map(f=>`<button class="pill-mini ${selected.includes(f.id)?'active':''}" data-smart-id="${esc(f.id)}" aria-pressed="${selected.includes(f.id)}">${atlasIcon(f)} ${esc(f.name)}</button>`).join('')}</div>`).join('')}
    </div></details>
    <p class="desc">已筛除观察中、过敏及待确认项，请核对配料。</p>
    ${pool.length?`<div class="row-between"><b>一周预览</b>${groups.some(g=>g.length>1)||groups[2].length&&groups[3].length?'<button class="text-link" id="reshuffle">换一组 ↻</button>':'<button class="text-link" id="moreOptions">增加食材 ›</button>'}</div>
      <div class="draft-list">${lines.map((line,i)=>`<div><b>周${'一二三四五六日'[i]}</b><span>${esc(line)}</span></div>`).join('')}</div>
      <button class="primary-btn" id="applyWeek">${existing?'替换这周计划 · 已编辑 '+existing+' 天':'应用到这 7 天'}</button>`:'<p class="desc">请先选择食材，或到图鉴核对排敏标记。</p>'}
    <button id="checkAtlas" class="text-link">查看食材图鉴 ›</button>`;
}
function bindSmart(sheet,payload){
  const {dates,selected,lines}=payload;
  sheet.querySelectorAll('[data-courses]').forEach(b=>b.onclick=()=>openSheet('smart',{...payload,count:+b.dataset.courses,expand:false}));
  sheet.querySelectorAll('[data-smart-id]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.smartId,top=sheet.scrollTop;
    openSheet('smart',{...payload,selected:selected.includes(id)?selected.filter(x=>x!==id):[...selected,id],expand:true});
    sheet.scrollTop=top;
  });
  sheet.querySelector('#checkAtlas').onclick=()=>goAtlas();
  const apply=sheet.querySelector('#applyWeek');
  if(!apply)return;
  sheet.querySelector('#reshuffle')?.addEventListener('click',()=>openSheet('smart',{...payload,seed:payload.seed+1,expand:false}));
  sheet.querySelector('#moreOptions')?.addEventListener('click',()=>{sheet.querySelector('.smart-choices').open=true;sheet.scrollTop=0;});
  apply.onclick=()=>{
    if(dates.some(d=>curRec.mealPlans[d])&&!confirm('替换所选周的七天食谱并清除原计划分量？实际记录不变。'))return;
    const plans=curRec.mealPlans,weights=curRec.mealWeights;
    curRec.mealPlans={...plans};curRec.mealWeights={...weights};
    dates.forEach((d,i)=>{curRec.mealPlans[d]=lines[i];delete curRec.mealWeights[d];});
    saveAll();
    if(window.storageFailed){curRec.mealPlans=plans;curRec.mealWeights=weights;return;}
    closeSheet();render();showToast('已更新一周食谱');
  };
}
