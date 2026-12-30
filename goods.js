'use strict';

// 資材の残り（段ボール箱・肥料・農薬など、使うと減る物。2026-12-25 本人）。
// goods＝[{id,kind,name,unit,low,until,crops,log:[{date,how,count,at}],updated}]
// low＝残りがこの数になったら知らせる（null＝知らせない）。until＝ラベルの有効期限の年月。crops＝箱詰めの箱の数だけ減らす作物。
// log は入れた順。how＝set（数え直した。at＝その時刻）・add（買い足した）・use（使った）。はじめは必ず set。
let goods=[], goodsSnapshot=null, goodsBroken=false;
const goodsKey=()=>storageKey+'goods.'+mode, goodsMost=300, goodsLogMost=100;
const goodsUnits=['枚','個','箱','袋','本','巻','束','缶','L','kg'];
// 名前・絵・単位・名前の例（例があるものは、名前から書いてもらう）。
const goodsKinds={
  box:['段ボール箱','assets/danball.svg','枚'], pack:['出荷袋','assets/pack.svg','枚'], fert:['肥料','assets/bag.svg','袋','化成肥料'], drug:['農薬','assets/drug.svg','本','ラベルの名前'],
  soil:['培土','assets/soil.svg','袋'], seed:['種','assets/sack.svg','袋','ネギの種'], roll:['マルチ','assets/roll.svg','本'], stake:['支柱','assets/shichu.svg','本'], sheet:['ブルーシート','assets/sheet.svg','枚'], fuel:['燃料','assets/fuel.svg','L','軽油'],
  tape:['ガムテープ','assets/tape.svg','巻'], twine:['ひも','assets/twine.svg','巻'], other:['','assets/stuff.svg','個','防虫ネット']};
const goodsDated=new Set(['drug','seed']), goodsPacked=new Set(['box','pack']);
const goodsPic=kind=>`<img class="crop-img" src="${goodsKinds[kind][1]}" alt="">`;
const goodsOf=id=>goods.find(g=>g.id===id);
const goodsNamed=(name,but='')=>goods.find(g=>g.id!==but&&plain(g.name)===plain(name));
const goodsList=()=>{const order=Object.keys(goodsKinds);return [...goods].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind))};
const tenth=n=>Math.round(n*10)/10;

// ---- いまの残り。最後に数えた数を元に、そのあとの買い足し・使った数・箱詰めを足し引きする。箱詰めを直したり消したりすれば、残りも合わせて変わる。
// 箱詰めの行の use＝その行で減る資材の id。packing.made＝はじめて保存した時刻。数え直す前に保存した分と、数えた日より前の分は、数えた数に入っている。
const goodsBase=g=>g.log.map(r=>r.how).lastIndexOf('set');
const goodsMoves=list=>tenth(list.reduce((n,r)=>n+(r.how==='add'?r.count:-r.count),0));
const boxesOf=(p,id)=>p.rows.reduce((n,x)=>n+(x.use?.includes(id)?x.boxes:0),0);
// 記録1件で減る数。肥料は supply.use＝{使った資材の id・数}と、記録の ended＝作業を終わりにした時刻。
// 終わりにした時刻が分からない前の記録は、数えた日より後の日付の物だけを引く。
const spentBy=(r,id,base)=>r.date<base.date?0:r.packing?r.packing.made>base.at?boxesOf(r.packing,id):0:r.done&&r.supply?.use?.id===id&&(r.ended?r.ended>base.at:r.date>base.date)?r.supply.use.count:0;
const goodsUsed=(g,base=g.log[goodsBase(g)])=>tenth(entries.reduce((n,r)=>n+spentBy(r,g.id,base),0));
// 端末の時計が戻っていても、あとに書いた物があとになる時刻。
const goodsClock=()=>Math.max(Date.now(),...goods.map(g=>g.log[goodsBase(g)].at+1),...entries.map(r=>Math.max(r.packing?.made||0,r.ended||0)+1));
function goodsState(g) {
  const from=goodsBase(g), n=tenth(g.log[from].count+goodsMoves(g.log.slice(from+1))-goodsUsed(g)), left=Math.max(0,n), month=s=>+s.slice(0,4)*12+ +s.slice(5,7), months=g.until&&left?month(g.until)-month(today()):null;
  return {left,short:n<0?-n:0,low:g.low!==null&&left<=g.low,over:months!==null&&months<0,near:months!==null&&months<=1};
}
const goodsText=(g,n=goodsState(g).left)=>`${fmt(n)}${g.unit}`;
const lowGoods=()=>goodsList().filter(g=>goodsState(g).low), oldGoods=()=>goodsList().filter(g=>goodsState(g).near);
const monthText=s=>`${s.slice(0,4)}/${+s.slice(5,7)}`;

