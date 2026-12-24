'use strict';

// 冷蔵庫にしまったキウイの出し入れ。別の台帳は作らず、ふだんの作業の記録に stock を付ける（取り消し・日誌・カレンダー・控えは、そのまま使える）。
// stock＝{dir,qty,unit,at}。dir は in＝入れた、out＝出した、count＝数え直した残り、check＝点検。at は書いた時刻で、同じ日の中の順番に使う。
// 出荷した量（qty・unit）とは分けて持つ。「3コンテナ出して、12箱にして出荷した」と書けるようにするため。
const fridgeCrop='kiwi';
const fridgeWorks={
  出荷:{dir:'out',label:'出荷した',title:'冷蔵庫から出荷した'}, 追熟:{dir:'out',label:'追熟に<wbr>出した',title:'冷蔵庫から追熟に出した'},
  自家用:{dir:'out',label:'食べた・<wbr>あげた',title:'家で食べた・あげた'}, 廃棄:{dir:'out',label:'傷んで<wbr>捨てた',title:'傷んで捨てた'},
  冷蔵庫の点検:{dir:'check',label:'点検した',title:'冷蔵庫の点検'}, 貯蔵:{dir:'in',label:'前から入っていた',title:'いま入っている数'}, 数え直し:{dir:'count',label:'数え直した',title:'いまの数に直す'}
};
const milli=n=>Math.round(Number(n)*1000);
// キウイは、とったらそのまま冷蔵庫に入れる（12-23 本人）。だから収穫の数が、そのまま入れた数になる。
// stored＝収穫を記録した時刻。同じ日に数え直したときの順番に使う。これの無い前の版の収穫は、「入れた」と二重にならないように数えない。
const keepsHarvest=r=>r.done&&r.crop===fridgeCrop&&r.work==='収穫';
const stockOf=r=>r.stock||(keepsHarvest(r)&&r.stored&&r.qty?{dir:'in',qty:r.qty,unit:r.unit,at:r.stored}:null);
function storeHarvest(rows) {
  const old=new Map(entries.map(r=>[r.id,r]));
  return rows.map(r=>{
    if(!keepsHarvest(r)||r.stored)return r;
    const was=old.get(r.id), stored=was&&keepsHarvest(was)?was.stored:Date.now();
    return stored?{...r,stored}:r;
  });
}
const stockAmounts=list=>list.map(([unit,n])=>`${fmt(n/1000)} ${unit}`).join('・');
const stockQty=s=>`${fmt(s.qty)} ${s.unit}`;
// 出荷した量と、冷蔵庫から出した数が同じ間は、片方を直したらもう片方もそろえる。
const stockLinked=r=>!!r.stock?.qty&&r.qty===r.stock.qty&&r.unit===r.stock.unit;

function checkStock(s,work) {
  if(!s||!Object.hasOwn(fridgeWorks,work)||fridgeWorks[work].dir!==s.dir||!units.includes(s.unit)||!Number.isSafeInteger(s.at)||typeof s.qty!=='string'||
    (s.dir==='check'?s.qty!=='':!/^\d{1,8}(\.\d{1,3})?$/.test(s.qty)||s.dir!=='count'&&Number(s.qty)<=0))throw Error();
  return {dir:s.dir,qty:s.qty,unit:s.unit,at:s.at};
}
// 入れた・出した・数え直したを日付の順にたどって、いまの残りを出す。
function fridgeState(rows=logs()) {
  const list=rows.filter(r=>r.done&&r.crop===fridgeCrop&&stockOf(r)).sort((a,b)=>a.date.localeCompare(b.date)||stockOf(a).at-stockOf(b).at), left=new Map();
  let moved=new Map(), since='', checked='';
  for(const r of list) {
    const {dir,qty,unit}=stockOf(r), n=milli(qty), old=left.get(unit)||0;
    if(dir==='check'){checked=r.date;continue}
    // 空になってから入れた分は、そこから新しく数える。
    if(dir!=='out'&&![...left.values()].some(n=>n>0)){since=r.date;moved=new Map();checked=''}
    left.set(unit,dir==='in'?old+n:dir==='out'?old-n:n);
    if(!moved.has(r.work))moved.set(r.work,new Map());
    const sum=moved.get(r.work);
    sum.set(unit,(sum.get(unit)||0)+(dir==='count'?n-old:n));
  }
  return {list,left:[...left].filter(([,n])=>n>0),short:[...left].filter(([,n])=>n<0).map(([u,n])=>[u,-n]),moved,since,checked};
}
// 日誌や一覧に添える言葉。出荷した量と同じ数なら、くり返さない。
function stockText(r) {
  const s=r.stock;
  return !s||s.dir==='check'?'':s.dir==='in'?`冷蔵庫に ${stockQty(s)}`:s.dir==='count'?`残り ${stockQty(s)}`:`冷蔵庫から${stockLinked(r)?'':` ${stockQty(s)}`}`;
}
const fridgeAge=s=>{const n=daysFrom(s.since,today());return `${md(s.since)}に入れて${n?`から${n}日`:'、今日が初日'}`};

