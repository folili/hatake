'use strict';

const standardCrops = {
  negi:   {name:'ネギ', tasks:['土寄せ','追肥','収穫','出荷','定植','草取り','水やり','防除','見回り']},
  kiwi:   {name:'キウイ', tasks:['剪定','誘引','収穫','出荷','受粉','摘果','施肥','防除','見回り']},
  carrot: {name:'ニンジン', tasks:['収穫','出荷','種まき','間引き','水やり','追肥','草取り','防除','見回り']},
  onion:  {name:'玉ねぎ', tasks:['追肥','草取り','収穫','出荷','定植','種まき','水やり','防除','見回り']},
  rice:   {name:'米', tasks:['田起こし','代かき','種まき','田植え','水の見回り','除草剤','追肥','防除','草刈り','稲刈り','もみすり','出荷']},
  // garden＝家庭菜園の野菜。出荷する作物とは分けて並べる。
  hakusai: {name:'白菜', garden:true, tasks:['収穫','種まき','定植','間引き','追肥','水やり','草取り','防除','見回り']},
  daikon:  {name:'大根', garden:true, tasks:['収穫','種まき','間引き','土寄せ','追肥','水やり','草取り','防除','見回り']},
  potato:  {name:'ジャガイモ', garden:true, tasks:['収穫','植え付け','芽かき','土寄せ','追肥','水やり','草取り','防除','見回り']}
};
// 防除・追肥などのときだけ、使った物の欄を出す。
const supplyWorks = {防除:'使った薬',除草剤:'使った薬',追肥:'使った肥料',施肥:'使った肥料'};
// 稲刈りは「収穫」として数量を書けるようにし、集計でも収穫量に入れる。
const totalKind = work => work==='稲刈り'?'収穫':['収穫','出荷'].includes(work)?work:'';
const units = ['kg','俵','箱','袋','個','本','束','ケース','コンテナ'];
const pictures = {negi:'assets/negi.svg',kiwi:'assets/kiwi.svg',carrot:'assets/carrot.svg',onion:'assets/onion.svg',rice:'assets/rice.svg',
  hakusai:'assets/hakusai.svg',daikon:'assets/daikon.svg',potato:'assets/potato.svg',garden:'assets/garden.svg'};
