'use strict';

// 畑の中に立って見回す3D。景色は walk.js（元は walk/walk.mjs）が、この端末の地図から組み立てる。外からは何も読み込まない。
// walk.js は大きいので、初めて開いたときに読む。
const walker=document.querySelector('#walk');
let walking=null, walkReady=null;
// 野菜の1年。記録が無いときの、1月〜12月の姿（0〜4＝育つ順・5＝植える前）と、育つ順に見せるときの月（最後は植える前）。
// 植える時期は research/作業の一覧.md の作業の月、育つ早さは growViews の日数に合わせてある。
const vegYear=Object.fromEntries(`negi:444550123344:6,7,8,10,12,5 carrot:445555502344:8,9,9,10,12,7 onion:112345555501:11,1,3,4,5,9 hakusai:445555551344:9,9,9,10,11,8 daikon:445555551344:9,9,10,10,11,8
  potato:550134555555:3,4,4,5,6,2 cabbage:445555551344:9,9,9,10,11,8 lettuce:555555551344:9,9,10,10,11,8 spinach:445555550134:10,10,11,11,12,9 broccoli:445555502344:8,9,9,10,11,7 tomato:555502444555:5,5,5,6,7,4
  nasu:555503444455:5,5,5,6,7,4 cucumber:555502445555:5,5,6,6,7,4 piman:555503444455:5,5,6,6,7,4 satoimo:555011233445:4,5,6,8,10,3
  corn:555012345555:4,5,6,6,7,3 edamame:555012345555:5,5,6,6,7,4 soramame:112344555501:11,1,3,4,5,10 peanut:555501233455:5,6,7,8,10,4 ingen:555503403455:5,5,6,6,6,4 endo:112344555501:11,1,3,4,5,10
  kabocha:555502345555:5,5,6,6,7,4 suika:555502345555:5,5,6,7,8,4 zucchini:555514445555:5,5,5,6,6,4 goya:555501244555:5,6,7,8,8,4 kansho:555501233445:5,6,7,8,10,4 shoga:555001233455:4,6,7,8,10,3
  gobo:445012333344:4,5,6,8,11,3 kabu:555134550244:9,10,10,10,11,8 ninniku:222344555012:10,11,1,4,5,9 okra:555502344455:5,5,6,7,8,4 ichigo:112344555001:10,1,3,4,5,9 komatsuna:550145550344:9,9,10,10,10,8
  shungiku:555034550344:9,9,10,10,10,8 nira:333444444433:6,7,9,1,4,5`.split(/\s+/).map(s=>s.split(':')).map(([k,year,months])=>[k,{year:[...year].map(Number),months:months.split(',').map(Number)}]));
