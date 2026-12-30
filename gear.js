'use strict';

// 手道具（鍬・鎌など）と、入れ物・運ぶ道具（コンテナ・一輪車など）。整備を残す農機具とは別に、いくつあるかを覚える（2026-12-25 本人）。
// gears＝[{id,name,unit,place,use,log:[{date,count}],updated}]。use は使い道（gearUses・無ければ名前で決める）。log は数が変わった日だけを古い順に並べ、最後がいまの数。
let gears=[], gearSnapshot=null, gearBroken=false;
const gearKey=()=>storageKey+'gear.'+mode, gearsMost=300, gearLogMost=100;
const gearUnits=['個','本','枚','台','丁','組','箱','袋','束','巻'];
// 使い道の分け方（2026-12-25 本人「この分け方で作って」）。支柱とブルーシートは資材（goods.js）で足す。ここに残っている物は、資材の枠に出す。
const gearUses={hand:'手道具',carry:'入れ物・運ぶ道具',goods:'資材'};
// 名前・絵・単位・名前にこの言葉が入っていたら同じ絵にする（「備中鍬」も鍬の絵）・使い道。
const gearKinds=[
  ['コンテナ','assets/crate.svg','個',/^(?!.*[平浅]).*コンテナ/,'carry'], ['平コンテナ','assets/flatcrate.svg','個',/[平浅].*コンテナ/,'carry'], ['鍬','assets/kuwa.svg','本',/鍬|くわ|クワ/,'hand'],
  ['スコップ','assets/shovel.svg','本',/スコップ|シャベル/,'hand'], ['鎌','assets/kama.svg','本',/鎌|かま|カマ/,'hand'], ['剪定ばさみ','assets/pruner.svg','本',/[はば]さみ|[ハバ]サミ|鋏/,'hand'],
  ['のこぎり','assets/nokogiri.svg','本',/のこ|ノコ|鋸/,'hand'], ['脚立','assets/kyatatsu.svg','台',/脚立|三脚|はしご|ハシゴ|梯子/,'hand'], ['一輪車','assets/barrow.svg','台',/一輪車|ねこ車|ネコ車/,'carry'],
  ['台車','assets/daisha.svg','台',/台車/,'carry'], ['育苗箱','assets/naebako.svg','枚',/苗箱/,'carry'], ['支柱','assets/shichu.svg','本',/支柱|ポール|杭/,'goods'], ['バケツ','assets/pail.svg','個',/バケツ/,'carry'], ['ブルーシート','assets/sheet.svg','枚',/シート/,'goods']];
const gearKind=name=>gearKinds.findIndex(k=>k[3].test(plain(name)));
const gearPic=name=>`<img class="crop-img" src="${gearKinds[gearKind(name)]?.[1]||'assets/tools.svg'}" alt="">`;
const gearUse=g=>g.use||gearKinds[gearKind(g.name)]?.[4]||'hand';
const gearCount=g=>g.log.at(-1).count;
const gearText=g=>`${fmt(gearCount(g))}${g.unit}`;
const gearNamed=(name,but='')=>gears.find(g=>g.id!==but&&plain(g.name)===plain(name));
// 上の並びの順。自分で書いた道具は、入れた順にそのあとへ。
const gearList=(list=gears)=>{const at=g=>{const n=gearKind(g.name);return n<0?99:n};return [...list].sort((a,b)=>at(a)-at(b))};

// 冷蔵庫のキウイが使っているコンテナ（2026-12-25 本人「空きも出して」）。冷蔵庫の単位「コンテナ」は、平コンテナではないほうのコンテナで数える。半端は1つ使っているとみる。
const fridgeGear=()=>gears.find(g=>plain(g.name)===plain('コンテナ'))||gearList().find(g=>gearKind(g.name)===0);
const gearUsed=g=>g&&fridgeGear()?.id===g.id?Math.ceil((fridgeState().left.find(([u])=>u==='コンテナ')?.[1]||0)/1000):0;
// 空きの言葉（2026-12-25 貸している数を引き、借りている数を足す）。使っている所も貸し借りも無ければ、何も出さない。持っている数より多いときは、空きとは言わない。
const gearLoans=g=>({lend:loanSum(g?.id,'lend'),borrow:loanSum(g?.id,'borrow')});
const gearRest=(g,count,sums=gearLoans(g))=>count-gearUsed(g)-sums.lend+sums.borrow;
const gearFreeWord=g=>gearUsed(g)||gearKind(g.name)===0?'空き':'手元に';
function gearFree(g,count,unit,sums=gearLoans(g)) {
  const used=gearUsed(g), n=gearRest(g,count,sums), one=s=>`<span class="nowrap">${s}</span>`, part=(s,x)=>x?one(`${s}${fmt(x)}${unit}`)+' ':'';
  return !used&&!sums.lend&&!sums.borrow?'':`${part('冷蔵庫に',used)}${part('貸している',sums.lend)}${part('借りている',sums.borrow)}${one(n<0?`<b class="over">数が${fmt(-n)}${unit}合いません</b>`:`<b>${gearFreeWord(g)}${fmt(n)}${unit}</b>`)}`;
}

