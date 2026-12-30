'use strict';

// 畑に行って気づいたことを、押すだけで残すメモ。作物を決めていない畑でも使えるよう、作業の記録とは別に、この端末の中だけに置く。
// 「雑草が多い」は草刈りなどを、「そろそろ剪定」は剪定を記録すると、片づいた物として消える（日誌には残る）。
let signs=[], signSnapshot=null, signBroken=false;
const signKey=()=>storageKey+'signs.'+mode;
// works＝片づく作業（先頭から、その作物にある物を予定にすすめる）。days＝古くなって出さなくなるまで。
const signKinds={
  weed:{label:'雑草が多い',pic:'assets/weeds.svg',works:['草取り','草刈り','除草剤','耕うん','田起こし','代かき','秋起こし'],days:90},
  dry:{label:'乾いている',pic:'assets/parched.svg',works:['水やり','水の見回り'],days:7},
  wet:{label:'水たまり',pic:'assets/puddle.svg',works:[],days:7},
  bug:{label:'虫がいる',pic:'assets/bug.svg',works:['薬剤散布'],days:30},
  sick:{label:'病気かも',pic:'assets/sick.svg',works:['薬剤散布'],days:30},
  work:{days:60}, note:{works:[],days:90},
  // 畑を見て選んだ生育（text＝段階の番号）。気になることではないので、印や「気になる畑」には出さず、育ち具合の計算（quick.js の fieldState）と日誌だけで使う。
  grow:{works:[],days:Infinity}
};
const growthName=(crop,step)=>walkSteps(crop)[step]?.name||'';
const signText=s=>s.kind==='grow'?`${crops[s.crop]?.name||''}の生育：${growthName(s.crop,+s.text)}`:s.kind==='work'?`そろそろ${s.work}`:s.kind==='note'?s.text:signKinds[s.kind].label;
const signWorks=s=>s.kind==='work'?[s.work]:signKinds[s.kind].works;
const signPic=s=>s.kind==='grow'?growPic(s.crop,+s.text):s.kind==='work'?workPic(s.work,s.crop):s.kind==='note'?icon('pen',30):`<img src="${signKinds[s.kind].pic}" alt="">`;

