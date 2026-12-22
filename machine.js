'use strict';

// 農機具の一覧と、整備の記録。畑の記録とは別に、この端末の中だけに置く。
let machines=[], machineLogs=[], machineSnapshot=null, machineBroken=false;
const machineKey=()=>storageKey+'machines.'+mode;
// meter は、機械に付いているメーターの単位。無い機械では、メーターの欄を出さない。
const machineKinds={
  tractor:{pic:'assets/tractor.svg',name:'トラクター',meter:'時間',works:['オイル交換','給油','グリスアップ','爪の交換','フィルター交換','掃除','点検','修理']},
  planter:{pic:'assets/planter.svg',name:'田植機',meter:'時間',works:['オイル交換','給油','グリスアップ','爪の交換','掃除','点検','修理']},
  combine:{pic:'assets/combine.svg',name:'コンバイン',meter:'時間',works:['オイル交換','給油','グリスアップ','刃の交換','ベルト交換','掃除','点検','修理']},
  tiller:{pic:'assets/tiller.svg',name:'管理機',meter:'',works:['オイル交換','給油','爪の交換','掃除','点検','修理']},
  mower:{pic:'assets/mower.svg',name:'草刈り機',meter:'',works:['刃の交換','給油','プラグ交換','掃除','点検','修理']},
  sprayer:{pic:'assets/sprayer.svg',name:'噴霧機',meter:'',works:['洗浄','オイル交換','ノズル交換','ホース交換','点検','修理']},
  truck:{pic:'assets/truck.svg',name:'軽トラ',meter:'km',works:['オイル交換','車検','タイヤ交換','給油','点検','修理']},
  tools:{pic:'assets/tools.svg',name:'そのほか',meter:'',works:['掃除','点検','修理','部品の交換','オイル交換']}
};
const machinePic=m=>`<img class="crop-img" src="${machineKinds[m.kind].pic}" alt="">`;
const meterUnit=m=>machineKinds[m.kind].meter;
const machineOf=id=>machines.find(m=>m.id===id);
const daysUntil=s=>Math.round((asDate(s)-asDate(today()))/864e5);
const yen=n=>fmt(n)+'円';