const checkedText=s=>s.checked===today()?'今日、点検しました':`前の点検は${relative(s.checked)}`;

// ---- ホームの小さい札
function fridgeTile() {
  const s=fridgeState(), month=+today().slice(5,7), some=s.left.length||s.short.length;
  // とり入れの前（5〜9月）で空のときは、出さない。
  if(!some&&(!activeCrops.includes(fridgeCrop)||month>4&&month<10))return '';
  return homeTile('冷蔵庫',s.left.length?s.left.map(x=>`<span class="nowrap">${stockAmounts([x])}</span>`).join(' '):some?'数え直しが要ります':s.list.length?'空です':'数を入れる',icon('snow',26),`data-fridge="${some||s.list.length?'':'貯蔵'}"`,s.short.length?'fridge near':'fridge');
}
// ---- 「収穫・出荷」に出す札
function fridgePanel() {
  const s=fridgeState();
  if(!s.left.length&&!s.short.length) {
    if(!activeCrops.includes(fridgeCrop))return '';
    return `<section class="panel machine-panel fridge-panel map-empty"><span>${icon('snow',22)}${s.list.length?'冷蔵庫のキウイは、もう空です':'冷蔵庫のキウイも記録できます'}</span>
      <button class="outline" data-fridge="${s.list.length?'':'貯蔵'}">${s.list.length?'見る':'数を入れる'}</button></section>`;
  }
  return `<section class="panel machine-panel fridge-panel"><div class="panel-top"><h2>${icon('snow',23)}冷蔵庫</h2>
      <button class="link" data-fridge>出し入れ ${icon('right',17)}</button></div>
    <button type="button" class="machine-card fridge-card ${s.short.length?'near':''}" data-fridge>${pic(fridgeCrop)}<span><small>キウイの残り</small><b>${s.left.length?s.left.map(x=>`<span class="nowrap">${stockAmounts([x])}</span>`).join('　'):'数え直しが要ります'}</b>
      <small>${fridgeAge(s)}</small>${s.checked?`<small>${checkedText(s)}</small>`:''}</span>${icon('right',19)}</button></section>`;
}
const shortNote=s=>s.short.length?`<p class="fridge-short">記録の上では、${stockAmounts(s.short)}多く出ています。入れた分の記録が抜けていないかを見るか、「数え直す」で今の数に合わせてください。</p>`:'';

// ---- 冷蔵庫を開いたとき
const fridgeRow=r=>`<button type="button" class="recent-row" data-edit="${r.id}">${workPic(r.work,r.crop)}
  <span class="record-body"><b>${fridgeWorks[r.work]?.label||'収穫した'}${stockOf(r).qty?`　<span class="nowrap">${stockQty(stockOf(r))}</span>`:''}</b>${r.field||r.note?`<span>${esc([r.field,r.note].filter(Boolean).join('　'))}</span>`:''}</span>
  ${r.photos?photoImg(r.photos[0],'写真あり'):''}<time datetime="${r.date}">${relative(r.date)}</time>${icon('right',18)}</button>`;
