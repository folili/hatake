'use strict';

// 押すだけの記録。「作業を記録」・作物の絵・地図の畑から開く。
// やったことの絵を押したときに保存し、数量・薬・写真・メモは、そのあとの画面で足す。細かい入力は app.js の compose が受け持つ。
// 作物で絵を変える作業は「作物の名前＋の＋作業」で書く。
const workPictures={
  土寄せ:'assets/hoe.svg',止め土:'assets/mound.svg',追肥:'assets/bag.svg',施肥:'assets/bag.svg',穂肥:'assets/bag.svg',
  元肥:'assets/base.svg',土づくり:'assets/compost.svg',収穫:'assets/basket.svg',出荷:'assets/truck.svg',箱詰め:'assets/carton.svg',
  定植:'assets/seedling.svg',植え付け:'assets/seedling.svg',育苗:'assets/tray.svg',草取り:'assets/weed.svg',水やり:'assets/can.svg',
  薬剤散布:'assets/sprayer.svg',見回り:'assets/boots.svg',剪定:'assets/shears.svg',夏の剪定:'assets/sunshears.svg',枝の片づけ:'assets/sticks.svg',
  誘引:'assets/rope.svg',支柱立て:'assets/stake.svg',摘蕾:'assets/bud.svg',花粉取り:'assets/pollen.svg',受粉:'assets/flower.svg',摘果:'assets/pick.svg',
  台風対策:'assets/wind.svg',追熟:'assets/ripen.svg',種まき:'assets/seeds.svg',間引き:'assets/thin.svg',芽かき:'assets/thin.svg',
  溝切り:'assets/ditch.svg',うね立て:'assets/ridge.svg',マルチ張り:'assets/mulch.svg',マルチはぎ:'assets/unroll.svg',耕うん:'assets/tractor.svg',
  田起こし:'assets/tractor.svg',中耕:'assets/tiller.svg',皮むき:'assets/peel.svg',葉切り:'assets/trim.svg',選別:'assets/sort.svg',
  洗い:'assets/wash.svg',大根の洗い:'assets/rinse.svg',貯蔵:'assets/store.svg',乾燥:'assets/dry.svg',玉ねぎの乾燥:'assets/hang.svg',
  米の乾燥:'assets/dryer.svg',片づけ:'assets/cart.svg',頭しばり:'assets/tie.svg',種いも準備:'assets/seedpotato.svg',種もみ準備:'assets/bucket.svg',
  あぜ塗り:'assets/levee.svg',代かき:'assets/harrow.svg',田植え:'assets/planter.svg',水の見回り:'assets/paddy.svg',除草剤:'assets/bottle.svg',
  草刈り:'assets/mower.svg',中干し:'assets/crack.svg',落水:'assets/drain.svg',稲刈り:'assets/combine.svg',もみすり:'assets/huller.svg',
  袋詰め:'assets/sack.svg',秋起こし:'assets/straw.svg',
  キウイの貯蔵:'assets/fridge.svg',自家用:'assets/eat.svg',廃棄:'assets/discard.svg',冷蔵庫の点検:'assets/inspect.svg',数え直し:'assets/tally.svg'};
const workPic=(w,crop)=>{const key=[crops[crop]?.name+'の'+w,w].find(k=>Object.hasOwn(workPictures,k));return key?`<img src="${workPictures[key]}" alt="">`:icon('pen',34)};
// 地図の畑を押して記録したことがあれば、押し方の案内はもう出さない。
const tapKey=()=>storageKey+'tap';
const tapKnown=()=>{try{return !!localStorage.getItem(tapKey())}catch{return true}};

