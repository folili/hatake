'use strict';

// 畑の地図。場所と形はこの端末の中だけに置き、絵は毎回ここで描く。外の地図や写真は読み込まない。
let places=[], placesAround=[], placesCredit='', placesSnapshot=null, placesBroken=false;
const placesKey=()=>storageKey+'places.'+mode;
const mapWidth=360, smallest=58;
const mapColors={negi:'#a5cd90',kiwi:'#c0cd7c',carrot:'#f1b384',onion:'#ecce83',rice:'#a5d3d8',other:'#a3cfb8',none:'#d3dabd'};

function checkPoint(p) {
  if(!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<20||p[0]>46||p[1]<122||p[1]>154)throw Error();
  return p.map(n=>Math.round(n*1e6)/1e6);
}
function checkRing(ring,max) {
  if(!Array.isArray(ring)||ring.length<3||ring.length>max)throw Error();
  return ring.map(checkPoint);
}
function checkPlaces(data) {
  if(!data||!Array.isArray(data.list)||data.list.length>80)throw Error();
  const names=new Set();
  const list=data.list.map(p=>{
    const name=typeof p?.name==='string'?p.name.trim():'';
    if(!name||name.length>40||names.has(name)||!['field','home'].includes(p.kind))throw Error();
    names.add(name);
    const shape=p.shape?checkRing(p.shape,300):null, crop=p.crop??'';
    if(typeof crop!=='string'||!/^[\w-]{0,200}$/.test(crop))throw Error();
    return {name,kind:p.kind,at:checkPoint(p.at),shape,crop:p.kind==='field'?currentCrop(crop):''};
  });
  const near=data.around===undefined?[]:data.around;
  if(!Array.isArray(near)||near.length>3000)throw Error();
  // 公開データの形を使ったときの出典と注意書き。使う人に見せるのが利用の条件。
  const credit=data.credit??'';
  if(typeof credit!=='string'||credit.length>300)throw Error();
  return {list,around:near.map(r=>checkRing(r,80)),credit};
}
function middle(ring) {
  // 面積の重心。細長い畑や曲がった畑でも、印が形の中ほどに来る。
  const [y0,x0]=ring[0];
  let a=0,y=0,x=0;
  ring.forEach((p,i)=>{
    const q=ring[(i+1)%ring.length], py=p[0]-y0,px=p[1]-x0,qy=q[0]-y0,qx=q[1]-x0, c=px*qy-qx*py;
    a+=c;y+=(py+qy)*c;x+=(px+qx)*c;
  });
  if(Math.abs(a)<1e-14)return [0,1].map(k=>ring.reduce((n,p)=>n+p[k],0)/ring.length);
  return [y0+y/(3*a),x0+x/(3*a)];
}
function samplePlaces() {
  const at=([x,y])=>[36-y/110540,140+x/(111320*Math.cos(Math.PI/5))];
  const usual={果樹園:'kiwi',田んぼ:'rice'};
  const field=(name,...ring)=>({name,kind:'field',at:middle(ring.map(at)),shape:ring.map(at),crop:usual[name]||''});
  const near=[[[-300,-210],[-165,-195],[-158,-82],[-290,-90]],[[-145,-58],[-22,-66],[-28,36],[-158,46]],
    [[-305,44],[-182,54],[-172,178],[-300,185]],[[-12,56],[62,50],[68,140],[-18,152]],[[182,-168],[300,-150],[290,-52],[172,-58]],
    [[224,26],[300,20],[300,120],[230,122]],[[72,-62],[165,-50],[168,18],[78,26]],[[88,138],[300,134],[300,200],[80,200]],[[-8,-215],[165,-215],[176,-176],[-4,-192]]];
  return checkPlaces({list:[field('北の畑',[-150,-178],[-22,-190],[-16,-78],[-142,-68]),field('果樹園',[2,-180],[174,-162],[162,-70],[4,-80]),
    field('東の畑',[74,38],[214,28],[220,112],[78,126]),field('南の畑',[-162,60],[-30,50],[-34,156],[-154,172]),
    field('田んぼ',[-290,-78],[-160,-68],[-172,40],[-300,30]),
    {name:'家',kind:'home',at:at([26,0]),shape:null}],around:near.map(r=>r.map(at))});
}
function loadPlaces() {
  placesBroken=false;places=[];placesAround=[];placesCredit='';
  try{
    placesSnapshot=localStorage.getItem(placesKey());
    const data=placesSnapshot!==null?checkPlaces(JSON.parse(placesSnapshot)):isDemo()?samplePlaces():{list:[],around:[]};
    places=data.list;placesAround=data.around;placesCredit=data.credit;
  }catch{placesBroken=true}
}
function savePlaces(list,near=placesAround,credit=placesCredit) {
  try{
    if(placesBroken||localStorage.getItem(placesKey())!==placesSnapshot){
      loadPlaces();notice('地図を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkPlaces({list,around:near,credit}), text=JSON.stringify(data);
    localStorage.setItem(placesKey(),text);
    placesSnapshot=text;places=data.list;placesAround=data.around;placesCredit=data.credit;
    return true;
  }catch{notice('地図を保存できません。名前と場所をご確認ください。');return false}
}

// ---- 今日の仕事と結びつける
const inPlace=(r,p)=>plain(r.field)===plain(p.name);
const placeTasks=p=>homeTasks(today()).filter(r=>inPlace(r,p));
const fieldPlace=name=>name?places.find(p=>p.kind==='field'&&plain(p.name)===plain(name)):undefined;
// 田んぼやキウイのように、毎年同じ物を作る畑に決めた作物。決めていなければ空。
const placeFixed=p=>p&&cropKeys.includes(p.crop)?p.crop:'';
// 記録を始めるときに入れておく畑。前回の畑、無ければその作物に決めた畑。ほかの作物に決めた畑は出さない。
function usualField(crop) {
  const open=name=>['',crop].includes(placeFixed(fieldPlace(name)));
  return fields(crop).find(open)||places.find(p=>placeFixed(p)===crop)?.name||'';
}
function placeCrop(p) {
  if(placeFixed(p))return placeFixed(p);
  const now=placeTasks(p);
  return (now.find(r=>!r.done)||now[0]||logs().find(r=>inPlace(r,p)))?.crop||'';
}

// ---- 描く
function mapLayout() {
  const lat=places.reduce((n,p)=>n+p.at[0],0)/places.length, lng=places.reduce((n,p)=>n+p.at[1],0)/places.length;
  const east=111320*Math.cos(lat*Math.PI/180);
  const flat=p=>[(p[1]-lng)*east,(lat-p[0])*110540];
  const items=places.map(p=>{
    const [x,y]=flat(p.at);
    const ring=p.kind==='home'?[[x,y]]:p.shape?p.shape.map(flat):[[x-22,y-16],[x+22,y-16],[x+22,y+16],[x-22,y+16]];
    return {p,x,y,ring};
  });
  const points=items.flatMap(i=>i.ring);
  const box=list=>{const xs=list.map(q=>q[0]),ys=list.map(q=>q[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
  const [x1,y1,x2,y2]=box(points);
  const scale=Math.min((mapWidth-52)/Math.max(x2-x1,90),324/Math.max(y2-y1,70));
  // 縦に長い並びでも畑が小さくならないよう、地図の高さは並びに合わせる。
  const mapHeight=Math.round(Math.min(380,Math.max(250,(y2-y1)*scale+56)));
  const place=q=>[mapWidth/2+(q[0]-(x1+x2)/2)*scale,mapHeight/2+(q[1]-(y1+y2)/2)*scale];
  let rough=false;
  for(const item of items){
    [item.x,item.y]=place([item.x,item.y]);
    item.ring=item.ring.map(place);
    if(item.p.kind==='home'){item.w=20;item.h=20;continue}
    const b=box(item.ring), size=Math.max(b[2]-b[0],b[3]-b[1]);
    item.size=size;
  }
  const cover=(a,b)=>{
    const [p,q]=[box(a.ring),box(b.ring)];
    return Math.min(p[2],q[2])-Math.max(p[0],q[0])>1&&Math.min(p[3],q[3])-Math.max(p[1],q[1])>1;
  };
  // 形まで入った畑は実際の並びのまま描く。豆粒になるときと、場所だけの四角い印が重なるときだけ、広げて離す。
  const plots=items.filter(i=>i.p.kind==='field');
  rough=plots.some(i=>i.size<(i.p.shape?24:40))||plots.some((a,i)=>plots.slice(i+1).some(b=>(!a.p.shape||!b.p.shape)&&cover(a,b)));
  if(rough)for(const item of plots){
    const {size}=item;
    if(size<smallest){
      const grow=smallest/size;
      item.ring=item.ring.map(q=>[item.x+(q[0]-item.x)*grow,item.y+(q[1]-item.y)*grow]);
    }
    item.w=Math.max(...item.ring.map(q=>Math.abs(q[0]-item.x)))+3;
    item.h=Math.max(...item.ring.map(q=>Math.abs(q[1]-item.y)))+3;
  }
  if(rough){
    const move=(item,dx,dy)=>{
      const nx=Math.min(mapWidth-item.w-6,Math.max(item.w+6,item.x+dx)), ny=Math.min(mapHeight-item.h-10,Math.max(item.h+10,item.y+dy));
      item.ring=item.ring.map(q=>[q[0]+nx-item.x,q[1]+ny-item.y]);item.x=nx;item.y=ny;
    };
    // 重なった分だけ、少なく済む向きへ離す。離しすぎると、東西南北の並びが実際と変わってしまう。
    for(let n=0;n<400;n++){
      let hit=false;
      items.forEach((a,i)=>items.slice(i+1).forEach(b=>{
        const dx=b.x-a.x,dy=b.y-a.y, overX=a.w+b.w-Math.abs(dx), overY=a.h+b.h-Math.abs(dy);
        if(overX<=.5||overY<=.5)return;
        hit=true;
        const sx=overX<overY?(dx<0?-1:1)*overX/2:0, sy=overX<overY?0:(dy<0?-1:1)*overY/2;
        move(a,-sx,-sy);move(b,sx,sy);
      }));
      if(!hit)break;
    }
    items.forEach(i=>move(i,0,0));
  }
  // 家の名前は印の下に出すので、下の端で切れないように持ち上げる。
  for(const item of items)if(item.p.kind==='home')item.y=Math.min(item.y,mapHeight-37);
  const near=rough?[]:placesAround.map(r=>r.map(q=>place(flat(q)))).filter(r=>r.some(q=>q[0]>-20&&q[0]<mapWidth+20&&q[1]>-20&&q[1]<mapHeight+20));
  return {items,near,rough,mapHeight};
}
function mapPath(ring) {
  return 'M'+ring.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
}
function furrow(ring) {
  // 畝の向きは、いちばん長い辺にそろえる。
  let best=0,angle=0;
  ring.forEach((p,i)=>{
    const q=ring[(i+1)%ring.length], far=Math.hypot(q[0]-p[0],q[1]-p[1]);
    if(far>best){best=far;angle=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI}
  });
  return angle.toFixed(1);
}
function fieldMap() {
  const {items,near,rough,mapHeight}=mapLayout();
  const shapes=items.map((item,i)=>{
    const {p,ring,x,y}=item, name=esc([...p.name].length>8?[...p.name].slice(0,7).join('')+'…':p.name);
    if(p.kind==='home')return `<g class="map-home" data-place="${i}" role="button" tabindex="0" aria-label="${esc(p.name)}">
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="#fff"/>
      <path transform="translate(${(x-10).toFixed(1)} ${(y-11).toFixed(1)}) scale(.84)" d="M3 11 12 3l9 8v10h-6v-7H9v7H3Z" fill="#c2683d"/>
      <text x="${x.toFixed(1)}" y="${(y+30).toFixed(1)}">${name}</text></g>`;
    const tasks=placeTasks(p), left=tasks.filter(r=>!r.done).length, crop=placeCrop(p);
    const color=mapColors[crop]||(crop?mapColors.other:mapColors.none), d=mapPath(ring);
    const b=ring.reduce((m,q)=>[Math.max(m[0],q[0]),Math.min(m[1],q[1])],[-1e9,1e9]);
    const wide=ring.map(q=>q[0]),high=ring.map(q=>q[1]), picture=crop&&Math.max(...high)-Math.min(...high)>38&&Math.max(...wide)-Math.min(...wide)>28;
    // 絵が入らない小さい畑では、件数の丸を右横へ出して、自分と隣の畑の名前を隠さない。
    const bx=Math.min(mapWidth-13,b[0]+(picture?-3:9)).toFixed(1), by=(picture?Math.max(13,b[1]+5):y).toFixed(1);
    return `<g class="map-field ${tasks.length?left?'today':'finished':''}" data-place="${i}" role="button" tabindex="0"
      aria-label="${esc(p.name)} ${tasks.length?left?`今日の作業 残り${left}件`:'今日の作業は完了':'今日の予定なし'}">
      <pattern id="rows-${i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${furrow(ring)})"><path d="M0 3.5H7" stroke="#fff" stroke-opacity=".42" stroke-width="2.2"/></pattern>
      <path d="${d}" fill="${color}"/><path d="${d}" fill="url(#rows-${i})"/><path class="ground" d="${d}" fill="none"/>
      ${picture?`<image href="${pictures[crop]||'assets/sprout.svg'}" x="${(x-15).toFixed(1)}" y="${(y-23).toFixed(1)}" width="30" height="30"/>`:''}
      <text x="${x.toFixed(1)}" y="${(y+(picture?21:5)).toFixed(1)}">${name}</text>
      ${tasks.length?`<g class="map-mark"><circle cx="${bx}" cy="${by}" r="11.5"/>${left?`<text x="${bx}" y="${(+by+5).toFixed(1)}">${left}</text>`:
        `<path transform="translate(${(bx-7.5).toFixed(1)} ${(by-7.5).toFixed(1)}) scale(.62)" d="m4.5 12.5 5 5L20 6.5"/>`}</g>`:''}</g>`;
  });
  // 小さい畑も指で押せるよう、見えない押ししろを下に敷く。隣の畑の上には広げない。
  const pads=items.map((item,i)=>item.p.kind==='field'?`<path class="pad" data-pad="${i}" d="${mapPath(item.ring)}"/>`:'').join('');
  // 今日の畑を最後に描き、隣の畑に印が隠れないようにする。
  const order=shapes.map((s,i)=>[s,items[i].p.kind==='field'&&placeTasks(items[i].p).length?1:0]).sort((a,b)=>a[1]-b[1]).map(s=>s[0]);
  return `<svg class="field-map" viewBox="0 0 ${mapWidth} ${mapHeight}" role="group" aria-label="畑の地図">
    <rect width="${mapWidth}" height="${mapHeight}" fill="#eef2df"/>
    ${near.length?`<path class="near" d="${near.map(mapPath).join('')}"/>`:''}${pads}${order.join('')}
    <g class="north"><path d="M0 -9 5 5 0 2 -5 5Z"/><text y="17">北</text></g></svg>
    ${rough?'<p class="map-note">見やすいように、大きさと間隔は実際と変えています。</p>':''}`;
}
function mapPanel() {
  if(placesBroken)return '<section class="panel map-panel"><p class="map-note">畑の地図を読み込めませんでした。記録はそのまま使えます。</p></section>';
  const tasks=homeTasks(today());
  if(!places.some(p=>p.kind==='field'))return `<section class="panel map-panel map-empty"><span>${icon('pin',22)}畑の場所を入れると、今日やる畑が地図でわかります</span>
    <button class="outline" data-action="places">畑の地図を作る</button></section>`;
  const busy=places.filter(p=>p.kind==='field'&&placeTasks(p).some(r=>!r.done)).length;
  const missing=[...new Set(tasks.filter(r=>!r.done&&r.field&&!places.some(p=>inPlace(r,p))).map(r=>r.field))];
  return `<section class="panel map-panel"><div class="panel-top"><h2>${icon('pin',23)}今日の畑<small>${busy?`${busy}か所`:tasks.length?'':'予定なし'}</small></h2>
      ${isDemo()?`<button class="link" data-action="own-map">${icon('pin',17)}自分の地図</button>`:`<button class="link" data-action="places">${icon('pen',17)}地図を直す</button>`}</div>
    ${fieldMap()}
    ${isDemo()?'<p class="map-note">これは見本の地図です。ここを直しても、自分の畑の地図にはなりません。</p>':''}
    ${missing.length?`<p class="map-note">地図に無い畑の作業もあります：${missing.map(esc).join('、')}</p>`:''}
    ${placesCredit?`<p class="map-credit">${esc(placesCredit)}</p>`:''}</section>`;
}

// ---- 畑を押したとき
function placeSheet(p) {
  const tasks=placeTasks(p), last=logs().filter(r=>inPlace(r,p)&&r.date<today())[0];
  const field=p.kind==='field';
  const route=`https://www.google.com/maps/dir/?api=1&destination=${p.at.join('%2C')}`;
  sheet(`${esc(p.name)}${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body options">
    ${field?`<div class="place-tasks">${tasks.map(r=>`<button class="next-row" data-edit="${r.id}">${badge(r.crop)}<b>${esc(r.work)}</b><small>${r.done?'完了':'今日の作業'}</small>${icon('right',18)}</button>`).join('')||'<p>今日の予定はありません。</p>'}</div>
    ${last?`<p>前回は${relative(last.date)}、${cropLabel(last.crop)}の${esc(last.work)}${last.qty?`（${amount(last)}）`:''}です。${last.note?`<br>メモ：${esc(last.note)}`:''}</p>`:''}
    <button class="primary" id="place-plan">${icon('plus',20)}今日ここでやる作業を足す</button>
    <button class="setting" id="place-log">${icon('check',22)}終わった作業を記録${icon('right')}</button>
    <button class="setting" id="place-journal">${icon('book',22)}この畑の日誌${icon('right')}</button>`:''}
    <button class="setting" id="place-edit-open">${icon('pen',22)}${field?`名前・いつも作る物${placeFixed(p)?`<small>${cropLabel(placeFixed(p))}</small>`:''}`:'名前を直す'}${icon('right')}</button>
    ${isDemo()?'<p>自分の畑では、ここからGoogleマップの道案内を開けます。</p>':`<a class="setting" target="_blank" rel="noopener noreferrer" href="${route}">${icon('pin',22)}Googleマップで道案内${icon('right')}</a>`}
  </div>`);
  $('#place-edit-open').onclick=()=>editPlace(p);
  if(!field)return;
  const crop=placeFixed(p)||activeCrops.includes(placeCrop(p))?placeCrop(p):activeCrops[0];
  $('#place-plan').onclick=()=>compose({done:false,field:p.name,crop});
  $('#place-log').onclick=()=>compose({field:p.name,crop});
  $('#place-journal').onclick=()=>{dialog.close();navigate('journal');filter.field=p.name;render()};
}

// ---- 名前と、いつも作る物を決める
function editPlace(p,back=null) {
  const field=p.kind==='field', fixed=placeFixed(p);
  const choice=(k,inside)=>`<label><input type="radio" name="usual" value="${k}" ${k===fixed?'checked':''}><span>${inside}</span></label>`;
  sheet(`${field?'畑の名前と作物':'場所の名前'}${isDemo()?'<small>お試し</small>':''}`,`<form id="place-edit">
    <div class="sheet-body">
      <label>名前<input name="name" maxlength="40" value="${esc(p.name)}" autocomplete="off" required></label>
      ${field?`<fieldset><legend>いつも作る物</legend><div class="crop-choice" style="--columns:${cropColumns(cropKeys.length+1)}">
        ${choice('','決めない<small>年で変わる</small>')}${cropKeys.map(k=>choice(k,pic(k)+cropLabel(k))).join('')}</div></fieldset>
      <p class="place-help">田んぼやキウイのように毎年同じ畑は、ここで決めておきます。地図の色と、記録を始めるときの作物がそろいます。</p>`:''}
    </div>
    <div class="sheet-foot"><button type="button" data-action="close" class="outline">キャンセル</button>
      <button type="submit" class="primary">保存</button></div>
  </form>`);
  $('#place-edit').onsubmit=e=>{
    e.preventDefault();
    const f=e.target.elements, name=f.name.value.trim(), crop=field?f.usual.value:'';
    if(!name)return notice('名前を入れてください。');
    if(!places.includes(p)){dialog.close();return notice('地図が変わりました。もう一度開いてください。')}
    if(places.some(x=>x!==p&&plain(x.name)===plain(name)))return notice(`「${name}」はもう地図にあります。別の名前にしてください。`);
    // 名前を変えても前の記録とつながるよう、日誌の畑の名前も一緒に変える。
    const before=entries, moved=field&&name!==p.name&&before.some(r=>inPlace(r,p));
    const rows=moved?before.map(r=>inPlace(r,p)?{...r,field:name,...(isDemo()?{updated:Date.now()}:{})}:r):before;
    const config=crop&&crop!==fixed&&!activeCrops.includes(crop)?buildBoard({extra:board.extra,active:[...activeCrops,crop]}):null;
    const unused=timerDraft&&!timerInProgress(timerDraft);
    if((moved||config)&&!save(rows,config))return;
    if(!savePlaces(places.map(x=>x===p?{...x,name,crop}:x))){if(moved)save(before);return}
    for(const t of [timerDraft,timerEdit])if(t&&field&&inPlace(t,p))t.field=name;
    if(unused)timerDraft=null;
    if(filter.field===p.name)filter.field=name;
    writeTimer();render();
    if(back)back();else dialog.close();
    notice(crop===fixed?`「${name}」を保存しました`:crop?`「${name}」の作物を${crops[crop].name}に決めました`:`「${name}」は作物を決めない畑にしました`);
  };
}

// ---- Googleマップの場所を読む
function readPoints(raw) {
  const text=raw.normalize('NFKC').replace(/%2C/gi,',');
  const pairs=re=>[...text.matchAll(re)].map(m=>[Number(m[1]),Number(m[2])]);
  const n='(-?\\d{1,3}\\.\\d+)';
  let found=[];
  if(/https?:\/\//.test(text)){
    // 長い共有アドレスは、印の場所（!3d!4d）、検索した場所、画面の中心の順に信じる。
    for(const re of [`!3d${n}!4d${n}`,`[?&](?:q|query|destination|ll)=(?:loc:)?${n},\\+?${n}`,`/(?:place|search)/${n},\\+?${n}`,`@${n},${n}`]){
      found=pairs(new RegExp(re,'g')).slice(0,1);
      if(found.length)break;
    }
    if(!found.length&&/goo\.gl|g\.co/.test(text))throw Error('短いアドレスは読めません。Googleマップで畑を長押しして出る数字を貼ってください。');
  }else{
    const degrees=[...text.matchAll(/(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([NSEW])/g)].map(m=>(Number(m[1])+m[2]/60+m[3]/3600)*(/[SW]/.test(m[4])?-1:1));
    found=degrees.length?degrees.flatMap((v,i)=>i%2?[[degrees[i-1],v]]:[]):pairs(new RegExp(n+'[\\s,、()]+'+n,'g'));
  }
  if(!found.length)throw Error('場所の数字が見つかりません。例のように、2つの数字を貼ってください。');
  if(found.length===2)throw Error('場所は1つ、畑の形を入れるなら角を3つ以上入れてください。');
  try{return untangle(found.map(checkPoint))}
  catch{throw Error('日本の外の場所になっています。数字の順番（北緯, 東経）を確かめてください。')}
}
// 角を押した順が前後して線が交わったときだけ、中心から見た順に並べ直す。L字などの正しい順は崩さない。
function untangle(ring) {
  const turn=(a,b,c)=>Math.sign((b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])), n=ring.length;
  const crossed=ring.some((a,i)=>ring.some((c,j)=>{
    if(j<i+2||(i===0&&j===n-1))return false;
    const b=ring[i+1],d=ring[(j+1)%n];
    return turn(a,b,c)*turn(a,b,d)<0&&turn(c,d,a)*turn(c,d,b)<0;
  }));
  if(!crossed)return ring;
  const [y,x]=[0,1].map(k=>ring.reduce((sum,p)=>sum+p[k],0)/n);
  return [...ring].sort((p,q)=>Math.atan2(p[0]-y,p[1]-x)-Math.atan2(q[0]-y,q[1]-x));
}
const homeName=/(家|自宅|作業場|倉庫|納屋)$/;
// 「北の畑」の行の下に角の数字を並べた文章を、畑の一覧にする。
function readList(raw) {
  const groups=[], names=new Set();
  for(const row of raw.normalize('NFKC').split(/\r?\n/)){
    const line=row.trim();
    if(!line||line.startsWith('#'))continue;
    const pairs=[...line.matchAll(/(-?\d{1,3}\.\d+)[\s,、]+(-?\d{1,3}\.\d+)/g)];
    let label=(pairs.length?line.slice(0,pairs[0].index):line).replace(/[\s:,、(・]+$/,'');
    if(groups.length&&pairs.length&&/^角?\s*\d*[.)]?$/.test(label))label='';
    if(label||!groups.length)groups.push({name:label,points:[]});
    for(const m of pairs){
      try{groups.at(-1).points.push(checkPoint([Number(m[1]),Number(m[2])]))}
      catch{throw Error(`「${groups.at(-1).name}」の場所が日本の外です。数字の順番（北緯, 東経）を確かめてください。`)}
    }
  }
  if(!groups.some(g=>g.points.length))throw Error();
  return groups.map(({name,points})=>{
    if(!name)throw Error('最初の行に畑の名前を入れてください。');
    if(name.length>40||names.has(name))throw Error(`「${name.slice(0,40)}」の名前が長すぎるか、2回出ています。`);
    if(!points.length||points.length===2)throw Error(`「${name}」は、場所を1つか、角を3つ以上入れてください。`);
    names.add(name);
    const kind=homeName.test(name)?'home':'field', ring=points.length>2?untangle(points):null;
    return {name,kind,at:ring?middle(ring):points[0],shape:kind==='field'?ring:null};
  });
}
function readKml(text) {
  const doc=new DOMParser().parseFromString(text,'application/xml');
  if(doc.querySelector('parsererror'))throw Error();
  const names=new Set(), list=[];
  for(const mark of doc.getElementsByTagName('Placemark')){
    const area=mark.getElementsByTagName('LinearRing')[0], point=mark.getElementsByTagName('Point')[0];
    const node=(area||point)?.getElementsByTagName('coordinates')[0];
    if(!node)continue;
    let ring=node.textContent.trim().split(/\s+/).map(c=>{const [lng,lat]=c.split(',').map(Number);return checkPoint([lat,lng])});
    if(area&&String(ring[0])===String(ring.at(-1)))ring=ring.slice(0,-1);
    const base=(mark.getElementsByTagName('name')[0]?.textContent.trim()||'畑').slice(0,36);
    let name=base;
    for(let i=2;names.has(name);i++)name=base+i;
    names.add(name);
    list.push({name,kind:!area&&homeName.test(name)?'home':'field',at:area?middle(ring):ring[0],shape:area?ring:null});
  }
  if(!list.length)throw Error();
  return list;
}
function managePlaces() {
  if(placesBroken)return notice('地図を読み込めないため、直せません。');
  sheet(`畑の地図${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body">
    ${isDemo()?`<p class="place-help">これは見本の地図です。ここを直しても、自分の畑の地図にはなりません。</p>
    <button type="button" class="primary" data-action="own-map">${icon('pin',20)}自分の地図を作る</button>`:''}
    ${places.length?`<p class="place-help">押すと、名前と、いつも作る物を決められます。</p>
    <div class="place-list">${places.map((p,i)=>`<div><button type="button" class="place-name" data-fix="${i}">${placeFixed(p)?pic(placeFixed(p)):''}<b>${esc(p.name)}</b>
      <small>${p.kind==='home'?'家・作業場':placeFixed(p)?cropLabel(placeFixed(p)):p.shape?'形あり':'場所だけ'}</small>${icon('pen',17)}</button>
      <button type="button" class="icon-btn" data-drop="${i}" aria-label="${esc(p.name)}を地図から外す">${icon('close',20)}</button></div>`).join('')}</div>`:''}
    <form id="place-form">
      <h3>場所を足す</h3>
      <label>名前<input name="name" maxlength="40" list="place-names" placeholder="例　北の畑" autocomplete="off" required></label>
      <datalist id="place-names">${opts(fields().filter(f=>!places.some(p=>plain(p.name)===plain(f))),'')}</datalist>
      <label>Googleマップの場所<textarea name="where" rows="2" placeholder="例　36.12345, 139.12345" required></textarea></label>
      <p class="place-help">Googleマップで畑を長押しすると、2つの数字が出ます。それを写して貼ってください。角の数字を順に3つ以上貼ると、畑の形になります。</p>
      <label class="tick"><input type="checkbox" name="home">家・作業場として入れる</label>
      <button type="submit" class="primary">${icon('plus',20)}地図に入れる</button>
    </form>
    <button type="button" class="setting" id="place-import">${icon('upload',22)}地図のファイルを読み込む${icon('right')}</button>
    <input type="file" id="place-file" accept=".json,.kml,.txt,text/plain,application/json,application/vnd.google-earth.kml+xml" hidden>
  </div>`);
  const redraw=message=>{render();managePlaces();if(message)notice(message)};
  $('#sheet').querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>editPlace(places[+b.dataset.fix],managePlaces));
  $('#sheet').querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{
    const p=places[+b.dataset.drop];
    confirmSheet('地図から外す',`「${p.name}」を地図から外します。日誌の記録は残ります。`,'外す',()=>{
      if(savePlaces(places.filter(x=>x!==p)))redraw();
    });
  });
  $('#place-form').onsubmit=e=>{
    e.preventDefault();
    const f=e.target.elements, name=f.name.value.trim();
    if(!name)return notice('名前を入れてください。');
    let ring;
    try{ring=readPoints(f.where.value)}catch(error){return notice(error.message)}
    const kind=f.home.checked?'home':'field', shape=ring.length>2&&kind==='field'?ring:null;
    const old=places.find(p=>plain(p.name)===plain(name)), next={name,kind,at:ring.length>2?middle(ring):ring[0],shape,crop:old?.crop||''};
    // 場所を入れ直しただけで、前に入れた畑の形を消さない。
    if(old?.shape&&!shape&&kind==='field')return notice(`「${old.name}」は形まで入っています。変えるときは、先に地図から外してください。`);
    if(savePlaces(old?places.map(p=>p===old?next:p):[...places,next]))redraw(`「${name}」を地図に入れました`);
  };
  $('#place-import').onclick=()=>$('#place-file').click();
  $('#place-file').onchange=async e=>{
    const file=e.target.files[0];
    if(!file)return;
    try{
      if(file.size>4000000)throw Error();
      const text=await file.text();
      let list,near=placesAround,credit=placesCredit;
      if(!text.trimStart().startsWith('{')){
        const added=text.trimStart().startsWith('<')?readKml(text):readList(text);
        list=[...places.filter(p=>!added.some(a=>plain(a.name)===plain(p.name))),...added];
      }else{
        const data=JSON.parse(text);
        if(data.type!=='hatake-places-v1')throw Error();
        ({list,around:near,credit}=checkPlaces(data));
      }
      // 場所を入れ直しても、決めてある作物は残す。
      list=list.map(p=>({...p,crop:p.crop||places.find(x=>plain(x.name)===plain(p.name))?.crop||''}));
      confirmSheet('地図のファイルを読み込む',`地図を${list.length}か所にします（今は${places.length}か所）。日誌の記録は変わりません。`,'読み込む',()=>{
        if(savePlaces(list,near,credit)){dialog.close();navigate('home');notice('地図を読み込みました')}
      },false);
    }catch(error){notice(/[ぁ-ん]/.test(error.message)?error.message:'読めないファイルです。畑の名前と角の数字を並べた文章か、GoogleマイマップのKMLを選んでください。')}
    finally{e.target.value=''}
  };
}
function openPlace(e) {
  const node=e.target.closest?.('[data-place],[data-pad]');
  if(!node||(e.type==='keydown'&&!['Enter',' '].includes(e.key)))return;
  e.preventDefault();
  const place=places[+(node.dataset.place??node.dataset.pad)];
  if(place)placeSheet(place);
}
document.addEventListener('click',openPlace);
document.addEventListener('keydown',openPlace);
