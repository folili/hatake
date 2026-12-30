'use strict';

// いま作っている作物。ここに入れた物だけが、作物を選ぶ所（予定・記録・ホーム・タイマーなど）に並ぶ。
// 米と木は毎年同じ所で作るので、作り終えても畑の作物は残す。ほかの作物は、畑を空ける。
const sameSpot=k=>k==='rice'||k==='kiwi'||!!crops[k]?.tree;
// add＝足している途中の作物（{}＝まだ選んでいない）。back＝ほかの画面から足しに来たときの、戻り方。
let cropView=null;
const cropFields=k=>{const own=places.filter(p=>p.kind==='field'&&placeFixed(p)===k).map(p=>p.name);return own.length?own:(crops[k].tree?fields(k):usualFields(k)).filter((n,i,all)=>all.indexOf(n)===i)};
function cropNow(k) {
  const {grow}=crops[k], fields=cropFields(k), t=today(), s=grow?fields.map(n=>fieldState(k,n,t)).find(Boolean):null;
  const days=s&&s.days!==null&&s.days!==undefined?s.days:null;
  return {where:fields.slice(0,3).join('・')+(fields.length>3?`　ほか${fields.length-3}か所`:''),
    text:crops[k].tree?s?.stage==='reap'?'収穫中':growName(growViews[k].steps[growStep(k,null,t,fields[0]||'')]):!s?'':s.stage==='reap'?'収穫中':s.stage==='prep'?grow.idle||'植える前の準備':days===null?'':days?`${grow.start}から${days}日`:`今日${grow.start}`};
}
// back(作物)＝足したあとに戻る画面。field＝はじめから選んでおく畑。
function manageCrops(back=null,field='') {
  cropView={add:back?{}:null,open:'',kind:'',gone:null,back,field};
  sheet(`いま作っている作物${isDemo()?'<small>お試し</small>':''}`,'<div class="sheet-body"><div class="now-crops" id="now-crops"></div></div>');
  const box=$('#now-crops');
  box.addEventListener('click',cropClick);
  box.addEventListener('change',cropChange);
  drawCrops();
}
const cropPick=k=>`<button type="button" data-now-pick="${k}">${pic(k)}${cropLabel(k)}</button>`;
const chipPick=(name,value,on,label)=>`<button type="button" data-${name}="${esc(value)}" aria-pressed="${on}">${esc(label)}</button>`;
function cropList() {
  const rows=list=>list.map(k=>{
    const now=cropNow(k), open=cropView.open===k, {grow}=crops[k], fields=cropFields(k), left=entries.filter(r=>r.crop===k&&!r.done).length;
    const planted=n=>{const day=plantedRows(k,n)[0]?.date, one=fields.length<2;return `<label class="chip-date${day?' on':''}"><span>${one?'':esc(n)+'　'}${day?dayText(day):one?'日にちを入れる':'まだ'}</span><input type="date" name="now-planted" data-field="${esc(n)}" aria-label="${esc(n)} ${grow.ask}" min="${addDays(today(),-grow.last)}" max="${today()}" value="${day||''}"></label>`};
    return `<button type="button" class="now-crop" data-now-open="${k}" aria-expanded="${open}">${pic(k)}<span><b>${cropLabel(k)}</b>${now.where||now.text?`<small>${now.where?`<span>${esc(now.where)}</span>`:''}${now.text?`<em>${esc(now.text)}</em>`:''}</small>`:''}</span>${icon(open?'down':'right',20)}</button>
      ${open?`<div class="now-more">${grow?.ask&&fields.length?`<div><h4>${grow.ask}</h4><div class="chips">${fields.map(planted).join('')}</div></div>`:''}
        <div class="now-end"><button type="button" class="outline" data-now-end="${k}">${icon('check',19)}${isGarden(k)?'作り終えた':'出荷まで終わった'}</button>${left?`<small>終わっていない予定が${left}件</small>`:''}</div></div>`:''}`;
  }).join('');
  const main=activeCrops.filter(k=>!isGarden(k)), garden=activeCrops.filter(isGarden), {gone}=cropView;
  return `${gone?`<p class="now-gone" role="status"><span>${cropLabel(gone.crop)}を外しました</span><button type="button" data-now-undo>元に戻す</button></p>`:''}
    ${main.length?`<h3>出荷する作物</h3>${rows(main)}`:''}${garden.length?`<h3>家庭菜園</h3>${rows(garden)}`:''}
    <button type="button" class="now-add" data-now-add>${icon('plus',21)}作り始めた作物を足す</button>`;
}
function cropAdd() {
  const rest=cropKeys.filter(k=>!activeCrops.includes(k)), main=rest.filter(k=>!isGarden(k)), {kind}=cropView;
  const kinds=[['前に足した野菜',rest.filter(k=>isGarden(k)&&!standardCrops[k])],...vegKinds.map(([name,keys])=>[name,keys.filter(k=>rest.includes(k))])].filter(([,keys])=>keys.length);
  const fold=(name,label,mark,inside)=>`<button type="button" class="kind-row" data-now-kind="${name}" aria-expanded="${kind===name}"><span>${label}</span>${icon(mark,20)}</button>${kind===name?inside:''}`;
  return `${main.length?`<h3>出荷する作物</h3><div class="pick-crops">${main.map(cropPick).join('')}</div>`:''}
    <h3>家庭菜園</h3>${kinds.map(([name,keys])=>fold(name,name,'right',`<div class="pick-crops">${keys.map(cropPick).join('')}</div>`)).join('')}
    ${fold('own','ほかの作物の名前を入れる','pen',`<form class="own-crop"><input name="own" maxlength="16" placeholder="例　モロヘイヤ" aria-label="作物の名前" autocomplete="off">
      <div class="segmented wide">${[['garden','家庭菜園'],['main','出荷する作物']].map(([v,label],i)=>`<label><input type="radio" name="group" value="${v}" ${i?'':'checked'}><span>${label}</span></label>`).join('')}</div>
      <button type="submit" class="outline">この作物を足す</button></form>`)}`;
}
function cropStart() {
  const {crop:k,name,field,date=''}=cropView.add, ask=crops[k]?.grow?.ask, t=today(), far=date&&date!==t;
  // 畑が決まっている作物（米・キウイなど）には、畑を聞かない。
  const own=places.filter(p=>placeFixed(p)===k).map(p=>p.name), free=places.filter(p=>p.kind==='field'&&!placeFixed(p)&&!['store','rest'].includes(p.use)&&(p.use!=='garden'||(crops[k]?isGarden(k):cropView.add.group==='garden'))).map(p=>p.name);
  return `<div class="picked-work">${pic(k)}<b>${esc(name||crops[k].name)}${own.length?`<small>${esc(own.slice(0,3).join('・'))}${own.length>3?`　ほか${own.length-3}か所`:''}</small>`:''}</b><button type="button" class="link" data-now-back>選び直す</button></div>
    ${!own.length&&free.length?`<h3>どの畑で</h3><div class="chips" role="group" aria-label="畑">${free.map(n=>chipPick('now-field',n,field===n,n)).join('')}${chipPick('now-field','',!field,'決めない')}</div>`:''}
    ${ask?`<h3>${ask}</h3><div class="chips" role="group" aria-label="${ask}">${chipPick('now-date','',!date,'まだ')}${chipPick('now-date',t,date===t,'今日')}
      <label class="chip-date${far?' on':''}"><span>${far?dayText(date):'前の日を選ぶ'}</span><input type="date" name="now-date" aria-label="前の日を選ぶ" min="${addDays(t,-crops[k].grow.last)}" max="${t}" value="${date}"></label></div>`:''}
    <div class="plan-foot"><button type="button" class="primary" data-now-save>いまの作物に入れる</button></div>`;
}
// turned＝画面が替わった。続けて2回押しても、次の画面のボタンまでは押さない。
function drawCrops(turned=false) {
  const box=$('#now-crops'), parts=()=>[...box.querySelectorAll('button,input')], at=parts().indexOf(document.activeElement), {add}=cropView;
  $('#dialog-title').firstChild.nodeValue=add?'作り始めた作物を足す':'いま作っている作物';
  box.innerHTML=add?.crop?cropStart():add?cropAdd():cropList();
  if(turned){hush(box);dialog.scrollTop=0}
  if(at>=0)parts()[turned?0:at]?.focus({preventScroll:true});
}
// 名前を入れて足す。用意してある作物と同じ名前なら、その作物にする。
function ownCrop(form) {
  const name=form.elements.own.value.trim().normalize('NFKC'), same=s=>s.normalize('NFKC').toLowerCase()===name.toLowerCase();
  if(!name||name.length>16){notice(name?'作物の名前は16文字までで入れてください。':'作物の名前を入れてください。');return form.elements.own.focus()}
  const known=cropKeys.find(k=>same(crops[k].name))||(Object.hasOwn(renamedCrops,cropId(name))?renamedCrops[cropId(name)]:'');
  if(activeCrops.includes(known))return notice(`${crops[known].name}は、もう入っています。`);
  if(known)pickCrop(known);
  else cropView.add={crop:cropId(name),name,group:form.elements.group.value,field:''};
  drawCrops(true);
}
function pickCrop(k) {
  const p=fieldPlace(cropView.field), here=p&&!placeFixed(p)&&(!p.use||p.use==='garden'&&isGarden(k));
  // 木は庭や鉢に植えてあることが多いので、畑は選んでおかない。
  cropView.add={crop:k,field:here?p.name:isGarden(k)&&!crops[k]?.tree&&places.find(x=>x.use==='garden')?.name||''};
}
function cropSave() {
  const {crop,name,group,field,date}=cropView.add, {back}=cropView, p=fieldPlace(field);
  const extra=name?{extra:[...board.extra,name],garden:[...board.garden||[],...(group==='garden'?[name]:[])]}:{};
  if(!save(entries,buildBoard({...board,...extra,active:[...activeCrops,crop]})))return;
  if(p&&!p.use)savePlaces(places.map(x=>x===p?{...x,crop}:x));
  if(date)putPlanted(crop,p?.name||cropFields(crop)[0]||'',date);
  render();
  if(back){cropView=null;back(crop);return hush($('#quick'))}
  Object.assign(cropView,{add:null,open:'',kind:''});
  drawCrops(true);
}
function cropEnd(k) {
  const active=[...activeCrops], before=places, held=!sameSpot(k)&&places.some(p=>p.crop===k);
  if(!save(entries,buildBoard({...board,active:active.filter(x=>x!==k)})))return;
  if(held)savePlaces(places.map(p=>p.crop===k?{...p,crop:''}:p));
  render();
  Object.assign(cropView,{open:'',gone:{crop:k,active,...(held?{places:before}:{})}});
  drawCrops(true);
}
function cropClick(e) {
  if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
  const b=e.target.closest('button'), d=b?.dataset;
  if(!d)return;
  if(b.type==='submit'){e.preventDefault();return ownCrop(b.form)}
  const {gone}=cropView;
  cropView.gone=null;
  if('nowUndo' in d){
    if(!save(entries,buildBoard({...board,active:gone.active})))return;
    if(gone.places)savePlaces(gone.places);
    render();return drawCrops(true);
  }
  if('nowEnd' in d)return cropEnd(d.nowEnd);
  if('nowSave' in d)return cropSave();
  if('nowOpen' in d)cropView.open=cropView.open===d.nowOpen?'':d.nowOpen;
  else if('nowKind' in d)cropView.kind=cropView.kind===d.nowKind?'':d.nowKind;
  else if('nowField' in d)cropView.add.field=d.nowField;
  else if('nowDate' in d)cropView.add.date=d.nowDate;
  else if('nowPick' in d){pickCrop(d.nowPick);return drawCrops(true)}
  else if('nowAdd' in d||'nowBack' in d){cropView.add={};return drawCrops(true)}
  else return;
  drawCrops();
  if(d.nowKind==='own')$('.own-crop input')?.focus();
}
function cropChange(e) {
  const {name,value,min,dataset}=e.target;
  if(!value||value>today()||value<min)return;
  if(name==='now-date')cropView.add.date=value;
  else if(name==='now-planted'){
    // もう日誌にある植えた日を選び直したら、その記録の日にちを直す。
    const k=cropView.open, row=plantedRows(k,dataset.field)[0];
    if(row?!save(entries.map(r=>r.id===row.id?{...r,date:value,updated:Date.now()}:r)):!putPlanted(k,dataset.field,value))return;
    render();
  }else return;
  drawCrops();
}