function fridgeSheet(all=false) {
  const s=fridgeState(), rows=[...s.list].reverse(), shown=all?rows:rows.slice(0,6), some=s.left.length>0;
  // 入れるのは収穫の記録から。ここには、出す・確かめる作業だけを並べる。
  const works=some?Object.keys(fridgeWorks).filter(w=>!['貯蔵','数え直し'].includes(w)):[];
  const facts=[s.since&&some?fridgeAge(s):'',some?s.checked?checkedText(s):'点検の記録はまだなし':''].filter(Boolean);
  sheet(`冷蔵庫${demoMark()}`,`<div class="sheet-body options fridge-sheet">
    <div class="fridge-head">${pic(fridgeCrop)}<div><p>キウイの残り</p>${some?s.left.map(([u,n])=>`<strong>${fmt(n/1000)} <small>${u}</small></strong>`).join(''):`<strong>${s.list.length?'空':'まだ数が入っていません'}</strong>`}
      ${facts.map(f=>`<p>${f}</p>`).join('')}</div></div>
    ${shortNote(s)}
    ${some?`<fieldset><legend>したことを押すと、記録できます</legend><div class="work-tiles">${works.map(w=>
      `<button type="button" data-fridge="${w}">${workPic(w,fridgeCrop)}<span>${fridgeWorks[w].label}</span></button>`).join('')}</div></fieldset>`:
      `<p>収穫した数を記録すると、ここに足されます。</p>${s.list.length?'':`<button type="button" class="primary tall" data-fridge="貯蔵">いま入っている数を入れる</button>`}`}
    ${s.list.length?`<button type="button" class="setting" data-fridge="数え直し">${icon('list',22)}残りを数え直す${icon('right')}</button>`:''}
    ${s.moved.size?`<div class="fridge-part"><h3>${md(s.since)}からの合計</h3><dl>${[...s.moved].map(([w,sum])=>{
      const list=[...sum].filter(([,n])=>n), sign=w==='数え直し'?n=>n>0?'+':'−':()=>'';
      return list.length?`<div><dt>${w==='貯蔵'?'前から':w==='数え直し'?'数え直しの差':esc(w)}</dt><dd>${list.map(([u,n])=>`${sign(n)}${fmt(Math.abs(n)/1000)} ${u}`).join('・')}</dd></div>`:'';
    }).join('')}</dl></div>`:''}
    ${rows.length?`<div class="fridge-part"><h3>出し入れの記録</h3>${shown.map(fridgeRow).join('')}
      ${rows.length>shown.length?`<button type="button" class="link center" data-fridge data-all>ほか${rows.length-shown.length}件を見る</button>`:''}</div>`:''}
    </div>`);
  fillPhotos(dialog);
}
function fridgeSave(made,row) {
  const plan=row?null:planFor(made)||null, next=closing(plan,made), old=row||plan;
  if(!save(old?entries.map(r=>r.id===old.id?next:r):[...entries,next]))return;
  finished(plan);
  if(page==='calendar')selected=next.date;
  if(page==='totals')period=next.date;
  if(page==='journal'&&!row){filter=emptyFilters();remember()}
  render();
  recordSheet(next,{fresh:!row,undo:row?undefined:new Map([[next.id,plan]])});
}
const fridgeEntry=(work,date,stock,more={})=>({id:identifier(),crop:fridgeCrop,field:'',date,work,done:true,qty:'',unit:'kg',note:'',updated:Date.now(),stock,...more});
// 点検は、押しただけで記録する。気づいたことと写真は、そのあとの画面で足す。
const fridgeCheck=()=>fridgeSave(fridgeEntry('冷蔵庫の点検',today(),{dir:'check',qty:'',unit:fridgeState().list.map(stockOf).at(-1)?.unit||'コンテナ',at:Date.now()}));

