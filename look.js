'use strict';

// 畑の中に立って見回す3D。景色は walk.js（元は walk/walk.mjs）が、この端末の地図から組み立てる。外からは何も読み込まない。
// walk.js は大きいので、初めて開いたときに読む。
const walker=document.querySelector('#walk');
let walking=null, walkReady=null;
// いまはキウイの畑だけ。
const walkable=p=>p?.kind==='field'&&!p.house&&!!p.shape&&placeFixed(p)==='kiwi';
function loadWalk() {
  return walkReady??=new Promise((ok,no)=>{
    const s=document.createElement('script'), code=document.querySelector('#walk-code'), done=()=>window.HatakeWalk?ok(window.HatakeWalk):no(Error('walk.js'));
    if(code)s.textContent=code.textContent;
    else Object.assign(s,{src:'walk.js',onload:done,onerror:()=>{s.remove();no(Error('walk.js'))}});
    document.head.append(s);
    if(code)done();
  }).catch(e=>{walkReady=null;throw e});
}
// 記録から決まる見た目。剪定したか・枝が落ちているか・とり入れたか。
function walkState(p,crop='kiwi') {
  const rows=logs().filter(r=>r.crop===crop&&inPlace(r,p)&&r.date<=today()), last=(days,...works)=>rows.find(r=>works.includes(r.work)&&daysFrom(r.date,today())<=days);
  const cut=last(120,'剪定'), clean=last(120,'枝の片づけ');
  // 様子のメモ。雑草・乾き・水たまり・病気は、景色にも出す。
  const seen=signsOf(p), on=k=>seen.some(s=>s.kind===k);
  return {pruned:!!cut,cuttings:!!cut&&!(clean&&clean.date>=cut.date)&&daysFrom(cut.date,today())<=45,reaped:!!last(45,'収穫'),weedy:on('weed'),dry:on('dry'),wet:on('wet'),sick:on('sick')};
}
// 地図の緯度と経度を、畑のまん中からの距離（東・北、m）に直す。
function walkPlan(p) {
  const [lat,lon]=middle(p.shape), k=111320*Math.cos(lat*Math.PI/180), m=q=>[(q[1]-lon)*k,(q[0]-lat)*110540], ring=q=>q.map(m);
  const near=places.filter(q=>q!==p&&Math.hypot(...m(q.at))<230), month=+today().slice(5,7), green=month>3&&month<11;
  const soil={rice:green?['#b9cf8d',1]:['#d0bf98',.25],rest:['#c0bf94',.8],kiwi:['#c4bd9c',.5]};
  const house=q=>q.house||q.kind==='home', block=([x,y])=>[[x-7,y-4.5],[x+7,y-4.5],[x+7,y+4.5],[x-7,y+4.5]];
  return {m,back:([x,y])=>[lat+y/110540,lon+x/k],field:{name:p.name,ring:ring(p.shape)},
    next:near.filter(walkable).map(q=>({place:q,name:q.name,ring:ring(q.shape)})),
    kiwis:near.filter(q=>q.shape&&!house(q)&&placeFixed(q)==='kiwi').map(q=>ring(q.shape)),
    fields:[...placesAround.map(ring).filter(r=>r.some(q=>Math.hypot(...q)<230)).map(r=>({ring:r,color:'#cfc1a2',grass:.35})),
      ...near.filter(q=>q.shape&&!house(q)&&placeFixed(q)!=='kiwi').map(q=>{const [color,grass]=soil[q.use==='rest'?'rest':placeFixed(q)]||['#cdb99c',.15];return {ring:ring(q.shape),color,grass}})],
    houses:near.filter(house).map(q=>({ring:q.shape?ring(q.shape):block(m(q.at)),type:q.house?'house':/(小屋|倉庫|納屋|作業場)$/.test(q.name)?'shed':'home'}))};
}
function openWalk(p,from=null) {
  walking?.view?.close();
  const run=walking={place:p}, {steps}=growViews.kiwi, now=Math.max(0,growStep('kiwi',fieldState('kiwi',p.name,today()),today(),p.name));
  Object.assign(run,{now,stage:now});
  walker.innerHTML=`<canvas aria-label="${esc(p.name)}の中の3Dの景色。矢印キーでも動けます" tabindex="0" autofocus></canvas>
    <div class="walk-top"><p id="walk-label">${esc(p.name)}<small></small></p><button type="button" class="icon-btn" data-walk-close aria-label="畑の景色を閉じる">${icon('close',26)}</button></div>
    <div class="walk-map" aria-hidden="true"></div><p class="walk-tags"></p><button type="button" class="walk-memo" data-walk-memo hidden>${icon('pen',22)}メモ</button><div class="walk-next"></div><p class="walk-note" role="status">畑の景色を作っています…</p>
    <div class="walk-steps" role="group" aria-label="季節">${steps.map((s,i)=>`<button type="button" data-walk-stage="${i}">${s.name.replace(/([がを])/,'$1<wbr>')}${i===now?'<em>いま</em>':''}</button>`).join('')}</div>
    <section class="walk-panel" aria-label="様子をメモ" hidden><div class="walk-panel-top"><b>様子をメモ</b><button type="button" class="link" data-walk-memo>閉じる</button></div><div class="signs"></div></section>`;
  if(!walker.open)walker.showModal();
  const note=walker.querySelector('.walk-note'), fail=()=>{if(walking===run){run.view?.close();run.view=null;note.hidden=false;note.textContent='この端末では、3Dの景色を表示できませんでした。'}};
  // 先に「作っています」を描いてから、重い組み立てに入る。
  loadWalk().then(kit=>new Promise(done=>requestAnimationFrame(()=>setTimeout(()=>done(kit))))).then(kit=>{
    if(walking!==run)return;
    const plan=run.plan=walkPlan(p), canvas=walker.querySelector('canvas');
    run.view=kit.open(canvas,{...plan,stage:now,month:+today().slice(5,7),state:walkState(p),foot:walker.querySelector('.walk-steps').offsetHeight+34,still:matchMedia('(prefers-reduced-motion: reduce)').matches,
      ...from?{start:plan.m(from.at),yaw:from.yaw}:{}},{turn:walkTurn,move:walkMoved,lost:fail});
    walker.querySelector('.walk-map').innerHTML=walkMap(plan);
    walker.querySelector('.walk-next').innerHTML=plan.next.map((n,i)=>`<button type="button" data-walk-next="${i}" hidden>${esc(n.name)}へ${icon('right',18)}</button>`).join('');
    note.textContent=walkHint()?'なぞると、見回せます\n矢印を押すと、進みます':'';note.hidden=!note.textContent;
    // メモを付けたら、いまの景色がすぐ変わる。
    bindSigns(walker.querySelector('.signs'),p,{list:false,changed:()=>{
      run.stage=run.now;drawWalk();
      // 押した印を先に見せてから、景色を作り直す。
      requestAnimationFrame(()=>setTimeout(()=>{if(walking===run)run.view?.update(walkState(p))}));
    }});
    drawWalk();walkTurn(run.view.where());
  }).catch(fail);
  drawWalk();
}
const walkHint=()=>{try{return !localStorage.getItem(storageKey+'walked')}catch{return true}};
function drawWalk() {
  const {stage,view,place,now}=walking, {steps}=growViews.kiwi;
  walker.querySelector('.walk-memo').hidden=!view;
  walker.querySelector('.walk-tags').innerHTML=stage===now?signsOf(place).map(s=>`<span>${esc(signText(s))}</span>`).join(''):'';
  walker.querySelector('#walk-label small').textContent=growName(steps[stage]);
  walker.querySelectorAll('[data-walk-stage]').forEach((b,i)=>{b.setAttribute('aria-pressed',i===stage);b.disabled=!view});
}
// いる場所と向きの小さな地図。
function walkMap({field,kiwis,fields,houses}) {
  const xs=field.ring.map(q=>q[0]), ys=field.ring.map(q=>q[1]), pad=9, half=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))/2+pad, cx=(Math.max(...xs)+Math.min(...xs))/2, cy=(Math.max(...ys)+Math.min(...ys))/2;
  const d=r=>`<path d="M${r.map(([x,y])=>`${x.toFixed(1)} ${(-y).toFixed(1)}`).join('L')}Z"/>`, r=half/13;
  return `<svg viewBox="${(cx-half).toFixed(1)} ${(-cy-half).toFixed(1)} ${(half*2).toFixed(1)} ${(half*2).toFixed(1)}"><g class="land">${fields.map(f=>d(f.ring)).join('')}${kiwis.map(d).join('')}</g><g class="built">${houses.map(h=>d(h.ring)).join('')}</g><g class="own">${d(field.ring)}</g>
    <g class="me"><path class="cone" d="M0 0L${(-r*2.6).toFixed(2)} ${(-r*4.4).toFixed(2)}A${(r*5.1).toFixed(2)} ${(r*5.1).toFixed(2)} 0 0 1 ${(r*2.6).toFixed(2)} ${(-r*4.4).toFixed(2)}Z"/><circle r="${r.toFixed(2)}"/></g></svg>`;
}
function walkTurn(at) {
  const run=walking;
  if(!run?.view)return;
  walker.querySelector('.me')?.setAttribute('transform',`translate(${at.x.toFixed(2)} ${(-at.y).toFixed(2)}) rotate(${(-at.yaw*180/Math.PI).toFixed(1)})`);
  // となりの畑の名前は、その畑が見える所に出す。
  run.plan.next.forEach((n,i)=>{
    const b=walker.querySelector(`[data-walk-next="${i}"]`);
    if(!b)return;
    const q=n.ring.reduce((s,c)=>[s[0]+c[0]/n.ring.length,s[1]+c[1]/n.ring.length],[0,0]), {x,y,seen}=run.view.point(...q,1.9);
    b.hidden=!seen||at.moving;
    if(seen){const w=b.offsetWidth/2+8;b.style.transform=`translate(-50%,-50%) translate(${Math.min(walker.clientWidth-w,Math.max(w,x)).toFixed(1)}px,${y.toFixed(1)}px)`}
  });
}
// 1度進めたら、使い方の案内はもう出さない。
function walkMoved() {
  if(!walkHint())return;
  walker.querySelector('.walk-note').hidden=true;
  try{localStorage.setItem(storageKey+'walked','1')}catch{}
}
// メモの紙で下半分が隠れる間は、うつむいて地面を見せる。閉じたら元の高さに戻す。
function walkMemo() {
  const panel=walker.querySelector('.walk-panel'), {view}=walking, {yaw,pitch}=view.where();
  panel.hidden=!panel.hidden;
  if(!panel.hidden){walking.pitch=pitch;view.look(yaw,-.5)}
  else if(pitch===-.5)view.look(yaw,walking.pitch);
}
walker.addEventListener('click',e=>{
  const b=e.target.closest('button'), view=walking?.view;
  if(!b)return;
  if(b.dataset.walkClose!==undefined)return walker.close();
  if(!view)return;
  if(b.dataset.walkStage) {
    const run=walking, note=walker.querySelector('.walk-note'), stage=run.stage=+b.dataset.walkStage;
    drawWalk();note.textContent='季節を変えています…';note.hidden=false;
    requestAnimationFrame(()=>setTimeout(()=>{if(walking!==run||run.stage!==stage||!run.view)return;run.view.stage(stage);note.hidden=true}));
  }
  if(b.dataset.walkMemo!==undefined){walkMemo();const panel=walker.querySelector('.walk-panel');(panel.hidden?walker.querySelector('.walk-memo'):panel.querySelector('button')).focus({preventScroll:true})}
  if(b.dataset.walkNext){const {place}=walking.plan.next[+b.dataset.walkNext],at=view.where();openWalk(place,{at:walking.plan.back([at.x,at.y]),yaw:at.yaw})}
});
walker.addEventListener('keydown',e=>{
  const view=walking?.view, turn={ArrowLeft:.35,ArrowRight:-.35}[e.key], go={ArrowUp:0,ArrowDown:Math.PI}[e.key];
  if(!view||turn===undefined&&go===undefined||e.target.closest('button'))return;
  e.preventDefault();
  if(turn)view.turn(turn);else view.step(go);
});
walker.addEventListener('close',()=>{walking?.view?.close();walking=null;walker.innerHTML=''});