// 家庭菜園は、いろいろな野菜が並ぶので、季節で選ぶ。
// 庭の木は植え替えないので、生育の絵の月をそのまま使う。植える前の姿は無い。
for(const k of treeCrops){const {steps}=growViews[k];vegYear[k]={year:Array.from({length:12},(_,m)=>treeMonth(steps,m+1)),months:steps.map(s=>s.from)}}
const gardenYear=[['春',4],['初夏',6],['夏',8],['秋',10],['冬',1]], gardenNow=month=>[4,4,0,0,1,1,2,2,3,3,3,4][month-1];
// 中を見られる作物。決めた作物、家庭菜園、どちらも無ければ最後に記録した作物。ハウスは野菜だけ。
function walkCrop(p) {
  const crop=p.use==='garden'?'garden':p.use?'':placeCrop(p);
  return crop==='garden'||Object.hasOwn(vegYear,crop)||!p.house&&['kiwi','rice'].includes(crop)?crop:'';
}
const walkable=p=>p?.kind==='field'&&!!p.shape&&!!walkCrop(p);
const walkLand=p=>p.house?'ハウス':walkCrop(p)==='rice'?'田んぼ':'畑';
// 1年の見た目。田んぼと野菜は、次に植えるまでの間も長いので、1つ足す。
const walkSteps=crop=>crop==='garden'?gardenYear.map(([name])=>({name})):crop==='kiwi'||crops[crop].tree?growViews[crop].steps:[...growViews[crop].steps,crop==='rice'?{name:'刈ったあと',bare:true,tilled:'田起こしのあと'}:{name:'植える前',bare:true,tilled:'耕したあと'}];
const walkName=(step,state)=>!step.bare?growName(step):state?.flooded?'代かきのあと':state?.ready?state.mulch?'マルチを張ったあと':'うねを立てたあと':state?.tilled?step.tilled:step.name;
// いまの季節。記録が無ければ、このあたりの米作りの時期で決める。
function walkNow(p,crop=walkCrop(p)) {
  const t=today(), month=+t.slice(5,7);
  if(crop==='garden')return gardenNow(month);
  const state=fieldState(crop,p.name,t), n=growStep(crop,state,t,p.name);
  if(crop==='kiwi'||crops[crop].tree)return Math.max(0,n);
  if(state?.marked>=0)return n>=0?n:5;
  if(crop!=='rice') {
    if(n>=0)return n;
    // 準備だけ書いて、植えたことを書き忘れているときは、月で決める。
    const usual=vegYear[crop].year[month-1], missed=usual<5&&state?.rested===Infinity&&daysFrom(state.cycle[0]?.date||t,t)>45&&!state.cycle.some(r=>workStage(crop,r.work)==='end');
    return state?.stage==='prep'&&!missed?5:usual;
  }
  const stale=state?.stage==='prep'&&month>5&&month<10&&daysFrom(state.cycle[0]?.date||t,t)>45;
  if(state&&!stale&&['prep','reap'].includes(state.stage))return 5;
  return n>=0?n:month===5?0:month===6||month===7?1:month===8?2:month===9?+t.slice(8)<16?3:4:5;
}
// 畑に並べる野菜。家庭菜園は、この1年に記録したか、生育を選んだ野菜（無ければ、使う作物に選んだ家庭菜園の野菜）を、植わっている物から5つまで。
function walkParts(p,crop=walkCrop(p)) {
  let list=[crop];
  if(crop==='garden') {
    list=[...new Set(logs().filter(r=>inPlace(r,p)&&r.date<=today()&&daysFrom(r.date,today())<=365&&Object.hasOwn(vegYear,r.crop)).map(r=>r.crop))];
    // 木は、庭や鉢にあることも多いので、ここで記録したときだけ並べる。
    if(!list.length)list=activeCrops.filter(k=>isGarden(k)&&!crops[k].tree&&Object.hasOwn(vegYear,k));
    list=[...new Set([...list,...Object.keys(vegYear).filter(k=>isGarden(k)&&seenGrowth(k,p.name,today()))])];
    // 配置した木は、その場所に立てるので、うねの区画には並べない。
    if(placeTrees(p).length)list=list.filter(k=>!crops[k].tree);
    if(!list.length)list=['hakusai','daikon','potato'];
  }
  return list.map(k=>({crop:k,now:walkNow(p,k),state:vegState(p,k),year:vegYear[k].year,steps:gardenYear.map(([,m])=>vegYear[k].year[m-1])})).sort((a,b)=>(a.now===5)-(b.now===5)).slice(0,5);
}
function loadWalk() {
  return walkReady??=new Promise((ok,no)=>{
    const s=document.createElement('script'), code=document.querySelector('#walk-code'), done=()=>window.HatakeWalk?ok(window.HatakeWalk):no(Error('walk.js'));
    if(code)s.textContent=code.textContent;
    else Object.assign(s,{src:'walk.js',onload:done,onerror:()=>{s.remove();no(Error('walk.js'))}});
    document.head.append(s);
    if(code)done();
  }).catch(e=>{walkReady=null;throw e});
}
// 野菜の記録から決まる見た目：耕した土・うね・マルチ・とったあと。
function vegState(p,crop) {
  const rows=logs().filter(r=>r.crop===crop&&inPlace(r,p)&&r.date<=today()), date=(...works)=>rows.find(r=>works.includes(r.work)&&daysFrom(r.date,today())<=crops[crop].grow.last+60)?.date||'';
  const state=fieldState(crop,p.name,today()), did=(...works)=>state?.stage==='prep'&&state.cycle.some(r=>works.includes(r.work)), sheet=date('マルチ張り');
  return {ready:did('うね立て','マルチ張り','溝切り'),tilled:did('耕うん','土づくり','元肥'),mulch:!!sheet&&sheet>date('マルチはぎ')&&sheet>=date('片づけ'),reaped:state?.stage==='reap'&&state.rested<=(crops[crop].tree?90:45),...(crops[crop].tree&&placeTrees(p).length?{placed:true}:{})};
}
// 様子のメモから決まる見た目。
function walkSigns(p) {const seen=signsOf(p), on=k=>seen.some(s=>s.kind===k);return {weedy:on('weed'),dry:on('dry'),wet:on('wet'),sick:on('sick')}}
// 記録から決まる見た目。キウイは剪定・落ちた枝・とり入れ、田んぼは水・耕した土・刈ったばかりのわら。
function walkState(p,crop=walkCrop(p)) {
  const rows=logs().filter(r=>r.crop===crop&&inPlace(r,p)&&r.date<=today()), last=(days,...works)=>rows.find(r=>works.includes(r.work)&&daysFrom(r.date,today())<=days);
  // 様子のメモ。雑草・乾き・水たまり・病気は、景色にも出す。
  const signs=walkSigns(p);
  if(crop==='garden')return signs;
  if(Object.hasOwn(vegYear,crop))return {...vegState(p,crop),...signs};
  if(crop==='rice') {
    const date=(days,...works)=>last(days,...works)?.date||'', cut=date(300,'稲刈り'), plant=date(200,'田植え'), after=[cut,plant].sort().at(-1), till=date(240,'田起こし','土づくり','秋起こし'), mud=date(60,'代かき');
    return {reaped:!!last(60,'稲刈り'),tilled:!!till&&till>=after,flooded:!!mud&&mud>=after&&mud>=till,drained:!!last(10,'中干し')||date(60,'落水')>after,...signs};
  }
  const cut=last(120,'剪定'), clean=last(120,'枝の片づけ');
  return {pruned:!!cut,cuttings:!!cut&&!(clean&&clean.date>=cut.date)&&daysFrom(cut.date,today())<=45,reaped:!!last(45,'収穫'),...signs};
}
// 形の決まっていない家は、よくある大きさの箱にする。
const walkBlock=([x,y])=>[[x-7,y-4.5],[x+7,y-4.5],[x+7,y+4.5],[x-7,y+4.5]], walkBuilding=q=>q.house?'house':/(小屋|倉庫|納屋|作業場)$/.test(q.name)?'shed':'home';
// 地図の緯度と経度を、畑のまん中からの距離（東・北、m）に直す。
// 建物の見た目と置き物を、3Dの長さ（m）に直す。
const walkLook=(l,ring)=>l?{look:{...l,...(l.parts?{parts:l.parts.map(ring)}:{})}}:{};
const walkThings=(m,near)=>placesThings.map(t=>({...t,...(t.at?{at:m(t.at)}:{}),...(t.line?{line:t.line.map(m)}:{}),...(t.ring?{ring:t.ring.map(m)}:{})})).filter(t=>near(t.at?[t.at]:t.line||t.ring));
function walkPlan(p) {
  const [lat,lon]=middle(p.shape), k=111320*Math.cos(lat*Math.PI/180), m=q=>[(q[1]-lon)*k,(q[0]-lat)*110540], ring=q=>q.map(m);
  const near=places.filter(q=>q!==p&&Math.hypot(...m(q.at))<230), crop=walkCrop(p), own=ring(p.shape), month=+today().slice(5,7), green=month>3&&month<11;
  const soil={rice:green?['#b9cf8d',1]:['#d0bf98',.25],rest:['#c0bf94',.8],kiwi:['#c4bd9c',.5]};
  const house=q=>q.house||q.kind==='home';
  // 田んぼからは、となりの田んぼも稲まで描く。
  const drawn=q=>placeFixed(q)==='kiwi'||crop==='rice'&&placeFixed(q)==='rice';
  // すぐそばの野菜の畑は、うねと株まで描く。
  const veg=q=>walkCrop(q)==='garden'||Object.hasOwn(vegYear,walkCrop(q)), gap=r=>Math.min(...r.flatMap(a=>own.map(b=>Math.hypot(a[0]-b[0],a[1]-b[1]))));
  return {crop,m,back:([x,y])=>[lat+y/110540,lon+x/k],field:{name:p.name,ring:own,house:!!p.house,look:p.look,trees:treesIn3d(p,m),vines:vinesIn3d(p,m)},soil:placesSoil,things:walkThings(m,r=>r.some(q=>Math.hypot(...q)<90)),
    ...crop==='garden'?{parts:walkParts(p),months:gardenYear.map(([,month])=>month)}:Object.hasOwn(vegYear,crop)?{months:vegYear[crop].months}:{},
    vegs:near.filter(q=>q.shape&&!house(q)&&veg(q)).map(q=>({q,ring:ring(q.shape)})).filter(f=>gap(f.ring)<40).sort((a,b)=>gap(a.ring)-gap(b.ring)).slice(0,3).map(f=>({ring:f.ring,parts:walkParts(f.q),trees:treesIn3d(f.q,m)})),
    next:near.filter(walkable).map(q=>({place:q,name:q.name,ring:ring(q.shape)})),
    kiwis:near.filter(q=>q.shape&&!house(q)&&placeFixed(q)==='kiwi').map(q=>ring(q.shape)),
    kiwiLooks:near.filter(q=>q.shape&&!house(q)&&placeFixed(q)==='kiwi').map(q=>q.look),
    rices:crop==='rice'?near.filter(q=>q.shape&&!house(q)&&placeFixed(q)==='rice').map(q=>ring(q.shape)):[],
    fields:[...placesAround.map(ring).filter(r=>r.some(q=>Math.hypot(...q)<230)).map(r=>({ring:r,color:'#cfc1a2',grass:.35,around:true})),
      ...near.filter(q=>q.shape&&!house(q)&&!drawn(q)).map(q=>{const [color,grass]=soil[q.use==='rest'?'rest':placeFixed(q)]||['#cdb99c',.15];return {ring:ring(q.shape),color,grass}})],
    houses:[...near.filter(house).map(q=>({ring:q.shape?ring(q.shape):walkBlock(m(q.at)),type:walkBuilding(q),...walkLook(q.look,ring)})),
      ...placesBuilt.filter(b=>b.look).map(b=>({ring:ring(b.shape),type:b.type,...walkLook(b.look,ring)})).filter(b=>b.ring.some(q=>Math.hypot(...q)<230))]};
}
// 下に置く、いまを記録する2つのボタン。3Dを出せない端末でも使える。
const walkDo=()=>`<div class="walk-do"><button type="button" data-walk-memo hidden>${icon('pen',24)}<span>様子を<wbr>メモ</span></button><button type="button" data-walk-log hidden>${icon('check',24)}<span>作業を<wbr>記録</span></button></div>`;
const walkDoing=on=>walker.querySelectorAll('.walk-do button').forEach(b=>{b.hidden=!on});
// 3Dの天気。空と地面は3Dが作り、降っている雨と雪は、その上に重ねた動く絵で見せる。
const walkFall='<div class="walk-fall" aria-hidden="true"></div>';
// 画面の左に置く、歩くためのスティック。●を押したまま、行きたい向きへ倒す。
const walkStick='<div class="walk-stick" aria-hidden="true" hidden><i></i></div>';
let stick=null;
function stickTo(x,y) {
  const knob=walker.querySelector('.walk-stick i'), l=Math.hypot(x,y), full=Math.min(1,l), go=full<.16?0:(full-.16)/.84;
  if(knob)knob.style.transform=l?`translate(${(x/l*full*38).toFixed(1)}px,${(y/l*full*38).toFixed(1)}px)`:'';
  walker.querySelector('.walk-stick')?.classList.toggle('on',!!stick);
  walking?.view?.stick(l?x/l*go:0,l?-y/l*go:0);
}
function stickMove(e) {
  if(stick?.id!==e.pointerId)return;
  const b=stick.pad.getBoundingClientRect();
  stickTo((e.clientX-b.left-b.width/2)/46,(e.clientY-b.top-b.height/2)/46);
}
function stickOff(e) {
  if(!stick||e&&e.pointerId!==stick.id)return;
  stick=null;stickTo(0,0);
}
walker.addEventListener('pointerdown',e=>{
  const pad=e.target.closest?.('.walk-stick');
  if(!pad||stick||!walking?.view)return;
  e.preventDefault();stick={id:e.pointerId,pad};pad.setPointerCapture(e.pointerId);stickMove(e);
});
walker.addEventListener('pointermove',stickMove);
for(const kind of ['pointerup','pointercancel','lostpointercapture'])walker.addEventListener(kind,stickOff);
// 紙や地図が上に出たら、歩くのをやめる。
// 畑の紙から入ったときは、その紙が3Dの下に開いたまま残る。上に出た紙だけを見る。
const covered=()=>{const top=dialog.open&&document.elementFromPoint(innerWidth/2,innerHeight/2);return !!top&&!walker.contains(top)};
const stickCheck=()=>{if(walking.view.busy()&&(covered()||walker.querySelector('.walk-panel:not([hidden]),.walk-atlas:not([hidden])'))){stickOff();walking.view.stick(0,0)}};
function walkRain(at) {
  const box=walker.querySelector('.walk-fall'), sky=walking?.sky;
  if(box)box.className='walk-fall '+(!at.roof&&(sky==='rain'||sky==='snow')?sky:'');
}
function walkWeather() {
  const sky=skyNow();
  if(!walking?.view||walking.sky===sky)return;
  walking.sky=sky;walking.view.weather(sky);walkRain(walking.view.where());
}
function openWalk(p,from=null) {
  walking?.view?.close();
  const now=walkNow(p), run=walking={place:p,rows:entries,step:walkSteps(walkCrop(p))[now]}, land=walkLand(p);
  leaveToast();
  walker.innerHTML=`<canvas aria-label="${esc(p.name)}の中の3Dの景色。矢印キーでも動けます" tabindex="0" autofocus></canvas>${walkFall}
    <div class="walk-top"><p id="walk-label">${esc(p.name)}<small></small></p><button type="button" class="icon-btn" data-walk-close aria-label="${land}の景色を閉じる">${icon('close',26)}</button></div>
    <div class="walk-map" aria-hidden="true"></div><p class="walk-tags"></p><div class="walk-ways"><button type="button" data-walk-out>${icon('back',22)}道へ出る</button></div><div class="walk-next"></div>${walkStick}<p class="walk-note" role="status">${land}の景色を作っています…</p>
    ${walkDo()}
    <section class="walk-panel" aria-label="様子をメモ" hidden><div class="walk-panel-top"><b>様子をメモ</b><button type="button" class="link" data-walk-memo>閉じる</button></div><div class="signs"></div></section>`;
  if(!walker.open)walker.showModal();
  walkDoing(true);bringToast();
  // メモを付けたら、いまの景色がすぐ変わる。押した印を先に見せてから、景色を作り直す。
  bindSigns(walker.querySelector('.signs'),p,{list:false,changed:()=>{
    drawWalk();requestAnimationFrame(()=>setTimeout(()=>{if(walking===run)run.view?.update(walkState(p))}));
  }});
  const note=walker.querySelector('.walk-note'), fail=()=>{if(walking===run){run.view?.close();run.view=null;walker.querySelector('.walk-stick').hidden=true;note.hidden=false;note.textContent='この端末では、3Dの景色を表示できませんでした。'}};
  // 先に「作っています」を描いてから、重い組み立てに入る。
  loadWalk().then(kit=>new Promise(done=>requestAnimationFrame(()=>setTimeout(()=>done(kit))))).then(kit=>{
    if(walking!==run)return;
    const plan=run.plan=walkPlan(p), canvas=walker.querySelector('canvas');
    run.sky=skyNow();
    run.view=kit.open(canvas,{...plan,weather:run.sky,stage:now,month:+today().slice(5,7),state:walkState(p),still:matchMedia('(prefers-reduced-motion: reduce)').matches,
      ...from?{start:plan.m(from.at),yaw:from.yaw}:{}},{turn:walkTurn,move:walkMoved,lost:fail});
    walker.querySelector('.walk-map').innerHTML=walkMap(plan);
    walker.querySelector('.walk-next').innerHTML=plan.next.map((n,i)=>`<button type="button" data-walk-next="${i}" hidden>${esc(n.name)}へ${icon('right',18)}</button>`).join('');
    note.textContent=walkHint()?'●を倒して歩く\nなぞって見回す':'';note.hidden=!note.textContent;walker.querySelector('.walk-stick').hidden=false;
    drawWalk();walkTurn(run.view.where());
  }).catch(fail);
  drawWalk();
}
const walkHint=()=>{try{return localStorage.getItem(storageKey+'walked')!=='2'}catch{return true}};
function drawWalk() {
  if(walking.site)return drawStroll();
  const {place,step}=walking;
  walker.querySelector('.walk-tags').innerHTML=signsOf(place).map(s=>`<span>${esc(signText(s))}</span>`).join('');
  walker.querySelector('#walk-label small').textContent=walkName(step,walkState(place));
  showPlanted(place);
}
// 畑の名前の下に、植えた日を出す。家庭菜園は野菜ごとに違うので、押した紙のほうに出す。
function showPlanted(q) {
  const label=walker.querySelector('#walk-label'), crop=q&&walkable(q)?walkCrop(q):'', text=crop&&crop!=='garden'?plantedText(crop,q.name):'';
  label.querySelector('.walk-planted')?.remove();
  if(text)label.insertAdjacentHTML('beforeend',`<span class="walk-planted">${text}</span>`);
}
// いる場所と向きの小さな地図。
function walkMap({field,kiwis,rices,fields,houses}) {
  const xs=field.ring.map(q=>q[0]), ys=field.ring.map(q=>q[1]), pad=9, half=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))/2+pad, cx=(Math.max(...xs)+Math.min(...xs))/2, cy=(Math.max(...ys)+Math.min(...ys))/2;
  const d=r=>`<path d="M${r.map(([x,y])=>`${x.toFixed(1)} ${(-y).toFixed(1)}`).join('L')}Z"/>`, r=half/13;
  return `<svg viewBox="${(cx-half).toFixed(1)} ${(-cy-half).toFixed(1)} ${(half*2).toFixed(1)} ${(half*2).toFixed(1)}"><g class="land">${fields.map(f=>d(f.ring)).join('')}${[...kiwis,...rices].map(d).join('')}</g><g class="built">${houses.map(h=>d(h.ring)).join('')}</g><g class="own">${d(field.ring)}</g>
    <g class="me"><path class="cone" d="M0 0L${(-r*2.6).toFixed(2)} ${(-r*4.4).toFixed(2)}A${(r*5.1).toFixed(2)} ${(r*5.1).toFixed(2)} 0 0 1 ${(r*2.6).toFixed(2)} ${(-r*4.4).toFixed(2)}Z"/><circle r="${r.toFixed(2)}"/></g></svg>`;
}
function walkTurn(at) {
  const run=walking;
  if(!run?.view)return;
  stickCheck();
  walkRain(at);
  walker.querySelector('.me')?.setAttribute('transform',`translate(${at.x.toFixed(2)} ${(-at.y).toFixed(2)}) rotate(${(-at.yaw*180/Math.PI).toFixed(1)})`);
  // となりの畑の名前は、その畑が見える所に出す。重なる時は、近い畑を残す。ほかのボタンの上にも出さない。
  const taken=['.walk-ways','.walk-map','.walk-stick'].map(q=>walker.querySelector(q)).map(b=>({left:b.offsetLeft+b.offsetWidth/2,y:b.offsetTop+b.offsetHeight/2,w:b.offsetWidth/2+8,h:b.offsetHeight/2})), mid=n=>n.ring.reduce((s,c)=>[s[0]+c[0]/n.ring.length,s[1]+c[1]/n.ring.length],[0,0]);
  run.plan.next.map((n,i)=>({i,q:mid(n)})).sort((a,b)=>Math.hypot(a.q[0]-at.x,a.q[1]-at.y)-Math.hypot(b.q[0]-at.x,b.q[1]-at.y)).forEach(({i,q})=>{
    const b=walker.querySelector(`[data-walk-next="${i}"]`);
    if(!b)return;
    const {x,y,seen}=run.view.point(...q,1.9);
    b.hidden=!seen||at.moving;
    if(b.hidden)return;
    const w=b.offsetWidth/2+8, left=Math.min(walker.clientWidth-w,Math.max(w,x));
    if(taken.some(t=>Math.abs(t.left-left)<t.w+w-8&&Math.abs(t.y-y)<t.h+28)){b.hidden=true;return}
    taken.push({left,y,w,h:24});b.style.transform=`translate(-50%,-50%) translate(${left.toFixed(1)}px,${y.toFixed(1)}px)`;
  });
}
// 1度進めたら、使い方の案内はもう出さない。
function walkMoved() {
  if(!walkHint())return;
  walker.querySelector('.walk-note').hidden=true;
  try{localStorage.setItem(storageKey+'walked','2')}catch{}
}
// メモの紙で下半分が隠れる間は、うつむいて地面を見せる。閉じたら元の高さに戻す。
function walkMemo() {
  const panel=walker.querySelector('.walk-panel'), {view}=walking;
  panel.hidden=!panel.hidden;
  if(!view)return;
  const {yaw,pitch}=view.where();
  if(!panel.hidden){walking.pitch=pitch;view.look(yaw,-.5)}
  else if(pitch===-.5)view.look(yaw,walking.pitch);
}
// 作業を記録する紙を、景色の上に出す。
function walkLog(p,start=null) {
  if(dialog.open)dialog.close();
  if(!activeCrops.length)return manageCrops(crop=>walkLog(p,{...quickStart({place:p}),crop}),p.name);
  sheet(`${esc(p.name)}${isDemo()?'<small>お試し</small>':''}`,'<div class="sheet-body"><div class="quick" id="quick"></div></div>','large');
  bindQuick(start||quickStart({place:p}));
}
// 記録し終わって紙を閉じたら、書いた作業を景色にも出す。
function walkLogged() {
  const run=walking;
  if(dialog.open||!run||run.rows===entries)return;
  if(run.site)return strollRenew();
  if(!walkable(run.place))return openStroll(run.place);
  const at=run.view?.where();
  openWalk(run.place,at?{at:run.plan.back([at.x,at.y]),yaw:at.yaw}:null);
}
// 知らせは、景色を開いている間はその上に出す。景色を作り直すときは、元の場所へ戻しておく。
function leaveToast() {if(walker.contains(toast))document.body.append(toast)}
function bringToast() {if(!toast.hidden)walker.append(toast)}
walker.addEventListener('click',e=>{
  const b=e.target.closest('button'), view=walking?.view;
  if(!b)return;
  if(b.dataset.walkClose!==undefined)return walker.close();
  if(b.dataset.walkOut!==undefined)return openStroll(walking.place);
  const place=walking?.site?strollHere():walking?.place;
  if(b.dataset.walkLog!==undefined&&place)return walkLog(place);
  if(b.dataset.walkMemo!==undefined){walking.site?strollMemo():walkMemo();const panel=walker.querySelector('.walk-panel');(panel.hidden?walker.querySelector('.walk-do [data-walk-memo]'):panel.querySelector('button')).focus({preventScroll:true});return}
  if(!view)return;
  if(b.dataset.walkNext){const {place}=walking.plan.next[+b.dataset.walkNext],at=view.where();openWalk(place,{at:walking.plan.back([at.x,at.y]),yaw:at.yaw})}
});
// 名前のボタンの上からなぞり始めた時は、押したことにせず、見回す。
let held=null;
walker.addEventListener('pointerdown',e=>{held=walking?.view&&e.target.closest('.walk-next button')?{id:e.pointerId,x:e.clientX,y:e.clientY,off:false}:null});
walker.addEventListener('pointermove',e=>{if(held?.id!==e.pointerId||held.off||Math.hypot(e.clientX-held.x,e.clientY-held.y)<10)return;held.off=true;walking?.view?.grab(e)});
for(const kind of ['pointerup','pointercancel'])walker.addEventListener(kind,()=>{const was=held;setTimeout(()=>{if(held===was)held=null},300)});
walker.addEventListener('click',e=>{if(held?.off){held=null;e.preventDefault();e.stopImmediatePropagation()}},true);
walker.addEventListener('keydown',e=>{
  const view=walking?.view, turn={ArrowLeft:.35,ArrowRight:-.35}[e.key], go={ArrowUp:1,ArrowDown:-1}[e.key];
  if(!view||turn===undefined&&go===undefined||e.target.closest('button'))return;
  e.preventDefault();
  if(turn)view.turn(turn);else view.stick(0,go);
});
// 上と下の矢印キーは、押している間だけ歩く。
walker.addEventListener('keyup',e=>{if(!stick&&(e.key==='ArrowUp'||e.key==='ArrowDown'))walking?.view?.stick(0,0)});
window.addEventListener('blur',()=>{stickOff();walking?.view?.stick(0,0)});
// 閉じた知らせは遅れて届く。その間に次の畑を開いていたら、消さない。
walker.addEventListener('close',()=>{if(walker.open)return;walking?.view?.close();walking=null;leaveToast();walker.innerHTML=''});