// ---- 作業の絵の並べ方。時期・記録・その畑の育ち具合で、次にしそうな作業を先頭に出す。
const daysFrom=(a,b)=>Math.round((asDate(b)-asDate(a))/864e5);
const careWorks=['水やり','草取り','草刈り','除草剤','薬剤散布','台風対策','水の見回り','見回り'], endWorks=['片づけ','マルチはぎ','秋起こし'], drugWorks=['薬剤散布','除草剤'];
// 作業の段階。prep＝植える前、start＝植えた日（育ち具合の起点）、grow＝育てる、reap＝収穫から先、end＝片づけ、care＝いつでもする手入れ。
function workStage(crop,work) {
  const {tasks,grow}=crops[crop], at=tasks.indexOf(work), begin=tasks.indexOf(grow.start), reap=tasks.findIndex(w=>totalKind(w)==='収穫');
  return at<0?'own':endWorks.includes(work)?'end':careWorks.includes(work)?'care':at<begin?'prep':at===begin?'start':at<reap?'grow':'reap';
}
// 記録から、その畑がいまどの段階かを読む。手がかりが無ければ null。
function fieldState(crop,field,date,rows=logs()) {
  const {grow}=crops[crop];
  if(!grow||!field||fieldPlace(field)?.use==='nursery')return null;
  const here=rows.filter(r=>r.crop===crop&&!r.packing&&plain(r.field)===plain(field)&&r.date<=date&&daysFrom(r.date,date)<=grow.last);
  const last=k=>here.find(r=>workStage(crop,r.work)===k)?.date||'';
  const planted=last('start'), picked=here.find(r=>totalKind(r.work)==='収穫')?.date||'', prep=last('prep'), end=last('end');
  const reaping=picked&&picked>=planted;
  // 収穫のあとに片づけや土づくりをしたら、次の作の準備に入ったとみなす。
  const closed=reaping&&(end>=picked||prep>picked||daysFrom(picked,date)>60);
  const stage=closed?'prep':reaping?'reap':planted?'grow':[[prep,'prep'],[end,'prep'],[last('grow'),'grow']].filter(([d])=>d).sort().at(-1)?.[1];
  if(!stage)return null;
  const since=stage==='prep'?[planted,picked,end].sort().at(-1):planted;
  return {stage,days:stage!=='prep'&&planted?daysFrom(planted,date):null,rested:picked?daysFrom(picked,date):Infinity,cycle:here.filter(r=>r.date>=since)};
}
// 植えてから1回目までの日数と、くり返す間隔。資料の目安より、うちの記録がたまったらそちらを使う。
function workPace(crop) {
  const {grow}=crops[crop], cycles=new Map(), firsts={}, gaps={};
  for(const r of logs().filter(r=>r.crop===crop&&r.field&&!r.packing).reverse()) {
    const key=plain(r.field), now=cycles.get(key), n=now?daysFrom(now.start,r.date):0;
    if(r.work===grow.start){if(!now||n>30)cycles.set(key,{start:r.date,last:new Map()});continue}
    if(!now||n>grow.last||!Object.hasOwn(grow.due,r.work))continue;
    const before=now.last.get(r.work), gap=before&&daysFrom(before,r.date);
    if(!before)(firsts[r.work]??=[]).push(n);
    else if(gap>4)(gaps[r.work]??=[]).push(gap);
    now.last.set(r.work,r.date);
  }
  const usual=(list,least)=>list?.length>=least?list.sort((a,b)=>a-b)[list.length>>1]:null;
  return w=>{
    if(!Object.hasOwn(grow.due,w))return [];
    const [first,every,until]=grow.due[w];
    return [usual(firsts[w],2)??first,every&&(usual(gaps[w],3)??every),until];
  };
}
// now＝先に並べる作業、later＝下に並べるほかの作業（次に来る時期の物から）。tags＝絵に付ける札。
function seasonWorks(crop,date,field,done=true) {
  const {tasks,year={},grow}=crops[crop], month=+date.slice(5,7), did=logs().filter(r=>r.crop===crop&&!r.packing);
  const nursery=fieldPlace(field)?.use==='nursery'?['育苗']:[], base=[...new Set([...nursery,...tasks])];
  // 自分で名前を付けた作業も、前に使った物は絵の並びに出す（冷蔵庫の出し入れは、冷蔵庫の画面から）。
  const own=[...new Set(did.filter(r=>!r.stock&&!base.includes(r.work)).map(r=>r.work))].slice(0,3), all=[...base,...own];
  // 月は一般的な時期。うちで同じ頃（前後1か月・前の年も）にした作業は、月が違っても先に並べる。
  const around=did.filter(r=>{const d=Math.abs(daysFrom(r.date,date))%365;return Math.min(d,365-d)<=31});
  const near=new Set([...nursery,...around.map(r=>r.work)]), habit=new Set(around.filter(r=>daysFrom(r.date,date)>300).map(r=>r.work));
  const months=w=>Object.hasOwn(year,w)?year[w]:[], inSeason=w=>!months(w).length||months(w).includes(month);
  const planned=new Set(entries.filter(r=>done&&!r.done&&r.crop===crop&&r.date<=date&&(!r.field||!field||plain(r.field)===plain(field))).map(r=>r.work));
  const state=fieldState(crop,field,date), pace=state&&workPace(crop), tags=new Map(), low=9;
  const ago=w=>{const r=state.cycle.find(r=>r.work===w);return r?daysFrom(r.date,date):Infinity};
  // 植える前の作業は、終わった所より先の物を上にする。
  const reached=state?Math.max(-1,...state.cycle.filter(r=>workStage(crop,r.work)==='prep').map(r=>tasks.indexOf(r.work))):-1;
  // 溝やうねまでできていれば、月がずれていても植える作業を上げる。
  const ready=grow?.ask&&reached>=0&&!tasks.slice(reached+1,tasks.indexOf(grow.start)).some(w=>!['マルチ張り','種まき','育苗'].includes(w));
  // 薬は、使える時期も回数もラベルで決まるので、「そろそろ」とは言わずに上げるだけにする。
  const soon=w=>{if(drugWorks.includes(w))return 2;tags.set(w,'そろそろ');return 1};
  const rank=w=>{
    if(planned.has(w)){tags.set(w,'予定');return 0}
    if(!state)return near.has(w)?1:inSeason(w)?2:low;
    const kind=workStage(crop,w), {stage,days}=state, since=ago(w), season=inSeason(w)||habit.has(w), [first,every,until=Infinity]=pace(w);
    if(kind==='own')return near.has(w)?3:5;
    if(kind==='prep'||kind==='start'){
      // 何日かかけてする作業なので、1週間は続きとして残す。
      if(since<=7)return stage==='prep'?1:2;
      // 木は植え替えないので、とり終えたら次の年の手入れを上げる。
      if(stage==='reap'&&!grow.ask)return !season?low:state.rested>14?1:3;
      if(stage!=='prep')return low;
      if(kind==='start'&&ready)return soon(w);
      return since<Infinity||tasks.indexOf(w)<reached?5:season?1:low;
    }
    if(kind==='end')return stage==='grow'||reached>=0?low:since<=7?2:since<Infinity?5:3;
    if(kind==='reap'){
      if(stage==='reap')return 1;
      // とり終えたあとも、選別や出荷は残っていることがある。
      if(stage==='prep')return season&&state.rested<=180&&totalKind(w)!=='収穫'?4:low;
      const wait=pace(tasks.find(w=>totalKind(w)==='収穫'))[0];
      if(days===null||!wait)return season?3:low;
      if(days<wait-5)return low;
      // 止め土のように、先にする作業からの日数で決まる作物は、その記録があるときだけ「そろそろ」と出す。
      const [key,base,gap]=grow.after, held=key&&!(ago(base)>=gap-3&&ago(base)<Infinity);
      if(totalKind(w)!=='収穫')return held?season?5:low:2;
      return held||pace(w)[2]&&!season?season?3:low:soon(w)-.5;
    }
    if(stage==='prep')return kind==='care'&&season?3:low;
    // 何度もとる野菜は、とり始めてからも追肥や芽かきをくり返す。
    if((stage==='grow'||stage==='reap'&&crops[crop].picks)&&first!=null){
      const open=season&&(days===null||days<=until);
      // 止め土をしたら、追肥と土寄せは終わり。
      if(grow.after[1]&&w!==grow.after[1]&&kind==='grow'&&ago(grow.after[1])<Infinity)return since<=7?4:low;
      if(since<Infinity)return !every?since<=7?2:kind==='care'&&season?4:low:!open?season||since<=7?4:low:since>=every*.85?soon(w):4;
      if(days!==null)return days>=first-Math.min(4,Math.round(first*.15))&&(every||until<Infinity?open:days<=first+25)?soon(w):days<first?season?5:low:season?4:low;
    }
    return season?kind==='care'?3:4:low;
  };
  const ranks=new Map(all.map(w=>[w,rank(w)])), wait=w=>Math.min(12,...months(w).map(m=>(m-month+12)%12));
  // 同じ順位の中は、いつも同じ並びにする。
  const now=all.filter(w=>ranks.get(w)<low).sort((a,b)=>ranks.get(a)-ranks.get(b)), later=all.filter(w=>ranks.get(w)===low).sort((a,b)=>wait(a)-wait(b));
  return {now:now.length?now:later.splice(0,3),later,tags,state};
}
// ---- 畑のいまごろの姿（3Dの絵）。1枚に5段階を横に並べてある。「段階:植えてからの日数」（キウイだけは月）。
// 3つ目は、記録すると絵が進む作業。「土寄せ:1/2/3」＝1回目で段階1、2回目で2、3回目からは3の絵にする。
// 日数の出典と決め方は research/作業の一覧.md、絵の作り方は 3d/参考にした資料.md。
const growViews=Object.fromEntries(Object.entries({
  negi:['assets/grow/negi.webp','植え付け:0 土入れ:40 溝をうめる:65 土寄せ:90 収穫:135','土寄せ:1/2/3 止め土:3'],
  kiwi:['assets/grow/kiwi.webp','枝を切る:12 芽が伸びる:4 花が咲く:5 実を減らす:6 収穫:10','剪定:0 芽かき:1 受粉:2 摘果:3 収穫:4'],
  carrot:['assets/grow/carrot.webp','芽が出る:0 間引き1回目:30 間引き2回目:48 根が太る:65 収穫:90','間引き:1/2'],
  onion:['assets/grow/onion.webp','植え付け:0 冬を越す:25 葉が伸びる:100 玉が太る:145 収穫:170'],
  rice:['assets/grow/rice.webp','田植え:0 茎が増える:25 穂が出る:86 色づく:105 稲刈り:125','落水:3'],
  hakusai:['assets/grow/hakusai.webp','植え付け:0 葉が増える:10 外葉が広がる:22 玉ができる:35 収穫:60'],
  daikon:['assets/grow/daikon.webp','芽が出る:0 葉が増える:14 1本にする:28 根が太る:42 収穫:60','間引き:1/2'],
  potato:['assets/grow/potato.webp','植え付け:0 芽が伸びる:23 土寄せ:33 花が咲く:45 収穫:100','芽かき:1 土寄せ:2'],
  cabbage:['assets/grow/cabbage.webp','植え付け:0 葉が増える:10 外葉が広がる:22 玉ができる:35 収穫:70'],
  lettuce:['assets/grow/lettuce.webp','植え付け:0 葉が増える:8 外葉が広がる:18 玉ができる:28 収穫:45'],
  spinach:['assets/grow/spinach.webp','芽が出る:0 本葉が開く:13 葉が増える:20 葉が茂る:30 収穫:40','間引き:0/1'],
  broccoli:['assets/grow/broccoli.webp','植え付け:0 葉が増える:12 大きく茂る:32 つぼみが見える:55 収穫:75'],
  tomato:['assets/grow/tomato.webp','植え付け:0 花が咲く:14 実がつく:26 実が太る:38 収穫:50'],
  nasu:['assets/grow/nasu.webp','植え付け:0 花が咲く:12 枝が伸びる:20 実がつく:28 収穫:35'],
  cucumber:['assets/grow/cucumber.webp','植え付け:0 つるが伸びる:10 花が咲く:22 実がつく:34 収穫:45'],
  piman:['assets/grow/piman.webp','植え付け:0 枝が分かれる:9 花が咲く:16 実がつく:23 収穫:30'],
  satoimo:['assets/grow/satoimo.webp','植え付け:0 葉が出る:35 葉が増える:70 葉が茂る:110 収穫:180']
}).map(([k,[src,text,marks='']])=>[k,{src,steps:text.split(' ').map(s=>s.split(':')).map(([name,from])=>({name,from:+from})),
  marks:Object.fromEntries(marks.split(' ').filter(Boolean).map(s=>s.split(':')).map(([w,to])=>[w,to.split('/').map(Number)]))}]));