function checkMachines(data) {
  const text=(v,max,need=false)=>{if(typeof v!=='string'||v.length>max||need&&!v.trim())throw Error();return v};
  const id=v=>{if(typeof v!=='string'||!/^[\w-]{1,80}$/.test(v))throw Error();return v};
  const day=v=>{if(v!==''&&(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||dateKey(asDate(v))!==v||v<'1900-01-01'||v>'2100-12-31'))throw Error();return v};
  const number=v=>{if(typeof v!=='string'||v!==''&&!/^\d{1,9}(\.\d)?$/.test(v))throw Error();return v};
  if(!data||!Array.isArray(data.list)||data.list.length>100||!Array.isArray(data.logs)||data.logs.length>20000)throw Error();
  const ids=new Set(), once=v=>{if(ids.has(v))throw Error();ids.add(v);return v};
  const list=data.list.map(m=>{
    if(!m||!Object.hasOwn(machineKinds,m.kind)||!Array.isArray(m.dues)||m.dues.length>30)throw Error();
    const works=new Set();
    return {id:once(id(m.id)),kind:m.kind,name:text(m.name,30,true),model:text(m.model,60),place:text(m.place,40),note:text(m.note,1500),
      meter:number(m.meter),meterAt:day(m.meterAt),dues:m.dues.map(d=>{
        if(!d||works.has(d.work)||!d.date&&!d.meter)throw Error();
        works.add(d.work);
        return {work:text(d.work,40,true),date:day(d.date),meter:number(d.meter)};
      }),...checkPhotos(m.photos??[])};
  });
  const logs=data.logs.map(r=>{
    if(!r||!list.some(m=>m.id===r.machine)||!r.date||!Number.isSafeInteger(r.updated))throw Error();
    return {id:once(id(r.id)),machine:r.machine,date:day(r.date),work:text(r.work,40,true),meter:number(r.meter),cost:number(r.cost),
      note:text(r.note,1500),updated:r.updated,...checkPhotos(r.photos??[])};
  });
  return {list,logs};
}
function sampleMachines() {
  const t=today(), at=n=>addDays(t,n);
  const one=(id,kind,more)=>({id,kind,name:machineKinds[kind].name,model:'',place:'',note:'',meter:'',meterAt:'',dues:[],...more});
  const log=(id,machine,n,work,more)=>({id,machine,date:at(n),work,meter:'',cost:'',note:'',updated:1000-n,...more});
  return checkMachines({list:[
    one('m1','tractor',{model:'25馬力（見本）',note:'エンジンオイル 10W-30',meter:'431',meterAt:at(-2),dues:[{work:'オイル交換',date:'',meter:'450'}]}),
    one('m2','mower',{dues:[{work:'刃の交換',date:at(40),meter:''}]}),
    one('m3','tiller',{}),
    one('m4','truck',{meter:'62150',meterAt:at(-20),dues:[{work:'車検',date:at(75),meter:''}]})
  ],logs:[
    log('l1','m1',-2,'グリスアップ',{meter:'431'}),
    log('l2','m2',-12,'刃の交換',{cost:'2400'}),
    log('l3','m4',-20,'オイル交換',{meter:'62150',cost:'4800'}),
    log('l4','m1',-150,'オイル交換',{meter:'350',cost:'6200',note:'フィルターも一緒に交換'})
  ]});
}
function loadMachines() {
  machineBroken=false;machines=[];machineLogs=[];
  try{
    machineSnapshot=localStorage.getItem(machineKey());
    const data=machineSnapshot!==null?checkMachines(JSON.parse(machineSnapshot)):isDemo()?sampleMachines():{list:[],logs:[]};
    machines=data.list;machineLogs=data.logs;
  }catch{machineBroken=true}
}
function saveMachines(list,rows=machineLogs) {
  try{
    if(machineBroken||localStorage.getItem(machineKey())!==machineSnapshot){
      loadMachines();
      if(dialog.open)dialog.close();
      render();notice('農機具の記録を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkMachines({list,logs:rows}), text=JSON.stringify(data);
    localStorage.setItem(machineKey(),text);
    machineSnapshot=text;machines=data.list;machineLogs=data.logs;
    return true;
  }catch{notice('保存できません。入力内容とブラウザの空き容量をご確認ください。');return false}
}

// ---- 次の時期
const logsOf=m=>machineLogs.filter(r=>!m||r.machine===m.id).sort(byDate);
// 日付とメーターの両方を決めてあれば、先に来るほうで知らせる。
function dueInfo(m,d) {
  const unit=meterUnit(m), days=d.date?daysUntil(d.date):null, left=d.meter&&m.meter?Math.round((d.meter-m.meter)*10)/10:null;
  const over=days!==null&&days<0||left!==null&&left<=0;
  const near=over||days!==null&&days<=14||left!==null&&left<=(unit==='km'?500:10);
  const words=[days===null?'':days<0?`${-days}日過ぎています`:days===0?'今日':days===1?'明日':days<=60?`あと${days}日`:d.date.slice(0,4)===today().slice(0,4)?md(d.date):`${d.date.slice(0,4)}年${md(d.date)}`,
    d.meter?left===null?`${fmt(d.meter)}${unit}で`:left<0?`${fmt(-left)}${unit}過ぎています`:left===0?'いま':`あと${fmt(left)}${unit}`:''].filter(Boolean);
  return {m,d,over,near,text:words.join('・'),order:over?-1e6:Math.min(days??1e6,left===null?1e6:unit==='km'?left/30:left*2)};
}
const machineDues=(list=machines)=>list.flatMap(m=>m.dues.map(d=>dueInfo(m,d))).sort((a,b)=>a.order-b.order);
// 日にちを決めた整備も、過ぎたら今日の分に数える。
const datedDues=date=>machineDues().filter(x=>x.d.date&&(x.d.date<today()?today():x.d.date)===date);

// ---- 画面
function machineCard(m) {
  const due=machineDues([m])[0], last=logsOf(m)[0];
  const lines=due?[due.d.work,due.text]:last?[last.work,relative(last.date)]:[m.model||m.place];
  return `<button type="button" class="machine-card ${due?.near?'near':''}" data-machine="${m.id}">${machinePic(m)}<span><b>${esc(m.name)}</b>${lines.filter(Boolean).map(s=>`<small>${esc(s)}</small>`).join('')}</span></button>`;
}
const machineGrid=()=>`<div class="machine-grid">${machines.map(machineCard).join('')}</div>`;
function machinePanel() {
  if(machineBroken)return `<section class="panel machine-panel"><p class="map-note">農機具の記録を読み込めませんでした。畑の記録はそのまま使えます。</p></section>`;
  if(!machines.length)return `<section class="panel machine-panel map-empty"><span>${icon('wrench',22)}農機具を入れておくと、オイル交換などの時期がわかります</span>
    <button class="outline" data-machine-new>農機具を入れる</button></section>`;
  return `<section class="panel machine-panel"><div class="panel-top"><h2>${icon('wrench',23)}農機具</h2>
      <button class="link" data-page="machines">整備の記録 ${icon('right',17)}</button></div>${machineGrid()}</section>`;
}
// 時期が近い物だけ、ホームのいちばん上で知らせる。今日の分は「今日の作業」に出すので、ここには出さない。
function machineAlert() {
  const near=machineDues().filter(x=>x.near&&!(x.d.date&&x.d.date<=today()));
  if(!near.length)return '';
  const {m,d,text}=near[0];
  return `<div class="note-bar" id="machine-note"><span>${icon('wrench',19)}${esc(m.name)}の${esc(d.work)}　<b>${text}</b>${near.length>1?`　<span class="nowrap">ほか${near.length-1}件</span>`:''}</span>
    <button class="outline" ${near.length>1?'data-page="machines"':`data-machine="${m.id}"`}>見る</button></div>`;
}
const dueRow=({m,d,near,text},named=true)=>`<button type="button" class="next-row due-row ${near?'near':''}" data-due="${m.id}" data-work-name="${esc(d.work)}">
  ${named?machinePic(m):''}<b>${named?`${esc(m.name)}の`:''}${esc(d.work)}</b><small>${text}</small>${icon('right',18)}</button>`;
function machineLogRow(r,named=true) {
  const m=machineOf(r.machine), more=[r.meter?`${fmt(r.meter)}${meterUnit(m)}`:'',r.cost?yen(r.cost):''].filter(Boolean).join('　');
  return `<button type="button" class="recent-row full" data-machine-log="${r.id}">${named?machinePic(m):''}
    <span class="record-body"><b>${named?`${esc(m.name)}の`:''}${esc(r.work)}</b>${more?`<span>${more}</span>`:''}${r.note?`<span class="memo">${esc(r.note)}</span>`:''}</span>
    <time datetime="${r.date}">${relative(r.date)}</time>${icon('right',18)}</button>${r.photos?`<div class="shots row-shots">${shotButtons(machineShots(r),`data-machine-shot="${r.id}"`)}</div>`:''}`;
}
const machineShots=r=>(r.photos||[]).map(id=>({id,label:`${relative(r.date)}　${machineOf(r.machine).name}の${r.work}`}));
function machineScreen() {
  const dues=machineDues(), years=new Map();
  for(const r of logsOf()){
    const y=r.date.slice(0,4);
    if(!years.has(y))years.set(y,[]);
    years.get(y).push(r);
  }
  return `<button class="link back-link" data-page="home">${icon('left',18)}ホーム</button>
    ${titleRow('農機具',`<button class="outline" data-machine-new>${icon('plus',18)}農機具を足す</button>`)}
    ${machines.length?`<section class="panel machine-panel all">${machineGrid()}</section>
    ${dues.length?`<section class="panel month-panel"><div class="panel-top"><h2>${icon('calendar',23)}次の時期</h2></div>${dues.map(x=>dueRow(x)).join('')}</section>`:''}
    ${[...years].map(([y,rows],i)=>{
      const cost=rows.reduce((n,r)=>n+Number(r.cost||0),0);
      return `<section class="panel month-panel"><div class="panel-top"><h2>${y}年の整備</h2><span>${rows.length}件${cost?`　費用 ${yen(cost)}`:''}</span></div>${rows.map(r=>machineLogRow(r)).join('')}</section>
        ${i?'':`<button class="outline machine-csv" data-machine-csv>${icon('download',18)}整備の記録をCSVで保存</button>`}`;
    }).join('')}`:`<section class="panel">${empty('農機具はまだありません','トラクターや草刈り機を入れると、整備した日と次の時期を残せます。')}</section>`}`;
}
// カレンダーの、その日の整備と、次の時期。
const machineDays=()=>{
  const days=new Map(), put=(date,kind,x)=>{if(!days.has(date))days.set(date,{dues:[],logs:[]});days.get(date)[kind].push(x)};
  for(const x of machineDues())if(x.d.date)put(x.d.date<today()?today():x.d.date,'dues',x);
  for(const r of logsOf())put(r.date,'logs',r);
  return days;
};
function machineDayPanel(date) {
  const day=machineDays().get(date);
  return day?`<section class="panel"><div class="panel-top"><h2>${icon('wrench',22)}農機具</h2></div>${day.dues.map(x=>dueRow(x)).join('')}${day.logs.map(r=>machineLogRow(r)).join('')}</section>`:'';
}

// ---- 1台を開いたとき
const demoMark=()=>isDemo()?'<small>お試し</small>':'';
function machineSheet(m) {
  const unit=meterUnit(m), dues=machineDues([m]), rows=logsOf(m), year=today().slice(0,4);
  const cost=rows.filter(r=>r.date.startsWith(year)).reduce((n,r)=>n+Number(r.cost||0),0);
  const facts=[m.model,m.place?`置き場所　${m.place}`:'',cost?`今年の費用　${yen(cost)}`:''].filter(Boolean);
  sheet(esc(m.name)+demoMark(),`<div class="sheet-body options machine-sheet">
    <div class="machine-head">${machinePic(m)}<div>${facts.map(s=>`<p>${esc(s)}</p>`).join('')||`<p>${machineKinds[m.kind].name}</p>`}</div></div>
    ${m.note?`<p class="machine-memo">${esc(m.note)}</p>`:''}
    ${m.photos?`<div class="shots" id="machine-photos">${shotButtons(m.photos.map(id=>({id,label:m.name})),'data-own')}</div>`:''}
    ${unit?`<button type="button" class="setting" id="meter-open">${icon('gauge',22)}<span>メーター</span><small>${m.meter?`<b>${fmt(m.meter)}${unit}</b>${m.meterAt?`（${relative(m.meterAt)}）`:''}`:'まだ入れていません'}</small>${icon('right')}</button>`:''}
    <div class="machine-part"><h3>した整備を押して記録</h3>${workChips(m,'').replace(/<\/div>$/,`<button type="button" id="machine-log">ほか</button></div>`)}</div>
    <div class="machine-part"><h3>次の時期</h3>${dues.map(x=>dueRow(x,false)).join('')||'<p>決まっていません。</p>'}
      <button type="button" class="link" id="due-new">${icon('plus',18)}次の時期を足す</button></div>
    ${rows.length?`<div class="machine-part"><h3>これまでの整備</h3>${rows.slice(0,8).map(r=>machineLogRow(r,false)).join('')}
      ${rows.length>8?`<button type="button" class="link" data-page="machines">ほか${rows.length-8}件を見る${icon('right',17)}</button>`:''}</div>`:''}
    <button type="button" class="setting" id="machine-edit">${icon('pen',22)}名前・型式などを直す${icon('right')}</button>
  </div>`);
  fillPhotos(dialog);
  $('#machine-log').onclick=()=>editMachineLog(m);
  dialog.querySelectorAll('.machine-sheet [data-pick]').forEach(b=>{b.onclick=()=>editMachineLog(m,null,{work:b.dataset.pick})});
  $('#due-new').onclick=()=>editDue(m);
  $('#machine-edit').onclick=()=>editMachine(m);
  if(unit)$('#meter-open').onclick=()=>editMeter(m);
  $('#machine-photos')?.addEventListener('click',e=>{
    const b=e.target.closest('[data-own]');
    if(b)viewPhotos(m.photos.map(id=>({id,label:m.name})),+b.dataset.nth);
  });
}

// ---- 入力
// 数字は全角や「1,200」「円」が混じっていても受け取る。だめなら null。
function readNumber(raw,whole=false) {
  const s=raw.normalize('NFKC').replace(/[,，\s]|円|時間|km/gi,'');
  return !s||(whole?/^\d{1,9}$/:/^\d{1,9}(\.\d)?$/).test(s)?s:null;
}
// 書きかけのまま閉じても、入力に戻れるようにする。
function guardForm(form,reopen,restored=false) {
  const startedIn=mode, read=()=>[...new FormData(form)], first=restored?'':JSON.stringify(read());
  editorGuard=()=>{
    const now=read();
    if(mode!==startedIn||JSON.stringify(now)===first)return;
    notice('保存していない入力があります','入力に戻る',()=>{if(mode===startedIn)reopen(Object.fromEntries(now))});
  };
}
function finishMachine(message,label='',action=null) {
  editorGuard=null;dialog.close();render();notice(message,label,action);
}
// 開いている間に別の画面で消された機械を、書き戻さない。
function stillThere(m) {
  if(machineOf(m.id))return true;
  dialog.close();notice('この農機具は一覧にありません。');return false;
}
const workChips=(m,current)=>`<div class="choices machine-works">${machineKinds[m.kind].works.map(w=>`<button type="button" data-pick="${w}" aria-pressed="${w===current}">${w.replace(/(?<=.{3})の?交換$/,"<wbr>$&")}</button>`).join('')}</div>`;
function bindWorks(form,changed=()=>{}) {
  const show=()=>{form.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===form.elements.work.value.trim()));changed()};
  form.addEventListener('click',e=>{
    const b=e.target.closest('[data-pick]');
    if(b){form.elements.work.value=b.dataset.pick;show()}
  });
  form.elements.work.addEventListener('input',show);
  show();
}
// 「半年後」などを押すと、整備した日から数えた日付が入る。
const nextDates=[[3,'3か月後'],[6,'半年後'],[12,'1年後'],[24,'2年後']];
function monthsLater(s,n) {
  const first=changeMonth(s,n), last=asDate(addDays(changeMonth(first,1),-1)).getDate();
  return first.slice(0,8)+pad(Math.min(+s.slice(8),last));
}
function dueFields(m,v) {
  const unit=meterUnit(m);
  return `<div class="editor-row"><label>日付 <small>任意</small><input type="date" name="nextDate" min="1900-01-01" max="2100-12-31" value="${v.nextDate||''}"></label>
      ${unit?`<label>メーター（${unit}） <small>任意</small><input name="nextMeter" inputmode="decimal" maxlength="12" value="${esc(v.nextMeter||'')}" placeholder="例　${unit==='km'?'65000':'450'}" autocomplete="off"></label>`:''}</div>
    <div class="date-chips">${nextDates.map(([n,t])=>`<button type="button" data-months="${n}">${t}</button>`).join('')}</div>`;
}
function bindDue(form,from) {
  form.addEventListener('click',e=>{
    const b=e.target.closest('[data-months]');
    if(b)form.elements.nextDate.value=monthsLater(from()||today(),+b.dataset.months);
  });
}
function readDue(f,m,work) {
  const meter=f.nextMeter?readNumber(f.nextMeter.value):'';
  if(meter===null){notice('次のメーターは数字で入れてください。');f.nextMeter.focus();return null}
  return {work,date:f.nextDate.value,meter};
}
const withDue=(dues,due)=>[...dues.filter(d=>d.work!==due.work),...(due.date||due.meter?[due]:[])];

