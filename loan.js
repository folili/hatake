'use strict';

// 貸し借り（誰に、何を、いくつ、いつ。2026-12-25 本人）。
// loans＝[{id,dir,who,name,gear,machine,qty,unit,date,backs:[{date,count}],updated}]
// dir＝lend（貸した）か borrow（借りた）。gear・machine＝登録してある道具・農機具の番号（自分で書いた物は両方とも空）。backs＝返ってきた日と数。
let loans=[], loanSnapshot=null, loanBroken=false, loanPast=false;
const loanKey=()=>storageKey+'loans.'+mode, loansMost=2000;
const loanWords={lend:['貸した','返ってきた','に貸している','貸した日','貸した相手'],borrow:['借りた','返した','から借りている','借りた日','借りた相手']};
const loanOf=id=>loans.find(l=>l.id===id);
const loanLeft=l=>l.backs.reduce((n,r)=>n-r.count,l.qty);
const loanGear=l=>l.gear&&gears.find(g=>g.id===l.gear), loanMachine=l=>l.machine&&machineOf(l.machine);
// 道具の名前や単位をあとで直したら、貸し借りもその名前で出す。
const loanName=l=>(loanGear(l)||loanMachine(l)||l).name;
const loanUnit=l=>(loanGear(l)||l).unit;
const loanText=(l,n=loanLeft(l))=>`${fmt(n)}${loanUnit(l)}`;
const loanPic=l=>loanMachine(l)?machinePic(loanMachine(l)):ownPic(loanName(l));
// 自分で書いた名前に「トラクター」などが入っていたら、農機具の絵にする。
const ownPic=name=>{const kind=gearKind(name)<0&&Object.keys(machineKinds).find(k=>k!=='tools'&&plain(name).includes(plain(machineKinds[k].name)));return kind?machinePic({kind}):gearPic(name)};
const openLoans=()=>loans.filter(l=>loanLeft(l)>0).sort((a,b)=>a.date.localeCompare(b.date)||a.updated-b.updated);
const closedLoans=()=>loans.filter(l=>!loanLeft(l)).sort((a,b)=>b.backs.at(-1).date.localeCompare(a.backs.at(-1).date)||b.updated-a.updated);
// その道具を、いま貸している数と借りている数。but＝直している途中の貸し借りは入れない。
const loanSum=(gear,dir,but='')=>gear?loans.reduce((n,l)=>n+(l.gear===gear&&l.dir===dir&&l.id!==but?loanLeft(l):0),0):0;
const machineLent=m=>openLoans().find(l=>l.machine===m.id&&l.dir==='lend');

