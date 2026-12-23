'use strict';

// 敷地の道を散歩する3D。地図にある畑・ハウス・家を1つの景色にまとめ、道にそって歩く。地図で選んだ所へ飛ぶこともできる。
const strollGroup=p=>{const got=[p];for(const a of got)for(const b of places)if(!got.includes(b)&&meters(a,b)<700)got.push(b);return places.filter(q=>got.includes(q))};
const strollable=p=>places.includes(p)&&strollGroup(p).some(q=>q.shape);
const strollName=q=>q.use==='rest'||q.use==='store'||q.use==='nursery'?usesOf(q)[q.use][0]:'';
const strollKnown=set=>{try{if(set)localStorage.setItem(storageKey+'strolled','2');return localStorage.getItem(storageKey+'strolled')==='2'}catch{return true}};
// 形のまん中・点との近さ。形の中なら 0。
const ringMiddle=ring=>[0,1].map(k=>(Math.min(...ring.map(q=>q[k]))+Math.max(...ring.map(q=>q[k])))/2);
function ringGap(ring,x,y) {
  let hit=false,near=Infinity;
  ring.forEach(([ax,ay],i)=>{
    const [bx,by]=ring[(i+1)%ring.length], dx=bx-ax, dy=by-ay, t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));
    if(ay>y!==by>y&&x<dx*(y-ay)/dy+ax)hit=!hit;
    near=Math.min(near,Math.hypot(x-ax-dx*t,y-ay-dy*t));
  });
  return hit?0:near;
}
// 点と、道の線との近さ。
const strollGap=(line,x,y)=>Math.min(...line.slice(1).map(([bx,by],i)=>{const [ax,ay]=line[i],dx=bx-ax,dy=by-ay,t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-dx*t,y-ay-dy*t)}));
// 1枚の畑の見た目。作物と、記録から決まるいまの様子。
function strollPlot(q,ring) {
  const crop=walkCrop(q), base={place:q,ring,house:!!q.house,rest:q.use==='rest',state:walkState(q),look:q.look};
  return crop==='kiwi'||crop==='rice'?{...base,crop,now:walkNow(q,crop)}:crop?{...base,parts:walkParts(q,crop)}:base;
}
// 押した所を見分けるときの、畑の高さ。
const strollHigh=q=>q.kind==='home'||q.house?3:walkCrop(q)==='kiwi'?2.7:.9;
const strollGrown=q=>q.kind==='field'&&!!q.shape&&(!q.house||!!walkCrop(q));
function strollPlan(p) {
  const list=strollGroup(p), mid=k=>(Math.min(...list.map(q=>q.at[k]))+Math.max(...list.map(q=>q.at[k])))/2, lat=mid(0), lon=mid(1), k=111320*Math.cos(lat*Math.PI/180), m=q=>[(q[1]-lon)*k,(q[0]-lat)*110540], ring=r=>r.map(m);
  const reach=Math.max(...list.map(q=>Math.hypot(...m(q.at))))+110, near=r=>r.some(q=>Math.hypot(...q)<reach), far=r=>r.some(q=>Math.hypot(...q)<reach+200);
  const stops=list.map(q=>{const r=q.shape?ring(q.shape):walkBlock(m(q.at));return {place:q,ring:r,mid:ringMiddle(r)}}), grown=s=>strollGrown(s.place);
  const look=l=>walkLook(l,ring);
  return {stops,near,soil:placesSoil,things:walkThings(m,far),
    site:{roads:placesRoads.map(r=>({...r,line:ring(r.line)})).filter(r=>near(r.line)),plots:stops.filter(grown).map(s=>strollPlot(s.place,s.ring)),rings:stops.map(s=>s.ring),picks:stops.map(({place:q,ring})=>({ring,own:q.kind==='field',high:strollHigh(q)}))},
    fields:placesAround.map(ring).filter(near).map(r=>({ring:r,color:'#cfc1a2',grass:.35,around:true})),
    houses:[...stops.filter(s=>!grown(s)&&(s.place.house||s.place.kind==='home')).map(s=>({ring:s.ring,type:walkBuilding(s.place),...look(s.place.look)})),...placesBuilt.map(b=>({ring:ring(b.shape),type:b.type,...look(b.look)})).filter(b=>(b.look?far:near)(b.ring))]};
}