function checkGears(data) {
  const ids=new Set(), names=new Set(), fail=()=>{throw Error()};
  if(!Array.isArray(data)||data.length>gearsMost)fail();
  return data.map(g=>{
    if(!g||typeof g.id!=='string'||!/^[\w-]{1,80}$/.test(g.id)||ids.has(g.id)||typeof g.name!=='string'||!g.name.trim()||g.name.length>30||names.has(plain(g.name))||
      !gearUnits.includes(g.unit)||typeof g.place!=='string'||g.place.length>40||g.use!==undefined&&!Object.hasOwn(gearUses,g.use)||!Number.isSafeInteger(g.updated)||!Array.isArray(g.log)||!g.log.length||g.log.length>gearLogMost)fail();
    ids.add(g.id);names.add(plain(g.name));
    let before='';
    const log=g.log.map(r=>{
      if(!r||typeof r.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||dateKey(asDate(r.date))!==r.date||r.date<=before||!Number.isInteger(r.count)||r.count<0||r.count>999999)fail();
      before=r.date;
      return {date:r.date,count:r.count};
    });
    return {id:g.id,name:g.name,unit:g.unit,place:g.place,...(g.use?{use:g.use}:{}),log,updated:g.updated};
  });
}
function sampleGears() {
  const one=(id,name,unit,place,...log)=>({id,name,unit,place,log:log.map(([n,count])=>({date:addDays(today(),n),count})),updated:1});
  return checkGears([one('g1','コンテナ','個','作業小屋',[-60,120],[-8,118]),one('g2','平コンテナ','個','作業小屋',[-60,40]),one('g3','鍬','本','',[-60,3]),one('g4','一輪車','台','',[-60,2])]);
}
function loadGears() {
  gearBroken=false;gears=[];
  try{
    gearSnapshot=localStorage.getItem(gearKey());
    gears=gearSnapshot!==null?checkGears(JSON.parse(gearSnapshot)):isDemo()?sampleGears():[];
  }catch{gearBroken=true}
}
function saveGears(list) {
  try{
    if(gearBroken||localStorage.getItem(gearKey())!==gearSnapshot){
      loadGears();
      if(dialog.open){editorGuard=null;dialog.close()}
      render();notice('道具を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkGears(list), text=JSON.stringify(data);
    localStorage.setItem(gearKey(),text);
    gearSnapshot=text;gears=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

// ---- ホームの小さい札（2026-12-25 本人「道具を管理するっていうボタンから」。農機具・道具・資材・貸し借りをここにまとめる）
const machineNear=()=>{const n=machineDues().filter(x=>x.near).length;return n?[`整備が近い ${n}件`]:[]};
function goodsNear() {
  const low=lowGoods().length, aged=oldGoods().map(goodsState), over=aged.filter(s=>s.over).length, old=aged.length-over;
  return [low?`残り少ない ${low}つ`:'',over?`期限切れ ${over}つ`:'',old?`期限が近い ${old}つ`:''].filter(Boolean);
}
// 1つ目の道具（たいていコンテナ）の空きか数。
function gearFirst(list=gearList()) {
  const g=list[0];if(!g)return '';
  const n=gearRest(g,gearCount(g)), free=gearFree(g,gearCount(g),g.unit)&&n>=0;
  return `${esc(g.name)} <span class="nowrap">${free?gearFreeWord(g)+fmt(n)+g.unit:gearText(g)}</span>`;
}
const unbroken=(a,mark)=>a.map(s=>`<span class="nowrap">${s}</span>`).join(mark);
function toolsTile() {
  const near=[...machineNear(),...goodsNear()];
  return homeTile('道具を<wbr>管理する',unbroken(near,'<br>')||gearFirst()||(machines.length?`農機具 ${machines.length}台`:'数・整備・貸し借り'),'<img src="assets/crate.svg" alt="">','data-page="gears"',near.length?'toolbox near':'toolbox');
}
const gearTrouble=()=>gearBroken?'<section class="panel machine-panel gear-trouble"><p class="map-note">道具を読み込めませんでした。畑の記録はそのまま使えます。</p></section>':'';

// ---- 一覧
const gearCard=g=>{const free=gearFree(g,gearCount(g),g.unit);return `<button type="button" class="machine-card gear-card" data-gear="${g.id}">${gearPic(g.name)}<span><b>${esc(g.name)}</b>${g.place?`<small>${esc(g.place)}</small>`:''}${free?`<small class="gear-free">${free}</small>`:''}</span><strong>${fmt(gearCount(g))}<small>${g.unit}</small></strong>${icon('right',18)}</button>`};
const gearRows=list=>`<div class="gear-rows" role="group" aria-label="道具">${gearList(list).map(gearCard).join('')}</div>`;
// 「道具を管理する」の画面。農機具も道具も資材も、ここから1回で選べる。
const toolTile=(attrs,mark,name,body,near=false)=>`<button type="button" class="tool-tile ${near?'near':''}" ${attrs}>${mark}<b>${esc(name)}</b>${body}</button>`;
const toolAdd=(attrs,label)=>`<button type="button" class="tool-tile add" ${attrs} aria-label="${label}">${icon('plus',30)}<b>足す</b></button>`;
function machineTool(m) {
  const due=machineDues([m])[0], last=logsOf(m)[0], lent=machineLent(m);
  const lines=lent?[lent.who,'に貸している']:due?[due.d.work,due.d.date&&daysUntil(due.d.date)<330?due.text.replace(/^\d{4}年/,''):due.text]:last?[last.work,relative(last.date)]:[m.model||m.place];
  return toolTile(`data-machine="${m.id}"`,machinePic(m),m.name,lines.filter(Boolean).map(s=>`<small>${esc(s)}</small>`).join(''),!lent&&due?.near);
}
function gearTool(g) {
  const free=gearFree(g,gearCount(g),g.unit), n=gearRest(g,gearCount(g));
  return toolTile(`data-gear="${g.id}"`,gearPic(g.name),g.name,`<strong>${fmt(gearCount(g))}<small>${g.unit}</small></strong>${!free?'':n<0?`<small class="over">数が${fmt(-n)}${g.unit}合いません</small>`:`<small class="free">${gearFreeWord(g)}${fmt(n)}${g.unit}</small>`}${!free&&g.place?`<small>${esc(g.place)}</small>`:''}`);
}
// どの枠も、はじめは閉じておく（2026-12-25 本人「最初は閉じてた方がいいなアコーディオン的に」）。
// 開いた枠は、物を直して戻っても開いたまま。ホームへ戻ると、また閉じる（render）。
const toolOpen=new Set();
// near＝閉じていても見せる知らせ。calm＝知らせが無いときの一言。
function toolPanel(key,title,near,calm,body) {
  const open=toolOpen.has(key);
  return `<section class="panel tool-panel" id="${key}-panel"><h2><button type="button" class="tool-head" data-tool-open="${key}" aria-expanded="${open}" aria-controls="${key}-body"><span><b>${title}</b><small ${near.length?'class="near"':''}>${unbroken(near,'　')||calm||'まだ記録なし'}</small></span>${icon('down',24)}</button></h2>
    <div class="tool-body" id="${key}-body" ${open?'':'hidden'}>${body}</div></section>`;
}
const gearsFor=use=>gearList().filter(g=>gearUse(g)===use);
const gearWrong=list=>{const n=list.filter(g=>gearFree(g,gearCount(g),g.unit)&&gearRest(g,gearCount(g))<0).length;return n?[`数が合わない ${n}つ`]:[]};
function gearPanel(use) {
  if(gearBroken)return '';
  const list=gearsFor(use), more=list.length-3;
  const calm=use==='carry'?gearFirst(list):unbroken(list.slice(0,3).map(g=>esc(g.name)),'・')+(more>0?`　<span class="nowrap">ほか${more}つ</span>`:'');
  return toolPanel(use,gearUses[use],gearWrong(list),calm,`<div class="tool-grid">${list.map(gearTool).join('')}${toolAdd(`data-gear-add="${use}"`,gearUses[use]+'を足す')}</div>`);
}
function gearScreen() {
  return `<button class="link back-link" data-page="home">${icon('left',18)}ホーム</button>
    ${titleRow('道具を管理する','')}
    ${machineTrouble()}${gearTrouble()}${goodsTrouble()}${loanTrouble()}
    ${machineBroken?'':toolPanel('machine','農機具',machineNear(),machines.length?machines.length+'台':'',`<div class="tool-grid">${machines.map(machineTool).join('')}${toolAdd('data-machine-new','農機具を足す')}</div>${machines.length?`<button type="button" class="link center" data-page="machines">整備の記録 ${icon('right',17)}</button>`:''}`)}
    ${gearPanel('hand')}${gearPanel('carry')}
    ${goodsPanel()}${loanPanel()}`;
}
function gearPicker(use) {
  if(gearBroken)return notice('道具を読み込めません。バックアップから復元してください。');
  sheet(gearUses[use]+'を足す'+demoMark(),`<div class="sheet-body options tool-pick"><div class="work-tiles">${gearKinds.map(([name,,,,kindUse],n)=>kindUse!==use||gearNamed(name)?'':
    `<button type="button" data-gear-new="${n}" data-gear-use="${use}">${gearPic(name)}<span>${name}</span></button>`).join('')}<button type="button" class="quick-full" data-gear-new="" data-gear-use="${use}">${icon('pen',30)}<span>自分で書く</span></button></div></div>`);
}

// ---- 数を入れる・直す
// 全角や「1,200」「120個」も受け取る。空なら ''、だめなら null。
function readCount(raw) {
  const s=raw.normalize('NFKC').replace(/[,\s]/g,'').replace(/[^\d.\-]$/,'');
  return !s?'':/^\d{1,6}$/.test(s)?Number(s):null;
}
// g＝入っている道具を直すとき。kind＝絵を押して足すとき（-1 は自分で書く）。
function gearSheet(g=null,kind=-1,values=null,use='hand') {
  if(gearBroken)return notice('道具を読み込めません。バックアップから復元してください。');
  const [name='',,unit='個']=gearKinds[kind]||[], v=values||(g?{name:g.name,qty:String(gearCount(g)),unit:g.unit,place:g.place,use:gearUse(g)}:{name,qty:'',unit,place:'',use});
  const spots=[...new Set([...places.filter(p=>p.house||p.kind==='home').map(p=>p.name),...gears.map(x=>x.place),...machines.map(x=>x.place)].filter(Boolean))];
  const past=g?[...g.log].reverse().slice(0,8):[];
  sheet((g?esc(g.name):name||gearUses[v.use]+'を足す')+demoMark(),`<form id="gear-form"><div class="sheet-body options">
      <div class="gear-count">${g||name?gearPic(g?.name||name):''}<div class="fridge-count"><button type="button" class="outline" data-add="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
        <input name="qty" type="text" inputmode="numeric" maxlength="9" value="${esc(v.qty)}" placeholder="0" autocomplete="off" aria-label="いまの数">
        <button type="button" class="outline" data-add="1" aria-label="1つ増やす">${icon('plus',26)}</button>
        <select name="unit" aria-label="数の単位">${opts(gearUnits,v.unit)}</select></div>
        ${g?'<p id="gear-after" role="status"></p><p class="gear-free" id="gear-free"></p>':''}</div>
      <div class="event-fields"><label class="event-field"><span>名前</span><input name="name" maxlength="30" value="${esc(v.name)}" ${g||name?'':`placeholder="例　${v.use==='carry'?'収穫かご':'草かき'}"`} autocomplete="off"></label>
        <label class="event-field"><span>置き場所</span><input name="place" maxlength="40" value="${esc(v.place)}" placeholder="例　作業小屋" list="gear-places" autocomplete="off"></label>
        ${g?`<label class="event-field"><span>種類</span><select name="use">${Object.entries(gearUses).filter(([k])=>k!=='goods'||v.use===k).map(([k,s])=>`<option value="${k}" ${v.use===k?'selected':''}>${s}</option>`).join('')}</select></label>`:`<input type="hidden" name="use" value="${v.use}">`}</div>
      <datalist id="gear-places">${opts(spots,'')}</datalist>
      ${past.length>1?`<div class="fridge-part"><h3>これまでの数</h3><dl>${past.map((r,n)=>{
        const old=g.log[g.log.length-2-n], diff=old?r.count-old.count:0;
        return `<div><dt>${relative(r.date)}</dt><dd>${fmt(r.count)}${g.unit}${diff?`<small>${diff>0?'+':'−'}${fmt(Math.abs(diff))}</small>`:'<small></small>'}</dd></div>`;
      }).join('')}</dl></div>`:''}
    </div>
    <div class="sheet-foot">${g?`<button type="button" class="delete" id="gear-remove">${icon('trash',18)}削除</button>`:'<button type="button" data-action="close" class="outline">キャンセル</button>'}
      <button type="submit" class="primary">${icon('check',21)}保存</button></div></form>`);
  const form=$('#gear-form'), f=form.elements, note=$('#gear-after');
  const preview=()=>{
    if(!note)return;
    const n=readCount(f.qty.value), old=gearCount(g);
    note.innerHTML=typeof n==='number'&&n!==old?`${fmt(old)}${g.unit} → <b>${fmt(n)}${f.unit.value}</b>`:`${relative(g.log.at(-1).date)}の数です`;
    $('#gear-free').innerHTML=typeof n==='number'?gearFree(g,n,f.unit.value):'';
  };
  preview();
  form.addEventListener('input',preview);
  form.addEventListener('click',e=>{
    const add=e.target.closest('[data-add]')?.dataset.add;
    if(add){f.qty.value=String(Math.min(999999,Math.max(0,(readCount(f.qty.value)||0)+Number(add))));preview()}
  });
  f.qty.addEventListener('focus',()=>f.qty.select());
  guardForm(form,x=>{const now=g&&gears.find(y=>y.id===g.id);if(!g||now)gearSheet(now,kind,x,x.use)},!!values);
  if(g)$('#gear-remove').onclick=()=>removeGear(g);
  else if(!values)(name?f.qty:f.name).focus();
  form.onsubmit=e=>{
    e.preventDefault();
    const count=readCount(f.qty.value), called=f.name.value.trim();
    if(!called){notice('名前を入れてください。');f.name.focus();return}
    if(typeof count!=='number'){notice(count===''?'数を入れてください。':'数は、0から999999までの数字で入れてください。');f.qty.focus();return}
    if(gearNamed(called,g?.id)){notice(`「${called}」はもうあります。別の名前にしてください。`);f.name.focus();return}
    putGear(g,{name:called,unit:f.unit.value,place:f.place.value.trim(),use:f.use.value,count});
  };
}
const swapGear=(id,next)=>saveGears(gears.some(g=>g.id===id)?gears.flatMap(g=>g.id===id?next||[]:g):next?[...gears,next]:gears);
function putGear(old,{count,...rest}) {
  // 同じ日に入れ直した数は、その日の数として書きかえる。日付をさかのぼった端末でも、順番は崩さない。
  const last=old?.log.at(-1), date=last&&last.date>today()?last.date:today();
  const log=!old?[{date,count}]:last.count===count?old.log:[...old.log.filter(r=>r.date!==date),{date,count}].slice(-gearLogMost);
  const made={id:old?.id||identifier(),...rest,log,updated:Date.now()}, startedIn=mode;
  if(!swapGear(made.id,made))return;
  // 種類を変えた物は、移った先の枠を開いて見せる。
  if(page==='gears')toolOpen.add(made.use);
  editorGuard=null;dialog.close();render();
  notice(old&&last.count===count?`「${made.name}」を保存しました`:`${made.name}を${gearText(made)}にしました`,'取り消す',()=>{if(mode===startedIn&&swapGear(made.id,old)){render();notice('取り消しました')}});
}
function removeGear(g) {
  const startedIn=mode;
  if(!swapGear(g.id,null))return;
  editorGuard=null;dialog.close();render();
  notice(`「${g.name}」を消しました`,'元に戻す',()=>{if(mode===startedIn&&swapGear(g.id,g)){render();notice('元に戻しました')}});
}
document.addEventListener('click',e=>{
  const d=e.target.closest?.('button')?.dataset;
  if(!d)return;
  if(d.toolOpen){
    const key=d.toolOpen, open=!toolOpen.has(key), panel=$(`#${key}-panel`);
    toolOpen[open?'add':'delete'](key);
    panel.querySelector('.tool-head').setAttribute('aria-expanded',open);panel.querySelector('.tool-body').hidden=!open;
    // 下のメニューに隠れる分は、上へ動かす。1画面に入らない長さなら、見出しを上に合わせる。
    const r=panel.getBoundingClientRect();
    if(open&&r.bottom>innerHeight-104)panel.scrollIntoView({block:r.height>innerHeight-200?'start':'end'});
  }
  if('gearAdd' in d)gearPicker(d.gearAdd);
  if('gearNew' in d)gearSheet(null,d.gearNew===''?-1:+d.gearNew,null,d.gearUse);
  const g=d.gear&&gears.find(x=>x.id===d.gear);
  if(g)gearSheet(g);
});