// ---- 数を入れる画面。row＝もう書いてある記録に数を付ける・直すとき。
function fridgeForm(work,row=null) {
  const {dir,title}=fridgeWorks[work], s=fridgeState(logs().filter(r=>r.id!==row?.id)), old=row?.stock, last=s.list.map(stockOf).at(-1)?.unit;
  // 出すときは、いま入っている単位だけから選ぶ。
  const choices=dir==='out'?[...new Set([...(old?[old.unit]:[]),...s.left.map(([u])=>u)])]:units;
  if(!choices.length)return fridgeSheet();
  const unit=old?.unit||[row?.qty?row.unit:'',last,'コンテナ'].find(u=>choices.includes(u))||choices[0], have=u=>s.left.find(([k])=>k===u)?.[1]||0;
  const start=old?.qty||(row?.qty&&row.unit===unit?row.qty:'');
  const used=dir==='out'?lately([...s.list].reverse().filter(r=>stockOf(r).dir==='out'),r=>stockQty(r.stock),3).map(r=>r.stock):[];
  sheet(`${title}${demoMark()}`,`<form id="fridge-form"><div class="sheet-body options">
    ${dir==='check'?'':`<div class="record-part"><label for="fridge-qty">${dir==='out'?'出した数':'いま入っている数'}</label>
      <div class="fridge-count"><button type="button" class="outline" data-add="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
        <input id="fridge-qty" name="qty" type="text" inputmode="decimal" maxlength="12" value="${esc(start)}" placeholder="0" autocomplete="off">
        <button type="button" class="outline" data-add="1" aria-label="1つ増やす">${icon('plus',26)}</button>
        ${choices.length>1?`<select name="unit" aria-label="数の単位">${opts(choices,unit)}</select>`:`<b>${choices[0]}</b><input type="hidden" name="unit" value="${choices[0]}">`}</div>
      ${dir==='out'?`<div class="chips" role="group" aria-label="数を選ぶ">${used.map(x=>`<button type="button" data-set="${x.qty}" data-unit="${x.unit}">${stockQty(x)}</button>`).join('')}
        ${s.left.map(([u,n])=>`<button type="button" data-set="${n/1000}" data-unit="${u}">全部（${fmt(n/1000)} ${u}）</button>`).join('')}</div>`:''}
      <p id="fridge-after" role="status"></p></div>`}
    <label>${dir==='in'?'収穫した日':'日付'}<input type="date" name="date" min="1900-01-01" max="${today()}" value="${row?.date||today()}" required></label>
    ${old&&crops[fridgeCrop].tasks.includes(work)?`<button type="button" class="link center" id="fridge-unlink">冷蔵庫の数には入れない</button>`:''}
    </div><div class="sheet-foot"><button type="button" data-action="close" class="outline">キャンセル</button><button type="submit" class="primary">${icon('check',21)}${row?'保存':'記録する'}</button></div></form>`);
  const form=$('#fridge-form'), f=form.elements;
  // 0 も書けるのは、数え直したときだけ。
  const read=()=>dir==='count'&&/^0+(\.0+)?$/.test(f.qty.value.normalize('NFKC').trim())?'0':readQty(f.qty.value);
  const over=q=>dir==='out'&&milli(q)>have(f.unit.value);
  function preview() {
    if(!f.qty)return;
    const q=read(), u=f.unit.value, had=have(u), text=n=>`${fmt(n/1000)} ${u}`, note=$('#fridge-after');
    note.classList.toggle('warn',!!q&&over(q));
    note.innerHTML=dir==='count'?`記録の上では ${text(had)}です`:!q?had?`いまの残りは ${text(had)}です`:'':over(q)?`残りは ${text(had)}です`:`残り ${fmt(had/1000)} → <b>${text(had+(dir==='in'?1:-1)*milli(q))}</b>`;
  }
  preview();
  form.addEventListener('input',preview);
  form.addEventListener('change',preview);
  form.addEventListener('click',e=>{
    const b=e.target.closest('button'), d=b?.dataset;
    if(d?.add){f.qty.value=String(Math.max(0,milli(read()||0)+1000*d.add)/1000||(dir==='count'?0:''));preview()}
    if(d?.set){f.unit.value=d.unit;f.qty.value=d.set;preview()}
    if(b?.id==='fridge-unlink'){const {stock,...rest}=row;fridgeSave({...rest,updated:Date.now()},row)}
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const date=f.date.value;
    if(!date||date>today())return notice('日付は今日までの日を選んでください。');
    let qty='';
    if(f.qty) {
      qty=read();
      if(!qty){notice(qty===null?qtyHelp:'数を入れてください。');f.qty.focus();return}
      if(over(qty)){notice(`残りは ${fmt(have(f.unit.value)/1000)} ${f.unit.value}です。実際の数と合わないときは、先に「数え直す」で直してください。`);f.qty.focus();return}
    }
    const unit=f.unit?.value||old.unit, stock={dir,qty,unit,at:old?.at||Date.now()};
    // 出荷は「収穫・出荷」の集計にも入れる。箱数などを別に書いてあれば、そちらは変えない。
    const shipped=work==='出荷'&&(!row?.qty||stockLinked(row))?{qty,unit}:{};
    fridgeSave(row?{...row,date,stock,updated:Date.now(),...shipped}:fridgeEntry(work,date,stock,shipped),row);
  });
}
// 記録したあとの画面に出す、冷蔵庫の数。
function fridgeLine(row) {
  row=entries.find(r=>r.id===row.id)||row;
  if(!row.done||row.crop!==fridgeCrop)return '';
  const s=fridgeState(), now=s.left.length?stockAmounts(s.left):'なし';
  if(keepsHarvest(row))return row.stored&&row.qty?`<div class="fridge-line">${icon('snow',22)}<p>冷蔵庫に ${stockQty(row)}<br>いまの残り <b>${now}</b></p></div>${shortNote(s)}`:'';
  if(!Object.hasOwn(fridgeWorks,row.work))return '';
  const {dir}=fridgeWorks[row.work];
  if(row.stock)return `<div class="fridge-line">${icon('snow',22)}<p>${row.stock.dir==='check'?'':`${{in:'冷蔵庫に',out:'冷蔵庫から',count:'数え直して'}[dir]} ${stockQty(row.stock)}<br>`}いまの残り <b>${now}</b></p></div>${shortNote(s)}`;
  if(dir==='out'&&!s.left.length)return '';
  return `<button type="button" class="setting" data-fridge-row="${row.id}">${icon('snow',22)}<span>${dir==='in'?'冷蔵庫に入れた数を書く':'冷蔵庫の残りから引く'}${s.left.length?`<small>いまの残り ${now}</small>`:''}</span>${icon('right')}</button>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-fridge],[data-fridge-row]'), work=b?.dataset.fridge, id=b?.dataset.fridgeRow;
  if(!b)return;
  if(id){
    const row=entries.find(r=>r.id===id), form=$('#record');
    if(row&&!(form&&photosWaiting(form)))fridgeForm(row.work,row);
  }
  else if(!work)fridgeSheet('all' in b.dataset);
  else if(fridgeWorks[work].dir==='check')fridgeCheck();
  else fridgeForm(work);
});