function openStroll(p=places.find(q=>q.kind==='home')||places[0],then=null) {
  if(!p)return;
  walking?.view?.close();
  const month=+today().slice(5,7), now=gardenNow(month), run=walking={site:true,place:p,rows:entries,near:null,picked:null};
  leaveToast();
  walker.innerHTML=`<canvas aria-label="畑のまわりの道の3Dの景色。矢印キーでも歩けます" tabindex="0" autofocus></canvas>
    <div class="walk-top"><p id="walk-label">${esc(p.name)}<small></small></p><button type="button" class="icon-btn" data-walk-close aria-label="散歩をやめる">${icon('close',26)}</button></div>
    <button type="button" class="walk-map" data-stroll-atlas aria-label="地図を開いて、行きたい所を選ぶ" hidden></button><p class="walk-tags"></p>
    <div class="walk-ways"><button type="button" data-stroll-in hidden>${icon('eye',22)}<span></span></button></div>
    <div class="walk-next"></div><button type="button" class="walk-side left" data-stroll-side="1" aria-label="左の道へ進む" hidden>${icon('left',34)}</button><button type="button" class="walk-side right" data-stroll-side="-1" aria-label="右の道へ進む" hidden>${icon('right',34)}</button>
    <p class="walk-note" role="status">景色を作っています…</p>
    ${walkDo()}
    <section class="walk-panel" aria-label="様子をメモ" hidden><div class="walk-panel-top"><b></b><button type="button" class="link" data-walk-memo>閉じる</button></div><div class="walk-crop"></div><div class="signs"></div><button type="button" class="primary walk-panel-log" data-walk-log>${icon('check',24)}作業を記録</button></section>
    <section class="walk-atlas" aria-label="行きたい所を選ぶ" hidden></section>`;
  if(!walker.open)walker.showModal();
  bringToast();
  const note=walker.querySelector('.walk-note'), fail=()=>{if(walking===run){run.view?.close();run.view=null;note.hidden=false;note.textContent='この端末では、3Dの景色を表示できませんでした。';drawStroll()}};
  loadWalk().then(kit=>new Promise(done=>requestAnimationFrame(()=>setTimeout(()=>done(kit))))).then(kit=>{
    if(walking!==run)return;
    const plan=run.plan=strollPlan(p), canvas=walker.querySelector('canvas');
    run.view=kit.open(canvas,{...plan,stage:now,month,visit:{ring:plan.stops.find(s=>s.place===p).ring},foot:walkFoot(!strollKnown()),still:matchMedia('(prefers-reduced-motion: reduce)').matches},
      {turn:strollTurn,lost:fail,pick:strollPick,held:()=>!walker.querySelector('.walk-panel').hidden,move:()=>{if(!strollKnown()){strollKnown(true);note.hidden=true}}});
    const small=walker.querySelector('.walk-map');small.innerHTML=strollMap(plan,run.view.roads)+'<b>地図</b>';small.hidden=false;
    walker.querySelector('.walk-next').innerHTML=plan.stops.map((s,i)=>`<button type="button" data-stroll-to="${i}" hidden>${esc(s.place.name)}</button>`).join('');
    note.textContent=strollKnown()?'':'なぞると、見回せます\n道を押すと、そこまで歩きます\n畑を押すと、記録できます';note.hidden=!note.textContent;
    drawStroll();strollTurn(run.view.where());then?.();
  }).catch(fail);
  drawStroll();
}
// 道・畑・建物の絵。小さい地図と、行き先を選ぶ地図の両方で使う。
function strollInk({stops,fields,houses},roads) {
  const line=r=>r.map(([x,y])=>`${x.toFixed(1)} ${(-y).toFixed(1)}`).join('L'), shape=r=>`M${line(r)}Z`, wide=[...new Set(roads.map(r=>r.wide))];
  return `<path class="land" d="${fields.map(f=>shape(f.ring)).join('')}"/>${wide.map(w=>`<path class="road" stroke-width="${Math.max(w,2.6)}" d="${roads.filter(r=>r.wide===w&&r.kind!=='cross').map(r=>'M'+line(r.line)).join('')}"/>`).join('')}
    <path class="built" d="${houses.map(h=>shape(h.ring)).join('')}"/>${stops.map(({place:q,ring})=>`<path class="own" fill="${q.kind==='home'?'#8f7a63':q.use?usesOf(q)[q.use][1]:cropColor(walkCrop(q)||placeCrop(q))}" d="${shape(ring)}"/>`).join('')}`;
}
const strollMe=r=>`<g class="me"><path class="cone" d="M0 0L${-r*2.6} ${-r*4.4}A${r*5.1} ${r*5.1} 0 0 1 ${r*2.6} ${-r*4.4}Z"/><circle r="${r}"/></g>`;
const strollMap=(plan,roads)=>`<svg viewBox="-46 -46 92 92" aria-hidden="true"><g class="world">${strollInk(plan,roads)}</g>${strollMe(3.8)}</svg>`;
// いま記録できる場所＝押した畑か、すぐそばの畑。3Dを出せないときは、開いた畑。
const strollHere=()=>{const q=walking.view?(walking.picked||walking.near)?.place:walking.place;return q?.kind==='field'?q:null};
function drawStroll() {
  const {view,near,picked}=walking, q=(picked||near)?.place, open=!walker.querySelector('.walk-panel').hidden;
  walkDoing(!!strollHere());
  if(!view)return;
  const crop=q&&walkable(q)?walkCrop(q):'', text=!q?'':!crop||crop==='garden'?strollName(q):walkName(walkSteps(crop)[walkNow(q)],walkState(q));
  walker.querySelector('#walk-label').innerHTML=`${q?esc(q.name):'道'}<small>${esc(text)}</small>`;
  showPlanted(q);
  walker.querySelector('.walk-tags').innerHTML=q?signsOf(q).map(s=>`<span>${esc(signText(s))}</span>`).join(''):'';
  const into=walker.querySelector('[data-stroll-in]');into.hidden=!crop;if(crop)into.querySelector('span').textContent='中に入る';
  if(open&&q){walker.querySelector('.walk-panel-top b').textContent=`${q.name}の様子`;walker.querySelector('.walk-crop').innerHTML=strollCrop(q)}
}
// 建物の向こうに隠れているか。
function strollHidden({plan},at,s) {
  const side=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]), a=[at.x,at.y], b=s.mid;
  return plan.houses.some(({ring})=>ring!==s.ring&&ring.some((p,i)=>{const q=ring[(i+1)%ring.length];return side(a,b,p)*side(a,b,q)<0&&side(p,q,a)*side(p,q,b)<0}));
}
function strollTurn(at) {
  const run=walking;
  if(!run?.view)return;
  for(const world of walker.querySelectorAll('.world'))world.setAttribute('transform',`translate(${(-at.x).toFixed(2)} ${at.y.toFixed(2)})`);
  walker.querySelector('.walk-map .me')?.setAttribute('transform',`rotate(${(-at.yaw*180/Math.PI).toFixed(1)})`);
  ['.left','.right'].forEach((q,i)=>{walker.querySelector('.walk-side'+q).hidden=!at.sides[i]});
  // いちばん近い場所。両側に畑がある道では、向いているほうを選ぶ。
  const angle=s=>{const d=Math.atan2(-(s.mid[0]-at.x),s.mid[1]-at.y)-at.yaw;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))};
  const list=run.plan.stops.map((s,i)=>({s,i,gap:ringGap(s.ring,at.x,at.y)})), side=q=>q.gap+(angle(q.s)>1.2?7:0), near=list.filter(q=>q.gap<16).sort((a,b)=>side(a)-side(b))[0];
  const held=!walker.querySelector('.walk-panel').hidden;
  if(!held&&near?.s!==run.near){run.near=near?.s||null;drawStroll()}
  // 見えている場所の名前。近いものから出し、重なる所には出さない。
  const taken=['.walk-map','.walk-ways','.walk-side.left','.walk-side.right'].map(q=>walker.querySelector(q)).filter(b=>!b.hidden&&b.offsetWidth).map(b=>({x:b.offsetLeft+b.offsetWidth/2,y:b.offsetTop+b.offsetHeight/2,w:b.offsetWidth/2+6,h:b.offsetHeight/2+4}));
  let shown=0;
  for(const {s,i,gap} of list.sort((a,b)=>a.gap-b.gap)) {
    const b=walker.querySelector(`[data-stroll-to="${i}"]`), far=Math.hypot(s.mid[0]-at.x,s.mid[1]-at.y), {x,y,seen}=run.view.point(...s.mid,s.place.kind==='home'?4.6:2.7);
    b.hidden=!seen||at.moving||held||s===run.near||gap>90||shown>4||far<5||strollHidden(run,at,s);
    if(b.hidden)continue;
    const w=b.offsetWidth/2, h=b.offsetHeight/2, left=Math.min(walker.clientWidth-w-6,Math.max(w+6,x)), top=Math.max(y,80);
    if(taken.some(t=>Math.abs(t.x-left)<t.w+w&&Math.abs(t.y-top)<t.h+h)){b.hidden=true;continue}
    taken.push({x:left,y:top,w:w+4,h:h+4});shown++;b.style.transform=`translate(-50%,-50%) translate(${left.toFixed(1)}px,${top.toFixed(1)}px)`;
  }
}

