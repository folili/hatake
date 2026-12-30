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
  キウイの貯蔵:'assets/fridge.svg',自家用:'assets/eat.svg',廃棄:'assets/discard.svg',冷蔵庫の点検:'assets/inspect.svg',数え直し:'assets/tally.svg',
  摘心:'assets/pinch.svg',整枝:'assets/shears.svg',下葉かき:'assets/lowleaf.svg',敷きわら:'assets/strawbed.svg',玉直し:'assets/turn.svg',マルチ外し:'assets/unroll.svg',
  防虫ネット:'assets/netting.svg',鳥よけ:'assets/birdnet.svg',防寒:'assets/cover.svg',とう摘み:'assets/budstalk.svg',つる返し:'assets/vinelift.svg',つる刈り:'assets/vinecut.svg',
  子株取り:'assets/runner.svg',株分け:'assets/split.svg',渋抜き:'assets/astringent.svg',干し柿作り:'assets/driedkaki.svg',鉢の植え替え:'assets/repot.svg',月桂樹の乾燥:'assets/laureldry.svg',ショウガの種の準備:'assets/shoga.svg',ニンニクの種の準備:'assets/ninniku.svg',落花生の種の準備:'assets/peanut.svg'};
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
// 記録と、畑を見て選んだ生育から、その畑がいまどの段階かを読む。手がかりが無ければ null。
// 選んだ生育があれば、その段階の始まりの日数から、選んだ日の分だけ進める。植えた・とった・片づけた記録があとから入ったら、記録のほうに戻す。
function fieldState(crop,field,date,rows=logs()) {
  const {grow}=crops[crop], state=recordState(crop,field,date,rows), seen=grow?.ask&&fieldPlace(field)?.use!=='nursery'&&seenGrowth(crop,field,date);
  if(!seen)return state;
  const step=+seen.text, gone=daysFrom(seen.date,date), after=rows.filter(r=>r.crop===crop&&!r.packing&&plain(r.field)===plain(field)&&r.date<=date&&(r.date>seen.date||r.date===seen.date&&workedAt(r)>seen.updated));
  const did=(...kinds)=>after.some(r=>kinds.includes(workStage(crop,r.work))), picked=after.some(r=>totalKind(r.work)==='収穫'), base={rested:state?.rested??Infinity,marked:step,after};
  if(step===5)return gone>150||picked||did('start','grow')?state:{...base,stage:'prep',days:null,planted:'',cycle:state?.stage==='prep'?state.cycle:after};
  const days=growViews[crop].steps[step].from+gone;
  if(days>grow.last||picked||did('start','end')||did('prep')&&!state?.planted)return state;
  return {...base,stage:step===4?'reap':'grow',days,planted:state?.planted||'',cycle:state?.cycle||after};
}
const seenGrowth=(crop,field,date)=>signs.filter(s=>s.kind==='grow'&&!s.closed&&s.crop===crop&&s.date<=date&&plain(s.field)===plain(field||'')).sort(byDate)[0];
function recordState(crop,field,date,rows) {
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
  return {stage,planted:stage!=='prep'?planted:'',days:stage!=='prep'&&planted?daysFrom(planted,date):null,rested:picked?daysFrom(picked,date):Infinity,cycle:here.filter(r=>r.date>=since)};
}
// いまの作の植えた日（新しい順）。広い畑を何日かに分けて植えた分は、まとめて返す。
function plantedRows(crop,field,date=today()) {
  const {grow}=crops[crop], state=grow?.ask&&fieldState(crop,field,date);
  if(!state?.planted)return [];
  const list=logs().filter(r=>r.crop===crop&&r.work===grow.start&&plain(r.field)===plain(field)&&r.date<=state.planted);
  return list.filter((r,i)=>list.slice(0,i+1).every((x,k)=>!k||daysFrom(x.date,list[k-1].date)<=14));
}
function plantedText(crop,field) {
  const rows=plantedRows(crop,field), [last,first]=[rows[0]?.date,rows.at(-1)?.date], ago=last&&daysFrom(last,today());
  return last?`${first===last?'':md(first)+'〜'}${md(last)}に${crops[crop].grow.start}（${ago?`${ago}日前`:'今日'}）`:'';
}
// 植えた日を日誌に入れる。同じ予定があれば、それを終わりにする。
function putPlanted(crop,field,date) {
  const fresh={id:identifier(),crop,field,date,work:crops[crop].grow.start,done:true,qty:'',unit:'kg',note:'',updated:Date.now()}, plan=planFor(fresh), row=closing(plan,fresh);
  if(!save(plan?entries.map(r=>r.id===plan.id?row:r):[...entries,row]))return null;
  finished(plan);
  return {row,plan};
}
function dropPlanted({row,plan}) {
  if(!save(plan?entries.map(r=>r.id===row.id?plan:r):entries.filter(r=>r.id!==row.id)))return false;
  justDone.delete(row.id);
  return true;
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
  const {tasks,year={},grow}=crops[crop], month=seenMonth(crop,date,field), did=logs().filter(r=>r.crop===crop&&!r.packing);
  const nursery=fieldPlace(field)?.use==='nursery'?['育苗']:[], base=[...new Set([...nursery,...tasks])];
  // 自分で名前を付けた作業も、前に使った物は絵の並びに出す（冷蔵庫の出し入れは、冷蔵庫の画面から）。
  const own=[...new Set(did.filter(r=>!r.stock&&!base.includes(r.work)).map(r=>r.work))].slice(0,3), all=[...base,...own];
  // 月は一般的な時期。うちで同じ頃（前後1か月・前の年も）にした作業は、月が違っても先に並べる。
  const around=did.filter(r=>{const d=Math.abs(daysFrom(r.date,date))%365;return Math.min(d,365-d)<=31});
  const near=new Set([...nursery,...around.map(r=>r.work)]), habit=new Set(around.filter(r=>daysFrom(r.date,date)>300).map(r=>r.work));
  const months=w=>Object.hasOwn(year,w)?year[w]:[], inSeason=w=>!months(w).length||months(w).includes(month);
  const planned=new Set(entries.filter(r=>done&&!r.done&&r.crop===crop&&r.date<=date&&!stale(r)&&(!r.field||!field||postWorks.has(r.work)||plain(r.field)===plain(field))).map(r=>r.work));
  const noted=new Set(field?signsOf({name:field}).map(s=>signWorks(s).find(w=>all.includes(w))):[]);
  const state=fieldState(crop,field,date), pace=state&&workPace(crop), tags=new Map(), low=9;
  const ago=w=>{const r=state.cycle.find(r=>r.work===w);return r?daysFrom(r.date,date):Infinity};
  // 植える前の作業は、終わった所より先の物を上にする。
  const reached=state?Math.max(-1,...state.cycle.filter(r=>workStage(crop,r.work)==='prep').map(r=>tasks.indexOf(r.work))):-1;
  // 溝やうねまでできていれば、月がずれていても植える作業を上げる。
  const ready=grow?.ask&&reached>=0&&!tasks.slice(reached+1,tasks.indexOf(grow.start)).some(w=>!['マルチ張り','種まき','育苗'].includes(w));
  // 薬は、使える時期も回数もラベルで決まるので、「そろそろ」とは言わずに上げるだけにする。
  const soon=w=>{if(drugWorks.includes(w))return 2;tags.set(w,'そろそろ');return 1};
  // とったあとの作業は畑と関係なく、その作物の時期と記録で並べる。まだ若い株だけで、とった記録も無いときは上げない。
  const picked=[...near].some(w=>totalKind(w)==='収穫'), young=state?.stage==='grow'&&state.days!==null&&!picked;
  const rank=w=>{
    if(planned.has(w)){tags.set(w,'予定');return 0}
    if(noted.has(w)){tags.set(w,'メモ');return .5}
    if(postWorks.has(w)&&(near.has(w)||!young))return near.has(w)||picked?1:inSeason(w)?2:low;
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
// 庭や家庭菜園の木。植え替えないので、日数ではなく月で育つ。
const treeCrops=['kuri','kaki','mikan','yuzu','lemon','avocado','gekkeiju'];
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
  satoimo:['assets/grow/satoimo.webp','植え付け:0 葉が出る:35 葉が増える:70 葉が茂る:110 収穫:180'],
  corn:['assets/grow/corn.webp','芽が出る:0 間引き:20 土寄せ:40 穂が出る:55 収穫:86','間引き:1 土寄せ:2'],
  edamame:['assets/grow/edamame.webp','芽が出る:0 本葉が開く:15 花が咲く:45 さやが太る:60 収穫:80'],
  soramame:['assets/grow/soramame.webp','植え付け:0 冬を越す:30 枝が伸びる:120 花が咲く:150 収穫:190'],
  peanut:['assets/grow/peanut.webp','芽が出る:0 枝が広がる:25 花が咲く:45 さやが太る:75 収穫:130','マルチ外し:2'],
  ingen:['assets/grow/ingen.webp','芽が出る:0 間引き:20 葉が茂る:30 花が咲く:40 収穫:50','間引き:1'],
  endo:['assets/grow/endo.webp','芽が出る:0 冬を越す:30 つるが伸びる:135 花が咲く:155 収穫:175','支柱立て:2'],
  kabocha:['assets/grow/kabocha.webp','植え付け:0 つるが伸びる:15 花が咲く:35 実が太る:50 収穫:85','受粉:2'],
  suika:['assets/grow/suika.webp','植え付け:0 つるが伸びる:15 花が咲く:38 実が太る:52 収穫:75','受粉:2'],
  zucchini:['assets/grow/zucchini.webp','植え付け:0 葉が増える:15 花が咲く:28 実がつく:36 収穫:42','受粉:2'],
  goya:['assets/grow/goya.webp','植え付け:0 つるが伸びる:19 花が咲く:50 実がつく:70 収穫:84','受粉:2'],
  kansho:['assets/grow/kansho.webp','植え付け:0 つるが伸びる:20 葉が広がる:45 いもが太る:75 収穫:125','つる返し:3'],
  shoga:['assets/grow/shoga.webp','植え付け:0 芽が出る:35 茎が増える:65 葉が茂る:110 収穫:175','土寄せ:2'],
  gobo:['assets/grow/gobo.webp','芽が出る:0 間引き1回目:30 間引き2回目:55 葉が茂る:95 収穫:150','間引き:1/2'],
  kabu:['assets/grow/kabu.webp','芽が出る:0 間引き1回目:12 間引き2回目:22 玉が太る:33 収穫:50','間引き:1/2'],
  ninniku:['assets/grow/ninniku.webp','植え付け:0 芽が伸びる:20 冬を越す:60 とうが立つ:200 収穫:235','とう摘み:3'],
  okra:['assets/grow/okra.webp','芽が出る:0 間引き:18 茎が伸びる:32 花が咲く:48 収穫:68','間引き:1'],
  ichigo:['assets/grow/ichigo.webp','植え付け:0 冬を越す:50 葉が増える:145 花が咲く:175 収穫:210','受粉:3'],
  komatsuna:['assets/grow/komatsuna.webp','芽が出る:0 本葉が開く:10 間引き:15 葉が茂る:25 収穫:35','間引き:0/2'],
  shungiku:['assets/grow/shungiku.webp','芽が出る:0 間引き:20 葉が増える:28 葉が茂る:35 収穫:42','間引き:0/1'],
  nira:['assets/grow/nira.webp','植え付け:0 葉が増える:30 株が太る:90 冬を越す:170 収穫:290'],
  kuri:['assets/grow/kuri.webp','枝を切る:12 芽が伸びる:4 花が咲く:6 いがが太る:7 収穫:9','剪定:0 収穫:4'],
  kaki:['assets/grow/kaki.webp','枝を切る:12 芽が伸びる:4 花が咲く:5 実が太る:6 収穫:10','剪定:0 摘果:3 収穫:4'],
  mikan:['assets/grow/mikan.webp','冬を越す:1 花が咲く:5 実がつく:6 実が太る:8 収穫:11','摘果:2 収穫:4'],
  yuzu:['assets/grow/yuzu.webp','冬を越す:1 花が咲く:5 実がつく:6 実が太る:8 収穫:11','摘果:2'],
  lemon:['assets/grow/lemon.webp','冬を越す:2 花が咲く:5 実がつく:6 実が太る:8 収穫:11','摘果:2'],
  avocado:['assets/grow/avocado.webp','冬を越す:2 花が咲く:5 実がつく:6 実が太る:8 収穫:11','受粉:1'],
  gekkeiju:['assets/grow/gekkeiju.webp','冬を越す:12 花が咲く:4 新しい葉:5 葉が茂る:7 収穫:10']
}).map(([k,[src,text,marks='']])=>[k,{src,steps:text.split(' ').map(s=>s.split(':')).map(([name,from])=>({name,from:+from})),
  marks:Object.fromEntries(marks.split(' ').filter(Boolean).map(s=>s.split(':')).map(([w,to])=>[w,to.split('/').map(Number)]))}]));
