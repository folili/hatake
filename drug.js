'use strict';

// 症状から、登録のある薬を引く。「虫がいる」「病気かも」・薬剤散布の記録・ホームから開く。
// 登録の内容は drugs.js（元は drug/build.py）。大きいので、初めて開いたときに読む。外へは何も送らない。
const medic=document.querySelector('#medic');
let medicine=null, drugData=null, drugReady=null;
// 症状の様子。絵を押して選ぶ。
const drugMarks={
  swarm:['虫が集まる','assets/swarm.svg'],hole:['穴・食べあと','assets/holes.svg'],trail:['白い筋','assets/trail.svg'],scrape:['かすれ','assets/scrape.svg'],
  powder:['白い粉','assets/powder.svg'],rust:['さび色の粉','assets/rust.svg'],spots:['斑点','assets/spots.svg'],mold:['かび・白い糸','assets/mold.svg'],
  mosaic:['まだら・縮れ','assets/mosaic.svg'],yellow:['黄色くなる','assets/yellow.svg'],burn:['葉先・ふちが枯れる','assets/burn.svg'],wilt:['しおれる','assets/wilt.svg'],
  rot:['腐る','assets/rotten.svg'],bore:['実や茎に虫の穴','assets/bore.svg'],gall:['こぶ','assets/gall.svg'],fall:['花や実が落ちる','assets/fall.svg'],rough:['傷・割れ・変な形','assets/rough.svg']};
const drugSorts=['病気','虫','育ちの乱れ'];

function loadDrugs() {
  return drugReady??=new Promise((ok,no)=>{
    const s=document.createElement('script'), code=document.querySelector('#drug-code'), done=()=>{try{ok(drugData=JSON.parse(drugText))}catch(e){no(e)}};
    if(code)s.textContent=code.textContent;
    else Object.assign(s,{src:'drugs.js',onload:done,onerror:()=>{s.remove();no(Error('drugs.js'))}});
    document.head.append(s);
    if(code)done();
  }).catch(e=>{drugReady=null;throw e});
}

// ---- 家にある薬（名前だけを覚える）
const shelfKey=()=>storageKey+'drugs.'+mode;
function checkShelf(list) {
  if(!Array.isArray(list)||list.length>300||list.some(n=>typeof n!=='string'||!n.trim()||n.length>60))throw Error();
  return [...new Set(list)];
}
const drugShelf=()=>{try{return checkShelf(JSON.parse(localStorage.getItem(shelfKey())||'[]'))}catch{return []}};
const saveShelf=list=>{try{localStorage.setItem(shelfKey(),JSON.stringify(checkShelf(list)));return true}catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}};