// ---- 肥料の記録と資材。資材と同じ名前で、量が「2袋」のようにその単位の数なら、終わりにした記録の分だけ残りが減る。
const fertWork='使った肥料';
function checkUse(u) {
  if(typeof u.id!=='string'||!/^[\w-]{1,80}$/.test(u.id)||typeof u.count!=='number'||!(u.count>0&&u.count<=999999)||tenth(u.count)!==u.count)throw Error();
  return {id:u.id,count:u.count};
}
function useCount(text,g) {
  const s=plain(text), unit=plain(g.unit), n=s.endsWith(unit)?readLeft(s.slice(0,-unit.length)):0;
  return typeof n==='number'?n:0;
}
// old＝直す前の物。名前も量も変えていなければ、つながりも変えない。
function linkGoods(work,s,old) {
  if(!s||supplyWorks[work]!==fertWork)return s;
  const same=!!old&&plain(old.name)===plain(s.name), use=old?.use;
  if(same&&plain(old.amount)===plain(s.amount))return use?{...s,use}:s;
  const g=same&&use&&goodsOf(use.id)||goods.find(x=>x.kind==='fert'&&plain(x.name)===plain(s.name)), count=g?useCount(s.amount,g):0;
  return count?{...s,use:{id:g.id,count}}:s;
}
// 作業を終わりにした時刻。付けるのは、終わりにしたときの1回だけ。どの画面で直しても、記録を作り直しても、前の時刻を引き継ぐ。
// 予定に戻したら外す。時刻の分からない前の記録は ended:0 と、by＝遅くともその時刻には終えていた（はじめて読んだときの updated）。
function stampEnd(rows) {
  const old=new Map(entries.map(r=>[r.id,r]));
  let at=0;
  return rows.map(r=>{
    if(!r.done){
      if(r.ended===undefined&&r.by===undefined)return r;
      const {ended,by,...plan}=r;
      return plan;
    }
    if(r.ended!==undefined)return r;
    const was=old.get(r.id);
    return {...r,...(was?.done?checkEnded(was):{ended:at||=goodsClock()})};
  });
}
function checkEnded(r) {
  const n=r.ended??r.supply?.use?.made, time=x=>Number.isSafeInteger(x)&&x>0;
  return !r.done?{}:time(n)?{ended:n}:{ended:0,by:time(r.by)?Math.min(r.by,r.updated):r.updated};
}
// その記録で使う前の残り（足りなければマイナス）と、「6袋 → 4袋」。数え直す前の記録と予定では減らない。
function leftWithout(g,id) {
  const {left,short}=goodsState(g), r=entries.find(x=>x.id===id);
  return tenth(left-short+(r?spentBy(r,g.id,g.log[goodsBase(g)]):0));
}
function useText(g,row) {
  const s=row.supply, n=s?.use?spentBy(row,g.id,g.log[goodsBase(g)]):0, before=Math.max(0,leftWithout(g,row.id)), after=tenth(before-n);
  return !n?`いまの残り　<b>${goodsText(g,before)}</b>`:after<0?`<b class="over">残りは${goodsText(g,before)}です</b>`:`${goodsText(g,before)} → <b>${goodsText(g,after)}</b>`;
}