// 記録した作業から見た段階。広い畑を何日かに分けた分（間が4日まで）は1回と数える。
// from＝畑を見て選んだ段階。そこまでの回数は、もう済んだものとして数える。
function growMark(marks,rows,from=-1) {
  let step=0;
  for(const [work,to] of Object.entries(marks)){
    const days=rows.filter(r=>r.work===work).map(r=>r.date).sort(), times=days.filter((d,i)=>!i||daysFrom(days[i-1],d)>4).length;
    if(times)step=Math.max(step,to[Math.min(times+to.filter(n=>n<=from).length,to.length)-1]);
  }
  return step;
}
// いまの段階（0〜4）。手がかりが無いとき・植える前は -1。
function growStep(crop,state,date,field='',rows=logs()) {
  const {steps,marks}=growViews[crop]||{}, {grow}=crops[crop];
  if(!steps)return -1;
  if(!grow.ask){
    // 木は植え替えないので、月で決める。毎年キウイの畑と庭の木は、記録が無くても出す。
    const seen=seenGrowth(crop,field,date);
    if(!state&&!seen&&!crops[crop].tree&&placeFixed(fieldPlace(field))!==crop)return -1;
    const now=treeStep(crop,date,field,rows);
    if(!seen||daysFrom(seen.date,date)>200||rows.some(r=>r.crop===crop&&plain(r.field)===plain(field)&&r.date<=date&&(r.date>seen.date||r.date===seen.date&&workedAt(r)>seen.updated)&&Object.hasOwn(marks,r.work)))return now;
    // 選んだ生育が月より先なら月が追いつくまで、月より遅いなら次の月の段階になるまで、選んだほうを出す。
    const step=+seen.text, then=treeStep(crop,seen.date,field,rows), ahead=(step-then+5)%5;
    return (ahead<=2?(step-now+5)%5<=ahead:now===then)?step:now;
  }
  if(!state||state.stage==='prep')return -1;
  if(state.stage==='reap')return 4;
  if(state.days===null)return -1;
  // 段階は日数で進み、見た目の変わる作業を記録したら先へ進む。株の大きさが合わなくなるので、日数より進めるのは1つまで。
  const did=state.after||state.cycle, passed=steps.filter(s=>state.days>=s.from).length-1, n=Math.max(passed,Math.min(passed+1,growMark(marks,did,state.marked))), [key,base,gap]=grow.after, last=key&&did.find(r=>r.work===base);
  // ネギのように、先にする作業からの日数で収穫が決まる物は、その記録に合わせる。
  return !key?n:last?daysFrom(last.date,date)>=gap-3?4:3:Math.min(3,n);
}
// 月と作業の記録から決まる、木の段階。その月までに始まった段階のうち、いちばん新しい物。
const treeMonth=(steps,month)=>steps.map((s,i)=>[(month-s.from+12)%12,i]).sort((a,b)=>a[0]-b[0])[0][1];
function treeStep(crop,date,field,rows) {
  const {steps,marks}=growViews[crop], n=treeMonth(steps,+date.slice(5,7));
  // その月より早く次の作業をしたら（6月になる前の摘果・12月になる前の剪定など）、絵も次へ進める。
  const last=rows.find(r=>r.crop===crop&&plain(r.field)===plain(field)&&r.date<=date&&daysFrom(r.date,date)<=45&&Object.hasOwn(marks,r.work));
  return last&&marks[last.work][0]===(n+1)%5?(n+1)%5:n;
}
// 作業の時期を見る月。木の生育を月と違う段階に選んだときは、その段階の月で並べる。
function seenMonth(crop,date,field) {
  const month=+date.slice(5,7), seen=crops[crop].grow&&!crops[crop].grow.ask&&seenGrowth(crop,field,date);
  if(!seen)return month;
  const step=growStep(crop,null,date,field);
  return step===+seen.text&&step!==treeStep(crop,date,field,logs())?growViews[crop].steps[step].from:month;
}
// 段階の絵。植える前・刈ったあと（5）は、土を起こす絵にする。
const growPic=(crop,n)=>n<5?`<span class="grow-shot" style="--grow:url(${growViews[crop].src});--n:${n}"></span>`:workPic(crop==='rice'?'田起こし':'耕うん',crop);
const growName=s=>s.name+(/[るくすつ]$/.test(s.name)?'ころ':'のころ');
function growCard(q,state) {
  const line=stateLine(q,state), now=growStep(q.crop,state,q.date,q.field);
  if(now<0)return line;
  const {src,steps,marks}=growViews[q.crop], works=Object.keys(marks).join('・'), show=q.big?q.look??now:now, shot=i=>`<span class="grow-shot" style="--n:${i}"></span>`;
  return `<div class="field-view${q.big?' big':''}" style="--grow:url(${src})">
    <button type="button" class="grow-open" data-grow aria-expanded="${!!q.big}" aria-label="${cropLabel(q.crop)}の「${growName(steps[show])}」の絵を${q.big?'小さく':'大きく'}する">${shot(show)}${icon(q.big?'close':'search',18)}</button>
    <div class="grow-text"><b>${growName(steps[show])}</b>${q.big&&show!==now?'':line}</div>
    ${q.big?`<div class="grow-steps" role="group" aria-label="育つ順">${steps.map((s,i)=>`<button type="button" data-grow-step="${i}" aria-pressed="${i===show}">${shot(i)}<span>${s.name}</span>${i===now?'<em>いま</em>':''}</button>`).join('')}</div>
    <small>一般的な育ち方の絵です。${crops[q.crop].grow.ask?`${crops[q.crop].grow.start}からの日数`:'月'}${works?`と、${works}の記録`:''}で選んでいます。${state?.marked>=0?'畑を見て選んだ生育を元にしています。':''}</small>`:''}</div>`;
}
// 並びの理由になる、畑の状態の1行。植えた日が分からないときは、その場で入れられる。
function stateLine(q,state) {
  const {grow}=crops[q.crop];
  if(!grow||!q.field)return '';
  const put=entries.find(r=>r.id===q.planted&&r.crop===q.crop&&plain(r.field)===plain(q.field));
  if(put)return `<p class="field-state">${icon('sprout',20)}<span>${put.work}（${shortDate(put.date)}）を日誌に入れました</span><button type="button" class="link" data-unplant>取り消す</button></p>`;
  const last=state?.cycle[0], days=last&&daysFrom(last.date,q.date), ago=last&&!q.place?`<span class="ago">前回は${esc(workNames(mates(last)))}<span>（${days?`${days}日前`:relative(last.date)}）</span></span>`:'';
  // 畑を見て選んだ生育のときは、日数は植えた日の記録があるときだけ出す。
  const seen=state?.marked>=0, grown=seen?state.planted?daysFrom(state.planted,q.date):null:state?.days??null, picking=state?.stage==='reap'&&!seen;
  const text=!state?'':crops[q.crop].tree?picking?'収穫中':'':state.stage==='prep'?grow.idle||'植える前の準備':grown===null?picking?'収穫中':'':`${grow.start}から${grown}日${picking?'・収穫中':''}`;
  // 畑に植わっている時期だけ、植えた日を聞く。
  const month=+q.date.slice(5,7), growing=crops[q.crop].tasks.some(w=>(['start','grow'].includes(workStage(q.crop,w))||totalKind(w)==='収穫')&&crops[q.crop].year[w].includes(month));
  const ask=grow.ask&&growing&&(!state||(state.stage==='grow'||seen&&state.stage==='reap')&&grown===null);
  return text||ago||ask?`<p class="field-state">${icon('sprout',20)}${text||ago?`<span>${[text,ago].filter(Boolean).join('　')}</span>`:''}
    ${ask?`<label class="chip-date"><span>${grow.ask}を入れる</span><input type="date" name="quick-planted" aria-label="${grow.ask}" min="${addDays(today(),-grow.last)}" max="${today()}"></label>`:''}</p>`:'';
}