// ---- 登録の読み方。行＝[薬の番号の列, 病害虫の番号の列, 倍率, 液の量, 時期, 回数, まき方, 成分ごとの総回数, 条件, 0育っている間/1植える前]
const drugShow=s=>s.replace(/~/g,'〜').replace(/ml/g,'mL').replace(/m2/g,'㎡').replace(/は種/g,'種まき');
const drugSay=n=>drugShow(drugData.texts[n]);
const drugName=g=>drugData.goods[g][4]||drugData.goods[g][1];
const drugKind=g=>drugData.kinds[drugData.goods[g][2]];
const drugPest=i=>drugData.pests[i].replace(/\((シルバーリーフ[^)]*)\)/,'');
// 収穫の何日前まで使えるか。日数で決まっていない物は null。
function drugLimit(when) {
  const n=when.match(/収穫(?:開始)?([0-9]+)日前/)?.[1];
  return n?+n:(/収穫(?:開始)?前日/).test(when)?1:(/収穫当日/).test(when)?0:null;
}
const drugRate=dose=>dose.match(/^([0-9]+)(?:〜([0-9]+))?倍/)?.slice(1).filter(Boolean).map(Number)||null;
// 「100〜300L/10a」「3〜6kg/10a」のような、広さで決まる量。
function drugPer(text) {
  const m=text.match(/^(?:原液として)?([0-9.]+)(?:〜([0-9.]+))?(kg|g|L|mL)\/10a/);
  return m&&{low:+m[1],high:+(m[2]||m[1]),unit:m[3]};
}
// 液の薬は mL、粉の薬は g。名前から決められない物は空。
function drugUnit(g) {
  const name=drugData.goods[g][1], kind=drugKind(g);
  return /フロアブル|ゾル|SC|EW|OD|SE|DC|FL|FS|乳剤|液剤|ダコニール1000/.test(name)||/乳剤|液剤|油剤|マイクロカプセル|石灰硫黄合剤/.test(kind)?'mL':/水和剤|水溶剤|顆粒|快粒|ドライ|WDG|DF|SG|SP/.test(name)||/水溶剤/.test(kind)?'g':'';
}
const drugNumber=n=>fmt(n>=100?Math.round(n/5)*5:n>=10?Math.round(n):Math.round(n*10)/10);
const drugSpan=(a,b)=>drugNumber(a)===drugNumber(b)?drugNumber(a):`${drugNumber(Math.min(a,b))}〜${drugNumber(Math.max(a,b))}`;
const drugAmount=(a,b,unit)=>unit==='g'&&Math.max(a,b)>=1000?`${drugSpan(a/1000,b/1000)}kg`:unit!=='g'&&Math.max(a,b)>=1000&&unit!=='L'&&unit!=='kg'?`${drugSpan(a/1000,b/1000)}L`:`${drugSpan(a,b)}${unit||'mL'}`;
// 畑の広さ（アール）。いろいろな野菜が並ぶ家庭菜園は、1つの野菜の広さが分からないので出さない。
function drugArea(p) {
  if(!p?.shape||p.use==='garden'||p.use==='nursery')return 0;
  const [la,lo]=p.at, q=p.shape.map(([a,b])=>[(b-lo)*111320*Math.cos(la*Math.PI/180),(a-la)*110540]);
  return Math.abs(q.reduce((s,[x,y],i)=>{const [u,v]=q[(i+1)%q.length];return s+x*v-u*y},0))/200;
}
// 有効成分。「アセタミプリド・ペンチオピラド水和剤」なら2つ。
const drugParts=kind=>kind.replace(/(水溶性|顆粒|粒状)?(水和剤|乳剤|液剤|粒剤|水溶剤|粉剤|粉粒剤|油剤|くん蒸剤|燻蒸剤|剤)$/,'').split('・').map(s=>s.trim()).filter(Boolean);
// 日誌の名前から、薬の種類を引く。
function drugKnown(name) {
  if(!drugData.names){
    drugData.names=new Map();
    drugData.goods.forEach(([,full,kind,,short])=>{for(const n of [full,short])if(n)drugData.names.set(plain(n),kind)});
  }
  return drugData.names.get(plain(name));
}
// この作で、同じ成分を使った記録（新しい順）。
function drugUsed(kind,crop,field,date) {
  const start=field&&crops[crop]?.grow?.ask?plantedRows(crop,field,date).at(-1)?.date:'', since=start||addDays(date,-300), mine=drugParts(drugData.kinds[kind]);
  const rows=logs().filter(r=>r.supply&&r.crop===crop&&r.date>=since&&r.date<=date&&(!field||plain(r.field)===plain(field))).map(r=>({r,kind:drugKnown(r.supply.name)})).filter(x=>x.kind!==undefined);
  return {start,rows:rows.map(x=>({date:x.r.date,name:x.r.supply.name,same:x.kind===kind,parts:drugParts(drugData.kinds[x.kind]).filter(p=>mine.includes(p))})).filter(x=>x.parts.length)};
}
// あと何回使えるか。成分ごとの総回数と、その薬の回数の、少ないほう。決まりが無ければ null。
function drugLeft(row,kind,used) {
  const most=s=>+(s.match(/([0-9]+)回/)?.[1]??Infinity), mine=drugParts(drugData.kinds[kind]), totals=drugData.texts[row[7]].split('|').map(most);
  const each=mine.map((p,i)=>(totals.length===mine.length?totals[i]:Math.min(...totals))-used.filter(u=>u.parts.includes(p)).length), left=Math.min(most(drugData.texts[row[5]])-used.filter(u=>u.same).length,...each);
  return left===Infinity?null:Math.max(0,left);
}

// 同じ成分のほかの薬も合わせた回数。その薬の回数と同じなら出さない。
function drugTotal(row,kind) {
  const list=drugSay(row[7]).split('|'), names=drugParts(drugData.kinds[kind]);
  return list.every(t=>t===drugSay(row[5]))||!list[0]?'':list.length>1&&list.length===names.length?names.map((n,i)=>`${n} ${list[i]==='-'?'決まりなし':list[i]}`).join('、'):list[0]==='-'?'':list[0];
}