// 記録した作業から見た段階。広い畑を何日かに分けた分（間が4日まで）は1回と数える。
function growMark(marks,rows) {
  let step=0;
  for(const [work,to] of Object.entries(marks)){
    const days=rows.filter(r=>r.work===work).map(r=>r.date).sort(), times=days.filter((d,i)=>!i||daysFrom(days[i-1],d)>4).length;
    if(times)step=Math.max(step,to[Math.min(times,to.length)-1]);
  }
  return step;
}
// いまの段階（0〜4）。手がかりが無いとき・植える前は -1。
function growStep(crop,state,date,field='',rows=logs()) {
  const {steps,marks}=growViews[crop]||{}, {grow}=crops[crop];
  if(!steps)return -1;
  if(!grow.ask){
    // 木は植え替えないので、月で決める。毎年キウイの畑なら、記録が無くても出す。
    if(!state&&placeFixed(fieldPlace(field))!==crop)return -1;
    const month=+date.slice(5,7), n=steps.filter((s,i)=>i&&month>=s.from&&month<12).length;
    // その月より早く次の作業をしたら（6月になる前の摘果・12月になる前の剪定など）、絵も次へ進める。
    const last=rows.find(r=>r.crop===crop&&plain(r.field)===plain(field)&&r.date<=date&&daysFrom(r.date,date)<=45&&Object.hasOwn(marks,r.work));
    return last&&marks[last.work][0]===(n+1)%5?(n+1)%5:n;
  }
  if(!state||state.stage==='prep')return -1;
  if(state.stage==='reap')return 4;
  if(state.days===null)return -1;
  // 段階は日数で進み、見た目の変わる作業を記録したら先へ進む。株の大きさが合わなくなるので、日数より進めるのは1つまで。
  const passed=steps.filter(s=>state.days>=s.from).length-1, n=Math.max(passed,Math.min(passed+1,growMark(marks,state.cycle))), [key,base,gap]=grow.after, last=key&&state.cycle.find(r=>r.work===base);
  // ネギのように、先にする作業からの日数で収穫が決まる物は、その記録に合わせる。
  return !key?n:last?daysFrom(last.date,date)>=gap-3?4:3:Math.min(3,n);
}
const growName=s=>s.name+(/[るくすつ]$/.test(s.name)?'ころ':'のころ');
function growCard(q,state) {
  const line=stateLine(q,state), now=growStep(q.crop,state,q.date,q.field);
  if(now<0)return line;
  const {src,steps,marks}=growViews[q.crop], works=Object.keys(marks).join('・'), show=q.big?q.look??now:now, shot=i=>`<span class="grow-shot" style="--n:${i}"></span>`;
  return `<div class="field-view${q.big?' big':''}" style="--grow:url(${src})">
    <button type="button" class="grow-open" data-grow aria-expanded="${!!q.big}" aria-label="${cropLabel(q.crop)}の「${growName(steps[show])}」の絵を${q.big?'小さく':'大きく'}する">${shot(show)}${icon(q.big?'close':'search',18)}</button>
    <div class="grow-text"><b>${growName(steps[show])}</b>${q.big&&show!==now?'':line}</div>
    ${q.big?`<div class="grow-steps" role="group" aria-label="育つ順">${steps.map((s,i)=>`<button type="button" data-grow-step="${i}" aria-pressed="${i===show}">${shot(i)}<span>${s.name}</span>${i===now?'<em>いま</em>':''}</button>`).join('')}</div>
    <small>一般的な育ち方の絵です。${crops[q.crop].grow.ask?`${crops[q.crop].grow.start}からの日数`:'月'}${works?`と、${works}の記録`:''}で選んでいます。</small>`:''}</div>`;
}
// 並びの理由になる、畑の状態の1行。植えた日が分からないときは、その場で入れられる。
function stateLine(q,state) {
  const {grow}=crops[q.crop];
  if(!grow||!q.field)return '';
  const put=entries.find(r=>r.id===q.planted&&r.crop===q.crop&&plain(r.field)===plain(q.field));
  if(put)return `<p class="field-state">${icon('sprout',20)}<span>${put.work}（${shortDate(put.date)}）を日誌に入れました</span><button type="button" class="link" data-unplant>取り消す</button></p>`;
  const last=state?.cycle[0], days=last&&daysFrom(last.date,q.date), ago=last&&!q.place?`<span class="ago">前回は${esc(last.work)}<span>（${days?`${days}日前`:relative(last.date)}）</span></span>`:'';
  const text=!state?'':state.stage==='prep'?grow.idle||'植える前の準備':state.days===null?state.stage==='reap'?'収穫中':'':`${grow.start}から${state.days}日${state.stage==='reap'?'・収穫中':''}`;
  // 畑に植わっている時期だけ、植えた日を聞く。
  const month=+q.date.slice(5,7), growing=crops[q.crop].tasks.some(w=>(['start','grow'].includes(workStage(q.crop,w))||totalKind(w)==='収穫')&&crops[q.crop].year[w].includes(month));
  const ask=grow.ask&&growing&&(!state||state.stage==='grow'&&state.days===null);
  return text||ago||ask?`<p class="field-state">${icon('sprout',20)}${text||ago?`<span>${[text,ago].filter(Boolean).join('　')}</span>`:''}
    ${ask?`<label class="chip-date"><span>${grow.ask}を入れる</span><input type="date" name="quick-planted" aria-label="${grow.ask}" min="${addDays(today(),-grow.last)}" max="${today()}"></label>`:''}</p>`:'';
}