const pages = {home:['ホーム','home'], journal:['作業日誌','book'], timer:['タイマー','timer'], calendar:['カレンダー','calendar'], totals:['収穫・出荷','chart'], machines:['農機具','wrench']};
// 農機具は、下の並びには出さず、ホームから開く。
const navPages = Object.entries(pages).filter(([k])=>k!=='machines');
const icons = {
  timer:'<circle cx="12" cy="14" r="8.25"/><path d="M10 2h4m-2 0v3m0 9 3-4m3-2 2-2"/>',
  box:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zm0 0 9 5 9-5m-9 5v10m-4-18 9 5"/>',
  play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  stop:'<rect x="5" y="5" height="14" width="14" rx="1" fill="currentColor"/>',
  home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3 10h18M8 14h.1M12 14h.1M16 14h.1M8 17.5h.1M12 17.5h.1"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  chart:'<rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="4" width="4" height="17" rx="1"/><rect x="17" y="8" width="4" height="13" rx="1"/>',
  gear:'<path d="m10 2-.7 2.3-2 1.1L5 5 3 8.5l1.6 1.8v3.4L3 15.5 5 19l2.3-.4 2 1.1L10 22h4l.7-2.3 2-1.1 2.3.4 2-3.5-1.6-1.8v-3.4L21 8.5 19 5l-2.3.4-2-1.1L14 2z"/><circle cx="12" cy="12" r="3.5"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>', text:'<path d="M3 19 8.5 5 14 19M5 14.5h7M15 19l3-8 3 8m-5-2.5h4"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  list:'<rect x="4" y="4.5" width="16" height="17.5" rx="2.8"/><rect x="8" y="2" width="8" height="5" rx="1.5" fill="var(--paper)"/><path d="m8.4 14 2.6 2.5 4.8-5"/>',
  check:'<path d="m4.5 12.5 5 5L20 6.5" stroke-width="2.6"/>',
  history:'<path d="M3 12a9 9 0 1 0 2-5.6L3 9m0-5v5h5M12 7v5l3 2"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  upload:'<path d="M12 16V3M7 8l5-5 5 5M4 15v5h16v-5"/>',
  sprout:'<path d="M12 21v-6C6 15 3 13 2 7c6 0 10 2 10 8m0-3c0-6 3-9 10-9-1 6-4 9-10 9ZM5 21h14"/>',
  trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  pen:'<path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  camera:'<path d="M4 7h3.5L9 4.5h6L16.5 7H20a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 4 7Z"/><circle cx="12" cy="13" r="4"/>',
  picture:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m3.5 18 5.5-5 3.5 3 3.5-4 5 5"/>',
  wrench:'<path d="M20.5 6.5 17 10l-3-3 3.5-3.5a5.5 5.5 0 0 0-7.2 7L3.5 17.3a2.25 2.25 0 0 0 3.2 3.2l6.8-6.8a5.5 5.5 0 0 0 7-7.2Z"/>',
  gauge:'<path d="M4.5 18.5a9.5 9.5 0 1 1 15 0M12 14l4-5"/><circle cx="12" cy="14.5" r="1.6"/>',
  grass:'<path d="M12 20V8m0 12c0-6-2-9-6-11m6 11c0-6 2-9 6-11M3 20.5h18"/>'
};
const $ = s => document.querySelector(s);
const main = $('#main'), header = $('#header'), dialog = $('#sheet'), toast = $('#toast');
const esc = val => String(val ?? '').replace(/[<>&"']/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[s]));
const icon = (id,size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
const pic = k => `<img class="crop-img" src="${pictures[k]||'assets/sprout.svg'}" alt="">`;
const tone = k => isGarden(k)?'garden':pictures[k]?k:'extra';
const badge = k => `<span class="badge ${tone(k)}">${cropLabel(k)}</span>`;
const pad = n => String(n).padStart(2,'0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const asDate = s => new Date(s+'T12:00:00');
const today = () => dateKey(new Date());
function addDays(s, n) {
  const d = asDate(s);
  d.setDate(d.getDate()+n);
  return dateKey(d);
}
function changeMonth(s,n) {
  const d = asDate(s);
  d.setDate(1);
  d.setMonth(d.getMonth()+n);
  return dateKey(d);
}
const week = '日月火水木金土';
const dayName = s => week[asDate(s).getDay()];
const shortDate = s => `${+s.slice(5,7)}/${+s.slice(8)}`;
const md = s => `${+s.slice(5,7)}月${+s.slice(8)}日`;
const monthName = s => `${s.slice(0,4)}年${+s.slice(5,7)}月`;
const relative = s => s===today()?'今日':s===addDays(today(),-1)?'昨日':(s.slice(0,4)===today().slice(0,4)?'':s.slice(0,4)+'/')+shortDate(s);
const fmt = n => Number(n).toLocaleString('ja-JP',{maximumFractionDigits:3});
const identifier = () => Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const storageKey = 'hatake.biyori.v1.';
const emptyFilters = () => ({crop:'',field:'',text:'',month:''});
let page = 'home', selected = today(), period = today(), annual = false, filter = emptyFilters(), currentDay = today();
let mode = 'demo', entries = [], snapshot = null, storageOk = true, toastTimer;
const isDemo = () => mode === 'demo';
const byDate = (a,b) => b.date.localeCompare(a.date) || b.updated-a.updated;
const logs = () => entries.filter(r=>r.done).sort(byDate);
const fields = (crop='') => [...new Set(entries.filter(r=>inCrop(r.crop,crop)&&r.field).sort(byDate).map(r=>r.field))];
const plain = s => s.normalize('NFKC').trim().toLowerCase();
const supplyText = s => [s.name,s.rate,s.amount].filter(Boolean).join('　');
function checkSupply(s) {
  if(!s||!['name','rate','amount'].every(k=>typeof s[k]==='string'&&s[k].length<=40)||!s.name.trim())throw Error();
  return {name:s.name,rate:s.rate,amount:s.amount};
}
const amount = r => r.qty ? `${fmt(r.qty)} ${r.unit}` : '';

// Keep board preferences separate from logs so changing the season never rewrites a record.
let board, boardSnapshot, crops, cropKeys, activeCrops;
const boardKey = () => storageKey+'board.'+mode;
const cropId = name => 'extra-'+Array.from(name,c=>c.codePointAt(0).toString(16)).join('-');
// 「米」や「大根」を自分で足していた場合は、あとから入った標準の作物にまとめる。
const renamedCrops = Object.fromEntries(Object.entries({米:'rice',白菜:'hakusai',ハクサイ:'hakusai',はくさい:'hakusai',大根:'daikon',ダイコン:'daikon',だいこん:'daikon',
  ジャガイモ:'potato',じゃがいも:'potato',馬鈴薯:'potato'}).map(([name,k])=>[cropId(name),k]));
const currentCrop = k => Object.hasOwn(renamedCrops,k)?renamedCrops[k]:k;
const cropLabel = k => esc(crops[k].name);
const extraTasks = ['収穫','出荷','種まき','定植','水やり','追肥','草取り','防除','見回り'];
const gardenTasks = ['収穫','種まき','植え付け','間引き','追肥','水やり','草取り','防除','見回り'];
// 'garden' は家庭菜園の野菜ぜんぶを指す。日誌の絞り込みとホームのカードで使う。
const isGarden = k => k==='garden'||!!crops[k]?.garden;
const inCrop = (k,wanted) => !wanted||k===wanted||(wanted==='garden'&&isGarden(k));
const knownFilter = k => k==='garden'||cropKeys.includes(k);
// 家庭菜園の野菜は1つにまとめ、出荷する作物のボタンを探しやすく保つ。野菜が1つだけのとき、野菜しか無いときは分けない。
function cropGroups(list) {
  const main=list.filter(k=>!isGarden(k)), garden=list.filter(isGarden);
  return main.length&&garden.length>1?{main,garden}:{main:list,garden:[]};
}
// 箱詰めは出荷する作物の仕事なので、家庭菜園の野菜は出さない。
const packCrops = () => {const main=activeCrops.filter(k=>!isGarden(k));return main.length?main:activeCrops};
const lastGarden = () => logs().find(r=>isGarden(r.crop)&&activeCrops.includes(r.crop))?.crop||activeCrops.find(isGarden);
const defaultBoard = () => ({extra:[],active:Object.keys(standardCrops)});
function buildBoard(value) {
  if(!value||!Array.isArray(value.extra)||!Array.isArray(value.active)||!Array.isArray(value.garden??[])) throw Error();
  const catalog={...standardCrops};
  const names=new Set(Object.values(catalog).map(c=>c.name));
  const extra=value.extra.filter(name=>typeof name!=='string'||!Object.hasOwn(renamedCrops,cropId(name)));
  const garden=extra.filter(name=>value.garden?.includes(name));
  const wanted=new Set(value.active.map(currentCrop));
  for(const name of extra) {
    if(typeof name!=='string'||!name||name.trim()!==name||name.length>16||names.has(name))throw Error();
    names.add(name);
    catalog[cropId(name)]=garden.includes(name)?{name,garden:true,tasks:gardenTasks}:{name,tasks:extraTasks};
  }
  const keys=Object.keys(catalog).sort((a,b)=>!!catalog[a].garden-!!catalog[b].garden);
  const active=keys.filter(k=>wanted.has(k));
  if(active.length!==wanted.size)throw Error();
  return {catalog,keys,settings:{extra,...(garden.length?{garden}:{}),active}};
}
function applyBoard(config) {
  board=config.settings;
  crops=config.catalog;
  cropKeys=config.keys;
  activeCrops=board.active;
  if(filter.crop&&!knownFilter(filter.crop))filter=emptyFilters();
}
const cropColumns = n => [5,6,9].includes(n)?3:Math.min(4,n);
function cropChoices(current,name,list=activeCrops) {
  // Existing records and unfinished timers must stay attached to their original crop.
  const {main,garden}=cropGroups(list.includes(current)?list:[current,...list]), open=garden.includes(current);
  const choice=k=>`<label><input type="radio" name="${name}" value="${k}" ${k===current?'checked':''}><span>${pic(k)}${cropLabel(k)}</span></label>`;
  return `<div class="crop-choice" style="--columns:${cropColumns(main.length+(garden.length?1:0))}">${main.map(choice).join('')}${garden.length?
    `<button type="button" class="garden-tile" data-garden aria-expanded="${open}" aria-controls="garden-choice">${pic('garden')}家庭菜園</button></div>
    <div class="garden-choice" id="garden-choice" role="group" aria-label="家庭菜園の野菜" ${open?'':'hidden'}>${garden.map(choice).join('')}`:''}</div>`;
}
function manageCrops(afterSave) {
  const extra=[...board.extra], garden=[...board.garden||[]];
  function choice(k,name,checked) {
    const pending=entries.filter(r=>r.crop===k&&!r.done).length;
    return `<label class="board-option">
      <input type="checkbox" name="active-crop" value="${k}" ${checked?'checked':''}>
      ${pic(k)}<span><b>${esc(name)}</b>${pending?`<small>${isGarden(k)?'':'未完了の'}予定 ${pending}件</small>`:''}</span>
      <i>${icon('check',19)}</i></label>`;
  }
  sheet(`今の作物を選ぶ${isDemo()?'<small>お試し</small>':''}`,
    `<form id="board-form">
      <div class="sheet-body">
        <p class="board-help">今、扱っている作物にチェックを入れてください。外しても予定はカレンダーに、記録は日誌に残ります。</p>
        <div id="board-options">${[['main','出荷する作物'],['garden','家庭菜園']].map(([group,label])=>`<h3>${label}</h3>
          <div class="board-group ${group}">${cropKeys.filter(k=>isGarden(k)===(group==='garden')).map(k=>choice(k,crops[k].name,activeCrops.includes(k))).join('')}</div>`).join('')}</div>
        <div><label for="new-crop">ほかの作物を追加</label>
          <div class="segmented wide">${[['garden','家庭菜園'],['main','出荷する作物']].map(([v,t],i)=>`<label><input type="radio" name="group" value="${v}" ${i?'':'checked'}><span>${t}</span></label>`).join('')}</div>
          <div class="new-crop"><input id="new-crop" maxlength="16" placeholder="例　ほうれん草" autocomplete="off">
          <button type="button" id="add-crop" class="outline">${icon('plus',18)}追加</button></div></div>
      </div>
      <div class="sheet-foot"><button type="button" data-action="close" class="outline">キャンセル</button>
        <button type="submit" class="primary" data-action="save-crops"></button></div>
    </form>`,'board-sheet');
  const form=$('#board-form'), input=$('#new-crop');
  const checked=()=>[...form.querySelectorAll('[name=active-crop]:checked')].map(n=>n.value);
  function update(){
    const n=checked().length;
    $('[data-action=save-crops]').textContent=input.value.trim()?'追加して保存':n?`${n}品目で保存`:'表示をすべて外す';
  }
  function add(){
    const name=input.value.trim().normalize('NFKC');
    if(!name)return true;
    if(name.length>16){notice('作物名は16文字までで入力してください。');return false}
    const same=s=>s.normalize('NFKC').toLowerCase()===name.toLowerCase();
    let k=Object.keys(standardCrops).find(k=>same(standardCrops[k].name))||(Object.hasOwn(renamedCrops,cropId(name))?renamedCrops[cropId(name)]:'');
    const match=extra.find(same);
    if(!k&&match)k=cropId(match);
    if(k){
      form.querySelector(`input[value="${k}"]`).checked=true;
    }else{
      const group=form.elements.group.value;
      extra.push(name);
      if(group==='garden')garden.push(name);
      $(`.board-group.${group}`).insertAdjacentHTML('beforeend',choice(cropId(name),name,true));
    }
    input.value='';
    update();
    return true;
  }
  $('#add-crop').onclick=()=>{if(add())input.focus()};
  input.oninput=update;
  input.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();add()}
  });
  form.onchange=update;
  form.onsubmit=e=>{
    e.preventDefault();
    if(!add())return;
    const next=buildBoard({extra,garden,active:checked()});
    if(!save(entries,next))return;
    dialog.close();render();
    if(afterSave&&activeCrops.length)afterSave();
    else notice('表示する作物を変更しました');
  };
  update();
}
function needCrops(){
  return `<section class="panel no-crops">${empty('今の作物は選ばれていません','作物を選ぶと予定や作業を記録できます。')}
    <button class="outline" data-page="journal">${icon('book',19)}過去の日誌を見る</button></section>`;
}

function samples() {
  const t = today();
  return [
    [0,'negi','土寄せ','北の畑',false,'2列目から再開する'],
    [0,'kiwi','剪定','果樹園',false,'入口側の棚から'],
    [0,'carrot','収穫','東の畑',false,''],
    [0,'onion','追肥','南の畑',true,'奥の畝まで完了'],
    [0,'rice','草刈り','田んぼ',false,'あぜの東側から'],
    [-1,'negi','収穫','北の畑',true,'太いものから収穫','35','kg'],
    [-1,'kiwi','出荷','果樹園',true,'直売所へ','8','箱'],
    [-2,'carrot','収穫','東の畑',true,'','48','kg'],
    [-3,'onion','防除','南の畑',true,'','','kg',{name:'薬剤A（見本）',rate:'1000倍',amount:'100L'}],
    [-4,'kiwi','収穫','果樹園',true,'','24','kg'],
    [-5,'negi','追肥','北の畑',true,'','','kg',{name:'肥料A（見本）',rate:'',amount:'20kg'}],
    [-6,'rice','田起こし','田んぼ',true,''],
    [1,'carrot','出荷','東の畑',false,'出荷伝票を用意'],
    [2,'negi','収穫','北の畑',false,''],
    [4,'onion','見回り','南の畑',false,'']
  ].map(([offset,crop,work,field,done,note,qty='',unit='kg',supply],i) =>
    ({id:identifier(),date:addDays(t,offset),crop,work,field,done,note,qty,unit,updated:Date.now()-i,...(supply?{supply}:{})}));
}
// 一度も触っていない見本は、開いた日の日付で作り直す。触った見本はそのまま残す。
function agedSamples(rows) {
  const times=rows.map(r=>r.updated), newest=Math.max(...times);
  return rows.length===samples().length&&newest-Math.min(...times)<1000&&dateKey(new Date(newest))!==today();
}
function validated(rows,keys=cropKeys) {
  const ids = new Set();
  if (!Array.isArray(rows)) throw Error();
  return rows.map(r=>{
    if (r?.crop) r={...r,crop:currentCrop(r.crop)};
    if (!r || !/^[\w-]{1,80}$/.test(r.id) || typeof r.id!=='string' || ids.has(r.id) ||
      !keys.includes(r.crop) || typeof r.work!=='string' || !r.work.trim() || r.work.length>40 ||
      typeof r.field!=='string'||r.field.length>40 || typeof r.note!=='string'||r.note.length>1500 ||
      typeof r.done!=='boolean'||!Number.isSafeInteger(r.updated)||!units.includes(r.unit)||
      typeof r.qty!=='string' || (r.qty && (!/^\d{1,8}(\.\d{1,3})?$/.test(r.qty)||Number(r.qty)<=0||!totalKind(r.work))) ||
      typeof r.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||dateKey(asDate(r.date))!==r.date||r.date<'1900-01-01'||r.date>'2100-12-31') throw Error();
    ids.add(r.id);
    const {id,crop,work,field,note,date,done,qty,unit,updated}=r;
    if(r.packing && (work!=='箱詰め'||qty||!done))throw Error();
    if(r.supply && !Object.hasOwn(supplyWorks,work))throw Error();
    return {id,crop,work,field,note,date,done,qty,unit,updated,...(r.packing?{packing:checkPacking(r.packing)}:{}),
      ...(r.supply?{supply:checkSupply(r.supply)}:{}),...checkPhotos(r.photos??[])};
  });
}
function loadData() {
  storageOk = true;
  applyBoard(buildBoard(defaultBoard()));
  try {
    mode = localStorage.getItem(storageKey+'mode')==='own' ? 'own' : 'demo';
    boardSnapshot=localStorage.getItem(boardKey());
    if(boardSnapshot!==null)applyBoard(buildBoard(JSON.parse(boardSnapshot)));
    snapshot = localStorage.getItem(storageKey+mode);
    entries = snapshot!==null ? validated(JSON.parse(snapshot)) : isDemo()?samples():[];
    if (isDemo()&&snapshot!==null&&agedSamples(entries)) {entries=samples();snapshot=null}
    if (snapshot===null) {
      snapshot = JSON.stringify(entries);
      localStorage.setItem(storageKey+mode,snapshot);
    }
  } catch {
    storageOk = false;
    entries = [];
  }
  loadPlaces();
  loadMachines();
  readTimer();
}
function staleData(){
  return localStorage.getItem(placesKey())!==placesSnapshot||localStorage.getItem(machineKey())!==machineSnapshot||localStorage.getItem(storageKey+mode)!==snapshot||localStorage.getItem(boardKey())!==boardSnapshot||
    (localStorage.getItem(storageKey+'mode')||'demo')!==mode;
}
function save(rows,config=null) {
  if (!storageOk) {notice('保存できません。ブラウザの保存設定をご確認ください。'); return false}
  try {
    if (staleData()) {
      dialog.close(); loadData(); render(); notice('別の画面の変更を読み込みました。もう一度お試しください。'); return false;
    }
    const next=rows===entries?snapshot:JSON.stringify(validated(rows,config?.keys||cropKeys));
    const nextBoard=config?JSON.stringify(config.settings):boardSnapshot;
    if(config)localStorage.setItem(boardKey(),nextBoard);
    try {
      if(next!==snapshot)localStorage.setItem(storageKey+mode,next);
    } catch (error) {
      if(config){
        if(boardSnapshot===null)localStorage.removeItem(boardKey());
        else localStorage.setItem(boardKey(),boardSnapshot);
      }
      throw error;
    }
    if(config){boardSnapshot=nextBoard;applyBoard(config)}
    snapshot = next;
    entries = rows;
    return true;
  } catch {
    notice('保存できません。入力内容とブラウザの空き容量をご確認ください。');
    return false;
  }
}
function notice(message,label='',action=null) {
  clearTimeout(toastTimer);
  if (dialog.open&&!action) {
    const node = $('#dialog-error');
    if(node) {node.textContent=message; node.hidden=false; node.scrollIntoView({block:'nearest'});return}
  }
  toast.textContent=message;
  if(action){
    const button=document.createElement('button');
    button.type='button';button.textContent=label;
    button.onclick=()=>{toast.hidden=true;action()};
    toast.append(button);
  }
  toast.hidden=false;
  toastTimer=setTimeout(()=>toast.hidden=true,action?10000:3300);
}
function renderHeader() {
  header.innerHTML=`<div class="shell bar">
    <button type="button" data-page="home" class="logo" aria-label="農作業日誌 ホーム"><img width="44" height="44" src="assets/mark.svg" alt="">農作業日誌</button>
    <nav aria-label="メイン">${navPages.map(([k,[label,img]])=>
      `<button type="button" data-page="${k}" ${page===k?'aria-current="page"':''}>${icon(img,21)}${label}</button>`).join('')}</nav>
    <div class="tools">
      ${isDemo()?`<button class="demo" data-action="mode">お試し中 ${icon('down',15)}</button>`:''}
      <button class="icon-btn" aria-label="設定とデータ管理" data-action="settings">${icon('gear',23)}</button>
      <button class="primary" data-action="add">${icon('plus',22)}<span>作業を記録</span></button>
    </div>
  </div>`;
}
function remember() {
  const now=history.state;
  if((now?.page||'home')===page&&(now?.crop||'')===filter.crop)return;
  try{history.pushState({page,crop:filter.crop},'')}catch{}
}
window.addEventListener('popstate',e=>{
  const next=e.state?.page||(location.hash==='#timer'?'timer':'home');
  if(viewer.open)viewer.close();
  if(dialog.open)dialog.close();
  timerEdit=null;
  page=Object.hasOwn(pages,next)?next:'home';
  filter=emptyFilters();
  if(knownFilter(e.state?.crop))filter.crop=e.state.crop;
  selected=today();
  render();
  window.scrollTo(0,0);
});
function navigate(next,key='') {
  if(dialog.open)dialog.close();
  timerEdit=null;
  mapView=null;
  if(location.hash==='#timer'&&next!=='timer'&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search);
  page=next;
  filter=emptyFilters();
  filter.crop=key;
  selected=today();
  if(page==='totals') period=today();
  remember();
  render();
  window.scrollTo(0,0);
}
function render() {
  renderHeader();
  main.innerHTML=({home:homeScreen,journal:journalScreen,calendar:calendarScreen,totals:totalsScreen,timer:timerScreen,machines:machineScreen})[page]();
  fillPhotos(main);
  watchMap();
  tickTimer();
  if(!storageOk) main.insertAdjacentHTML('afterbegin','<div class="warning">データを読み書きできません。ブラウザの保存設定をご確認ください。既存の記録は上書きしません。</div>');
}
function homeTasks(date){
  return entries.filter(r=>activeCrops.includes(r.crop)&&(r.date===date||(!r.done&&r.date<date)));
}
function taskList(date,home=false) {
  // A check should stay under the same finger, even when the list is long.
  const rows=home?homeTasks(date):entries.filter(r=>r.date===date);
  return `<section class="panel tasks">
    <div class="panel-top"><h2>${icon('list',24)}${home?'今日の作業':`${md(date)}（${dayName(date)}）`}</h2>
      <button type="button" class="outline" data-action="plan">${icon('plus',18)}予定を追加</button></div>
    ${rows.map(r=>`<div class="task-row ${r.done?'done':''}">
      <button type="button" class="check" data-check="${r.id}" ${r.packing?'':`role="checkbox" aria-checked="${r.done}"`} aria-label="${esc(crops[r.crop].name+'の'+r.work+' '+r.field+(r.packing?' 記録を編集':''))}">
        <span>${r.done?icon('check',18):''}</span></button>
      <button class="row-detail" data-edit="${r.id}">
        ${badge(r.crop)}<b class="work">${esc(r.work)}${r.qty?' '+amount(r):''}${r.packing?' '+fmt(packingTotals(r.packing).boxes)+'箱':''}</b>
        <span class="location">${home&&r.date<date?`<small>${shortDate(r.date)}から繰越</small>`:''}${r.field?icon('pin',16)+esc(r.field):''}</span>${icon('right',18)}
      </button></div>`).join('')||empty('この日の作業はありません','「予定を追加」で作業を入れられます。')}
    ${!home&&date<=today()?`<button class="link center" data-action="day-log">${icon('plus',18)}この日の作業を記録</button>`:''}
  </section>`;
}
function empty(title,hint) {
  return `<div class="empty">${icon('sprout',32)}<b>${title}</b><p>${hint}</p></div>`;
}
function recentRow(r,full=false) {
  const details=r.packing?packingDescription(r.packing):[esc(r.field),amount(r),r.supply?esc(supplyText(r.supply)):''].filter(Boolean).join('　');
  return `<button class="recent-row ${full?'full':''}" data-edit="${r.id}">${pic(r.crop)}
    <span class="record-body"><b>${cropLabel(r.crop)}の${esc(r.work)}</b>${details?`<span>${details}</span>`:''}
    ${full&&r.packing?`<span class="memo">${esc([r.field,sizeList(r.packing)].filter(Boolean).join('　'))}</span><span>売上換算額 ${fmt(packingTotals(r.packing).revenue)}円</span>`:''}
    ${full&&r.note?`<span class="memo">${esc(r.note)}</span>`:''}</span>${!full&&r.photos?photoImg(r.photos[0],'写真あり'):''}
    <time datetime="${r.date}">${full?md(r.date)+'（'+dayName(r.date)+'）':relative(r.date)}</time>${icon('right',18)}</button>${full?rowShots(r):''}`;
}
function nextPlans() {
  const t=today(), end=addDays(t,7);
  const rows=entries.filter(r=>!r.done&&r.date>t&&r.date<=end&&activeCrops.includes(r.crop)).sort((a,b)=>a.date.localeCompare(b.date));
  if(!rows.length)return '';
  return `<section class="panel next-plans">
    <div class="panel-top"><h2>${icon('calendar',23)}これから1週間</h2>
      <button class="link" data-page="calendar">カレンダー ${icon('right',17)}</button></div>
    ${rows.slice(0,6).map(r=>`<button class="next-row" data-edit="${r.id}">
      <time datetime="${r.date}">${r.date===addDays(t,1)?'明日':shortDate(r.date)}（${dayName(r.date)}）</time>
      ${badge(r.crop)}<b>${esc(r.work)}</b>${icon('right',18)}</button>`).join('')}
    ${rows.length>6?`<p class="more">ほか ${rows.length-6}件</p>`:''}</section>`;
}
const backupKey=()=>storageKey+'backup.'+mode;
function backupState() {
  try{return JSON.parse(localStorage.getItem(backupKey()))||{}}catch{return {}}
}
function setBackup(change) {
  try{localStorage.setItem(backupKey(),JSON.stringify({...backupState(),...change}))}catch{}
}
// iPhoneのSafariは、7日使わないと記録を消すことがあり、ホーム画面のアプリとも記録を分けている。先に追加してもらう。
const iphone='standalone' in navigator;
const installed=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const needsInstall=()=>isSecureContext&&location.protocol!=='file:'&&matchMedia('(pointer:coarse)').matches&&!installed()&&(isDemo()||iphone);
function installGuide() {
  const steps=iphone?['画面の下か右上にある共有ボタン（四角から上矢印）を押す','一覧を下へ動かし、「ホーム画面に追加」を押す','「ウェブアプリとして開く」が出たらオンのまま、「追加」を押す','ホーム画面にできた「農作業日誌」から開く']:
    ['Chromeの右上の「︙」を押す','「ホーム画面に追加」か「アプリをインストール」を押す','ホーム画面にできた「農作業日誌」から開く'];
  sheet('ホーム画面に追加する',`<div class="sheet-body"><ol class="steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    <p class="explain">追加すると、電波の届かない所でも開けます。${iphone?'ここに書いた記録は、追加したアプリには移りません。記録は追加してから始めてください。':''}</p></div>`);
}
function homeNotes() {
  if(needsInstall())return `<div class="note-bar" id="install-note"><span>${isDemo()?'記録を始める前に、ホーム画面に追加してください':'ここの記録は消えることがあります。ホーム画面に追加したアプリに書いてください'}</span>
    <button class="outline" data-action="install">追加のしかた</button></div>`;
  if(isDemo())return `<div class="note-bar"><span>見本が入ったお試しです</span>
    <button class="outline" data-action="mode">自分の畑で始める</button></div>`;
  // 記録はこの端末の中だけにあるので、10件を超えたら月に一度バックアップを勧める。
  const b=backupState();
  if(entries.length<10||b.later>today()||b.last>addDays(today(),-30))return '';
  return `<div class="note-bar" id="backup-note"><span>${b.last?`前のバックアップは${md(b.last)}です。`:'まだバックアップがありません。'}記録はこの端末の中だけに入っています。</span>
    <span class="note-buttons"><button class="outline" data-action="backup">バックアップを保存</button><button class="link" data-action="backup-later">あとで</button></span></div>`;
}
function homeScreen() {
  const t=today(), records=logs().filter(r=>activeCrops.includes(r.crop));
  const tasks=homeTasks(t),total=tasks.length,n=tasks.filter(r=>r.done).length;
  const head=`<div class="home">${timerBanner()}<section class="hero">
    <div class="hero-text"><div class="year">${t.slice(0,4)}年</div>
      <h1>${md(t)}<span>（${dayName(t)}）</span></h1>
      ${total?`<div class="progress-text"><strong>今日の作業</strong><span><b>${n}</b> / ${total} 件完了</span></div>
        <progress aria-label="今日の作業の進み具合" max="${total}" value="${n}"></progress>`:
        activeCrops.length?`<button class="hero-link" data-action="plan">${icon('plus',18)}今日の予定を追加</button>`:'<strong>作物を選んで始めましょう</strong>'}
    </div>
  </section>
  ${homeNotes()}${machineAlert()}
  <div class="board-bar">
    <h2>${icon('sprout',23)}今の作物</h2>
    <button class="link" data-action="manage-crops">${icon('pen',17)}作物を選ぶ</button>
  </div>`;
  if(!activeCrops.length)return head+needCrops()+machinePanel()+'</div>';
  const {main,garden}=cropGroups(activeCrops), cards=garden.length?[...main,'garden']:main;
  return head+`<div class="crop-row" style="--columns:${cropColumns(cards.length)}" aria-label="作物ごとの日誌">${cards.map(k=>{
    const last=records.find(r=>inCrop(r.crop,k));
    return `<button type="button" class="crop-card ${tone(k)}" data-crop="${k}">${pic(k)}
      <span><b>${k==='garden'?'家庭菜園':cropLabel(k)}</b><small>${last?`${relative(last.date)}　${k==='garden'?cropLabel(last.crop):esc(last.work)}`:k==='garden'?`${cropLabel(garden[0])}など${garden.length}種類`:'日誌を開く'}</small></span>
      ${icon('right',19)}</button>`;
  }).join('')}</div>
  <div class="dashboard">${mapPanel()}<div class="stack">${taskList(t,true)}${nextPlans()}${machinePanel()}</div>
    <section class="panel recent">
      <div class="panel-top"><h2>${icon('history',25)}最近の記録</h2>
      <button class="link" data-page="journal">すべて見る ${icon('right',17)}</button></div>
      ${records.slice(0,4).map(r=>recentRow(r)).join('')||empty('まだ記録はありません','作業が終わったら、予定にチェックを入れましょう。')}
    </section>
  </div></div>`;
}

function opts(values,current) {
  return values.map(v=>`<option ${v===current?'selected':''} value="${esc(v)}">${esc(v)}</option>`).join('');
}
function titleRow(title,action) {
  return `<div class="title-row"><h1>${title}</h1>${action||''}</div>`;
}
function journalScreen() {
  const months=[...new Set(logs().map(r=>r.date.slice(0,7)))];
  const {main,garden}=cropGroups(cropKeys.filter(k=>activeCrops.includes(k)||k===filter.crop||entries.some(r=>r.done&&r.crop===k)));
  if(filter.crop==='garden'&&!garden.length)filter.crop=main.find(isGarden)||'';
  const tab=(k,label)=>`<button data-filter="${k}" aria-pressed="${filter.crop===k}">${label}</button>`, inGarden=garden.length&&isGarden(filter.crop);
  return `${titleRow('作業日誌',`<button class="outline" data-action="csv">${icon('download',18)}CSV保存</button>`)}
    <section class="panel filters">
      <div class="crop-tabs">${tab('','すべて')}${main.map(k=>tab(k,pic(k)+cropLabel(k))).join('')}
        ${garden.length?`<button data-filter="garden" aria-pressed="${!!inGarden}">${pic('garden')}家庭菜園</button>`:''}
      </div>
      ${inGarden?`<div class="garden-tabs" role="group" aria-label="家庭菜園の野菜">${tab('garden','全部の野菜')}${garden.map(k=>tab(k,pic(k)+cropLabel(k))).join('')}</div>`:''}
      <div class="form-row">
        <label class="search">${icon('search',19)}<input id="search" type="search" placeholder="作業やメモを検索" aria-label="作業やメモを検索" value="${esc(filter.text)}"></label>
        <select aria-label="畑で絞る" id="field-filter"><option value="">すべての畑</option>${opts(fields(filter.crop),filter.field)}</select>
        <select aria-label="月で絞る" id="month-filter"><option value="">すべての月</option>${months.map(m=>`<option value="${m}" ${filter.month===m?'selected':''}>${monthName(m)}</option>`).join('')}</select>
      </div>
    </section>
    <div id="results">${journalResults()}</div>`;
}
function filteredLogs() {
  const needle=filter.text.trim().toLowerCase();
  return logs().filter(r=>inCrop(r.crop,filter.crop)&&(!filter.field||r.field===filter.field)&&r.date.startsWith(filter.month)&&
    [r.work,r.field,r.note,crops[r.crop].name,r.packing?sizeList(r.packing):'',r.supply?supplyText(r.supply):''].some(s=>s.toLowerCase().includes(needle)));
}
function journalResults() {
  const list=filteredLogs();
  if (!list.length) return `<div class="panel">${logs().length?empty('該当する記録はありません','絞り込み条件を変更してください。'):empty('まだ記録はありません','「作業を記録」から追加できます。')}</div>`;
  const groups = new Map();
  for (const r of list) {
    const m=r.date.slice(0,7);
    if(!groups.has(m)) groups.set(m,[]);
    groups.get(m).push(r);
  }
  return [...groups].map(([m,rows])=>`<section class="panel month-panel"><div class="panel-top"><h2>${monthName(m)}</h2><span>${rows.length}件</span></div>
    ${rows.map(r=>recentRow(r,true)).join('')}</section>`).join('');
}
function pager(date,year=false) {
  return `<div class="pager">
    <button class="icon-btn" data-step="-1" aria-label="前の${year?'年':'月'}" ${date.slice(0,year?4:7)===(year?'1900':'1900-01')?'disabled':''}>${icon('left')}</button>
    <strong>${year?date.slice(0,4)+'年':monthName(date)}</strong>
    <button class="icon-btn" data-step="1" aria-label="次の${year?'年':'月'}" ${date.slice(0,year?4:7)===(year?'2100':'2100-12')?'disabled':''}>${icon('right')}</button>
  </div>`;
}
function calendarScreen() {
  const first=selected.slice(0,7)+'-01', start=addDays(first,-asDate(first).getDay());
  const count=Math.ceil((asDate(first).getDay()+asDate(addDays(changeMonth(first,1),-1)).getDate())/7)*7;
  const monthRows=new Map();
  for(const r of entries) {
    if(!monthRows.has(r.date)) monthRows.set(r.date,[]);
    monthRows.get(r.date).push(r);
  }
  const machineDay=machineDays();
  return `${titleRow('カレンダー',`<button class="outline" data-action="today">今日に戻る</button>`)}
    <div class="calendar-grid">
      <div class="panel calendar">${pager(selected)}
        <div class="week">${[...week].map(w=>`<b>${w}</b>`).join('')}</div>
        <div class="days">${Array.from({length:count},(_,i)=>{
          const d=addDays(start,i), rows=monthRows.get(d)||[];
          const extra=machineDay.get(d), dues=extra?.dues.length||0, todo=rows.filter(r=>!r.done).length+dues, finished=rows.length+dues-todo+(extra?.logs.length||0);
          return `<button type="button" aria-pressed="${d===selected}" data-day="${d}" aria-label="${md(d)} 予定${todo}件 記録${finished}件"
            class="${d===today()?'now ':''}${d.slice(0,7)!==first.slice(0,7)?'muted':''}" ${d<'1900-01-01'||d>'2100-12-31'?'disabled':''}>
            ${+d.slice(8)}<span>${todo?'<i class="dot plan"></i>':''}${finished?'<i class="dot"></i>':''}</span></button>`;
        }).join('')}</div>
        <div class="legend"><i class="dot plan"></i>予定<i class="dot"></i>記録</div>
      </div>
      <div class="stack">${taskList(selected)}${machineDayPanel(selected)}</div>
    </div>`;
}
function totalsScreen() {
  const inPeriod=start=>logs().filter(r=>r.date.startsWith(start.slice(0,annual?4:7))&&totalKind(r.work));
  const rows=inPeriod(period), lastYear=inPeriod(changeMonth(period,-12));
  function sumUnits(list,crop,work) {
    const counts=new Map();
    let blank=0;
    for(const r of list) {
      if(r.crop!==crop||totalKind(r.work)!==work)continue;
      if(!r.qty) {blank++;continue}
      counts.set(r.unit,(counts.get(r.unit)||0)+Math.round(Number(r.qty)*1000));
    }
    return {counts:[...counts],blank};
  }
  function total(crop,work) {
    const {counts,blank}=sumUnits(rows,crop,work), before=sumUnits(lastYear,crop,work).counts;
    return (counts.map(([u,n])=>`<strong>${fmt(n/1000)} <small>${u}</small></strong>`).join('')+(blank?`<small>数量未入力 ${blank}件</small>`:'')||'—')+
      (before.length?`<small class="last-year">前年 ${before.map(([u,n])=>`${fmt(n/1000)} ${u}`).join('・')}</small>`:'');
  }
  // 家庭菜園の野菜は、この期間に収穫か出荷の記録がある物だけを、下にまとめて出す。
  const {main}=cropGroups(activeCrops), sumRow=k=>`<div class="sum-row"><b>${pic(k)}${cropLabel(k)}</b><div>${total(k,'収穫')}</div><div>${total(k,'出荷')}</div></div>`;
  const shown=cropKeys.filter(k=>main.includes(k)||rows.some(r=>r.crop===k)), garden=shown.filter(k=>isGarden(k)&&!main.includes(k));
  return `${titleRow('収穫・出荷',`<div class="segmented"><button data-period="month" aria-pressed="${!annual}">月別</button><button data-period="year" aria-pressed="${annual}">年別</button></div>`)}
    <div class="panel sums">${pager(period,annual)}
    <div class="sum-row headings"><span>作物</span><span>収穫量</span><span>出荷量</span></div>
    ${shown.filter(k=>!garden.includes(k)).map(sumRow).join('')}${garden.length?`<h3 class="garden-head">家庭菜園</h3>${garden.map(sumRow).join('')}`:''}
    </div>
    ${packingSummary(logs().filter(r=>r.date.startsWith(period.slice(0,annual?4:7))))}
    <div class="panel"><div class="panel-top"><h2>${icon('book',23)}収穫・出荷の記録</h2><span>${rows.length}件</span></div>
    ${rows.map(r=>recentRow(r,true)).join('')||empty('この期間の記録はありません','作業に「収穫」「稲刈り」「出荷」を選ぶと、ここに集計されます。')}</div>`;
}
let editorGuard=null;
function sheet(title,body,kind='') {
  editorGuard=null;
  dialog.className=kind;
  dialog.innerHTML=`<div class="sheet-title"><h2 id="dialog-title">${title}</h2><button data-action="close" class="icon-btn" type="button" aria-label="閉じる" autofocus>${icon('close',24)}</button></div>
    <p role="alert" id="dialog-error" class="warning" hidden></p>${body}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function compose({row,draft,field,restored=false,done=true,date=today(),crop=activeCrops.includes(filter.crop)?filter.crop:filter.crop==='garden'&&lastGarden()||activeCrops[0]}={}) {
  if(!row&&!draft&&!crop)return manageCrops(()=>compose({date,done}));
  const r=draft||row||{crop,date,done,work:'',field:field??usualField(crop),qty:'',unit:'kg',note:''};
  const key=r.crop, supply=r.supply||{name:'',rate:'',amount:''};
  sheet(`${row?'内容を編集':r.done?'作業を記録':'予定を追加'}${isDemo()?'<small>お試し</small>':''}`,
  `<form id="editor" data-id="${row?.id||''}">
    <div class="sheet-body">
      <div class="segmented wide">
        ${[['done','作業の記録'],['plan','これからの予定']].map(([v,t])=>`<label><input type="radio" name="status" value="${v}" ${r.done===(v==='done')?'checked':''}><span>${t}</span></label>`).join('')}
      </div>
      <fieldset><legend>作物</legend>${cropChoices(key,'crop')}</fieldset>
      <div class="editor-row">
        <label>日付<input type="date" name="date" min="1900-01-01" max="${r.done?today():'2100-12-31'}" value="${r.date}" required></label>
        <label>畑の名前<input name="field" maxlength="40" value="${esc(r.field)}" placeholder="例　北の畑" list="fields" autocomplete="off"></label>
        <datalist id="fields">${opts([...new Set([...fields(),...places.filter(p=>p.kind==='field').map(p=>p.name)])],'')}</datalist>
      </div>
      <fieldset><legend>作業内容</legend><div class="choices" id="work-list"></div>
        <input name="work" aria-label="作業内容を入力" maxlength="40" placeholder="上から選ぶか、作業名を入力" value="${esc(r.work)}" required></fieldset>
      <div id="quantity" hidden>
        <label for="qty">数量 <small>任意</small></label>
        <div class="quantity"><input id="qty" name="qty" type="text" inputmode="decimal" value="${esc(r.qty)}" maxlength="12" placeholder="例　20.5">
        <select name="unit" aria-label="数量の単位">${opts(units,r.unit)}</select></div>
      </div>
      <div id="supply" hidden>
        <label><span id="supply-label"></span> <small>任意</small><input name="supply" maxlength="40" value="${esc(supply.name)}" placeholder="名前" list="supplies" autocomplete="off"></label>
        <datalist id="supplies"></datalist>
        <div class="editor-row">
          <label>倍率 <small>任意</small><input name="rate" maxlength="20" value="${esc(supply.rate)}" placeholder="例　1000倍" autocomplete="off"></label>
          <label>使った量 <small>任意</small><input name="used" maxlength="20" value="${esc(supply.amount)}" placeholder="例　100L" autocomplete="off"></label>
        </div>
        <p id="supply-note" role="status"></p>
      </div>
      ${photoField(r.photos,'畑の写真')}
      <label>メモ <small>任意</small><textarea name="note" maxlength="1500" placeholder="作業の続きや気づいたこと" rows="2">${esc(r.note)}</textarea></label>
      ${entries.find(x=>x.id===row?.id)?.done?`<button type="button" class="outline again" data-again>${icon('history',18)}同じ内容で今日の記録を作る</button>`:''}
    </div>
    <div class="sheet-foot">${row?`<button type="button" class="delete" data-remove="${r.id}">${icon('trash',18)}削除</button>`:''}
      <button class="primary" type="submit" id="save">${icon('check',21)}<span>${row?'変更を保存':r.done?'記録を保存':'予定を保存'}</span></button></div>
  </form>`,'large');
  const form=$('#editor'), f=form.elements;
  let prevCrop=key, cropPicked=!!draft;
  function cropChanged(){
    if(f.field.value===usualField(prevCrop)) f.field.value=usualField(f.crop.value);
    if(!row&&crops[prevCrop].tasks.includes(f.work.value)&&!crops[f.crop.value].tasks.includes(f.work.value)) f.work.value='';
    prevCrop=f.crop.value;
    showGarden();
    workOptions();
  }
  function pickCrop(k){
    const radio=k&&form.querySelector(`[name=crop][value="${k}"]`);
    if(radio&&!radio.checked){radio.checked=true;cropChanged()}
  }
  function showGarden(){
    const tile=form.querySelector('[data-garden]'), list=$('#garden-choice');
    if(!tile)return;
    const open=!!list.querySelector(':checked');
    tile.setAttribute('aria-expanded',open);
    list.hidden=!open;
  }
  const workOptions=()=>{
    $('#work-list').innerHTML=[...(fieldPlace(f.field.value)?.use==='nursery'?['育苗']:[]),...crops[f.crop.value].tasks].map(w=>`<button type="button" data-work="${w}" aria-pressed="${w===f.work.value.trim()}">${w}</button>`).join('');
    const work=f.work.value.trim(), kind=Object.hasOwn(supplyWorks,work)?supplyWorks[work]:'';
    $('#quantity').hidden=!totalKind(work);
    $('#supply').hidden=!kind;
    if(kind){
      $('#supply-label').textContent=kind;
      $('#supplies').innerHTML=opts([...new Set(logs().filter(x=>x.supply&&x.work===work).map(x=>x.supply.name))],'');
      supplyNote();
    }
  };
  const usedBefore=()=>logs().filter(x=>x.id!==row?.id&&x.supply&&x.crop===f.crop.value&&x.work===f.work.value.trim()&&
    f.supply.value.trim()&&plain(x.supply.name)===plain(f.supply.value));
  function supplyNote(){
    const d=f.date.value;
    const used=d?usedBefore().filter(x=>x.date<=d&&x.date>addDays(d,-365)):[];
    $('#supply-note').textContent=used.length?`${crops[f.crop.value].name}には、この1年で${used.length}回使った記録があります（前回 ${relative(used[0].date)}）。`:'';
  }
  workOptions();
  const state=()=>JSON.stringify([...new FormData(form)]), initial=restored?null:state(), startedIn=mode;
  // 閉じるボタンや端末の「戻る」で書きかけが消えないようにする。
  const typed=()=>({...r,crop:f.crop.value,date:f.date.value||today(),done:f.status.value==='done',work:f.work.value,field:f.field.value,
      qty:f.qty.value,unit:f.unit.value,note:f.note.value,supply:{name:f.supply.value,rate:f.rate.value,amount:f.used.value},photos:photosOf(form)});
  // 写真は、終わった作業だけに付ける。
  const showPhotos=()=>{form.querySelector('.photo-field').hidden=f.status.value!=='done'&&!photosOf(form).length};
  showPhotos();
  bindPhotos(form,()=>`${f.date.value?relative(f.date.value):''}　${crops[f.crop.value].name}の${f.work.value.trim()||'作業'}`,()=>keepDraft({form:'entry',id:row?.id,values:typed()}));
  editorGuard=()=>{
    if(mode!==startedIn||state()===initial)return;
    const kept=typed();
    notice('保存していない入力があります','入力に戻る',()=>{
      if(mode===startedIn)compose({row:row&&entries.find(x=>x.id===row.id),draft:kept,restored:true});
    });
  };
  form.addEventListener('change',e=>{
    if(e.target.name==='crop'){cropPicked=true;cropChanged()}
    // 作物を決めてある畑を入れたら、作物もそろえる。自分で選んだ作物や作業は変えない。
    if(e.target.name==='field'&&!row&&!cropPicked){
      const place=fieldPlace(f.field.value), usual=placeFixed(place)||(place?.use==='garden'&&!isGarden(f.crop.value)?lastGarden():'');
      if(usual&&(!f.work.value||crops[usual].tasks.includes(f.work.value)))pickCrop(usual);
    }
    if(e.target.name==='supply'&&!f.rate.value&&!f.used.value){
      const last=usedBefore()[0]?.supply;
      if(last){f.rate.value=last.rate;f.used.value=last.amount}
    }
    if(e.target.name==='date')supplyNote();
    if(e.target.name==='status'){
      const log=f.status.value==='done';
      showPhotos();
      f.date.max=log?today():'2100-12-31';
      if(log&&f.date.value>today()) f.date.value=today();
      if(!row) {
        $('#dialog-title').firstChild.nodeValue=log?'作業を記録':'予定を追加';
        $('#save span').textContent=log?'記録を保存':'予定を保存';
      }
    }
  });
  f.work.addEventListener('input',workOptions);
  f.supply.addEventListener('input',supplyNote);
  form.addEventListener('click',e=>{
    if(e.target.closest('[data-again]'))return compose({draft:{...row,date:today(),done:true,qty:'',note:'',photos:[]}});
    if(e.target.closest('[data-garden]')){
      if(!isGarden(f.crop.value)){cropPicked=true;pickCrop(lastGarden())}
      return;
    }
    const b=e.target.closest('[data-work]');
    if(!b)return;
    f.work.value=b.dataset.work;
    workOptions();
    $('#work-list [aria-pressed=true]')?.focus({preventScroll:true});
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(photosWaiting(form))return;
    const work=f.work.value.trim();
    if(!work) {notice('作業内容を選ぶか入力してください。');f.work.focus();return}
    const qty=$('#quantity').hidden?'':f.qty.value.normalize('NFKC').trim();
    if(qty&&(!/^\d{1,8}(\.\d{1,3})?$/.test(qty)||Number(qty)<=0)){
      notice('数量は0より大きい数を小数点以下3桁までで入力してください。');f.qty.focus();return;
    }
    let used=null;
    if(!$('#supply').hidden){
      used={name:f.supply.value.trim(),rate:f.rate.value.normalize('NFKC').trim(),amount:f.used.value.normalize('NFKC').trim()};
      if(/^[\d,]+$/.test(used.rate))used.rate+='倍';
      if(!used.name){
        if(used.rate||used.amount){notice(`${supplyWorks[work]}の名前も入れてください。`);f.supply.focus();return}
        used=null;
      }
    }
    const next={id:row?.id||identifier(),crop:f.crop.value,field:f.field.value.trim(),date:f.date.value,work,
      done:f.status.value==='done',qty,unit:f.unit.value,note:f.note.value.trim(),updated:Date.now(),...(used?{supply:used}:{}),...checkPhotos(photosOf(form))};
    if(!save(row?entries.map(x=>x.id===row.id?next:x):[...entries,next]))return;
    if(page==='calendar') selected=next.date;
    if(page==='totals') period=next.date;
    if(page==='journal' && !row) {
      filter=emptyFilters();
      if(!next.done) {page='calendar';selected=next.date}
      remember();
    }
    editorGuard=null;
    dialog.close();render();
    notice(`${md(next.date)}の${next.done?'作業を記録':'予定を保存'}しました`);
  });
}

const textKey=storageKey+'text';
const bigText=()=>document.documentElement.dataset.text==='large';
// カメラを開いている間に、スマホがこの画面を閉じることがある。書きかけを残し、開き直したときに戻す。
const draftKey=storageKey+'draft';
function keepDraft(what) {
  try{localStorage.setItem(draftKey,JSON.stringify({...what,mode,at:Date.now()}))}catch{}
}
function dropDraft() {
  try{localStorage.removeItem(draftKey)}catch{}
}
function reopenDraft() {
  try{
    const d=JSON.parse(localStorage.getItem(draftKey));
    if(!d)return;
    dropDraft();
    if(d.mode!==mode||!(Date.now()-d.at<36e5))return;
    const m=machineOf(d.id);
    if(d.form==='entry'&&cropKeys.includes(d.values.crop))compose({row:entries.find(r=>r.id===d.id),draft:d.values,restored:true});
    else if(d.form==='machine')editMachine(m||null,d.values);
    else if(d.form==='machineLog'&&m)editMachineLog(m,machineLogs.find(r=>r.id===d.row)||null,d.values,true);
    if(dialog.open)notice('書きかけの入力を戻しました。今の写真が入っていなければ、もう一度撮ってください。');
  }catch{}
}
let packingBackup=false;
async function saveBackup() {
  if(packingBackup)return;
  const data={type:'hatake-v1',mode,entries,board,...(placesBroken?{}:{places:{list:places,around:placesAround,credit:placesCredit}}),
    ...(machineBroken?{}:{machines:{list:machines,logs:machineLogs}})};
  const names=photoNames([...entries.map(r=>({...r,where:r.field})),...machineLogs.map(r=>({...r,where:machineOf(r.machine).name})),
    ...machines.map(m=>({date:'農機具',where:m.name,work:'',photos:m.photos}))]), count=Object.keys(names).length;
  if(count){
    packingBackup=true;
    notice(`写真${count}枚を入れて、バックアップを作っています…`);
    try{
      const {blob,lost}=await backupWithPhotos(data,names);
      download(blob,'バックアップ.zip','application/zip');
      notice(lost?`バックアップを保存しました。写真${lost}枚は見つからず、入っていません。`:`写真${count}枚も入れて、バックアップを保存しました`);
    }catch{
      notice('写真入りのバックアップを作れませんでした。端末の空き容量を確かめて、もう一度お試しください。');
      return;
    }finally{packingBackup=false}
  }else download(JSON.stringify(data),'バックアップ.json','application/json');
  setBackup({last:today(),later:''});
  if(page==='home'&&!dialog.open)render();
}
function settings() {
  const last=backupState().last;
  sheet('設定とデータ管理',`<div class="sheet-body options">
    <button class="setting" data-action="manage-crops">${icon('sprout',22)}今の作物を選ぶ${icon('right')}</button>
    <button class="setting" data-action="places">${icon('pin',22)}畑の地図${icon('right')}</button>
    <button class="setting" data-page="machines">${icon('wrench',22)}農機具${icon('right')}</button>
    <button class="setting" data-action="mode">${icon('sprout',22)}${isDemo()?'お試し中・自分の畑に切り替える':'お試しに切り替える'}${icon('right')}</button>
    <p>現在は${isDemo()?'お試し':'自分の畑'}のデータです。記録はこのブラウザ内に保存されます。機種変更やブラウザのデータを消す前にバックアップしてください。${last?`前のバックアップは${md(last)}です。`:''}</p>
    ${matchMedia('(pointer:coarse)').matches?`<button class="setting" data-action="text-size">${icon('text',22)}文字の大きさ：${bigText()?'大きめ':'標準'}<small>押すと${bigText()?'標準':'大きめ'}に</small>${icon('right')}</button>`:''}
    <button class="setting" data-action="backup">${icon('download',22)}記録と写真をバックアップ</button>
    <button class="setting" data-action="import">${icon('upload',22)}バックアップから復元</button>
    <input type="file" accept=".json,.zip,application/json,application/zip" id="restore-file" hidden>
    <button class="setting" data-action="allcsv">${icon('book',22)}作業日誌をCSVで保存</button>
    ${isDemo()?'<button class="link" data-action="reset">お試しの見本を初期状態に戻す</button>':''}
    </div>`);
  $('#restore-file').addEventListener('change',async e=>{
    const file=e.target.files[0];
    if(!file)return;
    try {
      // 写真入りは ZIP。写真が無ければ、記録だけの JSON。
      const zipped=new Uint8Array(await file.slice(0,2).arrayBuffer()).join()==='80,75', box=zipped?await unzip(file):null;
      if((box?box.size('記録.json'):file.size)>10000000)throw Error();
      const data=JSON.parse(box?new TextDecoder().decode(await box.open('記録.json')):await file.text());
      if(data.type!=='hatake-v1'||!['demo','own'].includes(data.mode))throw Error();
      if(data.mode!==mode) {notice(`このファイルは「${data.mode==='own'?'自分の畑':'お試し'}」用です。先に切り替えてください。`);return}
      const restored=buildBoard(data.board===undefined?board:data.board);
      const replacement=validated(data.entries,restored.keys);
      const map=data.places===undefined?null:checkPlaces(data.places), tools=data.machines===undefined?null:checkMachines(data.machines), shots=checkPhotoNames(data.photos,box);
      if(timerDraft&&!restored.keys.includes(timerDraft.crop)&&timerInProgress(timerDraft)){
        notice('入力中の箱詰めを保存してから復元してください。');return;
      }
      confirmSheet('バックアップから復元',`今の${entries.length}件をファイルの${replacement.length}件に置き換えます。${data.board?'作物の表示も復元します。':''}${map?'畑の地図も復元します。':''}${tools?`農機具は${tools.list.length}台になります。`:''}${shots.length?`写真${shots.length}枚も入れます。`:''}元には戻せません。`,'置き換える',async()=>{
        const button=$('#confirm');
        if(shots.length){
          // 写真を先に入れる。途中でだめになっても、今の記録はそのまま残る。
          button.disabled=true;button.textContent='写真を入れています…';photoRestoring=true;
          try{await restorePhotos(shots,box)}
          catch{
            button.disabled=false;button.textContent='置き換える';
            return notice('写真を入れられませんでした。端末の空き容量を確かめてください。今の記録は変えていません。');
          }finally{photoRestoring=false}
          if(!button.isConnected||!dialog.open)return;
        }
        if(!save(replacement,restored))return;
        if(map&&!placesBroken)savePlaces(map.list,map.around,map.credit);
        if(tools&&!machineBroken)saveMachines(tools.list,tools.logs);
        if(timerDraft&&!cropKeys.includes(timerDraft.crop)){timerDraft=null;writeTimer()}
        dialog.close();navigate('home');notice('復元しました');
      });
    } catch {notice('農作業日誌のバックアップファイルを選んでください。')}
    finally {e.target.value=''}
  });
}
function confirmSheet(title,body,action,fn,danger=true) {
  sheet(title,`<div class="sheet-body"><p class="explain">${esc(body)}</p></div>
    <div class="sheet-foot"><button data-action="close" class="outline">キャンセル</button>
    <button id="confirm" class="primary ${danger?'danger':''}">${action}</button></div>`);
  $('#confirm').onclick=fn;
}
function switchMode(toMap=false) {
  const next=isDemo()?'own':'demo';
  const title=isDemo()?'自分の畑に切り替える':'お試しに切り替える';
  confirmSheet(title,isDemo()?'お試しの予定や記録は、自分の畑には入りません。設定からいつでもお試しに戻れます。':
    '自分の畑のデータはそのまま残ります。お試しでは見本の予定や記録を自由に編集できます。','切り替える',()=>{
      try {localStorage.setItem(storageKey+'mode',next)}
      catch {notice('このブラウザでは保存できません。');return}
      dialog.close();loadData();navigate('home');keepStorage();
      if(toMap&&!placesBroken&&!places.length)return managePlaces();
      notice(isDemo()?'お試しに切り替えました':'自分の畑に切り替えました');
    },false);
}
function download(data,filename,mime) {
  const url=URL.createObjectURL(new Blob([data],{type:mime}));
  const link=document.createElement('a');
  link.href=url;link.download=`農作業日誌_${isDemo()?'お試し_':''}${today()}_${filename}`;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function saveCsv(lines,filename) {
  function cell(val) {
    const s=String(val);
    return `"${/^[\s]*[=+\-@＝＋－＠]/u.test(s)?"'":''}${s.replace(/"/g,'""')}"`;
  }
  download('\uFEFF'+lines.map(line=>line.map(cell).join(',')).join('\r\n'),filename,'text/csv;charset=utf-8');
}
function csv(rows) {
  if(!rows.length) {notice('保存する記録がありません。');return}
  const data=[['日付','作物','畑','作業','数量','単位','メモ','作業秒数','サイズ別内訳','売上換算額（円）','時給換算（円・売上ベース）','薬・肥料','倍率','使った量'],...rows.map(r=>{
    const p=r.packing, sums=p?packingTotals(p):null;
    return [r.date,crops[r.crop].name,r.field,r.work,sums?sums.boxes:r.qty,sums?'箱':r.qty?r.unit:'',r.note,
      p?p.seconds:'',p?sizeList(p):'',sums?sums.revenue:'',sums?Math.round(sums.rate):'',
      r.supply?.name||'',r.supply?.rate||'',r.supply?.amount||''];
  })];
  saveCsv(data,'作業日誌.csv');
}
function toggle(row) {
  if(row.packing)return editPacking(row);
  if(!row.done&&row.date>today()){
    compose({row:{...row,done:true,date:today()}});return;
  }
  const changed={...row,done:!row.done,updated:Date.now()};
  if(changed.done&&page==='home')changed.date=today();
  if(!save(entries.map(r=>r.id===row.id?changed:r)))return;
  render();
  const box=$(`[data-check="${row.id}"]`);
  box?.focus({preventScroll:true});
  // 終えたその場で、畑の写真を撮って付けられるようにする。
  if(changed.done)notice('日誌に記録しました',shootLabel,()=>shoot(row.id));
  else notice('予定に戻しました');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.page) return navigate(d.page);
  if(d.count!==undefined||d.less!==undefined||d.cut!==undefined||d.action?.endsWith('-timer')||d.action==='add-size'||d.action==='cancel-pack')return timerAction(d);
  if(d.crop) return navigate('journal',d.crop);
  if(d.filter!==undefined) {
    filter.crop=d.filter;filter.field='';render();return;
  }
  if(d.day) {selected=d.day;render();return}
  if(d.step) {
    if(page==='calendar')selected=changeMonth(selected,Number(d.step));
    else period=changeMonth(period,Number(d.step)*(annual?12:1));
    render();return;
  }
  if(d.period) {annual=d.period==='year';render();return}
  if(d.check||d.edit||d.remove){
    const row=entries.find(r=>r.id===(d.check||d.edit||d.remove));
    if(!row)return;
    if(d.check)return toggle(row);
    if(d.edit&&row.packing)return editPacking(row);
    if(d.edit)return compose({row});
    return confirmSheet(`${row.done?'記録':'予定'}を削除`,`${md(row.date)}の「${crops[row.crop].name}の${row.work}」を削除します。`,'削除する',()=>{
      if(!save(entries.filter(r=>r.id!==row.id)))return;
      const deletedIn=mode;
      dialog.close();if(timerEdit)navigate('journal');else render();
      notice('削除しました','元に戻す',()=>{
        if(mode!==deletedIn||entries.some(r=>r.id===row.id)||!cropKeys.includes(row.crop)||!save([...entries,row]))return;
        render();notice('元に戻しました');
      });
    });
  }
  switch(d.action){
    case 'add': compose(page==='calendar'?{date:selected,done:selected<=today()}:{}); break;
    case 'plan': compose({done:false,date:page==='calendar'?selected:today()});break;
    case 'day-log': compose({date:selected});break;
    case 'today': selected=today();render();break;
    case 'settings': settings();break;
    case 'manage-crops': manageCrops();break;
    case 'mode': switchMode();break;
    case 'close': dialog.close();break;
    case 'csv': csv(filteredLogs());break;
    case 'allcsv': csv(logs());break;
    case 'places': managePlaces();break;
    case 'own-map': switchMode(true);break;
    case 'install': installGuide();break;
    case 'backup': saveBackup();break;
    case 'backup-later': setBackup({later:addDays(today(),7)});render();break;
    case 'text-size':
      try{localStorage.setItem(textKey,bigText()?'normal':'large')}catch{notice('設定を保存できません。');break}
      location.reload();break;
    case 'import': $('#restore-file').click();break;
    case 'reset':
      if(isDemo()) confirmSheet('お試しを初期状態に戻す','お試しで入力した内容を消して、今日の日付で見本を作り直します。自分の畑のデータは残ります。','初期状態に戻す',()=>{
        if(!save(samples(),buildBoard(defaultBoard())))return;
        localStorage.removeItem(placesKey());loadPlaces();
        localStorage.removeItem(machineKey());loadMachines();
        timerEdit=null;timerDraft=null;writeTimer();
        dialog.close();navigate('home');notice('見本を作り直しました');
      });
      break;
  }
});
main.addEventListener('input',timerInput);
main.addEventListener('focusin',e=>{if(e.target.matches('.manual-inputs input'))e.target.select()});
main.addEventListener('input',e=>{
  const key={'search':'text','field-filter':'field','month-filter':'month'}[e.target.id];
  if(!key)return;
  filter[key]=e.target.value;
  $('#results').innerHTML=journalResults();
  fillPhotos(main);
});
window.addEventListener('storage',e=>{
  if((!e.key||e.key.startsWith(storageKey))&&!dialog.open){loadData();render()}
});
function refreshDate(){
  if(!dialog.open&&today()!==currentDay){
    if(selected===currentDay)selected=today();
    currentDay=today();render();
  }
}
dialog.addEventListener('close',()=>{
  const guard=dialog.open?null:editorGuard;
  if(guard)editorGuard=null;
  if(!dialog.open)dropDraft();
  refreshDate();
  try {
    if(staleData()) {
      loadData();render();
    }
  } catch {}
  guard?.();
});
document.addEventListener('visibilitychange',()=>{refreshDate();tickTimer()});
setInterval(()=>{if(timerDraft?.phase==='running'&&!timerEdit)tickTimer()},500);
setInterval(refreshDate,60000);
// 自分の畑の記録を、空き容量が減ったときに端末が勝手に消さないよう頼んでおく。
function keepStorage(){
  if(!isDemo())navigator.storage?.persist?.().catch(()=>{});
}
loadData();
keepStorage();
if(location.hash==='#timer')page='timer';
else if(Object.hasOwn(pages,history.state?.page||''))page=history.state.page;
if(knownFilter(history.state?.crop)&&page==='journal')filter.crop=history.state.crop;
try{history.replaceState({page,crop:filter.crop},'')}catch{}
window.addEventListener('hashchange',()=>{if(location.hash==='#timer')navigate('timer')});
render();
reopenDraft();
setTimeout(sweepPhotos,8000);
if('serviceWorker' in navigator && location.protocol!=='file:') {
  const updating=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(updating)notice('新しい版になりました','読み込み直す',()=>location.reload());
  });
}