// ---- 押すだけの画面
// at・len＝予定の始まりと長さ。手帳の空いた時間を押して開いたときだけ入ってくる。
function quickStart({done=true,date=today(),crop='',field,place=null,at,len}={}) {
  const spot=place||fieldPlace(field);
  if(!activeCrops.includes(crop)){
    const here=spot&&(placeFixed(spot)||placeCrop(spot)||(spot.use==='garden'?lastGarden():''));
    // 畑で決まらなければ、見ている日誌の作物、いちばん新しい記録の作物の順に選んでおく。
    crop=[here,filter.crop==='garden'?lastGarden():filter.crop,logs().find(r=>activeCrops.includes(r.crop))?.crop].find(k=>activeCrops.includes(k))||activeCrops[0];
  }
  return {done:done&&date<=today(),date,crop,field:place?.name??field??usualField(crop),place:place?.name||'',work:'',both:done,at,len,picked:at!==undefined,more:false,others:false};
}
function quickFields(q) {
  const same=(a,b)=>plain(a)===plain(b), only=list=>list.filter((n,i)=>list.findIndex(x=>same(x,n))===i);
  const all=only([...fields(q.crop),...places.filter(p=>p.kind==='field').map(p=>p.name),...fields()]);
  let near=only(usualFields(q.crop)).slice(0,6);
  if(!near.length)near=all.filter(n=>suits(n,q.crop)).slice(0,8);
  if(q.field&&!near.some(n=>same(n,q.field)))near=[...near,q.field];
  return {near:only(near),rest:all.filter(n=>!near.some(x=>same(x,n)))};
}
// 日にちや時間が決まっている所から開いたときに、それを上に出す。
const planHead=q=>q.picked||q.date!==today()?`<p class="plan-for">${icon('calendar',20)}<span>${dayText(q.date)}</span>${q.picked?`<span>${q.at<0?'いつでも':clock(q.at)+'から'}</span>`:''}</p>`:'';
// 作業を選んだあとの、時間を決める画面。
function timeStep(q,dates) {
  const field=workField(q.work,q.field);
  return `<div class="picked-work">${workPic(q.work,q.crop)}<b>${cropLabel(q.crop)}の<wbr>${esc(q.work)}${field?`<small>${esc(field)}</small>`:''}</b><button type="button" class="link" data-repick>選び直す</button></div>
    <div class="record-part time-part">${dates}${timeDial(q.at,q.len)}</div>
    <div class="plan-foot"><p><small>${dayText(q.date)}</small>${q.at<0?'いつでも':spanText(q.at,q.len)}</p><button type="button" class="primary" data-put-plan>予定に入れる</button></div>`;
}
function quickHtml(q) {
  const t=today(), beside=addDays(t,q.done?-1:1), far=q.date!==t&&q.date!==beside;
  const day=(d,label)=>`<button type="button" data-day-pick="${d}" aria-pressed="${q.date===d}">${label}</button>`;
  const {near,rest}=quickFields(q), chip=n=>`<button type="button" data-field-pick="${esc(n)}" aria-pressed="${plain(n)===plain(q.field)}">${esc(n)}</button>`;
  const did=new Set(entries.filter(r=>r.done===q.done&&dueDay(r)===q.date&&r.crop===q.crop&&(postWorks.has(r.work)||plain(r.field)===plain(q.field))).map(r=>r.work));
  const {now,later,tags,state}=seasonWorks(q.crop,q.date,q.field,q.done);
  const tile=w=>`<button type="button" data-work="${esc(w)}"${tags.has(w)?' class="soon"':''}>${tags.has(w)?`<em>${tags.get(w)}</em>`:''}${workPic(w,q.crop)}<span>${esc(w)}</span>${did.has(w)?`<i role="img" aria-label="${q.done?'記録ずみ':'予定ずみ'}">${icon('check',14)}</i>`:''}</button>`;
  const full=`<button type="button" class="quick-full" id="quick-full">${icon('pen',34)}<span>その他</span></button>`;
  // 毎年同じ物を作る畑では、作物を選ばせない。
  const settled=q.place&&!q.others&&placeFixed(fieldPlace(q.place))===q.crop&&activeCrops.length>1;
  // 畑でする作業と、畑を分けない「とったあと」の作業を、分けて並べる。
  const post=now.filter(w=>postWorks.has(w)), field=now.filter(w=>!postWorks.has(w));
  if(!field.length)for(const w of later.filter(w=>!postWorks.has(w)).slice(0,3))field.push(...later.splice(later.indexOf(w),1));
  const tiles=(list,last)=>`<div class="work-tiles">${list.map(tile).join('')}${last&&!later.length?full:''}</div>`, hint='やったことを押すと、記録します';
  const dates=`<div class="chips" role="group" aria-label="日付">${day(t,'今日')}${day(beside,q.done?'昨日':'明日')}
      <label class="chip-date${far?' on':''}"><span>${far?dayText(q.date):'ほかの日'}</span><input type="date" name="quick-date" aria-label="ほかの日" min="${q.done?'1900-01-01':t}" max="${q.done?t:'2100-12-31'}" value="${far?q.date:''}"></label></div>`;
  const status=q.both?`<div class="segmented wide">${[['done','終わった作業'],['plan','これからの予定']].map(([v,s])=>`<label><input type="radio" name="quick-status" value="${v}" ${q.done===(v==='done')?'checked':''}><span>${s}</span></label>`).join('')}</div>`:'';
  const kinds=settled?`<div class="settled-crop">${pic(q.crop)}<b>${cropLabel(q.crop)}</b><button type="button" class="link" data-other-crops>ほかの作物</button></div>`:
      `<fieldset aria-label="作物">${cropChoices(q.crop,'quick-crop')}</fieldset>`;
  const others=`<fieldset class="later"><legend>ほかの作業</legend><div class="work-tiles">${later.map(tile).join('')}${full}</div></fieldset>`;
  const spots=q.place?'':`<div class="chips" role="group" aria-label="畑">${icon('pin',20)}${near.map(chip).join('')}${q.more?`${rest.map(chip).join('')}<button type="button" data-field-pick="" aria-pressed="${!q.field}">決めない</button><button type="button" class="quick-full">${icon('pen',16)}名前を入れる</button>`:
      `<button type="button" class="more" data-more-fields>${near.length||rest.length?'ほかの畑':'畑を決める'}</button>`}</div>`;
  const first=post.length&&postFirst(q,post,field,tags);
  // 予定は、作物と作業を先に選び、時間はそのあとの画面で決める。畑は、選ぶ所が2つ以上あるときだけ聞く。この時期でない作業は、押したら出す。
  if(!q.done&&q.work)return timeStep(q,dates);
  if(!q.done)return `${status}${q.place?'':planSides(false)}
    ${planHead(q)}
    ${kinds}
    ${near.length>1||near.length&&!q.field||q.more?spots:''}
    <fieldset><legend>この時期の作業</legend>${tiles(first?[...post,...field]:[...field,...post],true)}</fieldset>
    ${!later.length?'':q.all?others:'<button type="button" class="more-works" data-all-works>ほかの作業を見る</button>'}`;
  const parts=[
    `<section class="work-part">${post.length?'<h3>畑の作業</h3>':''}${spots}${growCard(q,state)}<fieldset${post.length?' aria-label="畑の作業"':''}>${post.length?'':`<legend>${hint}</legend>`}${tiles(field,!first)}</fieldset></section>`,
    post.length?`<section class="work-part post"><h3>とったあとの作業</h3><fieldset aria-label="とったあとの作業">${tiles(post,first)}</fieldset></section>`:''];
  return `${status}
    ${dates}
    ${kinds}
    ${post.length?`<p class="quick-hint">${hint}</p>`:''}
    ${first?parts.reverse().join(''):parts.join('')}
    ${later.length?others:''}`;
}
// とったあとの作業を上に出すとき＝その予定があるか、最近とったかとったあとの作業をした物。畑を押して開いたときは、畑の作業が先。
function postFirst(q,post,field,tags) {
  const planned=list=>list.some(w=>tags.get(w)==='予定');
  if(q.place||planned(field))return false;
  const last=logs().find(r=>r.crop===q.crop&&r.date<=q.date);
  return planned(post)||!!last&&daysFrom(last.date,q.date)<=7&&(postWorks.has(last.work)||totalKind(last.work)==='収穫');
}
// 画面が替わった直後の0.4秒は、続けて押した指を受け取らない。
const hush=box=>box?.animate([{pointerEvents:'none'},{pointerEvents:'none'}],400);
function bindQuick(q) {
  const box=$('#quick');
  q.big=false;q.look=null;
  const draw=()=>{
    const parts=()=>[...box.querySelectorAll('button,input')], at=parts().indexOf(document.activeElement), diary=$('#quick-journal');
    // 時間を自分で選ぶまでは、その日の次に空いている時間を入れておく。
    if(!q.done&&!q.picked)Object.assign(q,nextFree(q.date));
    if(diary)diary.hidden=!q.done;
    box.innerHTML=quickHtml(q);
    if(at>=0)parts()[at]?.focus({preventScroll:true});
    readyDrums(box,n=>{setStart(n);draw()});
  };
  // 作業を選ぶ画面と、時間を決める画面を行き来する。続けて2回押しても、次の画面のボタンまでは押さない。
  const turn=work=>{
    const from=q.work;
    q.work=work;box.replaceChildren();draw();
    hush(box);
    box.scrollIntoView({block:'start'});
    box.querySelector(work?'[data-put-plan]':`[data-work="${CSS.escape(from)}"]`)?.focus({preventScroll:true});
  };
  const setStart=n=>{q.at=n;q.len||=usualLong[0];q.picked=true};
  const setCrop=k=>{
    // 自分で選んだ畑は、その作物を作れる所なら残す。
    const kept=q.chosen&&suits(q.field,k);
    q.crop=k;q.all=false;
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
    if(name==='plan-long'){q.len=+value;q.picked=true}
    if(name==='quick-crop')setCrop(value);
    if(name==='quick-planted'){
      if(!value||value>today()||value<e.target.min)return;
      const put=putPlanted(q.crop,q.field,value);
      if(!put)return;
      q.planted=put.row.id;q.plan=put.plan;
      render();
    }
    draw();
  });
  box.addEventListener('click',e=>{
    if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
    const b=e.target.closest('button'), d=b?.dataset;
    if(!b)return;
    if(b.classList.contains('quick-full'))return compose({crop:q.crop,field:q.field,date:q.date,done:q.done,...(q.done?{}:{at:q.at,len:q.len})});
    if(d.work){
      // もう予定に入っている作業なら、増やさずにその予定を開く。
      const same=!q.done&&plannedOn(q,d.work);
      return q.done?quickSave(q,d.work):same?recordSheet(same,{twice:true}):turn(d.work);
    }
    if('repick' in d)return turn('');
    if(d.planSide)return d.planSide==='event'&&eventSheet({date:q.date,picked:q.picked,at:q.at,len:q.len,from:q});
    if('putPlan' in d)return quickSave(q,q.work);
    // 作り始めた作物を足して、その作物を選んだ状態で、元の画面に戻る。
    if('cropAdd' in d)return manageCrops(k=>{
      const p=q.place&&fieldPlace(q.place);
      setCrop(k);
      if(p)quickAgain(p,q);else quickSheet(q);
    },q.place);
    if(d.dayPick)q.date=d.dayPick;
    else if(d.start!==undefined)setStart(+d.start);
    else if('allWorks' in d)q.all=true;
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
// 畑を決めて開いた画面へ戻る。3Dの景色から開いていたら、その上の紙へ。
const quickAgain=(p,q)=>walker.open?walkLog(p,q):placeSheet(p,q);
function quickSheet(options={}) {
  if(!activeCrops.length)return manageCrops(crop=>quickSheet({...options,crop}));
  const q='more' in options?{...options,more:false,work:''}:quickStart(options);
  sheet(`${q.done?'作業を記録':'予定を追加'}${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body"><div class="quick" id="quick"></div>
    <button type="button" class="link center" id="quick-journal">${icon('book',18)}これまでの日誌を見る</button></div>`,'large');
  bindQuick(q);
  $('#quick-journal').onclick=()=>navigate('journal',isGarden(q.crop)&&cropGroups(activeCrops).garden.length?'garden':q.crop);
}
const plannedOn=(q,work)=>entries.find(r=>!r.done&&dueDay(r)===q.date&&r.crop===q.crop&&r.work===work&&(postWorks.has(work)||plain(r.field)===plain(workField(work,q.field))));
function quickSave(q,work) {
  const field=workField(work,q.field), undo=new Map(), unit=usualUnit(q.crop,work);
  const made={id:identifier(),crop:q.crop,field,date:q.date,work,done:q.done,qty:'',unit,note:'',updated:Date.now()};
  let next=entries, row;
  if(q.done){
    // 同じ作業が予定に入っていたら、二重に書かず、その予定を終わりにする。
    const plan=planFor(made)||null;
    row=plan?{...plan,done:true,date:q.date,field:field||plan.field,updated:Date.now()}:made;
    next=plan?entries.map(r=>r.id===row.id?row:r):[...entries,row];
    undo.set(row.id,plan);
  }else{
    // もう入っていたら、増やさずにその予定を開く。
    const same=plannedOn(q,work);
    if(same)return recordSheet(same,{twice:true});
    row={...made,...timeOf(q)};
    next=[...entries,row];
    undo.set(row.id,null);
  }
  if(!save(next))return;
  finished(undo.get(row.id));
  if(q.place)try{localStorage.setItem(tapKey(),'1')}catch{}
  if(page==='calendar')selected=row.date;
  if(page==='totals')period=row.date;
  if(page==='journal'&&!filteredLogs().some(r=>r.id===row.id)){filter=emptyFilters();remember()}
  if(q.done){render();return recordSheet(row,{fresh:true,undo,from:q})}
  // 予定は、紙を閉じて手帳に戻る。
  const startedIn=mode, day=row.date===addDays(today(),1)?'明日':dayText(row.date);
  dialog.close();render();showPlan(row.id);
  // 続けて2回押しても、2回目が後ろの別のボタンに当たらないようにする。
  document.body.classList.remove('calm');void document.body.offsetWidth;document.body.classList.add('calm');
  notice(`${row.date===today()?'':day+(row.at<0?'の':' ')}${row.at<0?'予定':clock(row.at)}に入れました`,'取り消す',()=>{if(mode===startedIn&&putBack(undo)){render();notice('取り消しました')}});
}

// この記録で、畑の絵が変わったときに見せる札。変わらなければ出さない。
function grownNote(row) {
  const rows=logs(), t=today(), ids=mates(row).map(r=>r.id), at=list=>growStep(row.crop,fieldState(row.crop,row.field,t,list),t,row.field,list);
  const now=row.field?at(rows):-1, before=now<0?-1:at(rows.filter(r=>!ids.includes(r.id)));
  if(now<0||now===before)return '';
  const {src,steps}=growViews[row.crop];
  return `<div class="grown" style="--grow:url(${src})"><span class="grow-shot" style="--n:${now}"></span><p>${before<0?'いまの畑の絵です':'畑の絵が進みました'}<b>${growName(steps[now])}</b></p></div>`;
}
// 予定を開いたときに見せる、前回のメモ。
function memoPart(list) {
  const memo=lastMemo(list);
  if(!memo)return '';
  const day=relative(memo.row.date), side=[memo.last?day:'',list[1]?esc(memo.row.work):''].filter(Boolean).join('　');
  return `<h3>${memo.last?'前回':day}のメモ${side?`　<small>${side}</small>`:''}</h3><p class="record-plan">${esc(memo.row.note.trim())}</p>`;
}
// ---- 記録したあとの画面。書いた物は、そのつど保存する。
let openRecord=null;
const usualUnit=(crop,work)=>totalKind(work)&&logs().find(r=>r.crop===crop&&r.qty&&totalKind(r.work)===totalKind(work))?.unit||(crop===fridgeCrop&&work==='収穫'?'コンテナ':'kg');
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
  const list=mates(row), undo=new Map(list.map(r=>[r.id,r]));
  if(!save(entries.map(r=>undo.has(r.id)?{...r,done:true,date:doneDay(r),updated:Date.now()}:r)))return;
  list.forEach(finished);
  const next=entries.find(r=>r.id===row.id);
  if(page==='calendar')selected=next.date;
  render();
  recordSheet(next,{fresh:true,undo});
}
function movePlan(row,date,message) {
  const startedIn=mode, undo=new Map();
  let next=entries;
  for(const r of mates(row)){
    // 移す先の日に同じ予定があれば、1つにまとめる。
    const same=entries.find(x=>samePlan(x,r)&&x.date===date);
    undo.set(r.id,r);
    if(!same){next=next.map(x=>x.id===r.id?{...x,date,updated:Date.now()}:x);continue}
    undo.set(same.id,same);
    next=next.filter(x=>x.id!==r.id).map(x=>x.id===same.id&&r.note&&!x.note?{...x,note:r.note}:x);
  }
  if(!save(next))return;
  dialog.close();render();
  notice(message,'元に戻す',()=>{if(mode===startedIn&&putBack(undo)){render();notice('元に戻しました')}});
}

// ---- 何日も続ける予定。1日に1件ずつ入れるので、カレンダー・今日の作業・記録の数は、ふつうの予定と同じに数える。
// runEasy＝スライダーで選べる日数。それより長いときは、終わりの日で決める。
const runEasy=14, runMost=60;
const runDates=(start,n)=>Array.from({length:n},(_,i)=>addDays(start,i));
const runLength=(start,end)=>Math.max(1,Math.min(runMost,end?daysFrom(start,end)+1:1));
const planOn=(r,date,set='')=>({id:identifier(),crop:r.crop,field:r.field,date,work:r.work,done:false,qty:'',unit:r.unit,note:'',updated:Date.now(),...timeOf(r),...(set?{set}:{})});
// その予定から毎日続いている、同じ予定（その日の分を先頭に含む）。
function runOf(row) {
  const list=[row];
  for(let d=addDays(dueDay(row),1);;d=addDays(d,1)){
    const r=entries.find(x=>x.date===d&&samePlan(x,row));
    if(!r)return list;
    list.push(r);
  }
}
function runSlider(n,start,first='この日だけ') {
  return `${slider('run-days','続ける日数',runWords(start,n,first),{min:1,max:runEasy,step:1,value:n,from:start,first},[[1,'1日'],[3,'3日'],[5,'5日'],[7,'1週間'],[10,'10日'],[14,'2週間']])}
    <div class="chips"><label class="chip-date${n>runEasy?' on':''}"><span>${n>runEasy?n+'日':'終わりの日を選ぶ'}</span><input type="date" name="run-end" aria-label="終わりの日" min="${start}" max="${addDays(start,runMost-1)}" value="${addDays(start,n-1)}"></label></div>`;
}
// 続ける日数を変える。0 はその日の分も消す。undo＝変える前の行の控え。
function setRun(row,n,undo) {
  const group=mates(row), run=runOf(row), start=dueDay(row), keep=r=>{if(!undo.has(r.id))undo.set(r.id,r)};
  let next=entries;
  if(n<run.length){
    const days=run.slice(Math.max(1,n)).map(r=>r.date), gone=entries.filter(r=>!n&&group.includes(r)||days.includes(r.date)&&group.some(m=>samePlan(r,m)));
    gone.forEach(keep);
    next=entries.filter(r=>!gone.includes(r));
  }else for(const d of runDates(start,n).slice(run.length)){
    const set=group.length>1?identifier():'';
    for(const m of group){
      const same=entries.find(r=>r.date===d&&samePlan(r,m)), old=!same&&[...undo.values()].find(r=>r&&!r.done&&r.date===d&&sameWork(r,m)&&!entries.some(x=>x.id===r.id));
      if(same){if(set){keep(same);next=next.map(r=>r.id===same.id?{...r,set}:r)}continue}
      const made=old||planOn(m,d);
      if(!old)undo.set(made.id,null);
      next=[...next,set?{...made,set}:made];
    }
  }
  return next===entries||save(next);
}
function runPart(row,fresh) {
  if(stale(row))return '';
  const n=runOf(row).length;
  return `${runSlider(n,dueDay(row))}${n>1&&!fresh?`<button type="button" class="link" data-run="0">${icon('trash',17)}この${n}日分の予定をまとめて消す</button>`:''}`;
}
// 記録したあとの、この先の予定。あとの日にも同じ予定が残っていれば知らせ、無ければ明日も続けられるようにする。
function restOf(row) {
  const group=mates(row), list=[];
  // 1週間先までに始まる物と、その続き（間が3日まで）。
  for(const r of entries.filter(r=>r.date>row.date&&group.some(m=>samePlan(r,m))).sort((a,b)=>a.date.localeCompare(b.date))){
    if(list.length?daysFrom(list.at(-1).date,r.date)>3:r.date>addDays(today(),7))break;
    list.push(r);
  }
  return list;
}
const restDays=list=>[...new Set(list.map(r=>r.date))];
function nextPart(row,view) {
  const rest=restOf(row), days=restDays(rest), gone=restDays(view.dropped||[]), last=days.at(-1);
  if(!rest.length)return `<button type="button" class="outline" data-next="add">${icon(gone.length?'history':'calendar',18)}${gone.length?`消した予定（${shortDate(gone[0])}${gone[1]?`〜${shortDate(gone.at(-1))}`:''}）を戻す`:'明日も続ける'}</button>`;
  const text=days[1]?`${dayText(last)}まで、同じ作業の予定が${days.length}日分入っています。`:`${last===addDays(today(),1)?'明日':relative(last)}の予定にも、同じ作業が入っています。`;
  return `<div class="next-plan"><p>${text}</p><button type="button" class="outline" data-next="drop">${days[1]?'残りの予定を消す':'その予定を消す'}</button>
    ${view.goOn?`<div class="run-part">${runSlider(runOf(rest[0]).length,rest[0].date,'明日だけ')}</div>`:''}</div>`;
}
function changeNext(row,act,view,undo) {
  const rest=restOf(row), keep=r=>{if(!undo.has(r.id))undo.set(r.id,r)};
  if(act==='drop'){
    rest.forEach(keep);
    if(!rest.length||!save(entries.filter(r=>!rest.includes(r))))return;
    view.dropped=rest;view.goOn=false;
    return;
  }
  const group=mates(row), set=group.length>1?identifier():'', made=view.dropped||group.map(m=>planOn(m,addDays(today(),1),set));
  if(rest.length||!save([...entries,...made]))return;
  made.forEach(r=>{if(!undo.has(r.id))undo.set(r.id,null)});
  view.goOn=!view.dropped;view.dropped=null;
}

// ---- 一緒にした作業を足す・外す。
// 前に同じ日にした回数の多い物、とったあとの作業どうし、いつもの作業の順に出す。
function partners(row) {
  const {crop,work,date}=row, {year={},tasks}=crops[crop], month=+date.slice(5,7), picked=w=>postWorks.has(w)||totalKind(w)==='収穫';
  const mine=new Set(), times=new Map(), rows=logs().filter(r=>r.crop===crop&&!r.stock);
  for(const r of rows)if(r.work===work&&r.date!==date)mine.add(r.date);
  for(const key of new Set(rows.filter(r=>r.work!==work&&mine.has(r.date)).map(r=>r.date+r.work))){const w=key.slice(10);times.set(w,(times.get(w)||0)+1)}
  const often=[...times].filter(([w,n])=>n>1||picked(work)&&picked(w)).sort((a,b)=>b[1]-a[1]).map(([w])=>w);
  const after=picked(work)?tasks.filter(w=>picked(w)&&(!Object.hasOwn(year,w)||!year[w].length||year[w].includes(month))):[];
  const {now,later}=seasonWorks(crop,date,row.field,row.done);
  // タイマーで計った箱詰めと、冷蔵庫の数を付けた物は、別の行のまま残す。
  const apart=new Set(entries.filter(r=>r.crop===crop&&r.date===date&&r.done&&(r.packing||r.stock)).map(r=>r.work)), ok=w=>w!==work&&!(row.done&&apart.has(w));
  const usual=[...new Set([...often,...after])].filter(ok).slice(0,6);
  return {usual,rest:[...new Set([...now,...later])].filter(w=>ok(w)&&!usual.includes(w))};
}
function setPart(row,view) {
  if(row.stock||row.packing)return '';
  const others=mates(row).filter(r=>r.id!==row.id), on=others.map(r=>r.work), {usual,rest}=partners(row), shown=[...new Set([...usual,...on,...view.off.keys(),...view.apart.keys(),...(view.more?rest:row.done||usual.length?[]:rest.slice(0,6))])];
  const detail=r=>[amount(r),r.supply?supplyText(r.supply):'',r.note,r.photos?`写真${r.photos.length}枚`:''].filter(Boolean).join('　')||(totalKind(r.work)?'量を書く':`${supplyWorks[r.work]}を書く`);
  return `<h3>${row.done?'一緒にした作業':'一緒にする作業'}</h3><div class="chips" role="group" aria-label="${row.done?'一緒にした作業':'一緒にする作業'}">${shown.map(w=>
    `<button type="button" data-with="${esc(w)}" aria-pressed="${on.includes(w)}">${on.includes(w)?icon('check',16):''}${esc(w)}</button>`).join('')}${rest.some(w=>!shown.includes(w))?`<button type="button" class="more" data-with-more>${icon('plus',16)}${shown.length?'ほか':'選ぶ'}</button>`:''}</div>
    ${others.filter(r=>r.note||r.photos||r.done&&(totalKind(r.work)||Object.hasOwn(supplyWorks,r.work))).map(r=>`<button type="button" class="setting mate" data-mate="${r.id}">${workPic(r.work,r.crop)}<span>${esc(r.work)}<small>${esc(detail(r))}</small></span>${icon('right')}</button>`).join('')}
    ${[...view.apart].map(([w,r])=>`<p class="record-plan" role="status">「${esc(w)}${amount(r)?' '+amount(r):''}」は、別の記録に分けました。</p>`).join('')}`;
}
// 書いた物のある記録か。外しても消さない。
const written=r=>!!(r.qty||r.supply||r.note||r.photos);
const bodyOf=r=>JSON.stringify([r.qty,r.supply&&supplyText(r.supply),r.note,r.photos]);
// 一緒にした作業を1つ足すか外す。何日も続く予定なら、続く日の全部に入れる。
function toggleMate(row,work,view,undo) {
  const on=mates(row).some(r=>r.work===work), back=view.off.get(work)||[], off=[], ended=[];
  view.apart.delete(work);
  let next=entries;
  const put=r=>{next=next.some(x=>x.id===r.id)?next.map(x=>x.id===r.id?r:x):[...next,r]}, keep=r=>{if(!undo.has(r.id))undo.set(r.id,entries.find(x=>x.id===r.id)||null)};
  for(const day of row.done?[row]:runOf(row)){
    const list=mates(day), date=dueDay(day), set=day.set||identifier();
    if(on){
      const r=list.find(r=>r.work===work), was=r&&undo.get(r.id);
      if(!r)continue;
      // ここで終わりにした予定や、別に書いてあった記録は、元の形に戻す。書いた物のある記録は、別の1件に分ける。ほかは消し、押し直したら戻す。
      if(was&&bundleKey(was)!==bundleKey(r)&&bodyOf(was)===bodyOf(r)){put(was);justDone.delete(r.id);continue}
      if(r.done&&written(r)){
        const {set:_,...alone}=r;
        keep(r);put(alone);view.apart.set(work,r);
        continue;
      }
      if(!was)keep(r);
      off.push(r);
      next=next.filter(x=>x.id!==r.id);
      continue;
    }
    const like={...planOn(row,date),work,field:workField(work,row.field||''),unit:usualUnit(row.crop,work),done:row.done};
    const saved=back.find(r=>r.date===date), same=!saved&&entries.find(r=>r.done===row.done&&dueDay(r)===date&&!r.packing&&!r.stock&&sameWork(r,like)), plan=!saved&&!same&&planFor(like);
    for(const r of list){keep(r);put({...r,set})}
    if(plan)ended.push(plan);
    // もう書いてある物は、一緒にしてあった物ごとまとめる。
    for(const r of same?mates(same):[plan?{...closing(plan,like)}:saved||like]){keep(r);put({...r,set})}
  }
  if(!save(next))return;
  ended.forEach(finished);
  if(on&&off.length)view.off.set(work,off);else view.off.delete(work);
}
// 予定の紙の行。いまの中身を1行ずつ見せ、押した行だけ選ぶ所を開く。
const planLine=(key,mark,name,box)=>`<button type="button" class="plan-line" data-line="${key}" aria-expanded="false" aria-controls="line-${key}">${icon(mark,21)}<span>${name}</span><b></b>${icon('right',18)}</button><div id="line-${key}" class="plan-pick" hidden>${box}</div>`;
function lineTexts(row) {
  const old=stale(row), at=old||row.stock?null:placeOf(row), run=old?[]:runOf(row), others=mates(row).filter(r=>r.id!==row.id).map(r=>r.work);
  return {time:at&&(at.at<0?'いつでも':spanText(at.at,at.len)),run:old?null:run.length>1?`${shortDate(run.at(-1).date)}まで${run.length}日間`:'',set:row.stock||row.packing?null:others.join('・'),note:row.note};
}
// off＝この画面で外して消した物（作業→行）。apart＝別の記録に分けた物。
function recordSheet(row,{fresh=false,undo=new Map(),from=null,twice=false,off=new Map()}={}) {
  const {id,done}=row, kind=done&&totalKind(row.work), what=done&&Object.hasOwn(supplyWorks,row.work)?supplyWorks[row.work]:'', t=today(), startedIn=mode;
  const now=()=>entries.find(r=>r.id===id), view={more:false,goOn:false,dropped:null,off,apart:new Map(),line:'',own:false}, counts=new Map();
  const before=[...undo.values()].find(r=>r&&!r.done), goesOn=done&&row.date===t&&!row.stock&&!row.packing;
  const ahead=goesOn||fresh&&done&&restOf(row).length?'<div id="record-next"></div>':'', aheadFirst=!!ahead&&restOf(row).length>0;
  const where=whereText([row]), amounts=kind?lately(logs().filter(r=>r.id!==id&&r.crop===row.crop&&r.qty&&totalKind(r.work)===kind),amount,3):[];
  // 前に使った物は、同じ作物の分から先に並べる。
  // 肥料は、資材に入れてある物を先に並べ、使った数だけ残りを減らす。
  const stocked=what===fertWork?goodsList().filter(g=>g.kind==='fert'):[], stockedOf=s=>s&&(stocked.find(g=>g.id===s.use?.id)||stocked.find(g=>plain(g.name)===plain(s.name)));
  const supplies=what?lately([row,...logs().filter(r=>r.crop===row.crop),...logs()].filter(r=>r.supply&&r.work===row.work&&!stockedOf(r.supply)),r=>supplyText(r.supply),4).map(r=>r.supply):[];
  // 名前や倍率を自分で書く欄を出すか。
  view.own=!stocked.length||!!row.supply&&!(stockedOf(row.supply)&&!row.supply.rate&&(!row.supply.amount||useCount(row.supply.amount,stockedOf(row.supply))));
  const stockPart=`<div id="record-stock">${fridgeLine(row)}</div>`, qtyPart=kind?`<div class="record-part"><label for="record-qty">${kind}した量</label><div class="quantity"><input id="record-qty" name="qty" type="text" inputmode="decimal" value="${esc(row.qty)}" maxlength="12" placeholder="例　${row.crop===fridgeCrop?'20':'20.5'}" autocomplete="off">
        <select name="unit" aria-label="数量の単位">${opts(units,row.qty?row.unit:usualUnit(row.crop,row.work))}</select></div>
        ${amounts.length?`<div class="chips" role="group" aria-label="前と同じ量">${amounts.map((r,i)=>`<button type="button" data-same="${i}">${amount(r)}</button>`).join('')}</div>`:''}</div>`:'', intoFridge=keepsHarvest(row);
  const finish=`<button type="button" class="primary tall" id="record-done">${icon('check',24)}終わった</button>
        ${row.date>t?`<button type="button" class="outline tall" id="record-today">今日やる</button>`:`<button type="button" class="outline tall" id="record-tomorrow">明日にする</button>`}`;
  const links=`<div class="record-links"><button type="button" class="outline" id="record-edit">${icon('pen',17)}内容を直す</button>${fresh?`<button type="button" class="outline" id="record-undo">${icon('history',17)}取り消す</button>`:
        `${goesOn?`<button type="button" class="outline" id="record-back">${icon('history',17)}予定に戻す</button>`:''}<button type="button" class="outline remove" data-remove="${id}">${icon('trash',17)}削除</button>`}</div>`;
  const memo=`<label>${done?'メモ':''}<textarea name="note" aria-label="メモ" maxlength="1500" rows="2" placeholder="作業の続きや気づいたこと">${esc(row.note)}</textarea></label>`, setBox='<div id="record-set" class="record-part"></div>';
  sheet(`${fresh?icon('check',25)+(done?'記録しました':'予定に入れました'):done?'作業の記録':'予定'}${isDemo()?'<small>お試し</small>':''}`,`<form id="record" data-id="${id}">
    <div class="sheet-body options">
      <div class="record-head">${workPic(row.work,row.crop)}<div><b id="record-name"></b><p>${relative(row.date)===shortDate(row.date)?'':relative(row.date)+'　'}${md(row.date)}（${dayName(row.date)}）${where?`<span>${where}</span>`:''}</p></div></div>
      ${fresh&&done&&before?`<p class="record-plan">${before.date<row.date?shortDate(before.date)+'の':''}予定を終わりにしました。</p>`:''}
      ${twice?'<p class="record-plan">この予定は、もう入っています。</p>':''}
      ${done?'':'<div id="record-memo" class="record-part last-memo"></div>'}
      ${aheadFirst?ahead:''}
      ${done?links:`${fresh?'':finish}<div class="plan-lines">${planLine('time','timer','時刻','<div id="record-time" class="record-part time-part"></div>')}${planLine('run','calendar','続ける日数','<div id="record-run" class="record-part run-part"></div>')}${planLine('set','plus','一緒の作業',setBox)}${planLine('note','pen','メモ',memo)}</div>`}
      ${fresh&&done?grownNote(row):''}
      ${intoFridge?qtyPart+stockPart:''}
      ${done?setBox:''}
      ${intoFridge?'':stockPart}
      ${intoFridge?'':qtyPart}
      ${what?`<div class="record-part">${row.work==='薬剤散布'?`<div class="supply-top"><h3>${what}</h3><button type="button" class="link" id="record-medic">${icon('search',18)}症状から選ぶ</button></div>`:`<h3>${what}</h3>`}<div class="chips" role="group" aria-label="${stocked.length?what:'前に'+what}">${stocked.map(g=>`<button type="button" data-goods-use="${g.id}">${esc(g.name)}<span class="nowrap"></span></button>`).join('')}${supplies.map((s,i)=>`<button type="button" data-supply-pick="${i}" aria-pressed="false">${esc(supplyText(s))}</button>`).join('')}
</div>
        ${stocked.length?`<div id="supply-goods"><div class="fridge-count"><button type="button" class="outline" data-goods-step="-1" aria-label="1つ減らす">${icon('minus',26)}</button>
          <input name="goods-count" type="text" inputmode="decimal" maxlength="10" placeholder="0" autocomplete="off" aria-label="使った数">
          <button type="button" class="outline" data-goods-step="1" aria-label="1つ増やす">${icon('plus',26)}</button><b></b></div></div><p id="supply-left" role="status"></p>`:''}
        <div id="supply-own"><label class="supply-name">名前<input name="supply" maxlength="40" value="${esc(row.supply?.name||'')}" placeholder="${what.slice(3)}の名前" list="record-supplies" autocomplete="off"></label>
        <datalist id="record-supplies">${opts([...new Set(logs().filter(r=>r.supply&&r.work===row.work).map(r=>r.supply.name))],'')}</datalist>
        <div class="editor-row"><label>倍率<input name="rate" maxlength="20" value="${esc(row.supply?.rate||'')}" placeholder="例　1000倍" autocomplete="off"></label>
          <label>使った量<input name="used" maxlength="20" value="${esc(row.supply?.amount||'')}" placeholder="例　100L" autocomplete="off"></label></div></div>
        ${stocked.length?'<button type="button" class="link" id="supply-other">ほかの肥料を書く</button>':''}
        <p id="supply-note" role="status"></p></div>`:''}
      ${done?photoField(row.photos,'写真'):''}
      ${done?memo:links}
      ${aheadFirst?'':ahead}
      ${done&&!fresh?`<button type="button" class="setting" id="record-again">${icon('history',21)}同じ作業を、${row.date===t?'もう一度':'今日も'}記録する</button>`:''}
    </div>
    <div class="sheet-foot">${fresh?`<button type="button" class="outline" id="record-more">${icon('plus',19)}${done?'続けて記録':'続けて追加'}</button>`:''}<button type="button" class="primary" data-action="close">閉じる</button></div></form>`,fresh?'fresh':'');
  const form=$('#record'), f=form.elements;
  // 予定や一緒にした作業を変えたときは、そこだけ描き直す。書きかけの数量やメモは、そのまま残る。
  const draw=()=>{
    const parts=()=>[...form.querySelectorAll('button,input')], r=now(), at=parts().indexOf(document.activeElement);
    if(!r)return;
    $('#record-name').innerHTML=`${cropLabel(r.crop)}の${workLabels(mates(r))}`;
    $('#record-set').innerHTML=setPart(r,view);
    if(!done){
      $('#record-memo').innerHTML=memoPart(mates(r));
      $('#record-run').innerHTML=runPart(r,fresh);$('#record-time').innerHTML=timePart(r);
      const texts=lineTexts(r), none={run:'この日だけ',set:'なし',note:'なし'};
      for(const b of form.querySelectorAll('[data-line]')){
        const key=b.dataset.line, text=texts[key], open=key===view.line&&text!==null, value=b.querySelector('b');
        b.hidden=text===null;b.setAttribute('aria-expanded',open);b.nextElementSibling.hidden=!open;
        value.textContent=text||none[key];value.className=text?'':'none';
      }
    }
    if(ahead)$('#record-next').innerHTML=nextPart(r,view);
    if(at>=0&&!form.contains(document.activeElement))parts()[at]?.focus({preventScroll:true});
    readyDrums(form,n=>pickTime({at:n}));
  };
  const label=()=>photoLabel(now()||row);
  openRecord={id,form,off,undo,dirty:false,timer:0,seen:snapshot,stock:stockLinked(row)?row.stock:null};
  // 閉じたあとに届く「入力が変わった」は、もう保存してあるので受けない。
  const touched=()=>{if(openRecord?.form!==form)return;openRecord.dirty=true;clearTimeout(openRecord.timer);openRecord.timer=setTimeout(()=>{if(openRecord?.form!==form)return;saveRecord(false);if(what)mark(true)},500)};
  const typed=['qty','note','supply','rate','used'];
  form.addEventListener('input',e=>{
    if(typed.includes(e.target.name))touched();
    const n=e.target.name==='goods-count'?readLeft(e.target.value):null;
    if(n!==null){setUse(stockedOf(now()?.supply),n);touched()}
  });
  // 使った肥料と数。書く欄にも同じ物を入れておき、保存は1か所でする。
  const setUse=(g,n)=>{if(g){if(n)counts.set(g.id,n);f.supply.value=g.name;f.rate.value='';f.used.value=n?n+g.unit:''}};
  const putSupply=(s={name:'',rate:'',amount:''})=>{f.supply.value=s.name;f.rate.value=s.rate;f.used.value=s.amount;touched();saveRecord(true);mark()};
  const pickTime=change=>{const r=now();if(r&&!photosWaiting(form)&&setTime(r,change,undo)){render();draw()}};
  draw();
  const setDays=n=>{
    const r=now(), first=done?restOf(r)[0]:r;
    if(!first||photosWaiting(form))return;
    if(n){if(setRun(first,n,undo)){render();draw()}return}
    const days=runOf(r).length, gone=new Map();
    if(!setRun(r,0,gone))return;
    openRecord=null;dialog.close();render();
    notice(`予定を${days}日分消しました`,'元に戻す',()=>{if(mode===startedIn&&putBack(gone)){render();notice('元に戻しました')}});
  };
  form.addEventListener('change',e=>{
    const {name,value}=e.target;
    if(name==='run-end'){const r=now(), first=done?restOf(r)[0]:r;if(first&&value)setDays(runLength(dueDay(first),value));return}
    if(name==='run-days')return setDays(+value);
    if(name==='plan-long')return pickTime({len:+value});
    if(name==='goods-count'){
      saveRecord(true);mark();
      if(readLeft(value)===null)notice('使った数は、0から999999までの数字で入れてください。');
      return;
    }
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
  // typing＝まだ書いている途中。残りの表示だけ直し、欄の数は書き替えない。
  const mark=typing=>{
    const s=now()?.supply;
    form.querySelectorAll('[data-supply-pick]').forEach((b,i)=>b.setAttribute('aria-pressed',!!s&&supplyText(s)===supplyText(supplies[i])));
    if(stocked.length){
      const g=stockedOf(s), count=f['goods-count'];
      for(const b of form.querySelectorAll('[data-goods-use]')){
        const x=goodsOf(b.dataset.goodsUse);
        b.setAttribute('aria-pressed',x===g);b.querySelector('span').textContent='残り'+goodsText(x,Math.max(0,leftWithout(x,id)));
      }
      $('#supply-own').hidden=!view.own;$('#supply-other').hidden=view.own;$('#supply-goods').hidden=view.own||!g;
      if(g){if(!typing)count.value=useCount(s.amount,g)||'';$('#supply-goods b').textContent=g.unit}
      $('#supply-left').innerHTML=g?useText(g,now()):'';
    }
    $('#supply-note').textContent=s?usedText(row.crop,row.work,s.name,row.date,id):'';
  };
  if(what)mark();
  form.addEventListener('click',e=>{
    if(e.target.name==='run-end'){try{e.target.showPicker()}catch{}return}
    const d=e.target.closest('button')?.dataset;
    if(!d||!now())return;
    if(d.line){
      view.line=view.line===d.line?'':d.line;
      draw();
      if(!view.line)return;
      $('#line-'+view.line).scrollIntoView({block:'nearest'});
      if(view.line==='note')f.note.focus();
      return;
    }
    if(d.run!==undefined)return setDays(+d.run);
    if(d.start!==undefined)return pickTime({at:+d.start});
    if('withMore' in d){view.more=true;return draw()}
    if(d.next||d.with){
      if(d.next)changeNext(now(),d.next,view,undo);else toggleMate(now(),d.with,view,undo);
      render();return draw();
    }
    if(d.mate){const r=entries.find(x=>x.id===d.mate);if(r&&!photosWaiting(form))recordSheet(r,{fresh,undo,from,off});return}
    if(d?.same){
      f.qty.value=amounts[d.same].qty;f.unit.value=amounts[d.same].unit;
      touched();saveRecord(true);
    }
    if(d?.supplyPick){
      const s=supplies[d.supplyPick], old=now()?.supply, off=old&&supplyText(old)===supplyText(s);
      view.own=!stocked.length||!off;
      putSupply(off?undefined:s);
    }
    // 資材に入れてある肥料。はじめの数は、前に同じ作業で使った数。
    if(d.goodsUse){
      const g=goodsOf(d.goodsUse), s=now().supply, off=!view.own&&stockedOf(s)===g;
      const n=counts.get(g.id)||useCount(usedBefore(row.crop,row.work,g.name,id)[0]?.supply.amount||'',g)||1;
      view.own=false;
      putSupply(off?undefined:{name:g.name,rate:'',amount:n+g.unit});
    }
    if(d.goodsStep){
      const g=stockedOf(now().supply), n=Math.min(999999,Math.max(0,tenth((readLeft(f['goods-count'].value)||0)+ +d.goodsStep)));
      if(!g)return;
      setUse(g,n);touched();saveRecord(true);mark();
    }
  });
  const go=(button,fn)=>{const b=$(button);if(b)b.onclick=()=>{if(!photosWaiting(form)&&now())fn(now())}};
  go('#supply-other',()=>{view.own=true;putSupply();f.supply.focus()});
  go('#record-edit',r=>r.stock?fridgeForm(r.work,r):compose({row:r}));
  go('#record-medic',r=>openMedic({crop:r.crop,field:r.field,date:r.date,fill:s=>{
    if(!form.isConnected)return;
    putSupply(s);
  }}));
  go('#record-done',finishPlan);
  go('#record-tomorrow',r=>movePlan(r,addDays(t,1),'明日の予定にしました'));
  go('#record-today',r=>movePlan(r,t,'今日の予定にしました'));
  go('#record-more',()=>{
    if(now().stock)return fridgeSheet();
    const place=from?.place&&places.find(p=>p.name===from.place);
    if(place)quickAgain(place,from);
    else quickSheet(from||{done:row.done,date:row.date,crop:row.crop,field:row.field});
  });
  // 押しまちがいを、あとから予定に戻す。
  go('#record-back',r=>{
    const list=mates(r);
    if(!save(entries.map(x=>list.includes(x)?{...x,done:false,date:justDone.get(x.id)||x.date,updated:Date.now()}:x)))return;
    list.forEach(x=>justDone.delete(x.id));
    dialog.close();render();notice('予定に戻しました');
  });
  go('#record-again',r=>{
    if(r.stock)return r.stock.dir==='check'?fridgeCheck():fridgeForm(r.work);
    const list=mates(r), set=list.length>1?identifier():'', undo=new Map();
    let next=entries, first=null;
    for(const {photos,set:_,stored,at,len,slot,ended,...m} of list){
      const again={...m,id:identifier(),date:t,qty:'',note:'',updated:Date.now(),...(set?{set}:{})}, plan=planFor(again)||null, made=closing(plan,again);
      next=plan?next.map(x=>x.id===plan.id?made:x):[...next,made];
      undo.set(made.id,plan);
      if(m.id===id)first=made;
    }
    if(!save(next))return;
    [...undo.values()].forEach(finished);render();recordSheet(entries.find(x=>x.id===first.id),{fresh:true,undo});
  });
  go('#record-undo',r=>{
    // ここで足した物・消した物も、まとめて元に戻す。
    const redo=new Map([...undo.keys()].map(k=>[k,entries.find(x=>x.id===k)||null]));
    if(!putBack(undo))return;
    undo.forEach((_,k)=>justDone.delete(k));
    openRecord=null;dialog.close();render();
    notice(done&&before?'予定に戻しました':'取り消しました','やっぱり残す',()=>{
      if(mode!==startedIn||!cropKeys.includes(r.crop)||!putBack(redo))return;
      render();notice(done?'記録に戻しました':'予定を戻しました');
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
  const change={note:f.note.value.trim(),...(f.qty&&qty!==null?{qty,unit:f.unit.value}:{}),...(s&&!nameless?{supply:s.name?linkGoods(row.work,s,row.supply):undefined}:{}),
    // 単位まで変えたとき（3コンテナ → 12箱）は、冷蔵庫から出した数は元のまま。
    ...(o.stock&&qty?{stock:{...o.stock,...(f.unit.value===o.stock.unit?{qty}:{})}}:{})};
  if(Object.entries(change).some(([k,v])=>JSON.stringify(row[k])!==JSON.stringify(v))&&!patchEntry(o.id,change))return false;
  o.problem=qty===null?'数量は保存していません':nameless?`${supplyWorks[row.work]}の名前が無いので、倍率と量は保存していません`:'';
  if(o.problem){if(loud)notice(qty===null?qtyHelp:`${supplyWorks[row.work]}の名前も入れてください。`);return false}
  o.dirty=false;
  if((o.stock||keepsHarvest(row))&&o.form.isConnected)$('#record-stock').innerHTML=fridgeLine(entries.find(r=>r.id===o.id));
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
  // 前から入っていた物を外したときは、閉じたあとでも戻せるようにする。
  const gone=[...o.off.values()].flat().filter(r=>o.undo.get(r.id)&&!entries.some(x=>x.id===r.id));
  if(ok&&gone.length)notice(`「${[...new Set(gone.map(r=>r.work))].join('・')}」${gone[0].done?'の記録':'の予定'}を消しました`,'元に戻す',()=>{
    if(mode===startedIn&&!gone.some(r=>!cropKeys.includes(r.crop)||entries.some(x=>x.id===r.id))&&save([...entries,...gone])){render();notice('元に戻しました')}
  });
  if(!ok&&entries.some(r=>r.id===o.id))notice(o.problem||'保存できていない物があります','入れ直す',()=>{const row=entries.find(r=>r.id===o.id);if(row&&mode===startedIn){recordSheet(row);$('#record-qty,#record [name=supply]')?.focus()}});
}