// ---- 行きたい所を地図で選ぶ
function strollAtlas(open) {
  const {plan,view}=walking, box=walker.querySelector('.walk-atlas');
  box.hidden=!open;
  if(!open)return walker.querySelector('.walk-map').focus({preventScroll:true});
  const pts=plan.stops.flatMap(s=>s.ring), at=view.where(), low=k=>Math.min(...pts.map(q=>q[k]),k?at.y:at.x)-9, high=k=>Math.max(...pts.map(q=>q[k]),k?at.y:at.x)+9, [x0,x1,y0,y1]=[low(0),high(0),low(1),high(1)];
  const wide=Math.min(walker.clientWidth,620)-24, unit=Math.max((x1-x0)/wide,(y1-y0)/Math.max(220,walker.clientHeight*.58)), size=16*unit, far=places.filter(q=>!plan.stops.some(s=>s.place===q)&&strollable(q));
  // 名前は、形の中に入るものだけ地図に書く。ハウスは番号だけにする。
  const name=({place:q,ring,mid})=>{const text=q.house?q.name.match(/[0-9０-９]+$/)?.[0]||'':q.name, span=Math.max(...ring.map(p=>p[0]))-Math.min(...ring.map(p=>p[0]));return text&&(q.house||span>[...text].length*size*.52)?`<text x="${mid[0].toFixed(1)}" y="${(-mid[1]+size*(q.house?.3:.35)).toFixed(1)}" font-size="${(q.house?Math.min(size*.85,7.5):size).toFixed(2)}">${esc(text)}</text>`:''};
  const go=q=>`<button type="button" data-stroll-go="${places.indexOf(q)}">${esc(q.name)}</button>`;
  box.innerHTML=`<div class="walk-panel-top"><b>どこへ行きますか</b><button type="button" class="icon-btn" data-stroll-atlas aria-label="地図を閉じる">${icon('close',26)}</button></div>
    <svg viewBox="${x0.toFixed(1)} ${(-y1).toFixed(1)} ${(x1-x0).toFixed(1)} ${(y1-y0).toFixed(1)}" style="height:${Math.round((y1-y0)/unit)}px" role="img" aria-label="敷地の地図">${strollInk(plan,view.roads)}${plan.stops.map(name).join('')}<g transform="translate(${at.x.toFixed(1)} ${(-at.y).toFixed(1)}) rotate(${(-at.yaw*180/Math.PI).toFixed(1)})">${strollMe(4.6*unit)}</g></svg>
    <div class="walk-atlas-list">${plan.stops.map(s=>go(s.place)).join('')}</div>${far.length?`<h3>はなれた所</h3><div class="walk-atlas-list">${far.map(go).join('')}</div>`:''}`;
  box.scrollTop=0;box.querySelector('[data-stroll-atlas]').focus({preventScroll:true});
}
// 選んだ所へ。離れた田んぼは、景色ごと作り直す。
function strollGo(q) {
  const {plan,view}=walking, s=plan.stops.find(s=>s.place===q);
  if(!s)return openStroll(q);
  strollJump({ring:s.ring});
}
function strollJump(to) {
  walker.querySelector('.walk-atlas').hidden=true;
  const canvas=walker.querySelector('canvas');
  canvas.animate?.([{opacity:0},{opacity:1}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?1:420,easing:'ease-out'});
  walking.near=null;walking.view.visit(to);canvas.focus({preventScroll:true});
}
// 3Dの中の畑を押したとき。その畑の様子と作業を記録する紙を出す。紙が出ている間に、ほかの所を押したら閉じる。
function strollPick(hit) {
  const run=walking, open=!walker.querySelector('.walk-panel').hidden, stop=hit&&run.plan.stops[hit.i];
  if(!stop||open&&stop===run.picked)return open?strollMemo():undefined;
  if(open)strollMemo(false);
  strollKnown(true);walker.querySelector('.walk-note').hidden=true;
  run.tapped=performance.now();
  strollMemo(true,stop,hit);
  walker.querySelector('.walk-panel button').focus({preventScroll:true});
}
// 指を離した所に紙が出ても、同じひと押しで紙の中のボタンまで押されないようにする。
walker.addEventListener('click',e=>{if(walking?.tapped&&performance.now()-walking.tapped<350&&e.target.closest('.walk-panel')){e.preventDefault();e.stopImmediatePropagation()}},true);
function strollMemo(show=walker.querySelector('.walk-panel').hidden,stop=walking.near,hit=null) {
  const run=walking, panel=walker.querySelector('.walk-panel'), {view}=run, {yaw,pitch}=view?.where()||{};
  if(!show){
    panel.hidden=true;run.picked=null;view?.mark();
    if(view&&Math.abs(pitch-run.tipped)<.06)view.look(yaw,run.pitch);
    return drawStroll();
  }
  const q=view?stop?.place:run.place;
  if(q?.kind!=='field')return;
  run.picked=view?stop:null;
  strollSigns(q);run.hit=hit;
  panel.hidden=false;panel.scrollTop=0;run.pitch=pitch;drawStroll();
  if(!view)return;
  view.mark(run.plan.stops.indexOf(stop));
  // 紙に隠れない、上のほうに畑が見えるように向く。
  if(hit)run.tipped=view.face(hit,(60+panel.offsetTop)/2/walker.clientHeight);else view.look(yaw,run.tipped=-.5);
}
function strollSigns(q) {
  const run=walking, box=document.createElement('div');box.className='signs';walker.querySelector('.walk-panel .signs').replaceWith(box);
  bindSigns(box,q,{list:false,changed:()=>{
    drawStroll();requestAnimationFrame(()=>setTimeout(()=>{if(walking===run)strollShow(q)}));
  }});
}
// ---- 押した畑の作物（ハウスは使い道）を変える
function strollCrop(q) {
  const crop=q.use?'':placeCrop(q), word=q.house?'使い道':'作物';
  const now=walkable(q)?walkCrop(q):'', garden=now==='garden', step=now&&walkNow(q,now);
  // 植えた日。家庭菜園は、分かっている野菜の分を並べる。
  const known=garden?walkParts(q).map(({crop:k})=>{const [r]=plantedRows(k,q.name);return r?`${cropLabel(k)} ${shortDate(r.date)}`:''}).filter(Boolean).join('　'):now&&plantedText(now,q.name), ask=garden?'植えた日':now&&crops[now].grow.ask;
  return `<div class="walk-cards${now?' two':''}">${strollCropCard(q,crop,word)}${now?`<button type="button" data-stroll-grow>${garden?icon('sprout',32):growPic(now,step)}<b>${garden?'野菜の生育':esc(walkName(walkSteps(now)[step],walkState(q)))}</b><span>生育を<wbr>変える</span></button>`:''}</div>
    ${ask?`<button type="button" class="walk-when${known?'':' none'}" data-stroll-grow="when">${icon('calendar',22)}<b>${known?(garden?'植えた日　':'')+known:`${ask}を入れる`}</b>${known?'<span>直す</span>':icon('right',20)}</button>`:''}`;
}
function strollCropCard(q,crop,word) {
  return `<button type="button" data-stroll-crop>${q.use||crop?`${q.use?useImage(q.use):pic(crop)}<b>${q.use?usesOf(q)[q.use][0]:cropLabel(crop)}</b><span>${word}を<wbr>変える</span>`:`${icon('sprout',32)}<b>${word}を決める</b>${icon('right',22)}`}</button>`;
}
function strollCrops(q) {
  const now=q.use?':'+q.use:placeCrop(q), uses=Object.entries(usesOf(q)).map(([k,[label]])=>[':'+k,useImage(k)+label]), list=cropKeys.filter(k=>!isGarden(k)||k===now).map(k=>[k,pic(k)+cropLabel(k)]);
  const all=[...q.house?[...uses,...list]:[...list,...uses],...q.use||placeFixed(q)?[['','決めない']]:[]];
  sheet(`${esc(q.name)}の${q.house?'使い道':'作物'}`,`<div class="sheet-body"><div class="crop-picks">${all.map(([k,inside])=>`<button type="button" data-usual="${esc(k)}" aria-pressed="${k===now}">${inside}</button>`).join('')}</div></div>`);
  $('.crop-picks').onclick=e=>{
    const picked=e.target.closest('button')?.dataset.usual, was=q.use?':'+q.use:placeFixed(q), rows=entries, old=board, startedIn=mode;
    if(picked===undefined)return;
    dialog.close();
    if(picked===now||picked===was||!strollSettle(q.name,picked))return;
    const use=picked[0]===':'?picked.slice(1):'';
    notice(settledNote(q,q.name,use?'':picked,use),'元に戻す',()=>{
      if(mode!==startedIn||!strollSettle(q.name,was))return;
      // 使う作物に足した分も、まだ何も記録していなければ戻す。
      if(entries===rows&&board!==old&&save(entries,buildBoard(old)))render();
      notice('元に戻しました');
    });
  };
}
// ---- 押した畑の生育と、植えた日
function strollGrow(q) {
  const parts=walkCrop(q)==='garden'?[...new Set([...walkParts(q).map(x=>x.crop),...activeCrops.filter(k=>isGarden(k)&&Object.hasOwn(vegYear,k))])]:[walkCrop(q)];
  let crop=parts[0], made=null;
  sheet(`${esc(q.name)}の生育`,'<div class="sheet-body" id="stroll-grow"></div>');
  const box=$('#stroll-grow'), show=()=>{
    const {grow}=crops[crop], now=walkNow(q,crop), rows=plantedRows(crop,q.name), seen=signs.some(s=>s.kind==='grow'&&!s.closed&&s.crop===crop&&plain(s.field)===plain(q.name));
    const date=(id,value,inside)=>`<label class="chip-date grow-when">${icon('calendar',22)}<span>${inside}</span><input type="date" data-planted="${id}" value="${value}" aria-label="${grow.ask}" min="${addDays(today(),-grow.last)}" max="${today()}"></label>`;
    box.innerHTML=`${parts.length>1?`<div class="chips" role="group" aria-label="野菜">${parts.map(k=>`<button type="button" data-grow-crop="${k}" aria-pressed="${k===crop}">${pic(k)}${cropLabel(k)}</button>`).join('')}</div>`:''}
      ${grow.ask?`<div class="grow-dates">${rows.length?rows.map(r=>date(r.id,r.date,`<b>${md(r.date)}に${grow.start}（${r.date===today()?'今日':`${daysFrom(r.date,today())}日前`}）</b><small>直す</small>`)).join(''):date('','',`<b>${grow.ask}を入れる</b>`)}${made?`<button type="button" class="link" data-grow-drop>取り消す</button>`:''}</div>`:''}
      <div class="grow-picks">${walkSteps(crop).map((s,i)=>`<button type="button" data-grow-pick="${i}" aria-pressed="${i===now}">${growPic(crop,i)}<span>${esc(s.name)}</span></button>`).join('')}</div>
      ${seen?`<button type="button" class="link center" data-grow-auto>自動で決める</button>`:''}`;
  };
  // 選ぶと閉じて、目の前の畑が変わる。
  const settle=(step,note)=>{
    const before=signs, startedIn=mode;
    if(!putGrowth(q,crop,step))return;
    dialog.close();render();strollAgain(q);
    notice(note,'元に戻す',()=>{if(mode===startedIn&&saveSigns(before)){render();strollAgain(q);notice('元に戻しました')}});
  };
  box.onclick=e=>{
    if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
    const d=e.target.closest('button')?.dataset;
    if(d?.growCrop){crop=d.growCrop;made=null;show();box.querySelector(`[data-grow-crop="${crop}"]`).focus({preventScroll:true})}
    else if(d?.growPick)+d.growPick===walkNow(q,crop)?dialog.close():settle(+d.growPick,`「${q.name}」の${cropLabel(crop)}を「${growthName(crop,+d.growPick)}」にしました`);
    else if(d?.growAuto!==undefined)settle('',`「${q.name}」の生育を、日数と記録で決める形に戻しました`);
    else if(d?.growDrop!==undefined&&dropPlanted(made)){made=null;render();show();strollAgain(q)}
  };
  box.onchange=e=>{
    const {value,min,dataset:{planted:id}}=e.target;
    if(!value||value>today()||value<min)return show();
    if(id?!patchEntry(id,{date:value}):!(made=putPlanted(crop,q.name,value)))return;
    render();show();strollAgain(q);
  };
  show();
}
// 記録や生育を変えたあと、紙と目の前の景色を出し直す。
function strollAgain(q) {
  const run=walking;
  if(!run?.site)return;
  run.rows=entries;drawStroll();
  if(!walker.querySelector('.walk-panel').hidden)strollSigns((run.picked||{place:run.place}).place);
  if(run.view)requestAnimationFrame(()=>setTimeout(()=>{if(walking===run)strollShow(q)}));
}
// 作物を変えて、目の前の景色に出す。中の見えるハウスになった（やめた）ときは、景色ごと作り直して、同じ所に戻る。
function strollSettle(name,picked) {
  const p=places.find(x=>x.name===name), next=p&&settlePlace(p,picked), run=walking;
  if(!next)return false;
  if(!run?.site)return true;
  const {view,plan}=run, open=!walker.querySelector('.walk-panel').hidden, fresh=q=>places.find(x=>x.name===q.name)||q;
  run.place=fresh(run.place);
  if(!view){drawStroll();if(open)strollSigns(next);return true}
  plan.stops.forEach((s,i)=>{s.place=fresh(s.place);plan.site.picks[i].high=strollHigh(s.place)});
  if(strollGrown(next)!==plan.site.plots.some(x=>x.place.name===name)) {
    const at=view.where(), picks=open&&run.picked?.place.name, {hit,pitch}=run;
    openStroll(next,()=>{
      const {view,plan}=walking, stop=plan.stops.find(s=>s.place.name===picks);
      view.visit({at:[at.x,at.y]});view.look(at.yaw,stop?pitch:at.pitch);
      if(stop)strollMemo(true,stop,hit);
    });
    return true;
  }
  walker.querySelector('.walk-map').innerHTML=strollMap(plan,view.roads)+'<b>地図</b>';
  drawStroll();strollTurn(view.where());
  if(open)strollSigns(fresh(run.picked.place));
  requestAnimationFrame(()=>setTimeout(()=>{if(walking===run)strollShow(next)}));
  return true;
}
// 1枚の畑を、いまの記録とメモの姿に作り直す。
function strollShow(q) {
  const {view,plan}=walking, i=plan?.site.plots.findIndex(x=>x.place.name===q.name);
  if(view&&i>=0)view.renew(i,plan.site.plots[i]=strollPlot(q,plan.site.plots[i].ring));
}
// 作業を記録したあと。作物の無かったハウスに記録して中が見えるようになったときは、景色ごと作り直す。
function strollRenew() {
  const run=walking, q=strollHere();
  run.rows=entries;
  if(!q||!run.view)return;
  if(q.house&&walkable(q)&&!run.plan.site.plots.some(x=>x.place.name===q.name))return openStroll(q);
  if(!walker.querySelector('.walk-panel').hidden)strollMemo(false);
  drawStroll();strollShow(q);
}
walker.addEventListener('click',e=>{
  const run=walking, view=run?.view, b=e.target.closest('button'), d=b?.dataset;
  if(run?.site&&d?.strollCrop!==undefined&&strollHere())return strollCrops(strollHere());
  if(run?.site&&d?.strollGrow!==undefined&&strollHere())return strollGrow(strollHere());
  if(!run?.site||!view)return;
  if(!b) {
    // 地図の畑か、道を押した所へ飛ぶ。
    const svg=e.target.closest('.walk-atlas>svg');if(!svg)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()), at=[p.x,-p.y], unit=1/svg.getScreenCTM().a;
    const hit=run.plan.stops.map(s=>({s,gap:ringGap(s.ring,...at),mid:Math.hypot(s.mid[0]-at[0],s.mid[1]-at[1])})).filter(h=>h.gap<(h.s.place.house?7:3)*unit).sort((a,b)=>a.gap-b.gap||a.mid-b.mid)[0];
    if(hit)return strollJump({ring:hit.s.ring});
    // 道から離れた、何もない所を押しただけなら、動かない。
    if(view.roads.some(r=>r.walk!==false&&strollGap(r.line,...at)<r.wide/2+12*unit))strollJump({at});
    return;
  }
  if(d.strollAtlas!==undefined)return strollAtlas(walker.querySelector('.walk-atlas').hidden);
  if(d.strollGo)return strollGo(places[+d.strollGo]);
  if(d.strollTo){view.reach({ring:run.plan.stops[+d.strollTo].ring});return walker.querySelector('canvas').focus({preventScroll:true})}
  if(d.strollSide){view.aside(+d.strollSide);return walker.querySelector('canvas').focus({preventScroll:true})}
  if(d.strollIn!==undefined&&run.near)openWalk(run.near.place);
});