// ---- 開く。fill＝記録の画面から開いたときの、選んだ薬の渡し先。kind＝押した印（bug・sick）。
function openMedic({crop='',field='',kind='',date=today(),fill=null}={}) {
  const p=places.find(x=>plain(x.name)===plain(field));
  medicine={crop:Object.hasOwn(crops,crop)?crop:'',field:p?.name||field,kind,date,fill,own:0,tank:0,view:[{at:'marks'}],past:[]};
  if(!medicine.crop)medicine.view=[{at:'crops'}];
  medic.innerHTML=`<div class="sheet-title"><h2 id="medic-title">${icon('search',23)}薬を調べる</h2><button type="button" class="icon-btn" data-medic-close aria-label="閉じる">${icon('close',24)}</button></div><div class="sheet-body"><p class="medic-wait" role="status">読み込んでいます…</p></div>`;
  if(!medic.open)medic.showModal();
  const run=medicine;
  loadDrugs().then(()=>{if(medicine===run)drawMedic()},()=>{
    if(medicine===run)medic.querySelector('.sheet-body').innerHTML='<p class="medic-wait" role="alert">薬の一覧を読み込めませんでした。電波のある所で、もう一度開いてください。</p>';
  });
}
const medicCrops=()=>{const p=places.find(x=>x.name===medicine.field), list=activeCrops.filter(k=>p?.use!=='garden'||isGarden(k));return list.length?list:activeCrops};
const medicRows=()=>{const named=drugData.crops[medicine.crop]||{};return Object.values(named)[medicine.own]||Object.values(named)[0]||[]};
const medicSigns=()=>drugData.signs[medicine.crop]||[];
function medicGo(view) {
  medicine.past.push(medic.scrollTop);medicine.view.push(view);drawMedic();
}
function medicBack() {
  if(medicine.view.length<2)return medic.close();
  medicine.view.pop();
  const top=medicine.past.pop()||0;
  drawMedic();medic.scrollTop=top;
}
function drawMedic(keep=false) {
  const v=medicine.view.at(-1), {title,body}=medicViews[v.at](v), top=medic.scrollTop, focus=keep&&medic.contains(document.activeElement)?[...medic.querySelectorAll('button,input')].indexOf(document.activeElement):-1;
  const label=medicine.crop&&v.at!=='crops'?`<p class="medic-crop">${pic(medicine.crop)}<b>${cropLabel(medicine.crop)}</b>${medicine.field?`<span>${icon('pin',16)}${esc(medicine.field)}</span>`:''}${v.at==='marks'&&!medicine.fill?`<button type="button" class="link" data-medic-crops>作物を変える</button>`:''}</p>`:'';
  medic.innerHTML=`<div class="sheet-title">${medicine.view.length>1?`<button type="button" class="icon-btn medic-back" data-medic-back aria-label="戻る">${icon('left',24)}</button>`:''}<h2 id="medic-title">${title}</h2><button type="button" class="icon-btn" data-medic-close aria-label="閉じる">${icon('close',24)}</button></div>
    <div class="sheet-body">${label}${body}</div>`;
  medic.scrollTop=keep?top:0;
  if(focus>=0)[...medic.querySelectorAll('button,input')][focus]?.focus({preventScroll:true});
  else (medic.querySelector('[data-medic-back]')||medic.querySelector('[data-medic-close]')).focus({preventScroll:true});
}
// 登録の一覧がまだ無い作物は、症状までを出して、薬は農林水産省のページへ案内する。
const medicListed=()=>Object.hasOwn(drugData.crops,medicine.crop);
const medicAway=()=>`<p class="medic-none">${cropLabel(medicine.crop)}に使える薬の一覧は、まだこのアプリに入っていません。</p>
      <a class="setting" href="https://pesticide.maff.go.jp/" target="_blank" rel="noopener">${icon('search',22)}農林水産省のページで調べる${icon('right')}</a>`;
const medicSource=()=>`<p class="medic-source">出典：農林水産省「農薬登録情報提供システム」（${drugData.at.replace(/^(\d+)-0?(\d+)-0?(\d+)$/,'$1年$2月$3日')}の登録）を加工して作成。使う前に、ラベルの作物・倍率・時期を確かめてください。</p>`;
// トマトとミニトマト、サヤエンドウと実えんどうは、登録がちがう。
function medicOwn() {
  const names=Object.keys(drugData.crops[medicine.crop]||{});
  return names.length>1?`<div class="segmented wide" role="group" aria-label="登録の作物">${names.map((n,i)=>`<button type="button" data-medic-own="${i}" aria-pressed="${i===medicine.own}">${esc(n)}</button>`).join('')}</div>`:'';
}
const inMonth=s=>s[5].includes(+medicine.date.slice(5,7));
function medicSignRow(s) {
  return `<button type="button" class="medic-row" data-medic-sign="${medicSigns().indexOf(s)}"><span><b>${esc(s[0])}</b><i class="sort-${s[1]}">${drugSorts[s[1]]}</i>${inMonth(s)?'<i class="season">今の時期</i>':''}</span>
    <span class="look">${esc(s[3])}</span>${s[4]?`<small>${esc(s[4])}</small>`:''}${icon('right',18)}</button>`;
}