// ---- 押すだけの画面
function quickStart({done=true,date=today(),crop='',field,place=null}={}) {
  const spot=place||fieldPlace(field);
  if(!activeCrops.includes(crop)){
    const here=spot&&(placeFixed(spot)||placeCrop(spot)||(spot.use==='garden'?lastGarden():''));
    // 畑で決まらなければ、見ている日誌の作物、いちばん新しい記録の作物の順に選んでおく。
    crop=[here,filter.crop==='garden'?lastGarden():filter.crop,logs().find(r=>activeCrops.includes(r.crop))?.crop].find(k=>activeCrops.includes(k))||activeCrops[0];
  }
  return {done:done&&date<=today(),date,crop,field:place?.name??field??usualField(crop),place:place?.name||'',more:false,others:false};
}
function quickFields(q) {
  const same=(a,b)=>plain(a)===plain(b), only=list=>list.filter((n,i)=>list.findIndex(x=>same(x,n))===i);
  const all=only([...fields(q.crop),...places.filter(p=>p.kind==='field').map(p=>p.name),...fields()]);
  let near=only(usualFields(q.crop)).slice(0,6);
  if(!near.length)near=all.filter(n=>suits(n,q.crop)).slice(0,8);
  if(q.field&&!near.some(n=>same(n,q.field)))near=[...near,q.field];
  return {near:only(near),rest:all.filter(n=>!near.some(x=>same(x,n)))};
}
function quickHtml(q) {
  const t=today(), beside=addDays(t,q.done?-1:1), other=q.date!==t&&q.date!==beside;
  const day=(d,label)=>`<button type="button" data-day-pick="${d}" aria-pressed="${q.date===d}">${label}</button>`;
  const {near,rest}=quickFields(q), chip=n=>`<button type="button" data-field-pick="${esc(n)}" aria-pressed="${plain(n)===plain(q.field)}">${esc(n)}</button>`;
  const did=new Set(entries.filter(r=>r.done===q.done&&dueDay(r)===q.date&&r.crop===q.crop&&plain(r.field)===plain(q.field)).map(r=>r.work));
  const {now,later,tags,state}=seasonWorks(q.crop,q.date,q.field,q.done);
  const tile=w=>`<button type="button" data-work="${esc(w)}"${tags.has(w)?' class="soon"':''}>${tags.has(w)?`<em>${tags.get(w)}</em>`:''}${workPic(w,q.crop)}<span>${esc(w)}</span>${did.has(w)?`<i role="img" aria-label="${q.done?'記録ずみ':'予定ずみ'}">${icon('check',14)}</i>`:''}</button>`;
  const full=`<button type="button" class="quick-full" id="quick-full">${icon('pen',34)}<span>その他</span></button>`;
  // 毎年同じ物を作る畑では、作物を選ばせない。
  const settled=q.place&&!q.others&&placeFixed(fieldPlace(q.place))===q.crop&&activeCrops.length>1;
  return `<div class="segmented wide">${[['done','終わった作業'],['plan','これからの予定']].map(([v,s])=>`<label><input type="radio" name="quick-status" value="${v}" ${q.done===(v==='done')?'checked':''}><span>${s}</span></label>`).join('')}</div>
    <div class="chips" role="group" aria-label="日付">${day(t,'今日')}${day(beside,q.done?'昨日':'明日')}
      <label class="chip-date${other?' on':''}"><span>${other?`${shortDate(q.date)}（${dayName(q.date)}）`:'ほかの日'}</span><input type="date" name="quick-date" aria-label="ほかの日" min="${q.done?'1900-01-01':t}" max="${q.done?t:'2100-12-31'}" value="${other?q.date:''}"></label></div>
    ${settled?`<div class="settled-crop">${pic(q.crop)}<b>${cropLabel(q.crop)}</b><button type="button" class="link" data-other-crops>ほかの作物</button></div>`:
      `<fieldset aria-label="作物">${cropChoices(q.crop,'quick-crop')}</fieldset>`}
    ${q.place?'':`<div class="chips" role="group" aria-label="畑">${icon('pin',20)}${near.map(chip).join('')}${q.more?`${rest.map(chip).join('')}<button type="button" data-field-pick="" aria-pressed="${!q.field}">決めない</button><button type="button" class="quick-full">${icon('pen',16)}名前を入れる</button>`:
      `<button type="button" class="more" data-more-fields>${near.length||rest.length?'ほかの畑':'畑を決める'}</button>`}</div>`}
    ${growCard(q,state)}
    <fieldset><legend>${q.done?'やったことを押すと、記録します':'やることを押すと、予定に入ります'}</legend>
      <div class="work-tiles">${now.map(tile).join('')}${later.length?'':full}</div></fieldset>
    ${later.length?`<fieldset class="later"><legend>ほかの作業</legend><div class="work-tiles">${later.map(tile).join('')}${full}</div></fieldset>`:''}`;
}
function bindQuick(q) {
  const box=$('#quick');
  q.big=false;q.look=null;
  const draw=()=>{
    const parts=()=>[...box.querySelectorAll('button,input')], at=parts().indexOf(document.activeElement);
    box.innerHTML=quickHtml(q);
    if(at>=0)parts()[at]?.focus({preventScroll:true});
  };
  const setCrop=k=>{
    // 自分で選んだ畑は、その作物を作れる所なら残す。
    const kept=q.chosen&&suits(q.field,k);
    q.crop=k;
    if(!q.place&&!kept){q.field=usualField(k);q.chosen=false}
  };
  box.addEventListener('change',e=>{
    const {name,value}=e.target;
    if(name==='quick-status'){
      q.done=value==='done';
      if(q.done?q.date>today():q.date<today())q.date=today();
      const title=$('#dialog-title').firstChild;
      if(!q.place)title.nodeValue=q.done?'作業を記録':'予定を追加';
    }
    if(name==='quick-date'&&value&&(q.done?value<=today():value>=today()))q.date=value;
    if(name==='quick-crop')setCrop(value);
    if(name==='quick-planted'){
      if(!value||value>today()||value<e.target.min)return;
      const work=crops[q.crop].grow.start, fresh={id:identifier(),crop:q.crop,field:q.field,date:value,work,done:true,qty:'',unit:'kg',note:'',updated:Date.now()};
      const plan=planFor(fresh), row=closing(plan,fresh);
      if(!save(plan?entries.map(r=>r.id===plan.id?row:r):[...entries,row]))return;
      finished(plan);
      q.planted=row.id;q.plan=plan;
      render();
    }
    draw();
  });
  box.addEventListener('click',e=>{
    if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
    const b=e.target.closest('button'), d=b?.dataset;
    if(!b)return;
    if(b.classList.contains('quick-full'))return compose({crop:q.crop,field:q.field,date:q.date,done:q.done});
    if(d.work)return quickSave(q,d.work);
    if(d.dayPick)q.date=d.dayPick;
    else if('moreFields' in d)q.more=true;
    else if('otherCrops' in d)q.others=true;
    else if('unplant' in d){if(!save(q.plan?entries.map(r=>r.id===q.planted?q.plan:r):entries.filter(r=>r.id!==q.planted)))return;justDone.delete(q.planted);render()}
    else if('grow' in d){q.big=!q.big;q.look=null}
    else if(d.growStep)q.look=+d.growStep;
    else if('garden' in d){if(!isGarden(q.crop))setCrop(lastGarden())}
    else if('fieldPick' in d){
      q.field=d.fieldPick;q.chosen=true;
      const p=fieldPlace(q.field), usual=placeFixed(p)||(p?.use==='garden'&&!isGarden(q.crop)?lastGarden():'');
      if(activeCrops.includes(usual))q.crop=usual;
    }
    else return;
    draw();
  });
  draw();
}
function quickSheet(options={}) {
  if(!activeCrops.length)return manageCrops(()=>quickSheet(options));
  const q='more' in options?{...options,more:false}:quickStart(options);
  sheet(`${q.done?'作業を記録':'予定を追加'}${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body"><div class="quick" id="quick"></div>
    <button type="button" class="link center" id="quick-journal">${icon('book',18)}これまでの日誌を見る</button></div>`,'large');
  bindQuick(q);
  $('#quick-journal').onclick=()=>navigate('journal',isGarden(q.crop)&&cropGroups(activeCrops).garden.length?'garden':q.crop);
}
function quickSave(q,work) {
  const made={id:identifier(),crop:q.crop,field:q.field,date:q.date,work,done:q.done,qty:'',unit:usualUnit(q.crop,work),note:'',updated:Date.now()};
  // もう入っている予定を押したら、増やさずにその予定を開く。
  const already=!q.done&&entries.find(r=>!r.done&&dueDay(r)===q.date&&r.crop===q.crop&&r.work===work&&plain(r.field)===plain(q.field));
  if(already){recordSheet(already,{twice:true});return}
  // 同じ作業が予定に入っていたら、二重に書かず、その予定を終わりにする。
  const before=planFor(made)||null;
  const next=before?{...before,done:true,date:q.date,field:q.field||before.field,updated:Date.now()}:made;
  if(!save(before?entries.map(r=>r.id===next.id?next:r):[...entries,next]))return;
  finished(before);
  if(q.place)try{localStorage.setItem(tapKey(),'1')}catch{}
  if(page==='calendar')selected=next.date;
  if(page==='totals')period=next.date;
  if(page==='journal'&&!filteredLogs().some(r=>r.id===next.id)){filter=emptyFilters();remember()}
  render();
  recordSheet(next,{fresh:true,before,from:q});
}