function checkGoods(data) {
  const ids=new Set(), names=new Set(), fail=()=>{throw Error()}, number=n=>typeof n==='number'&&n>=0&&n<=999999&&tenth(n)===n;
  if(!Array.isArray(data)||data.length>goodsMost)fail();
  return data.map(g=>{
    if(!g||typeof g.id!=='string'||!/^[\w-]{1,80}$/.test(g.id)||ids.has(g.id)||!Object.hasOwn(goodsKinds,g.kind)||typeof g.name!=='string'||!g.name.trim()||g.name.length>40||names.has(plain(g.name))||
      !goodsUnits.includes(g.unit)||g.low!==null&&!number(g.low)||typeof g.until!=='string'||g.until&&!/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(g.until)||!Number.isSafeInteger(g.updated)||
      !Array.isArray(g.crops)||g.crops.length>60||new Set(g.crops).size!==g.crops.length||g.crops.some(k=>typeof k!=='string'||!/^[\w-]{1,80}$/.test(k))||!Array.isArray(g.log)||!g.log.length||g.log.length>goodsLogMost)fail();
    ids.add(g.id);names.add(plain(g.name));
    let before='';
    const log=g.log.map(r=>{
      // 公開前の形（had つき）は、その日に数えた数として読む。
      const how=r?.how??(Number.isSafeInteger(r?.had)?'set':''), at=how==='set'?r.at??0:null;
      if(!['set','add','use'].includes(how)||typeof r.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||dateKey(asDate(r.date))!==r.date||r.date<before||!number(r.count)||at!==null&&(!Number.isSafeInteger(at)||at<0))fail();
      before=r.date;
      return {date:r.date,how,count:r.count,...(at===null?{}:{at})};
    });
    if(log[0].how!=='set')fail();
    return {id:g.id,kind:g.kind,name:g.name,unit:g.unit,low:g.low,until:g.until,crops:[...g.crops],log,updated:g.updated};
  });
}
function sampleGoods() {
  const next=today().slice(0,4)*1+1, one=(id,kind,name,unit,low,count,more={})=>({id,kind,name,unit,low,until:'',crops:[],log:[{date:addDays(today(),-8),how:'set',count,at:1}],updated:1,...more});
  return checkGoods([one('s1','box','キウイの箱','枚',50,300),one('s2','fert','化成肥料','袋',2,6),one('s3','drug','殺菌剤','本',null,2,{until:`${next}-10`})]);
}
function loadGoods() {
  goodsBroken=false;goods=[];
  try{
    goodsSnapshot=localStorage.getItem(goodsKey());
    goods=goodsSnapshot!==null?checkGoods(JSON.parse(goodsSnapshot)):isDemo()?sampleGoods():[];
  }catch{goodsBroken=true}
}
function saveGoods(list) {
  try{
    if(goodsBroken||localStorage.getItem(goodsKey())!==goodsSnapshot){
      loadGoods();
      if(dialog.open){editorGuard=null;dialog.close()}
      render();notice('資材を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkGoods(list), text=JSON.stringify(data);
    localStorage.setItem(goodsKey(),text);
    goodsSnapshot=text;goods=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

// ---- 出す所
const goodsTrouble=()=>goodsBroken?'<section class="panel machine-panel goods-trouble"><p class="map-note">資材を読み込めませんでした。畑の記録はそのまま使えます。</p></section>':'';
function goodsTile(g) {
  const s=goodsState(g), sub=s.short?`数が${goodsText(g,s.short)}合いません`:s.over?'期限切れ':s.near?`期限 ${monthText(g.until)}`:s.low?'残り少ない':g.until&&s.left?`期限 ${monthText(g.until)}`:'';
  return toolTile(`data-goods="${g.id}"`,goodsPic(g.kind),g.name,`<strong>${fmt(s.left)}<small>${g.unit}</small></strong>${sub?`<small>${sub}</small>`:''}`,s.short||s.low||s.near);
}
function goodsPanel() {
  if(goodsBroken)return '';
  // 前に道具として入れた支柱・ブルーシートも、ここに並べる。
  const wrong=goods.filter(g=>goodsState(g).short).length, old=gearsFor('goods'), all=goods.length+old.length;
  return toolPanel('goods','資材',[wrong?`数が合わない ${wrong}つ`:'',...goodsNear()].filter(Boolean),all?all+'つ':'',`<div class="tool-grid">${goodsList().map(goodsTile).join('')}${old.map(gearTool).join('')}${toolAdd('data-goods-add','資材を足す')}</div>`);
}
// 残りが少ない物は、農機具の整備と同じように、ホームの上で知らせる。
function goodsAlert() {
  const [g,...more]=lowGoods();
  if(!g)return '';
  const left=goodsState(g).left;
  return `<div class="note-bar" id="goods-note"><span>${icon('box',19)}${esc(g.name)}${left?`　<b>残り${goodsText(g,left)}</b>`:'が<b>なくなりました</b>'}${more.length?`　<span class="nowrap">ほか${more.length}つ</span>`:''}</span>
    <button class="outline" ${more.length?'data-page="gears"':`data-goods="${g.id}"`}>見る</button></div>`;
}
// 箱詰めを保存したときに、減った箱の残りを一緒に知らせる。
const goodsAfter=(...packs)=>goodsList().filter(g=>packs.some(p=>p.rows.some(x=>x.use?.includes(g.id)))).map(g=>`　${g.name}は残り${goodsText(g)}`).join('');

// ---- 箱詰めの行と資材。箱も袋も1つずつなら聞かずに減らし、同じ種類が2つ以上ある作物だけ、行ごとに選ぶ。
// 計りかけの行の use＝{作物:{種類:資材の id}}（''＝使わない）。作物を替えて戻しても、選んだ物が残る。
// saved＝日誌から直すときの、保存してあった {crop,ids}。その作物のままなら、はじめから選んでおく。
const packWas=(crop,row)=>row.saved?.crop===crop?row.saved.ids:null;
// その行で使える資材を種類ごとに。いまは作物とつないでいなくても、その行で使った物は入れる。
const packGoods=(crop,row)=>[...goodsPacked].map(kind=>goodsList().filter(g=>g.kind===kind&&(g.crops.includes(crop)||packWas(crop,row)?.includes(g.id)))).filter(list=>list.length);
const packChoices=(crop,row)=>packGoods(crop,row).filter(list=>list[1]);
// その行で選んである資材。まだ選んでいなければ、保存してあった物か、前に同じサイズで使った物。どちらも無ければ undefined。
function packPick(crop,row,list) {
  const id=row.use?.[crop]?.[list[0].kind], here=i=>list.some(g=>g.id===i), was=packWas(crop,row);
  if(id===''||here(id))return id;
  if(was)return was.filter(here).at(-1)||'';
  const size=row.size.trim();
  for(const r of worked())if(r.crop===crop&&r.packing)for(const x of r.packing.rows)if(x.size===size&&x.use?.some(here))return x.use.find(here);
}
// 保存する資材の id。箱と袋、それぞれ1つまで。もう消した資材は、選び直すまで残しておく。
function packUse(crop,row) {
  const was=packWas(crop,row), used=packGoods(crop,row).map(list=>list[1]?packPick(crop,row,list):!was||was.includes(list[0].id)?list[0].id:'');
  return [...(row.use?.[crop]?[]:(was||[]).filter(id=>!goodsOf(id))),...used.filter(Boolean)];
}

function goodsPicker() {
  if(goodsBroken)return notice('資材を読み込めません。バックアップから復元してください。');
  sheet('資材を足す'+demoMark(),`<div class="sheet-body options tool-pick"><div class="work-tiles">${Object.entries(goodsKinds).map(([k,[name]])=>
    `<button type="button" data-goods-new="${k}" ${name?'':'class="quick-full"'}>${name?goodsPic(k):icon('pen',30)}<span>${name||'自分で書く'}</span></button>`).join('')}</div></div>`);
}
// 全角や「1,200」「2.5袋」も受け取る。空なら ''、だめなら null。
function readLeft(raw) {
  const s=raw.normalize('NFKC').replace(/[,\s]/g,'').replace(/(\d)[^\d.\-]+$/,'$1');
  return !s?'':/^\d{1,6}(\.\d)?$/.test(s)?Number(s):null;
}
// g＝入っている資材を直すとき。kind＝絵を押して足すとき。
function goodsSheet(g=null,kind=g?.kind||'other',values=null) {
  const [label,,first,example='']=goodsKinds[kind], start=example||goodsNamed(label)?'':label, now=g&&goodsState(g), left=now?.left;
  const v=values||(g?{name:g.name,how:g.crops.length?'add':'use',qty:'',unit:g.unit,low:g.low===null?'':String(g.low),until:g.until,crops:g.crops.join()}:{name:start,how:'set',qty:'',unit:first,low:'',until:'',crops:''});
  const known=kind==='drug'?[...new Set([...drugShelf(),...logs().filter(r=>r.supply&&['薬剤散布','除草剤'].includes(r.work)).map(r=>r.supply.name)])]:kind==='fert'?[...new Set(logs().filter(r=>r.supply&&supplyWorks[r.work]==='使った肥料').map(r=>r.supply.name))]:[];
  const packed=[...new Set([...activeCrops.filter(k=>crops[k].tasks.includes('箱詰め')),...(g?.crops||[]).filter(k=>cropKeys.includes(k))])];
  const past=g?[...g.log].reverse().slice(0,8):[], used=g?goodsUsed(g):0, sign={set:'',add:'+',use:'−'}, did={set:'数えた',add:'買い足した',use:'使った'};
  sheet((g?esc(g.name):label||'資材を足す')+demoMark(),`<form id="goods-form"><div class="sheet-body options">
      <div class="gear-count">${goodsPic(kind)}
        ${g?`<div class="segmented wide" role="group" aria-label="何の数を入れるか">${[['use','使った'],['add','買い足した'],['set','数え直した']].map(([k,s])=>`<label><input type="radio" name="how" value="${k}" ${v.how===k?'checked':''}><span>${s}</span></label>`).join('')}</div>`:'<input type="hidden" name="how" value="set">'}
        <div class="fridge-count"><button type="button" class="outline" data-add="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
        <input name="qty" type="text" inputmode="decimal" maxlength="10" value="${esc(v.qty)}" placeholder="0" autocomplete="off" aria-label="数">
        <button type="button" class="outline" data-add="1" aria-label="1つ増やす">${icon('plus',26)}</button>
        <select name="unit" aria-label="数の単位">${opts(goodsUnits,v.unit)}</select></div>
        <p id="goods-after" role="status"></p></div>
      <div class="event-fields"><label class="event-field"><span>名前</span><input name="name" maxlength="40" value="${esc(v.name)}" ${example?`placeholder="${example==='ラベルの名前'?example:'例　'+example}"`:''} list="goods-names" autocomplete="off"></label>
        ${goodsDated.has(kind)?`<label class="event-field"><span>有効期限</span><input type="month" name="until" min="1990-01" max="2099-12" value="${esc(v.until)}"></label>`:''}
        <label class="event-field low"><span>知らせる</span><span class="low-line">残り<input name="low" type="text" inputmode="decimal" maxlength="10" value="${esc(v.low)}" autocomplete="off" aria-label="残りがいくつになったら知らせるか"><i><b id="goods-unit"></b>になったら</i></span></label></div>
      <datalist id="goods-names">${opts(known,'')}</datalist>
      ${goodsPacked.has(kind)&&packed.length?`<div class="fridge-part goods-crops"><h3>箱詰めした数だけ減らす作物</h3><div class="chips" role="group">${packed.map(k=>`<button type="button" data-goods-crop="${k}" aria-pressed="false">${cropLabel(k)}</button>`).join('')}</div></div>`:''}
      <input type="hidden" name="crops" value="${esc(v.crops)}">
      ${used||past.length>1?`<div class="fridge-part"><h3>これまでの数</h3><dl>${used?`<div><dt>${goodsPacked.has(kind)?'箱詰め':'作業で使った'}</dt><dd>−${fmt(used)}${g.unit}<small>数えたあと</small></dd></div>`:''}${past.map(r=>
        `<div><dt>${relative(r.date)}</dt><dd>${sign[r.how]}${goodsText(g,r.count)}<small>${did[r.how]}</small></dd></div>`).join('')}</dl></div>`:''}
    </div>
    <div class="sheet-foot">${g?`<button type="button" class="delete" id="goods-remove">${icon('trash',18)}削除</button>`:'<button type="button" data-action="close" class="outline">キャンセル</button>'}
      <button type="submit" class="primary">${icon('check',21)}保存</button></div></form>`);
  const form=$('#goods-form'), f=form.elements, picked=()=>f.crops.value.split(',').filter(Boolean);
  // 入れた数から、保存したあとの残り。数を書いていなければ、いまの残りのまま。
  const next=()=>{const n=readLeft(f.qty.value);return typeof n!=='number'?g?left:n:!g||f.how.value==='set'?n:tenth(left+(f.how.value==='add'?n:-n))};
  const preview=()=>{
    const n=next(), unit=f.unit.value, note=$('#goods-after'), text=x=>fmt(x)+unit;
    $('#goods-unit').textContent=unit;
    note.innerHTML=!g?'いまの残り':n<0?`<b class="over">残りは${text(left)}です</b>`:typeof n==='number'&&n!==left?`${text(left)} → <b>${text(n)}</b>`:now.short?`<b class="over">${goodsPacked.has(kind)?'箱詰め':'使った数'}のほうが${text(now.short)}多く、数が合いません</b>`:`いまの残り　<b>${text(left)}</b>`;
    form.querySelectorAll('[data-goods-crop]').forEach(b=>b.setAttribute('aria-pressed',picked().includes(b.dataset.goodsCrop)));
  };
  preview();
  form.addEventListener('input',preview);
  form.addEventListener('click',e=>{
    const d=e.target.closest('button')?.dataset;
    if(d?.add)f.qty.value=String(Math.min(999999,Math.max(0,tenth((readLeft(f.qty.value)||0)+Number(d.add)))));
    if(d?.goodsCrop)f.crops.value=(picked().includes(d.goodsCrop)?picked().filter(k=>k!==d.goodsCrop):[...picked(),d.goodsCrop]).join();
    if(d?.add||d?.goodsCrop)preview();
  });
  f.qty.addEventListener('focus',()=>f.qty.select());
  guardForm(form,x=>{const it=g&&goodsOf(g.id);if(!g||it)goodsSheet(it,kind,x)},!!values);
  if(g)$('#goods-remove').onclick=()=>removeGoods(g);
  else if(!values)(start?f.qty:f.name).focus();
  form.onsubmit=e=>{
    e.preventDefault();
    const n=readLeft(f.qty.value), count=next(), called=f.name.value.trim(), low=readLeft(f.low.value), until=f.until?.value||'';
    if(!called){notice('名前を入れてください。');f.name.focus();return}
    if(n===null||!g&&n===''){notice(n===''?'いまの残りを入れてください。':'数は、0から999999までの数字で入れてください。');f.qty.focus();return}
    if(count<0){notice(`残りは${goodsText(g,left)}です。実際の数と合わないときは「数え直した」で入れてください。`);f.qty.focus();return}
    if(count>999999){notice('数は、0から999999までの数字で入れてください。');f.qty.focus();return}
    if(low===null){notice('知らせる数は、0から999999までの数字で入れてください。');f.low.focus();return}
    if(until&&!/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(until)){notice('有効期限は「2027-10」のように入れてください。');f.until.focus();return}
    if(goodsNamed(called,g?.id)){notice(`「${called}」はもうあります。別の名前にしてください。`);f.name.focus();return}
    putGoods(g,{kind,name:called,unit:f.unit.value,low:low===''?null:low,until,crops:picked()},f.how.value,n===''||!n&&f.how.value!=='set'?null:n);
  };
}
const swapGoods=(id,next)=>saveGoods(goods.some(g=>g.id===id)?goods.flatMap(g=>g.id===id?next||[]:g):next?[...goods,next]:goods);
// n＝入れた数。null なら、名前などだけを直す。
function putGoods(old,rest,how,n) {
  const last=old?.log.at(-1), date=last&&last.date>today()?last.date:today(), log=[...(old?.log||[]),...(n===null?[]:[{date,how,count:n,...(how==='set'?{at:goodsClock()}:{})}])];
  // 多くなったら古い順に減らす。数えた数だけは残し、そのあとの増減を足し込む。
  while(log.length>goodsLogMost)log.splice(0,2,...(log[1].how==='set'?[log[1]]:[{...log[0],count:tenth(log[0].count+goodsMoves([log[1]]))}]));
  const made={id:old?.id||identifier(),...rest,log,updated:Date.now()}, startedIn=mode;
  if(!swapGoods(made.id,made))return;
  editorGuard=null;dialog.close();render();
  notice(n===null?`「${made.name}」を保存しました`:`${made.name}は残り${goodsText(made)}になりました`,'取り消す',()=>{if(mode===startedIn&&swapGoods(made.id,old)){render();notice('取り消しました')}});
}
function removeGoods(g) {
  const startedIn=mode;
  if(!swapGoods(g.id,null))return;
  editorGuard=null;dialog.close();render();
  notice(`「${g.name}」を消しました`,'元に戻す',()=>{if(mode===startedIn&&swapGoods(g.id,g)){render();notice('元に戻しました')}});
}
document.addEventListener('click',e=>{
  const d=e.target.closest?.('button')?.dataset;
  if(!d)return;
  if('goodsAdd' in d)goodsPicker();
  if('goodsNew' in d)goodsSheet(null,d.goodsNew);
  const g=d.goods&&goodsOf(d.goods);
  if(g)goodsSheet(g);
});