function checkLoans(data) {
  const ids=new Set(), fail=()=>{throw Error()}, day=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&dateKey(asDate(s))===s&&s>='1900-01-01'&&s<='2100-12-31', count=n=>Number.isInteger(n)&&n>0&&n<=999999;
  const words=s=>typeof s==='string'&&s.trim()&&s.length<=30, link=s=>typeof s==='string'&&/^[\w-]{0,80}$/.test(s);
  if(!Array.isArray(data)||data.length>loansMost)fail();
  return data.map(l=>{
    if(!l||typeof l.id!=='string'||!/^[\w-]{1,80}$/.test(l.id)||ids.has(l.id)||!Object.hasOwn(loanWords,l.dir)||!words(l.who)||!words(l.name)||!link(l.gear)||!link(l.machine)||l.gear&&l.machine||
      !count(l.qty)||!gearUnits.includes(l.unit)||!day(l.date)||!Number.isSafeInteger(l.updated)||!Array.isArray(l.backs)||l.backs.length>100||l.backs.some(r=>!r||!day(r.date)||!count(r.count))||loanLeft(l)<0)fail();
    ids.add(l.id);
    return {id:l.id,dir:l.dir,who:l.who,name:l.name,gear:l.gear,machine:l.machine,qty:l.qty,unit:l.unit,date:l.date,backs:l.backs.map(({date,count})=>({date,count})),updated:l.updated};
  });
}
const sampleLoans=()=>checkLoans([{id:'k1',dir:'lend',who:'直売所',name:'コンテナ',gear:'g1',machine:'',qty:10,unit:'個',date:addDays(today(),-5),backs:[],updated:1}]);
function loadLoans() {
  loanBroken=false;loans=[];
  try{
    loanSnapshot=localStorage.getItem(loanKey());
    loans=loanSnapshot!==null?checkLoans(JSON.parse(loanSnapshot)):isDemo()?sampleLoans():[];
  }catch{loanBroken=true}
}
function saveLoans(list) {
  try{
    if(loanBroken||localStorage.getItem(loanKey())!==loanSnapshot){
      loadLoans();
      if(dialog.open){editorGuard=null;dialog.close()}
      render();notice('貸し借りを読み直しました。もう一度お試しください。');return false;
    }
    const data=checkLoans(list), text=JSON.stringify(data);
    localStorage.setItem(loanKey(),text);
    loanSnapshot=text;loans=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

// ---- 一覧
const loanTrouble=()=>loanBroken?'<section class="panel machine-panel loan-trouble"><p class="map-note">貸し借りを読み込めませんでした。畑の記録はそのまま使えます。</p></section>':'';
function loanRow(l) {
  const left=loanLeft(l), [,back,now]=loanWords[l.dir], last=l.backs.at(-1);
  return `<div class="loan-row"><button type="button" class="loan-main" data-loan="${l.id}">${loanPic(l)}<span><b>${esc(loanName(l))} <span class="nowrap">${loanText(l,left||l.qty)}</span></b>
    <small>${esc(l.who)}<span class="nowrap">${left?now:l.dir==='lend'?'から返ってきた':'に返した'}</span></small><small>${left?`${relative(l.date)}から${last?`　${loanText(l,l.qty-left)}は${back}`:''}`:relative(last.date)}</small></span></button>
    ${left?`<button type="button" class="outline" data-loan-back="${l.id}">${back}</button>`:''}</div>`;
}
function loanPanel() {
  if(loanBroken)return '';
  const open=openLoans(), past=closedLoans(), now=Object.entries(loanWords).map(([k,w])=>[w[2].replace(/^(に|から)/,''),open.filter(l=>l.dir===k).length]).filter(([,n])=>n).map(([s,n])=>`${s} ${n}件`);
  return toolPanel('loan','貸し借り',[],unbroken(now,'　')||(past.length?`済み ${past.length}件`:''),`${open.map(loanRow).join('')}
    <button type="button" class="outline loan-add" data-loan-add>${icon('plus',20)}貸した物・借りた物を足す</button>
    ${past.length?`<button type="button" class="link center" data-loan-past aria-expanded="${loanPast}">${loanPast?'済んだ貸し借りを閉じる':`済んだ貸し借りを見る（${past.length}件）`}</button>${loanPast?past.slice(0,50).map(loanRow).join(''):''}`:''}`);
}

// ---- 貸した・借りたを書く。l＝直すとき。
function loanSheet(l=null,values=null) {
  if(loanBroken)return notice('貸し借りを読み込めません。バックアップから復元してください。');
  const things=[...gearList().map(g=>({key:'gear:'+g.id,name:g.name,unit:g.unit,pic:gearPic(g.name)})),...machines.map(m=>({key:'machine:'+m.id,name:m.name,unit:'台',pic:machinePic(m)}))];
  const own=l&&(loanGear(l)?'gear:'+l.gear:loanMachine(l)?'machine:'+l.machine:'own');
  const v=values||(l?{dir:l.dir,thing:own,name:loanName(l),qty:String(l.qty),unit:loanUnit(l),who:l.who,date:l.date}:{dir:'lend',thing:things.length?'':'own',name:'',qty:'',unit:'個',who:'',date:today()});
  const people=[...new Set([...loans].sort((a,b)=>b.updated-a.updated).map(x=>x.who))].slice(0,30), back=l?l.qty-loanLeft(l):0;
  sheet((l?esc(loanName(l)):'貸した物・借りた物')+demoMark(),`<form id="loan-form"><div class="sheet-body options">
      <div class="segmented wide" role="group" aria-label="貸したか借りたか">${Object.entries(loanWords).map(([k,[s]])=>`<label><input type="radio" name="dir" value="${k}" ${v.dir===k?'checked':''}><span>${s}</span></label>`).join('')}</div>
      <input type="hidden" name="thing" value="${esc(v.thing)}">
      ${things.length?`<div class="work-tiles loan-things" role="group" aria-label="何を">${things.map(t=>`<button type="button" data-thing="${t.key}" aria-pressed="false">${t.pic}<span>${esc(t.name)}</span></button>`).join('')}<button type="button" class="quick-full" data-thing="own" aria-pressed="false">${icon('pen',28)}<span>自分で書く</span></button></div>`:''}
      <div class="event-fields"><label class="event-field" id="loan-name"><span>名前</span><input name="name" maxlength="30" value="${esc(v.name)}" placeholder="例　田植機" autocomplete="off"></label>
        <label class="event-field"><span id="loan-who"></span><input name="who" maxlength="30" value="${esc(v.who)}" autocomplete="off"></label></div>
      ${people.length?`<div class="chips loan-people" role="group" aria-label="前の相手から選ぶ">${people.slice(0,5).map(s=>`<button type="button" data-who="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}
      <div><div class="fridge-count"><button type="button" class="outline" data-add="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
        <input name="qty" type="text" inputmode="numeric" maxlength="9" value="${esc(v.qty)}" placeholder="0" autocomplete="off" aria-label="数">
        <button type="button" class="outline" data-add="1" aria-label="1つ増やす">${icon('plus',26)}</button>
        <select name="unit" aria-label="数の単位">${opts(gearUnits,v.unit||'個')}</select></div>
        <p class="gear-free" id="loan-free"></p></div>
      <div class="event-fields"><label class="event-field"><span id="loan-date"></span><input type="date" name="date" min="1900-01-01" max="${today()}" value="${esc(v.date)}" required></label></div>
      ${back?`<div class="fridge-part"><h3>${loanWords[l.dir][1]}数</h3><dl>${l.backs.map(r=>`<div><dt>${relative(r.date)}</dt><dd>${loanText(l,r.count)}</dd></div>`).join('')}</dl><button type="button" class="link" id="loan-undo">${loanWords[l.dir][1]}数を取り消す</button></div>`:''}
    </div>
    <div class="sheet-foot">${l?`<button type="button" class="delete" id="loan-remove">${icon('trash',18)}削除</button>`:'<button type="button" data-action="close" class="outline">キャンセル</button>'}
      <button type="submit" class="primary">${icon('check',21)}保存</button></div></form>`);
  const form=$('#loan-form'), f=form.elements;
  const preview=()=>{
    const key=f.thing.value, dir=f.dir.value, [kind,id]=key.split(':'), g=kind==='gear'&&gears.find(x=>x.id===id), n=readCount(f.qty.value);
    form.querySelectorAll('[data-thing]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.thing===key));
    form.querySelectorAll('[data-who]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.who===f.who.value.trim()));
    $('#loan-name').hidden=key!=='own';
    // 登録してある物は、その物の単位で数える。
    const t=things.find(x=>x.key===key);
    if(t)f.unit.value=t.unit;
    f.unit.disabled=!!t;
    $('#loan-who').textContent=loanWords[dir][4];$('#loan-date').textContent=loanWords[dir][3];
    const more=typeof n==='number'?Math.max(0,n-back):0, sums=g&&{lend:loanSum(g.id,'lend',l?.id),borrow:loanSum(g.id,'borrow',l?.id)};
    if(sums)sums[dir]+=more;
    $('#loan-free').innerHTML=sums&&more?gearFree(g,gearCount(g),g.unit,sums):'';
  };
  preview();
  form.addEventListener('input',preview);
  form.addEventListener('click',e=>{
    const d=e.target.closest('button')?.dataset;
    if(!d)return;
    if(d.add)f.qty.value=String(Math.min(999999,Math.max(0,(readCount(f.qty.value)||0)+Number(d.add))));
    if(d.who!==undefined)f.who.value=d.who;
    if(d.thing){
      f.thing.value=d.thing;
      if(d.thing==='own')requestAnimationFrame(()=>f.name.focus());
      else if(!f.qty.value)f.qty.value='1';
    }
    preview();
  });
  f.qty.addEventListener('focus',()=>f.qty.select());
  guardForm(form,x=>{const now=l&&loanOf(l.id);if(!l||now)loanSheet(now,x)},!!values);
  if(l)$('#loan-remove').onclick=()=>removeLoan(l);
  if(back)$('#loan-undo').onclick=()=>putLoan(l,{...l,backs:[]},`${loanName(l)}の${loanWords[l.dir][1]}数を取り消しました`);
  form.onsubmit=e=>{
    e.preventDefault();
    const key=f.thing.value, t=things.find(x=>x.key===key), name=t?.name||f.name.value.trim(), who=f.who.value.trim(), qty=readCount(f.qty.value), date=f.date.value, dir=f.dir.value;
    if(!key){notice(`${loanWords[dir][0]}物を選んでください。`);return}
    if(!name){notice('名前を入れてください。');f.name.focus();return}
    if(!who){notice(`${loanWords[dir][4]}を入れてください。`);f.who.focus();return}
    if(typeof qty!=='number'||!qty){notice(qty===null?'数は、1から999999までの数字で入れてください。':'数を入れてください。');f.qty.focus();return}
    if(qty<back){notice(`もう${loanText(l,back)}${loanWords[l.dir][1]}ので、それより少なくはできません。`);f.qty.focus();return}
    if(!date||date>today()){notice('日付は今日までの日を選んでください。');f.date.focus();return}
    const [kind,id]=key.split(':');
    putLoan(l,{id:l?.id||identifier(),dir,who,name,gear:kind==='gear'?id:'',machine:kind==='machine'?id:'',qty,unit:f.unit.value,date,backs:l?.backs||[]},l?`「${name}」を保存しました`:`${who}${dir==='lend'?'に貸した':'から借りた'}${name}を書きました`);
  };
}
const swapLoan=(id,next)=>saveLoans(loans.some(l=>l.id===id)?loans.flatMap(l=>l.id===id?next||[]:l):next?[...loans,next]:loans);
function putLoan(old,next,message) {
  const startedIn=mode;
  if(!swapLoan(next.id,{...next,updated:Date.now()}))return;
  editorGuard=null;dialog.close();render();
  notice(message,'取り消す',()=>{if(mode===startedIn&&swapLoan(next.id,old)){render();notice('取り消しました')}});
}
function removeLoan(l) {
  const startedIn=mode;
  if(!swapLoan(l.id,null))return;
  editorGuard=null;dialog.close();render();
  notice(`「${loanName(l)}」を消しました`,'元に戻す',()=>{if(mode===startedIn&&swapLoan(l.id,l)){render();notice('元に戻しました')}});
}
// 返ってきた・返した。1つなら押すだけ。2つ以上なら、いくつかを確かめる（はじめは全部）。
function loanBack(l) {
  const left=loanLeft(l), word=loanWords[l.dir][1];
  const done=count=>{
    const day=today()<l.date?l.date:today(), same=l.backs.find(r=>r.date===day);
    putLoan(l,{...l,backs:[...l.backs.filter(r=>r!==same),{date:day,count:count+(same?.count||0)}].sort((a,b)=>a.date.localeCompare(b.date))},`${loanName(l)}${left>1?loanText(l,count):''}${l.dir==='lend'?'が返ってきました':'を返しました'}`);
  };
  if(left===1)return done(1);
  sheet(`${word}数`+demoMark(),`<form id="loan-back"><div class="sheet-body options"><div class="loan-main">${loanPic(l)}<span><b>${esc(loanName(l))} <span class="nowrap">${loanText(l)}</span></b><small>${esc(l.who)}${loanWords[l.dir][2]}</small></span></div>
      <div><div class="fridge-count"><button type="button" class="outline" data-add="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
        <input name="qty" type="text" inputmode="numeric" maxlength="9" value="${left}" autocomplete="off" aria-label="${word}数">
        <button type="button" class="outline" data-add="1" aria-label="1つ増やす">${icon('plus',26)}</button><b>${loanUnit(l)}</b></div><p class="gear-free" id="loan-rest" role="status"></p></div></div>
    <div class="sheet-foot"><button type="button" data-action="close" class="outline">キャンセル</button><button type="submit" class="primary">${icon('check',21)}${word}</button></div></form>`);
  const form=$('#loan-back'), q=form.elements.qty;
  const preview=()=>{const n=readCount(q.value);$('#loan-rest').textContent=typeof n==='number'&&n<=left?n===left?'これで全部です':`残り${loanText(l,left-n)}`:''};
  preview();
  form.addEventListener('input',preview);
  form.addEventListener('click',e=>{
    const add=e.target.closest('[data-add]')?.dataset.add;
    if(add){q.value=String(Math.min(left,Math.max(1,(readCount(q.value)||0)+Number(add))));preview()}
  });
  q.addEventListener('focus',()=>q.select());
  form.onsubmit=e=>{
    e.preventDefault();
    const n=readCount(q.value);
    if(typeof n!=='number'||n<1||n>left){notice(`数は、1から${fmt(left)}までの数字で入れてください。`);q.focus();return}
    done(n);
  };
}
document.addEventListener('click',e=>{
  const d=e.target.closest?.('button')?.dataset;
  if(!d)return;
  if(d.page==='gears')loanPast=false;
  if('loanAdd' in d)loanSheet();
  if('loanPast' in d){loanPast=!loanPast;render();$('[data-loan-past]')?.focus({preventScroll:true})}
  const l=loanOf(d.loan||d.loanBack);
  if(l)d.loan?loanSheet(l):loanBack(l);
});