function editMachine(m=null,values=null) {
  const v=values||(m?{...m,photos:(m.photos||[]).join(' ')}:{kind:'tractor',name:'',model:'',place:'',note:'',meter:'',photos:''});
  const spots=[...new Set([...places.filter(p=>p.house||p.kind==='home').map(p=>p.name),...machines.map(x=>x.place).filter(Boolean)])];
  sheet((m?'農機具を直す':'農機具を足す')+demoMark(),`<form id="machine-form"><div class="sheet-body">
      <fieldset><legend>種類</legend><div class="crop-choice" style="--columns:4">${Object.entries(machineKinds).map(([k,x])=>
        `<label><input type="radio" name="kind" value="${k}" ${k===v.kind?'checked':''}><span>${machinePic({kind:k})}${x.name}</span></label>`).join('')}</div></fieldset>
      <label>名前<input name="name" maxlength="30" value="${esc(v.name)}" autocomplete="off"></label>
      <div class="editor-row"><label>型式 <small>任意</small><input name="model" maxlength="60" value="${esc(v.model)}" placeholder="機械の札にある番号" autocomplete="off"></label>
        <label>置き場所 <small>任意</small><input name="place" maxlength="40" value="${esc(v.place)}" placeholder="例　作業小屋" list="machine-places" autocomplete="off"></label></div>
      <datalist id="machine-places">${opts(spots,'')}</datalist>
      <label id="machine-meter">今のメーター（<span></span>） <small>任意</small><input name="meter" inputmode="decimal" maxlength="12" value="${esc(v.meter)}" autocomplete="off"></label>
      <label>メモ <small>任意</small><textarea name="note" maxlength="1500" rows="2" placeholder="オイルの種類や、部品の番号など">${esc(v.note)}</textarea></label>
      ${photoField(v.photos.split(' ').filter(Boolean),'写真（型式の札など）')}
    </div>
    <div class="sheet-foot">${m?`<button type="button" class="delete" id="machine-remove">${icon('trash',18)}削除</button>`:'<button type="button" data-action="close" class="outline">キャンセル</button>'}
      <button type="submit" class="primary">保存</button></div></form>`,'large');
  const form=$('#machine-form'), f=form.elements;
  const kind=()=>{
    const x=machineKinds[f.kind.value];
    f.name.placeholder=f.kind.value==='tools'?'例　ネギの皮むき機':x.name;
    $('#machine-meter').hidden=!x.meter;$('#machine-meter span').textContent=x.meter;
  };
  kind();form.addEventListener('change',kind);
  bindPhotos(form,()=>f.name.value.trim()||machineKinds[f.kind.value].name,()=>keepDraft({form:'machine',id:m?.id,values:Object.fromEntries(new FormData(form))}));
  guardForm(form,x=>editMachine(m,x),!!values);
  if(m)$('#machine-remove').onclick=()=>removeMachine(m);
  form.onsubmit=e=>{
    e.preventDefault();
    if(photosWaiting(form)||m&&!stillThere(m))return;
    // 名前を入れなければ種類の名前にする。同じ名前があれば番号を付ける。
    const plainName=x=>machines.some(o=>o.id!==m?.id&&plain(o.name)===plain(x));
    let name=f.name.value.trim();
    if(!name){
      if(f.kind.value==='tools'){notice('名前を入れてください。');f.name.focus();return}
      const base=machineKinds[f.kind.value].name;
      name=base;
      for(let n=2;plainName(name);n++)name=base+n;
    }
    if(plainName(name)){notice(`「${name}」はもうあります。別の名前にしてください。`);f.name.focus();return}
    const has=machineKinds[f.kind.value].meter, meter=has?readNumber(f.meter.value):'';
    if(meter===null){notice('メーターは数字で入れてください。');f.meter.focus();return}
    const old=m?machineOf(m.id):{id:identifier(),dues:[],meterAt:'',meter:''};
    const dues=old.dues.map(d=>has?d:{...d,meter:''}).filter(d=>d.date||d.meter);
    const next={...old,kind:f.kind.value,name,model:f.model.value.trim(),place:f.place.value.trim(),note:f.note.value.trim(),
      meter,meterAt:meter===old.meter?old.meterAt:meter?today():'',dues,photos:photosOf(form)};
    if(!saveMachines(m?machines.map(x=>x.id===m.id?next:x):[...machines,next]))return;
    finishMachine(m?`「${name}」を保存しました`:`「${name}」を足しました`,m?'':'整備を記録',m?null:()=>{const x=machineOf(next.id);if(x)editMachineLog(x)});
  };
}
function removeMachine(m) {
  const rows=logsOf(m), startedIn=mode;
  confirmSheet('農機具を削除',`「${m.name}」${rows.length?`と、整備の記録${rows.length}件`:''}を削除します。`,'削除する',()=>{
    const now=machineOf(m.id);
    if(!stillThere(m)||!saveMachines(machines.filter(x=>x.id!==m.id),machineLogs.filter(r=>r.machine!==m.id)))return;
    finishMachine('削除しました','元に戻す',()=>{
      if(mode!==startedIn||machineOf(m.id)||!saveMachines([...machines,now],[...machineLogs,...rows]))return;
      render();notice('元に戻しました');
    });
  });
}
function editMeter(m) {
  const unit=meterUnit(m);
  sheet(`${esc(m.name)}のメーター${demoMark()}`,`<form id="meter-form"><div class="sheet-body">
      <label>今の数字（${unit}）<input name="meter" inputmode="decimal" maxlength="12" value="" placeholder="${m.meter?`前は ${fmt(m.meter)}`:'例　443'}" autocomplete="off" required></label></div>
    <div class="sheet-foot"><button type="button" class="outline" data-action="close">キャンセル</button><button type="submit" class="primary">保存</button></div></form>`);
  const form=$('#meter-form');
  form.elements.meter.focus();
  form.onsubmit=e=>{
    e.preventDefault();
    const meter=readNumber(form.elements.meter.value);
    if(!meter)return notice('メーターは数字で入れてください。');
    if(!stillThere(m)||!saveMachines(machines.map(x=>x.id===m.id?{...x,meter,meterAt:today()}:x)))return;
    render();machineSheet(machineOf(m.id));
  };
}
function editDue(m,due=null) {
  sheet(`${due?'次の時期を直す':'次の時期を足す'}${demoMark()}`,`<form id="due-form"><div class="sheet-body">
      <fieldset><legend>${esc(m.name)}の整備</legend>${workChips(m,due?.work)}<input name="work" aria-label="整備の内容" maxlength="40" value="${esc(due?.work||'')}" placeholder="上から選ぶか、入力" autocomplete="off" required></fieldset>
      ${dueFields(m,{nextDate:due?.date,nextMeter:due?.meter})}
      ${due?`<button type="button" class="outline again" id="due-done">${icon('check',18)}済んだので記録する</button>`:''}</div>
    <div class="sheet-foot">${due?`<button type="button" class="delete" id="due-remove">${icon('trash',18)}削除</button>`:'<button type="button" class="outline" data-action="close">キャンセル</button>'}
      <button type="submit" class="primary">保存</button></div></form>`);
  const form=$('#due-form'), f=form.elements;
  bindWorks(form);bindDue(form,today);
  const store=dues=>stillThere(m)&&saveMachines(machines.map(x=>x.id===m.id?{...x,dues:dues(x.dues.filter(d=>d.work!==due?.work))}:x));
  if(due){
    $('#due-done').onclick=()=>editMachineLog(m,null,{work:due.work});
    $('#due-remove').onclick=()=>{if(store(rest=>rest))finishMachine('次の時期を消しました')};
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const work=f.work.value.trim(), next=work&&readDue(f,m,work);
    if(!work){notice('整備の内容を選ぶか入力してください。');f.work.focus();return}
    if(!next)return;
    if(!next.date&&!next.meter)return notice(meterUnit(m)?'日付かメーターのどちらかを入れてください。':'日付を入れてください。');
    if(store(rest=>withDue(rest,next)))finishMachine(`${m.name}の「${work}」の時期を保存しました`);
  };
}
function editMachineLog(m,row=null,values=null,restored=false) {
  const unit=meterUnit(m), due=w=>machineOf(m.id)?.dues.find(d=>d.work===w), now=row&&due(row.work);
  const v={work:'',date:today(),meter:'',cost:'',note:'',photos:'',...(row?{...row,photos:(row.photos||[]).join(' '),nextDate:now?.date,nextMeter:now?.meter}:{}),...values};
  sheet(`${esc(m.name)}の整備${demoMark()}`,`<form id="machine-log-form"><div class="sheet-body">
      <fieldset><legend>したこと</legend>${workChips(m,v.work)}<input name="work" aria-label="整備の内容" maxlength="40" value="${esc(v.work)}" placeholder="上から選ぶか、入力" autocomplete="off" required></fieldset>
      <div class="editor-row"><label>日付<input type="date" name="date" min="1900-01-01" max="${today()}" value="${v.date}" required></label>
        ${unit?`<label>メーター（${unit}） <small>任意</small><input name="meter" inputmode="decimal" maxlength="12" value="${esc(v.meter)}" placeholder="${m.meter?`前は ${fmt(m.meter)}`:'例　443'}" autocomplete="off"></label>`:''}
        <label>費用（円） <small>任意</small><input name="cost" inputmode="numeric" maxlength="14" value="${esc(v.cost)}" placeholder="例　4800" autocomplete="off"></label></div>
      <fieldset class="next-due"><legend>次はいつ</legend>${dueFields(m,v)}<p id="due-note" role="status"></p></fieldset>
      <label>メモ <small>任意</small><textarea name="note" maxlength="1500" rows="2" placeholder="使った部品や、頼んだ店など">${esc(v.note)}</textarea></label>
      ${photoField(v.photos.split(' ').filter(Boolean),'写真')}
    </div>
    <div class="sheet-foot">${row?`<button type="button" class="delete" id="machine-log-remove">${icon('trash',18)}削除</button>`:''}
      <button type="submit" class="primary">${icon('check',21)}${row?'変更を保存':'記録を保存'}</button></div></form>`,'large');
  const form=$('#machine-log-form'), f=form.elements;
  bindWorks(form,()=>{
    const old=row?null:due(f.work.value.trim());
    $('#due-note').textContent=old?`前に決めた時期（${[old.date?md(old.date):'',old.meter?fmt(old.meter)+unit:''].filter(Boolean).join('・')}）は、保存すると済みになります。`:'';
  });
  bindDue(form,()=>f.date.value);
  bindPhotos(form,()=>`${m.name}の${f.work.value.trim()||'整備'}`,()=>keepDraft({form:'machineLog',id:m.id,row:row?.id,values:Object.fromEntries(new FormData(form))}));
  guardForm(form,x=>{const at=machineOf(m.id);if(at)editMachineLog(at,row&&machineLogs.find(r=>r.id===row.id)||null,x,true)},restored);
  if(row)$('#machine-log-remove').onclick=()=>{
    const startedIn=mode;
    confirmSheet('整備の記録を削除',`${md(row.date)}の「${m.name}の${row.work}」を削除します。`,'削除する',()=>{
      if(!saveMachines(machines,machineLogs.filter(r=>r.id!==row.id)))return;
      finishMachine('削除しました','元に戻す',()=>{
        if(mode!==startedIn||!machineOf(row.machine)||machineLogs.some(r=>r.id===row.id)||!saveMachines(machines,[...machineLogs,row]))return;
        render();notice('元に戻しました');
      });
    });
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(photosWaiting(form)||!stillThere(m))return;
    const work=f.work.value.trim();
    if(!work){notice('したことを選ぶか入力してください。');f.work.focus();return}
    const meter=unit?readNumber(f.meter.value):'', cost=readNumber(f.cost.value,true);
    if(meter===null){notice('メーターは数字で入れてください。');f.meter.focus();return}
    if(cost===null){notice('費用は円の単位の数字で入れてください。');f.cost.focus();return}
    const next=readDue(f,m,work);
    if(!next)return;
    const log={id:row?.id||identifier(),machine:m.id,date:f.date.value,work,meter,cost,note:f.note.value.trim(),updated:Date.now(),photos:photosOf(form)};
    const list=machines.map(x=>{
      if(x.id!==m.id)return x;
      // いちばん新しい日に見たメーターを、今の数字として覚える。
      const newer=meter&&(!x.meterAt||log.date>=x.meterAt);
      return {...x,...(newer?{meter,meterAt:log.date}:{}),dues:withDue(row&&row.work!==work?x.dues.filter(d=>d.work!==row.work):x.dues,next)};
    });
    if(!saveMachines(list,row?machineLogs.map(r=>r.id===row.id?log:r):[...machineLogs,log]))return;
    finishMachine(`${m.name}の「${work}」を記録しました`);
  };
}
function machineCsv() {
  saveCsv([['日付','農機具','型式','整備','メーター','単位','費用（円）','メモ'],...logsOf().map(r=>{
    const m=machineOf(r.machine);
    return [r.date,m.name,m.model,r.work,r.meter,r.meter?meterUnit(m):'',r.cost,r.note];
  })],'農機具の整備.csv');
}
document.addEventListener('click',e=>{
  const d=e.target.closest?.('button')?.dataset;
  if(!d)return;
  if('machineNew' in d)return editMachine();
  if('machineCsv' in d)return machineCsv();
  const m=machineOf(d.machine||d.due), r=machineLogs.find(x=>x.id===(d.machineLog||d.machineShot));
  if(m&&d.machine)machineSheet(m);
  if(m&&d.due){const due=m.dues.find(x=>x.work===d.workName);if(due)editDue(m,due)}
  if(r&&d.machineLog)editMachineLog(machineOf(r.machine),r);
  if(r&&d.machineShot)viewPhotos(machineShots(r),+d.nth);
});