// この記録で、畑の絵が変わったときに見せる札。変わらなければ出さない。
function grownNote(row) {
  const rows=logs(), t=today(), at=list=>growStep(row.crop,fieldState(row.crop,row.field,t,list),t,row.field,list);
  const now=row.field?at(rows):-1, before=now<0?-1:at(rows.filter(r=>r.id!==row.id));
  if(now<0||now===before)return '';
  const {src,steps}=growViews[row.crop];
  return `<div class="grown" style="--grow:url(${src})"><span class="grow-shot" style="--n:${now}"></span><p>${before<0?'いまの畑の絵です':'畑の絵が進みました'}<b>${growName(steps[now])}</b></p></div>`;
}
// ---- 記録したあとの画面。書いた物は、そのつど保存する。
let openRecord=null;
const usualUnit=(crop,work)=>totalKind(work)&&logs().find(r=>r.crop===crop&&r.qty&&totalKind(r.work)===totalKind(work))?.unit||'kg';
function patchEntry(id,change) {
  if(!entries.some(r=>r.id===id))return false;
  return save(entries.map(r=>{
    if(r.id!==id)return r;
    const next={...r,...change,updated:Date.now()};
    if(!next.supply)delete next.supply;
    return next;
  }));
}
function putPhotos(id,ids) {
  const row=entries.find(r=>r.id===id);
  if(!row)return false;
  const {photos,...rest}=row;
  return save(entries.map(r=>r.id===id?{...rest,...checkPhotos(ids),updated:Date.now()}:r));
}
const lately=(list,key,most)=>{const seen=new Set();return list.filter(x=>!seen.has(key(x))&&seen.add(key(x))).slice(0,most)};
function finishPlan(row) {
  const next={...row,done:true,date:doneDay(row),updated:Date.now()};
  if(!save(entries.map(r=>r.id===row.id?next:r)))return;
  finished(row);
  if(page==='calendar')selected=next.date;
  render();
  recordSheet(next,{fresh:true,before:row});
}
function movePlan(row,date,message) {
  const startedIn=mode;
  if(!patchEntry(row.id,{date}))return;
  dialog.close();render();
  notice(message,'元に戻す',()=>{if(mode===startedIn&&patchEntry(row.id,{date:row.date})){render();notice('元に戻しました')}});
}
// 記録したあとの、この先の予定。あとの日にも同じ予定が残っていれば知らせ、無ければ明日も続けられるようにする。
let droppedPlan=null;
function nextPlan(row) {
  const plan=planAfter(row);
  if(plan)return `<div class="next-plan"><p>${plan.date===addDays(today(),1)?'明日':relative(plan.date)}の予定にも、同じ作業が入っています。</p><button type="button" class="outline" data-next="drop">その予定を消す</button></div>`;
  return `<button type="button" class="outline" data-next="add">${icon(droppedPlan?'history':'calendar',18)}${droppedPlan?`消した予定（${shortDate(droppedPlan.date)}）を戻す`:'明日も続ける'}</button>`;
}
function changeNextPlan(row,act) {
  const plan=planAfter(row);
  if(act==='drop'){
    if(!plan||!save(entries.filter(r=>r.id!==plan.id)))return;
    droppedPlan=plan;
  }else{
    const {id,crop,field,work,unit}=row;
    if(plan||!save([...entries,droppedPlan||{id:identifier(),crop,field,work,unit,date:addDays(today(),1),done:false,qty:'',note:'',updated:Date.now()}]))return;
    droppedPlan=null;
  }
  render();
  $('#record-next').innerHTML=nextPlan(entries.find(r=>r.id===row.id));
  $('#record-next button').focus({preventScroll:true});
}
function recordSheet(row,{fresh=false,before=null,from=null,twice=false}={}) {
  droppedPlan=null;
  const goesOn=row.done&&row.date===today()&&!row.stock&&!row.packing, ahead=goesOn||fresh&&row.done&&planAfter(row)?`<div id="record-next">${nextPlan(row)}</div>`:'', aheadFirst=!!ahead&&!!planAfter(row);
  const {id,done}=row, kind=done&&totalKind(row.work), what=done&&Object.hasOwn(supplyWorks,row.work)?supplyWorks[row.work]:'', t=today();
  const amounts=kind?lately(logs().filter(r=>r.id!==id&&r.crop===row.crop&&r.qty&&totalKind(r.work)===kind),amount,3):[];
  // 前に使った物は、同じ作物の分から先に並べる。
  const supplies=what?lately([row,...logs().filter(r=>r.crop===row.crop),...logs()].filter(r=>r.supply&&r.work===row.work),r=>supplyText(r.supply),4).map(r=>r.supply):[];
  sheet(`${fresh?icon('check',25)+(done?'記録しました':'予定に入れました'):done?'作業の記録':'予定'}${isDemo()?'<small>お試し</small>':''}`,`<form id="record" data-id="${id}">
    <div class="sheet-body options">
      <div class="record-head">${workPic(row.work,row.crop)}<div><b>${cropLabel(row.crop)}の${esc(row.work)}</b><p>${relative(row.date)===shortDate(row.date)?'':relative(row.date)+'　'}${md(row.date)}（${dayName(row.date)}）${row.field?`<span>${icon('pin',16)}${esc(row.field)}</span>`:''}</p></div></div>
      ${fresh&&before?`<p class="record-plan">${before.date<row.date?shortDate(before.date)+'の':''}予定を終わりにしました。</p>`:''}
      ${twice?'<p class="record-plan">この予定は、もう入っています。</p>':''}
      ${aheadFirst?ahead:''}
      <div class="record-links"><button type="button" class="outline" id="record-edit">${icon('pen',17)}内容を直す</button>${fresh?`<button type="button" class="outline" id="record-undo">${icon('history',17)}取り消す</button>`:
        `${goesOn?`<button type="button" class="outline" id="record-back">${icon('history',17)}予定に戻す</button>`:''}<button type="button" class="outline remove" data-remove="${id}">${icon('trash',17)}削除</button>`}</div>
      ${fresh&&done?grownNote(row):''}
      <div id="record-stock">${fridgeLine(row)}</div>
      ${done||fresh?'':`<button type="button" class="primary tall" id="record-done">${icon('check',24)}終わった</button>
        ${row.date>t?`<button type="button" class="outline tall" id="record-today">今日やる</button>`:`<button type="button" class="outline tall" id="record-tomorrow">明日にする</button>`}`}
      ${kind?`<div class="record-part"><label for="record-qty">${kind}した量</label><div class="quantity"><input id="record-qty" name="qty" type="text" inputmode="decimal" value="${esc(row.qty)}" maxlength="12" placeholder="例　20.5" autocomplete="off">
        <select name="unit" aria-label="数量の単位">${opts(units,row.unit)}</select></div>
        ${amounts.length?`<div class="chips" role="group" aria-label="前と同じ量">${amounts.map((r,i)=>`<button type="button" data-same="${i}">${amount(r)}</button>`).join('')}</div>`:''}</div>`:''}
      ${what?`<div class="record-part"><h3>${what}</h3><div class="chips" role="group" aria-label="前に${what}">${supplies.map((s,i)=>`<button type="button" data-supply-pick="${i}" aria-pressed="false">${esc(supplyText(s))}</button>`).join('')}
</div>
        <label class="supply-name">名前<input name="supply" maxlength="40" value="${esc(row.supply?.name||'')}" placeholder="${what.slice(3)}の名前" list="record-supplies" autocomplete="off"></label>
        <datalist id="record-supplies">${opts([...new Set(logs().filter(r=>r.supply&&r.work===row.work).map(r=>r.supply.name))],'')}</datalist>
        <div class="editor-row"><label>倍率<input name="rate" maxlength="20" value="${esc(row.supply?.rate||'')}" placeholder="例　1000倍" autocomplete="off"></label>
          <label>使った量<input name="used" maxlength="20" value="${esc(row.supply?.amount||'')}" placeholder="例　100L" autocomplete="off"></label></div>
        <p id="supply-note" role="status"></p></div>`:''}
      ${done?photoField(row.photos,'写真'):''}
      <label>メモ<textarea name="note" maxlength="1500" rows="2" placeholder="作業の続きや気づいたこと">${esc(row.note)}</textarea></label>
      ${aheadFirst?'':ahead}
      ${done&&!fresh?`<button type="button" class="setting" id="record-again">${icon('history',21)}同じ作業を、${row.date===t?'もう一度':'今日も'}記録する</button>`:''}
    </div>
    <div class="sheet-foot">${fresh?`<button type="button" class="outline" id="record-more">${icon('plus',19)}${done?'続けて記録':'続けて追加'}</button>`:''}<button type="button" class="primary" data-action="close">閉じる</button></div></form>`,fresh?'fresh':'');
  const form=$('#record'), f=form.elements, startedIn=mode, now=()=>entries.find(r=>r.id===id);
  const label=()=>photoLabel(now()||row);
  openRecord={id,form,dirty:false,timer:0,seen:snapshot,stock:stockLinked(row)?row.stock:null};
  // 閉じたあとに届く「入力が変わった」は、もう保存してあるので受けない。
  const touched=()=>{if(openRecord?.form!==form)return;openRecord.dirty=true;clearTimeout(openRecord.timer);openRecord.timer=setTimeout(()=>saveRecord(false),500)};
  const typed=['qty','note','supply','rate','used'];
  form.addEventListener('input',e=>{if(typed.includes(e.target.name))touched()});
  form.addEventListener('change',e=>{
    const {name}=e.target;
    if(![...typed,'unit'].includes(name))return;
    if(name==='supply'&&!f.rate.value&&!f.used.value){
      const last=usedBefore(row.crop,row.work,f.supply.value,id)[0]?.supply;
      if(last){f.rate.value=last.rate;f.used.value=last.amount}
    }
    touched();
    // 名前・倍率・量を順に書いている途中では、名前が無いとは言わない。
    saveRecord(!['rate','used'].includes(name));
    if(what)mark();
  });
  form.addEventListener('submit',e=>{e.preventDefault();if(saveRecord(true))document.activeElement.blur()});
  // 端末によっては、ボタンを押しても入力欄から離れたことにならない。先に書いた物を残す。
  form.addEventListener('click',e=>{if(e.target.closest('button'))saveRecord(false)},true);
  if(done)bindPhotos(form,label,()=>keepDraft({form:'record',id}),()=>{
    if(mode===startedIn&&putPhotos(id,photosOf(form))&&!dialog.open)render();
  });
  const mark=()=>{
    const s=now()?.supply;
    form.querySelectorAll('[data-supply-pick]').forEach((b,i)=>b.setAttribute('aria-pressed',!!s&&supplyText(s)===supplyText(supplies[i])));
    $('#supply-note').textContent=s?usedText(row.crop,row.work,s.name,row.date,id):'';
  };
  if(what)mark();
  form.addEventListener('click',e=>{
    const d=e.target.closest('button')?.dataset;
    if(d?.next&&now())return changeNextPlan(now(),d.next);
    if(d?.same){
      f.qty.value=amounts[d.same].qty;f.unit.value=amounts[d.same].unit;
      touched();saveRecord(true);
    }
    if(d?.supplyPick){
      const s=supplies[d.supplyPick], old=now()?.supply, off=old&&supplyText(old)===supplyText(s);
      f.supply.value=off?'':s.name;f.rate.value=off?'':s.rate;f.used.value=off?'':s.amount;
      touched();saveRecord(true);mark();
    }
  });
  const go=(button,fn)=>{const b=$(button);if(b)b.onclick=()=>{if(!photosWaiting(form)&&now())fn(now())}};
  go('#record-edit',r=>r.stock?fridgeForm(r.work,r):compose({row:r}));
  go('#record-done',finishPlan);
  go('#record-tomorrow',r=>movePlan(r,addDays(t,1),'明日の予定にしました'));
  go('#record-today',r=>movePlan(r,t,'今日の予定にしました'));
  go('#record-more',()=>{
    if(now().stock)return fridgeSheet();
    const place=from?.place&&places.find(p=>p.name===from.place);
    if(place)placeSheet(place,from);
    else quickSheet(from||{done:row.done,date:row.date,crop:row.crop,field:row.field});
  });
  // 押しまちがいを、あとから予定に戻す。
  go('#record-back',r=>{
    if(!patchEntry(id,{done:false,date:justDone.get(id)||r.date}))return;
    justDone.delete(id);
    dialog.close();render();notice('予定に戻しました');
  });
  go('#record-again',r=>{
    if(r.stock)return r.stock.dir==='check'?fridgeCheck():fridgeForm(r.work);
    const again={...r,id:identifier(),date:t,qty:'',note:'',updated:Date.now()};
    delete again.photos;
    const plan=planFor(again)||null, next=closing(plan,again);
    if(!save(plan?entries.map(x=>x.id===plan.id?next:x):[...entries,next]))return;
    finished(plan);render();recordSheet(next,{fresh:true,before:plan});
  });
  go('#record-undo',r=>{
    if(!save(before?entries.map(x=>x.id===id?before:x):entries.filter(x=>x.id!==id)))return;
    justDone.delete(id);
    openRecord=null;dialog.close();render();
    notice(before?'予定に戻しました':'取り消しました','やっぱり残す',()=>{
      if(mode!==startedIn||!cropKeys.includes(r.crop)||!save([...entries.filter(x=>x.id!==id),r]))return;
      render();notice('記録に戻しました');
    });
  });
}
// 書いた物を保存する。数量や薬の欄がおかしいときは、ほかの物だけ残して false を返す。
function saveRecord(loud) {
  const o=openRecord;
  if(!o?.dirty)return true;
  clearTimeout(o.timer);
  const f=o.form.elements, row=entries.find(r=>r.id===o.id);
  if(!row)return true;
  const qty=f.qty?readQty(f.qty.value):'', s=f.supply?readSupply(f.supply.value,f.rate.value,f.used.value):null, nameless=s&&!s.name&&!!(s.rate||s.amount);
  const change={note:f.note.value.trim(),...(f.qty&&qty!==null?{qty,unit:f.unit.value}:{}),...(s&&!nameless?{supply:s.name?s:undefined}:{}),
    // 単位まで変えたとき（3コンテナ → 12箱）は、冷蔵庫から出した数は元のまま。
    ...(o.stock&&qty?{stock:{...o.stock,...(f.unit.value===o.stock.unit?{qty}:{})}}:{})};
  if(Object.entries(change).some(([k,v])=>JSON.stringify(row[k])!==JSON.stringify(v))&&!patchEntry(o.id,change))return false;
  o.problem=qty===null?'数量は保存していません':nameless?`${supplyWorks[row.work]}の名前が無いので、倍率と量は保存していません`:'';
  if(o.problem){if(loud)notice(qty===null?qtyHelp:`${supplyWorks[row.work]}の名前も入れてください。`);return false}
  o.dirty=false;
  if(o.stock&&o.form.isConnected)$('#record-stock').innerHTML=fridgeLine(entries.find(r=>r.id===o.id));
  if(loud&&dialog.open)$('#dialog-error').hidden=true;
  return true;
}
// 画面を閉じたとき。
function closeRecord() {
  const o=openRecord;
  if(!o)return;
  const ok=saveRecord(false), startedIn=mode;
  openRecord=null;
  // 変わっていないのに描き直すと、閉じてすぐ押したボタンが届かない。
  if(snapshot!==o.seen)render();
  if(!ok&&entries.some(r=>r.id===o.id))notice(o.problem||'保存できていない物があります','入れ直す',()=>{const row=entries.find(r=>r.id===o.id);if(row&&mode===startedIn){recordSheet(row);$('#record-qty,#record [name=supply]')?.focus()}});
}