function checkSigns(data) {
  const ids=new Set(), text=(v,max,need)=>{if(typeof v!=='string'||v.length>max||need&&!v.trim())throw Error();return v};
  const day=v=>{if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||dateKey(asDate(v))!==v)throw Error();return v};
  if(!Array.isArray(data)||data.length>20000)throw Error();
  return data.map(s=>{
    if(!s||typeof s.id!=='string'||!/^[\w-]{1,80}$/.test(s.id)||ids.has(s.id)||!Object.hasOwn(signKinds,s.kind)||!Number.isSafeInteger(s.updated)||s.kind==='grow'&&!(Object.hasOwn(growViews,s.crop)&&/^[0-5]$/.test(s.text)&&growthName(s.crop,+s.text)))throw Error();
    ids.add(s.id);
    return {id:s.id,field:text(s.field,40,true),kind:s.kind,work:text(s.work,40,s.kind==='work'),text:text(s.text,100,s.kind==='note'),crop:text(s.crop,80),
      date:day(s.date),updated:s.updated,closed:s.closed===''?'':day(s.closed)};
  });
}
function loadSigns() {
  signBroken=false;signs=[];
  try{
    signSnapshot=localStorage.getItem(signKey());
    signs=signSnapshot===null?[]:checkSigns(JSON.parse(signSnapshot));
  }catch{signBroken=true}
}
function saveSigns(list) {
  try{
    if(signBroken||localStorage.getItem(signKey())!==signSnapshot){
      loadSigns();
      if(dialog.open)dialog.close();
      render();notice('畑のメモを読み直しました。もう一度お試しください。');return false;
    }
    const data=checkSigns(list), text=JSON.stringify(data);
    localStorage.setItem(signKey(),text);
    signSnapshot=text;signs=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

// まだ片づいていないメモ。あとから片づく作業を記録したか、日がたって古くなったら出さない。
// 地図を指で動かす間も何度も呼ぶので、記録とメモが変わるまで答えを覚えておく。
let signNotes={};
function signOpen(s) {
  const t=today();
  if(signNotes.rows!==entries||signNotes.signs!==signs||signNotes.day!==t)signNotes={rows:entries,signs,day:t,ids:new Map()};
  if(!signNotes.ids.has(s.id)){
    const works=signWorks(s), field=plain(s.field);
    signNotes.ids.set(s.id,!s.closed&&s.date<=t&&daysFrom(s.date,t)<=signKinds[s.kind].days&&
      !entries.some(r=>r.done&&r.date>=s.date&&works.includes(r.work)&&(r.date>s.date||workedAt(r)>s.updated)&&plain(r.field)===field));
  }
  return signNotes.ids.get(s.id);
}
const signsOf=p=>signs.filter(s=>s.kind!=='grow'&&plain(s.field)===plain(p.name)&&signOpen(s)).sort(byDate);
// メモから入れた予定。もう入っていれば、その予定を見せる。
const signPlan=s=>entries.filter(r=>!r.done&&!stale(r)&&activeCrops.includes(r.crop)&&signWorks(s).includes(r.work)&&inPlace(r,{name:s.field})).sort((a,b)=>a.date.localeCompare(b.date))[0];
const signCrop=p=>{const c=placeFixed(p)||(p.use?'':placeCrop(p));return activeCrops.includes(c)?c:''};
// 押したら付き、もう一度押したら外れる。その日のうちに外した物は押し間違いとして残さない（書いた文字は残す）。
function switchSign(p,kind,{work='',text=''}={}) {
  const now=signsOf(p).find(s=>s.kind===kind&&s.work===work&&kind!=='note');
  if(now)return endSign(now);
  return saveSigns([...signs,{id:identifier(),field:p.name,kind,work,text,crop:signCrop(p),date:today(),updated:Date.now(),closed:''}]);
}
const endSign=s=>saveSigns(s.date===today()&&s.kind!=='note'?signs.filter(x=>x.id!==s.id):signs.map(x=>x.id===s.id?{...x,closed:today()}:x));

// 畑を見て選んだ生育。同じ日に選び直したら、前のは残さない。step を空にすると、記録と時期から決める形に戻す。
function putGrowth(p,crop,step) {
  const mine=s=>s.kind==='grow'&&s.crop===crop&&plain(s.field)===plain(p.name), t=today(), kept=signs.filter(s=>!mine(s)||s.date!==t);
  if(step==='')return saveSigns(kept.map(s=>mine(s)&&!s.closed?{...s,closed:t}:s));
  return saveSigns([...kept,{id:identifier(),field:p.name,kind:'grow',work:'',text:String(step),crop,date:t,updated:Date.now(),closed:''}]);
}

// ---- 畑を押した画面と3Dの中の、押すだけのメモ
// 「そろそろ」に出す作業。時期・記録・育ち具合の順に、草や水のように上の絵で足りる物は除く。
function comingWorks(p,all=false) {
  const crop=signCrop(p), skip=['草取り','草刈り','除草剤','水やり','水の見回り','見回り'], marked=signsOf(p).filter(s=>s.kind==='work').map(s=>s.work);
  const {now,later}=crop?seasonWorks(crop,today(),p.name,false):{now:['土づくり','耕うん','片づけ'],later:extraTasks};
  const list=[...new Set([...now,...later])].filter(w=>!postWorks.has(w)&&!skip.includes(w));
  return [...new Set([...all?list:list.slice(0,3),...marked])];
}
// list＝付けたメモの一覧も出すか（3Dの中では、押す絵だけにする）。
function signHtml(p,{all=false,typing=false,list=true}={}) {
  const crop=signCrop(p), open=signsOf(p), on=(kind,work='')=>open.some(s=>s.kind===kind&&s.work===work), ill=p.use==='rest'?[]:['bug','sick'].filter(k=>on(k));
  const tile=(data,pressed,inside)=>`<button type="button" ${data} aria-pressed="${pressed}">${inside}${pressed?`<i>${icon('check',14)}</i>`:''}</button>`;
  const kinds=p.use==='store'?[]:Object.keys(signKinds).filter(k=>signKinds[k].label), works=p.use==='store'?[]:comingWorks(p,all);
  return `<h3>いまの様子</h3><div class="work-tiles sign-tiles">${kinds.map(k=>tile(`data-sign="${k}"`,on(k),`<img src="${signKinds[k].pic}" alt=""><span>${signKinds[k].label}</span>`)).join('')}
      <button type="button" data-sign-write aria-expanded="${typing}">${icon('pen',34)}<span>ひとこと</span></button></div>
    ${ill.length?`<button type="button" class="setting" data-medic="${ill.length>1?'':ill[0]}" data-medic-field="${esc(p.name)}">${icon('search',22)}症状から薬を調べる${icon('right')}</button>`:''}
    ${typing?`<form class="sign-write"><input name="sign-text" maxlength="100" aria-label="ひとことメモ" autocomplete="off" enterkeyhint="done"><button type="submit" class="primary">メモする</button></form>`:''}
    ${works.length?`<h3>そろそろやる作業</h3><div class="work-tiles sign-tiles">${works.map(w=>tile(`data-sign-work="${esc(w)}"`,on('work',w),`${workPic(w,crop)}<span>${esc(w)}</span>`)).join('')}</div>
      ${all?'':`<button type="button" class="link center" data-sign-all>ほかの作業${icon('right',17)}</button>`}`:''}
    ${list&&open.length?`<div class="sign-list">${open.map(s=>signRow(s)).join('')}</div>`:''}`;
}
// メモ1つと、次にすること。予定に入れたら、その日を出す。
function signRow(s,where=false) {
  // 休耕地は作物が無く、作業の予定を作れないので、終わったら押すだけにする。
  const plan=signPlan(s), can=signWorks(s).length>0&&places.find(p=>inPlace(s,p))?.use!=='rest', when=plan&&dueDay(plan);
  return `<div class="ship-row sign-row">${`<span class="sign-pic">${signPic(s)}</span>`}<span><b>${esc(signText(s))}</b><small>${where?`${icon('pin',15)}${esc(s.field)}　`:''}${relative(s.date)}</small></span>
    ${plan?`<button type="button" class="link" data-edit="${plan.id}">${when===today()?'今日':`${shortDate(when)}（${dayName(when)}）`}に予定${icon('right',16)}</button>`:
      can?`<button type="button" class="outline" data-sign-plan="${s.id}">予定に入れる</button>`:`<button type="button" class="outline" data-sign-end="${s.id}">${icon('check',18)}片づいた</button>`}</div>`;
}
function bindSigns(box,p,{list=true,changed=()=>{}}={}) {
  const view={all:false,typing:false,list}, draw=()=>{box.innerHTML=signHtml(p,view)};
  const after=ok=>{if(!ok)return;draw();changed();render()};
  box.onclick=e=>{
    const b=e.target.closest('button'), d=b?.dataset;
    if(!b)return;
    const again=()=>{const key=Object.keys(d)[0];if(key)[...box.querySelectorAll('button')].find(x=>x.dataset[key]===d[key])?.focus({preventScroll:true})};
    // 薬を調べるボタンが、下の「作業を記録」に隠れないように、見える所まで動かす。
    if(d.sign){after(switchSign(p,d.sign));again();if(['bug','sick'].includes(d.sign)&&signsOf(p).some(s=>s.kind===d.sign))box.querySelector('[data-medic]')?.scrollIntoView({block:'nearest'})}
    else if(d.signWork){after(switchSign(p,'work',{work:d.signWork}));again()}
    else if(d.signAll!==undefined){view.all=true;draw()}
    else if(d.signWrite!==undefined){view.typing=!view.typing;draw();box.querySelector('[name=sign-text]')?.focus()}
  };
  box.onsubmit=e=>{
    e.preventDefault();
    const text=box.querySelector('[name=sign-text]').value.trim();
    if(!text)return;
    view.typing=false;after(switchSign(p,'note',{text}));
  };
  box.addEventListener('signs',draw);
  draw();
}
// いつやるかを押すと、予定に入る。
function planSign(s) {
  const p=places.find(x=>plain(x.name)===plain(s.field)), crop=activeCrops.includes(s.crop)?s.crop:p?signCrop(p):'';
  if(!crop)return quickSheet({done:false,field:s.field});
  const have=signWorks(s).filter(w=>crops[crop].tasks.includes(w)), works=have.length?have:[signWorks(s)[0]], t=today();
  const next=n=>addDays(t,(n-asDate(t).getDay()+7)%7), days=[[t,'今日'],[addDays(t,1),'明日'],[addDays(t,2),'あさって'],[next(6),'土曜'],[next(0),'日曜']].filter(([d],i,list)=>list.findIndex(x=>x[0]===d)===i);
  let work=works[0];
  const put=date=>{
    const same=entries.find(r=>!r.done&&dueDay(r)===date&&r.crop===crop&&r.work===work&&inPlace(r,{name:s.field}));
    const row={id:identifier(),crop,field:s.field,date,work,done:false,qty:'',unit:'kg',note:s.kind==='work'?'':signText(s),updated:Date.now()};
    if(!same&&!save([...entries,row]))return;
    const startedIn=mode;
    dialog.close();render();
    notice(`${work}を${date===t?'今日':`${shortDate(date)}（${dayName(date)}）`}の予定に入れました`,same?'':'元に戻す',same?null:()=>{if(mode===startedIn&&save(entries.filter(r=>r.id!==row.id))){render();notice('元に戻しました')}});
  };
  sheet(`いつやりますか<small>${esc(s.field)}</small>`,`<div class="sheet-body">
    ${works.length>1?`<div class="chips" role="group" aria-label="作業">${works.map((w,i)=>`<button type="button" data-plan-work="${w}" aria-pressed="${!i}">${w}</button>`).join('')}</div>`:`<div class="settled-crop">${workPic(work,crop)}<b>${esc(work)}</b></div>`}
    <div class="plan-days">${days.map(([d,label])=>`<button type="button" data-plan-day="${d}"><b>${label}</b><small>${shortDate(d)}（${dayName(d)}）</small></button>`).join('')}
      <label class="chip-date"><span>ほかの日</span><input type="date" name="plan-date" aria-label="ほかの日" min="${t}" max="2100-12-31"></label></div></div>`);
  $('.plan-days').parentNode.addEventListener('click',e=>{
    if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
    const d=e.target.closest('button')?.dataset;
    if(d?.planDay)put(d.planDay);
    if(d?.planWork){work=d.planWork;dialog.querySelectorAll('[data-plan-work]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.planWork===work))}
  });
  $('[name=plan-date]').onchange=e=>{if(e.target.value>=t)put(e.target.value)};
}
document.addEventListener('click',e=>{
  const d=e.target.closest('button')?.dataset, s=signs.find(x=>x.id===(d?.signPlan||d?.signEnd||d?.signShow));
  if(!s)return;
  if(d.signPlan)return planSign(s);
  if(d.signShow)return showSign(s);
  const before=signs, endedIn=mode;
  if(!endSign(s))return;
  e.target.closest('.signs')?.dispatchEvent(new Event('signs'));
  render();
  // 畑の画面の中では、同じ絵をもう一度押せば戻せる。
  if(!dialog.open)notice('片づいた物にしました','元に戻す',()=>{if(mode===endedIn&&saveSigns(before)){$('.signs')?.dispatchEvent(new Event('signs'));render()}});
});

// ---- ホームと日誌
// まだ予定に入れていないメモ。
function signPanel() {
  const list=signs.filter(s=>s.kind!=='grow'&&places.some(p=>plain(p.name)===plain(s.field))&&signOpen(s)&&!signPlan(s)).sort(byDate);
  return list.length?`<section class="panel ship sign-panel"><div class="panel-top"><h2>${icon('eye',23)}気になる畑</h2></div>${list.slice(0,6).map(s=>signRow(s,true)).join('')}
    ${list.length>6?`<p class="more">ほか ${list.length-6}件</p>`:''}</section>`:'';
}
function filteredSigns() {
  const needle=filter.text.trim().toLowerCase();
  return signs.filter(s=>(!filter.crop||s.crop&&inCrop(s.crop,filter.crop))&&(!filter.field||s.field===filter.field)&&s.date.startsWith(filter.month)&&[signText(s),s.field].some(t=>t.toLowerCase().includes(needle)));
}
const signLog=s=>`<button type="button" class="recent-row full" data-sign-show="${s.id}"><span class="sign-pic">${signPic(s)}</span>
  <span class="record-body"><b>${esc(signText(s))}</b><span>${esc(s.field)}のメモ</span></span><time datetime="${s.date}">${md(s.date)}（${dayName(s.date)}）</time>${icon('right',18)}</button>`;
function showSign(s) {
  confirmSheet('畑のメモ',`${md(s.date)}（${dayName(s.date)}）　${s.field}　${signText(s)}`,'削除する',()=>{if(saveSigns(signs.filter(x=>x.id!==s.id))){dialog.close();render();notice('メモを削除しました')}});
}