const medicViews={
  crops() {
    const {main,garden}=cropGroups(medicCrops()), tile=k=>`<button type="button" data-medic-crop="${k}">${pic(k)}${cropLabel(k)}</button>`;
    return {title:'どの作物ですか',body:`<div class="crop-picks">${[...main,...garden].map(tile).join('')}</div>`};
  },
  marks() {
    const signs=medicSigns(), want={bug:1,sick:0}[medicine.kind];
    if(!medicListed()&&!signs.length)return {title:'薬を調べる',body:medicAway()};
    // 「虫がいる」から来たら虫の、「病気かも」から来たら病気の様子を先に並べる。
    const count=k=>signs.filter(s=>s[8].includes(k)), score=k=>count(k).filter(s=>s[1]===want).length/count(k).length;
    const keys=Object.keys(drugMarks).filter(k=>count(k).length).map((k,i)=>[k,want===undefined?0:Math.round(score(k)*2),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(x=>x[0]);
    const known=[...new Set([...drugShelf(),...logs().filter(r=>r.supply&&r.crop===medicine.crop&&r.work==='薬剤散布').map(r=>r.supply.name)])].filter(n=>medicFind(n).length).slice(0,8);
    return {title:'どんな様子ですか',body:`<div class="work-tiles mark-tiles">${keys.map(k=>`<button type="button" data-medic-mark="${k}"><img src="${drugMarks[k][1]}" alt=""><span>${drugMarks[k][0]}</span></button>`).join('')}</div>
      <button type="button" class="setting" data-medic-names>${icon('list',22)}病気・虫の名前から選ぶ${icon('right')}</button>
      ${medicListed()?`<button type="button" class="setting" data-medic-goods>${icon('search',22)}薬の名前から調べる${icon('right')}</button>`:''}
      ${known.length?`<div><h3>うちの薬</h3><div class="chips">${known.map(n=>`<button type="button" data-medic-good="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`:''}`};
  },
  signs({mark}) {
    const list=medicSigns().filter(s=>s[8].includes(mark)), want={bug:1,sick:0}[medicine.kind], rank=s=>(s[1]===want?0:2)+(inMonth(s)?0:1)+(s[6]?0:.5);
    return {title:drugMarks[mark][0],body:`<div class="medic-list">${list.sort((a,b)=>rank(a)-rank(b)).map(medicSignRow).join('')}</div>`};
  },
  names() {
    const signs=medicSigns(), known=new Set(signs.flatMap(s=>s[10]?[]:s[9])), rest=[...new Set(medicRows().flatMap(r=>r[1]))].filter(i=>!known.has(i)).sort((a,b)=>drugData.pests[a].localeCompare(drugData.pests[b],'ja'));
    const group=(name,list)=>list.length?`<div><h3>${name}</h3><div class="chips">${list.join('')}</div></div>`:'';
    return {title:'病気・虫の名前',body:`${[1,0,2].map(k=>group(drugSorts[k],signs.filter(s=>s[1]===k).map(s=>`<button type="button" data-medic-sign="${signs.indexOf(s)}">${esc(s[0])}</button>`))).join('')}
      ${group('薬の登録があるほかの病気・虫',rest.map(i=>`<button type="button" data-medic-pest="${i}">${esc(drugPest(i))}</button>`))}`};
  },
  sign(v) {
    const s=medicSigns()[v.i], [name,sort,where,look,tell,,,care,,ids,carrier]=s;
    const facts=[['出る所',where],['様子',look],['見分け方',tell],['手当て',care]].filter(([,t])=>t).map(([k,t])=>`<div><dt>${k}</dt><dd>${esc(t)}</dd></div>`).join('');
    const none=sort===2?'薬では治りません。':ids.length?'':`${cropLabel(medicine.crop)}のこの${sort?'虫':'病気'}に、手でまける薬の登録はありません。`;
    return {title:esc(name),body:`<dl class="medic-facts">${facts}</dl>
      ${sort!==2&&!medicListed()?medicAway():none?`<p class="medic-none">${none}</p>`:`${carrier?`<p class="medic-none">かかった株は薬では治りません。${esc(carrier)}がうつすので、その虫の薬を出しています。</p>`:''}${medicKinds(v,ids,name)}`}`};
  },
  pest(v) {
    return {title:esc(drugPest(v.i)),body:medicKinds(v,[v.i],drugData.pests[v.i])};
  },
  goods(v) {
    return {title:'薬の名前',body:`<input type="search" id="medic-search" value="${esc(v.text||'')}" placeholder="例　スミチオン" aria-label="薬の名前" autocomplete="off" enterkeyhint="search"><div id="medic-found">${medicFound(v.text||'')}</div>`};
  },
  use:medicUse,
  day() {
    const t=today(), next=n=>addDays(t,(n-asDate(t).getDay()+7)%7), days=[[t,'今日'],[addDays(t,1),'明日'],[addDays(t,2),'あさって'],[next(6),'土曜'],[next(0),'日曜']].filter(([d],i,list)=>list.findIndex(x=>x[0]===d)===i);
    return {title:'いつやりますか',body:`<div class="plan-days">${days.map(([d,label])=>`<button type="button" data-medic-day="${d}"><b>${label}</b><small>${shortDate(d)}（${dayName(d)}）</small></button>`).join('')}
      <label class="chip-date"><span>ほかの日</span><input type="date" id="medic-date" aria-label="ほかの日" min="${t}" max="2100-12-31"></label></div>`};
  },
  place(v) {
    const own=p=>placeFixed(p)===medicine.crop||isGarden(medicine.crop)&&p.use==='garden', list=places.filter(p=>p.kind==='field'&&(!p.use||p.use==='garden'||p.use==='nursery')).sort((a,b)=>own(b)-own(a));
    return {title:'どの畑ですか',body:`<div class="chips">${list.map(p=>`<button type="button" data-medic-place="${esc(p.name)}">${esc(p.name)}</button>`).join('')}<button type="button" data-medic-place="">決めない</button></div>`};
  }
};

// ---- 薬の一覧。同じ成分の薬は1つにまとめる。
function medicGroups(ids,tab) {
  const groups=new Map(), want=new Set(ids), shelf=new Set(drugShelf().map(plain));
  for(const row of medicRows()) {
    if(row[9]!==tab||!row[1].some(i=>want.has(i)))continue;
    for(const g of row[0]) {
      const kind=drugData.goods[g][2], q=groups.get(kind)||groups.set(kind,{kind,rows:new Set(),goods:new Set()}).get(kind);
      q.rows.add(row);q.goods.add(g);
    }
  }
  return [...groups.values()].map(q=>{
    const rows=[...q.rows], names=[...new Set([...q.goods].map(drugName))], limits=rows.map(r=>drugLimit(drugData.texts[r[4]])).filter(n=>n!==null), used=drugUsed(q.kind,medicine.crop,medicine.field,medicine.date).rows;
    // 同じ薬を扱う会社が多い名前から出す。
    const count=n=>[...q.goods].filter(g=>drugName(g)===n).length, home=n=>shelf.has(plain(n))||[...q.goods].some(g=>drugName(g)===n&&shelf.has(plain(drugData.goods[g][1])));
    names.sort((a,b)=>home(b)-home(a)||count(b)-count(a));
    return {...q,rows,names,home:names.some(home),used,days:limits.length?Math.min(...limits):null};
  }).sort((a,b)=>b.home-a.home||(b.used.length>0)-(a.used.length>0)||/くん蒸|燻蒸|イソチオシアネート/.test(drugData.kinds[a.kind])-/くん蒸|燻蒸|イソチオシアネート/.test(drugData.kinds[b.kind])||(a.days??15)-(b.days??15)||b.goods.size-a.goods.size);
}
function medicKinds(v,ids,name) {
  const now=medicGroups(ids,0), before=medicGroups(ids,1), tab=v.tab??(now.length?0:1), list=tab?before:now, show=v.more?list:list.slice(0,8);
  const row=q=>{
    const doses=[...new Set(q.rows.map(r=>drugSay(r[2])))].filter(Boolean), times=[...new Set(q.rows.map(r=>drugSay(r[5])))].filter(Boolean), short=s=>[...s].length>18?[...s].slice(0,17).join('')+'…':s;
    // 登録の名前が、選んだ名前とちがうとき（「アブラムシ類」の登録など）は、その名前を出す。
    const other=[...new Set(q.rows.flatMap(r=>r[1]).filter(i=>ids.includes(i)).map(i=>drugData.pests[i]))], own=other.includes(name);
    return `<button type="button" class="drug-row" data-medic-kind="${q.kind}"><b>${q.home?`<i class="home" role="img" aria-label="うちにある薬">★</i>`:''}${esc(q.names[0])}${q.names.length>1?`<small>ほか${q.names.length-1}つ</small>`:''}</b><small>成分　${esc(drugParts(drugData.kinds[q.kind]).join('・'))}</small>
      <span>${[doses[0]&&short(doses[0])+(doses.length>1?'など':''),tab?'':q.days===null?'':q.days===1?'収穫前日まで':q.days===0?'収穫当日まで':`収穫${q.days}日前まで`,times[0]&&short(times[0])].filter(Boolean).map(s=>`<i>${esc(s)}</i>`).join('')}</span>
      ${own?'':`<small>「${esc(other.map(n=>drugPest(drugData.pests.indexOf(n))).join('・'))}」の登録</small>`}${q.used.length?`<small class="last">前回 ${md(q.used[0].date)}に使用</small>`:''}${icon('right',18)}</button>`;
  };
  return `${medicOwn()}${now.length&&before.length?`<div class="segmented wide" role="group" aria-label="使う時期">${['育っている間','植える前・植えるとき'].map((t,i)=>`<button type="button" data-medic-tab="${i}" aria-pressed="${i===tab}">${t}</button>`).join('')}</div>`:before.length?'<p class="medic-when">植える前・植えるときに使う薬です。</p>':''}
    ${list.length?`<div class="medic-list">${show.map(row).join('')}</div>${list.length>show.length?`<button type="button" class="link center" data-medic-more>ほか${list.length-show.length}種類${icon('down',17)}</button>`:''}`:`<p class="medic-none">この作物での登録はありません。</p>`}${medicSource()}`;
}

// ---- 名前で探す。ひらがなでも、会社の名前が付いていても見つかる。
const kana=s=>plain(s).replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/[\s　・]/g,'');
function medicFind(name) {
  const key=kana(name), has=new Set(medicRows().flatMap(r=>r[0]));
  return key?[...has].filter(g=>kana(drugData.goods[g][1])===key||kana(drugName(g))===key):[];
}
function medicFound(text) {
  const key=kana(text);
  if([...key].length<2)return '';
  const has=new Set(medicRows().flatMap(r=>r[0])), names=new Map();
  drugData.goods.forEach((g,i)=>{if(kana(g[1]).includes(key)){const n=drugName(i);names.set(n,names.get(n)||has.has(i))}});
  const list=[...names].sort((a,b)=>b[1]-a[1]||a[0].length-b[0].length).slice(0,30);
  return list.length?`<div class="medic-list">${list.map(([n,ok])=>ok?`<button type="button" class="medic-row" data-medic-good="${esc(n)}"><b>${esc(n)}</b>${icon('right',18)}</button>`:`<p class="medic-row off"><b>${esc(n)}</b><small>${cropLabel(medicine.crop)}に手でまく登録は見つかりません</small></p>`).join('')}</div>`:'<p class="medic-none">見つかりません。</p>';
}

// ---- 薬1つ。ids＝選んだ病害虫（名前から来たときは無し）
function medicUse(v) {
  const all=medicRows().filter(r=>(v.tab===undefined||r[9]===v.tab)&&(!v.ids||r[1].some(i=>v.ids.includes(i)))), goods=[...new Set(all.flatMap(r=>r[0]))].filter(g=>v.good?v.good.includes(g):drugData.goods[g][2]===v.kind);
  const shelf=new Set(drugShelf().map(plain)), names=[...new Set(goods.map(drugName))], home=n=>shelf.has(plain(n)), count=n=>goods.filter(g=>drugName(g)===n).length;
  names.sort((a,b)=>home(b)-home(a)||count(b)-count(a));
  const name=v.name=names.includes(v.name)?v.name:names[0], own=goods.filter(g=>drugName(g)===name), kind=drugData.goods[own[0]][2];
  // 会社だけがちがう同じ内容の行は、1つにする。
  const seen=new Set(), rows=v.rows=all.filter(r=>r[0].some(g=>own.includes(g))).filter(r=>{const k=r.slice(1).join('/');return !seen.has(k)&&seen.add(k)});
  const pick=v.pick=Math.min(v.pick||0,rows.length-1), row=rows[pick], good=v.g=own.find(g=>row[0].includes(g));
  const card=(r,i)=>{
    const line=(k,t)=>t?`<div><dt>${k}</dt><dd>${esc(t)}</dd></div>`:'', pests=r[1].filter(p=>!v.ids||v.ids.includes(p)).map(drugPest);
    return `<${rows.length>1?`button type="button" data-medic-pick="${i}" aria-pressed="${i===pick}"`:'div'} class="drug-card"><dl>${line('病気・虫',pests.join('・'))}${line('倍率・量',drugSay(r[2]))}${line('まく量',drugSay(r[3]).replace(/^(.+)\/10a$/,'10aに$1'))}${line('時期',drugSay(r[4]))}${line('回数',drugSay(r[5]))}${line('成分の合計',drugTotal(r,kind))}${line('まき方',drugSay(r[6]))}${line('条件',drugSay(r[8]))}</dl></${rows.length>1?'button':'div'}>`;
  };
  return {title:esc(name),body:`${medicOwn()}${names.length>1?`<div><h3>薬の名前</h3><div class="chips">${names.map(n=>`<button type="button" data-medic-name="${esc(n)}" aria-pressed="${n===name}">${home(n)?'★ ':''}${esc(n)}</button>`).join('')}</div></div>`:''}
    <button type="button" class="drug-home" data-medic-home aria-pressed="${home(name)}">${home(name)?'★　うちにある薬':'☆　うちにある薬にする'}</button>
    ${rows.length>1?'<h3>使い方を選ぶ</h3>':''}<div class="drug-cards">${rows.slice(0,v.wide||pick>5?rows.length:6).map(card).join('')}</div>
    ${rows.length>6&&!v.wide&&pick<6?`<button type="button" class="link center" data-medic-wide>ほか${rows.length-6}通り${icon('down',17)}</button>`:''}
    ${medicSums(v,row,good,kind)}
    <div class="medic-do">${medicine.fill?`<button type="button" class="primary tall" data-medic-fill>${icon('check',22)}この薬を入れる</button>`:`<button type="button" class="primary tall" data-medic-done>${icon('check',22)}今日使った</button><button type="button" class="outline tall" data-medic-plan>${icon('calendar',20)}予定に入れる</button>`}</div>
    <a class="setting" href="https://pesticide.maff.go.jp/agricultural-chemicals/details/${drugData.goods[good][0]}" target="_blank" rel="noopener">${icon('search',22)}農林水産省の登録の画面${icon('right')}</a>${medicSource()}`};
}
const medicTank=()=>medicine.tank||(isGarden(medicine.crop)?10:100);
// 水に入れる薬の量・畑に要る量・収穫できる日・残りの回数。
function medicSums(v,row,good,kind) {
  const dose=drugSay(row[2]), water=drugSay(row[3]), span=drugRate(dose), rate=span?.includes(v.rate)?[v.rate]:span, unit=drugUnit(good), p=places.find(x=>x.name===medicine.field), size=drugArea(p), lines=[], per=drugPer(rate?water:dose);
  const mix=l=>{const [a,b=a]=rate.map(n=>l*1000/n);return unit?drugAmount(a,b,unit):`${drugAmount(a,b,'mL')}（粉なら${drugAmount(a,b,'g')}）`};
  if(rate)lines.push(`<div class="drug-mix"><p><b>水${medicTank()}L</b>に<b>${mix(medicTank())}</b></p><div class="chips" role="group" aria-label="水の量">${[5,10,15,20,100,200,500].map(n=>`<button type="button" data-medic-tank="${n}" aria-pressed="${n===medicTank()}">${n}L</button>`).join('')}</div>
    ${span.length>1?`<div class="chips" role="group" aria-label="倍率">${span.map(n=>`<button type="button" data-medic-rate="${n}" aria-pressed="${n===v.rate}">${n}倍</button>`).join('')}</div>`:''}</div>`);
  if(per&&size>=.3){
    const a=per.low*size/10, b=per.high*size/10, big=x=>`${drugSpan(...x)}${per.unit}`;
    lines.push(`<p>${esc(p.name)}（約${fmt(Math.round(size*10)/10)}a）全体で<span class="nowrap">${rate?`液${big([a,b])}`:`薬${drugAmount(a,b,per.unit)}`}</span></p>`);
  }
  const days=drugLimit(drugData.texts[row[4]]);
  if(days!==null&&!row[9])lines.push(`<p>${medicine.date===today()?'今日':md(medicine.date)}使うと、<span class="nowrap"><b>${md(addDays(medicine.date,days))}</b>から</span><span class="nowrap">収穫できます</span></p>`);
  const {start,rows:used}=drugUsed(kind,medicine.crop,medicine.field,medicine.date), left=drugLeft(row,kind,used);
  if(used.length)lines.push(`<p class="${left===0?'over':''}">同じ成分を${[...new Set(used.map(u=>md(u.date)))].slice(0,3).join('・')}に使用${start&&medicine.field&&left!==null?left?`。この作では、あと<b>${left}回</b>`:'。<b>この作で使える回数は終わりです</b>':''}</p>`);
  return lines.length?`<div class="drug-sums">${lines.join('')}</div>`:'';
}

// ---- 選んだ薬を、記録・予定に入れる
function medicSupply(v) {
  const all=drugSay(v.rows[v.pick][2]), dose=drugRate(all)?.includes(v.rate)?`${v.rate}倍`:all;
  return {name:[...v.name].slice(0,40).join(''),rate:[...dose].length<=20?dose:'',amount:''};
}
function medicPut(date,done) {
  const {crop,field}=medicine, use=medicine.view.findLast(v=>v.at==='use'), sign=medicine.view.findLast(v=>v.at==='sign'||v.at==='pest'), supply=medicSupply(use), undo=new Map();
  const about=sign?sign.at==='sign'?medicSigns()[sign.i][0]:drugPest(sign.i):'';
  const fresh={id:identifier(),crop,field,date,work:'薬剤散布',done,qty:'',unit:usualUnit(crop,'薬剤散布'),note:about,updated:Date.now(),supply}, plan=done?planFor(fresh)||null:null;
  const same=!done&&entries.find(r=>!r.done&&dueDay(r)===date&&r.crop===crop&&r.work===fresh.work&&plain(r.field)===plain(field)&&(!r.supply||plain(r.supply.name)===plain(supply.name)));
  const row=plan?{...closing(plan,fresh),supply}:same?{...same,supply,note:same.note||about,updated:Date.now()}:fresh;
  undo.set(row.id,plan||same||null);
  if(!save(plan||same?entries.map(r=>r.id===row.id?row:r):[...entries,row]))return;
  finished(plan);
  medic.close();render();
  recordSheet(row,{fresh:true,undo});
}
// 畑が決まっていなければ、先に聞く。
function medicWhere(next) {
  if(medicine.field||!places.some(p=>p.kind==='field'))return next();
  medicine.then=next;medicGo({at:'place'});
}
medic.addEventListener('click',e=>{
  if(e.target.id==='medic-date'){try{e.target.showPicker()}catch{}return}
  const b=e.target.closest('button'), d=b?.dataset, v=medicine?.view.at(-1);
  if(!d||!v)return;
  if('medicClose' in d)return medic.close();
  if('medicBack' in d)return medicBack();
  if('medicCrops' in d)return medicGo({at:'crops'});
  if(d.medicCrop){medicine.crop=d.medicCrop;medicine.own=0;medicine.view=[{at:'crops'},{at:'marks'}];medicine.past=[0];return drawMedic()}
  if(d.medicMark)return medicGo({at:'signs',mark:d.medicMark});
  if('medicNames' in d)return medicGo({at:'names'});
  if('medicGoods' in d){medicGo({at:'goods'});return medic.querySelector('#medic-search').focus()}
  if(d.medicSign)return medicGo({at:'sign',i:+d.medicSign});
  if(d.medicPest)return medicGo({at:'pest',i:+d.medicPest});
  if(d.medicGood)return medicGo({at:'use',good:medicFind(d.medicGood)});
  if(d.medicOwn){medicine.own=+d.medicOwn;
    // 切り替えた作物に、その薬の登録が無いことがある。
    if(v.at==='use'&&!medicRows().some(r=>(!v.ids||r[1].some(i=>v.ids.includes(i)))&&r[0].some(g=>v.good?v.good.includes(g):drugData.goods[g][2]===v.kind)))medicBack();
    return drawMedic(true)}
  if(d.medicTab){v.tab=+d.medicTab;v.more=false;return drawMedic(true)}
  if('medicMore' in d){v.more=true;return drawMedic(true)}
  if(d.medicKind){
    const ids=v.at==='sign'?medicSigns()[v.i][9]:[v.i];
    return medicGo({at:'use',kind:+d.medicKind,ids,tab:v.tab??(medicGroups(ids,0).length?0:1)});
  }
  if(d.medicName){v.name=d.medicName;v.pick=0;return drawMedic(true)}
  if(d.medicPick){v.pick=+d.medicPick;return drawMedic(true)}
  if('medicWide' in d){v.wide=true;return drawMedic(true)}
  if(d.medicRate){v.rate=v.rate===+d.medicRate?0:+d.medicRate;return drawMedic(true)}
  if(d.medicTank){medicine.tank=+d.medicTank;return drawMedic(true)}
  if('medicHome' in d){const list=drugShelf(), at=list.findIndex(n=>plain(n)===plain(v.name));if(saveShelf(at<0?[v.name,...list]:list.filter((_,i)=>i!==at)))drawMedic(true);return}
  if('medicFill' in d){const fill=medicine.fill, s=medicSupply(v);medic.close();return fill(s)}
  if('medicDone' in d)return medicWhere(()=>medicPut(today(),true));
  if('medicPlan' in d)return medicWhere(()=>medicGo({at:'day'}));
  if('medicPlace' in d){medicine.field=d.medicPlace;medicine.view.pop();medicine.past.pop();return medicine.then()}
  if(d.medicDay)return medicPut(d.medicDay,false);
});
medic.addEventListener('change',e=>{if(e.target.id==='medic-date'&&e.target.value>=today())medicPut(e.target.value,false)});
medic.addEventListener('input',e=>{if(e.target.id==='medic-search'){medicine.view.at(-1).text=e.target.value;medic.querySelector('#medic-found').innerHTML=medicFound(e.target.value)}});
// スマホの「戻る」では、1つ前の画面に戻す。
medic.addEventListener('cancel',e=>{if(e.target===medic&&medicine?.view.length>1){e.preventDefault();medicBack()}});
medic.addEventListener('close',()=>{if(!medic.open){medicine=null;medic.innerHTML=''}});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-medic]');
  if(!b)return;
  const p=places.find(x=>x.name===b.dataset.medicField);
  openMedic({crop:p?signCrop(p):'',field:p?.name||'',kind:b.dataset.medic});
});
// ホームの入口。
const medicTile=()=>homeTile('薬を調べる','症状から','<img src="assets/spots.svg" alt="">','data-medic=""','medic');
