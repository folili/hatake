'use strict';

// 果樹を畑に配置する画面。畑を真上から見て、縦と横の本数でまとめて並べ、あとは1本ずつ直す（2026-12-24 本人）。
// 地図とは別に、この端末の中だけに置く。地図を入れ直しても、木はそのまま残る。
// orchards＝[{field, trees:[{crop,at:[緯度,経度],g?}], grid:{crop,rows,cols,quad:[左上,右上,右下,左下]}}]。grid は、最後にまとめて並べたときの並べ方で、g:1 はその並びの木。
let orchards=[], orchardSnapshot=null, orchardBroken=false;
const orchardKey=()=>storageKey+'orchard.'+mode, orchardCrops=['kiwi',...treeCrops], treesMost=600, sideMost=20;

function checkOrchards(data) {
  const names=new Set(), fail=()=>{throw Error()}, spot=p=>{checkPoint(p);return p.map(n=>Math.round(n*1e7)/1e7)};
  const side=n=>Number.isInteger(n)&&n>0&&n<=sideMost?n:fail(), kind=k=>orchardCrops.includes(k)?k:fail();
  if(!Array.isArray(data)||data.length>200)fail();
  return data.map(o=>{
    if(!o||typeof o.field!=='string'||!o.field.trim()||o.field.length>40||names.has(plain(o.field))||!Array.isArray(o.trees)||o.trees.length>treesMost||o.grid&&(!Array.isArray(o.grid.quad)||o.grid.quad.length!==4))fail();
    names.add(plain(o.field));
    const {grid:g}=o;
    return {field:o.field,trees:o.trees.map(t=>({crop:kind(t.crop),at:spot(t.at),...(t.g?{g:1}:{})})),...(g?{grid:{crop:kind(g.crop),rows:side(g.rows),cols:side(g.cols),quad:g.quad.map(spot)}}:{})};
  }).filter(o=>o.trees.length);
}
function loadOrchards() {
  orchardBroken=false;orchards=[];
  try{
    orchardSnapshot=localStorage.getItem(orchardKey());
    orchards=orchardSnapshot===null?[]:checkOrchards(JSON.parse(orchardSnapshot));
  }catch{orchardBroken=true}
}
function saveOrchards(list) {
  try{
    if(orchardBroken||localStorage.getItem(orchardKey())!==orchardSnapshot){
      loadOrchards();
      if(dialog.open)dialog.close();
      render();notice('果樹の配置を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkOrchards(list), text=JSON.stringify(data);
    localStorage.setItem(orchardKey(),text);
    orchardSnapshot=text;orchards=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

const orchardOf=p=>orchards.find(o=>plain(o.field)===plain(p.name)), placeTrees=p=>orchardOf(p)?.trees||[];
// 果樹を配置できる場所。田んぼとハウスには出さない。
const orchardable=p=>!orchardBroken&&p?.kind==='field'&&!!p.shape&&!p.house&&p.use!=='store'&&placeFixed(p)!=='rice';
// 種類ごとの本数。多い順。
const treeCounts=trees=>[...trees.reduce((n,t)=>n.set(t.crop,(n.get(t.crop)||0)+1),new Map())].sort((a,b)=>b[1]-a[1]);
const treeText=trees=>treeCounts(trees).map(([k,n])=>`${crops[k].name} ${n}本`).join('・');
// 3Dに渡す木。m＝緯度と経度を、景色の中の長さ（m）に直す関数。キウイは棚の幹の場所として使う。
const treesIn3d=(p,m)=>placeTrees(p).filter(t=>t.crop!=='kiwi').map(t=>({crop:t.crop,at:m(t.at),stage:walkNow(p,t.crop),state:{...vegState(p,t.crop),...walkSigns(p)}}));
const vinesIn3d=(p,m)=>placeTrees(p).filter(t=>t.crop==='kiwi').map(t=>m(t.at));
// いちばん近い木との間（m）。木が1本なら Infinity。
const treeGap=trees=>trees.reduce((n,a,i)=>trees.slice(i+1).reduce((k,b)=>Math.min(k,Math.hypot(a.at[0]-b.at[0],a.at[1]-b.at[1])),n),Infinity);

function orchardSheet(p) {
  const had=orchardOf(p), [lat0,lon0]=middle(p.shape), east=111320*Math.cos(lat0*Math.PI/180), flat=q=>[(q[1]-lon0)*east,(q[0]-lat0)*110540];
  // 畑のいちばん長い辺が、画面にまっすぐ並ぶように回す。回すのは45度までなので、地図と同じく上がだいたい北になる。
  const own=p.shape.map(flat), long=own.map((a,i)=>{const b=own[(i+1)%own.length];return [b[0]-a[0],b[1]-a[1]]}).sort((a,b)=>Math.hypot(...b)-Math.hypot(...a))[0], way=Math.atan2(long[1],long[0]), turn=way-Math.round(way/(Math.PI/2))*Math.PI/2, cos=Math.cos(turn), sin=Math.sin(turn);
  const to=q=>{const [x,y]=flat(q);return [x*cos+y*sin,y*cos-x*sin]}, from=([u,v])=>[lat0+(u*sin+v*cos)/110540,lon0+(u*cos-v*sin)/east];
  const ring=p.shape.map(to), [x0,y0,x1,y1]=boxOf(ring), wide=x1-x0, tall=y1-y0, W=360, scale=Math.min((W-56)/wide,(Math.max(200,Math.min(420,innerHeight-530))-52)/tall), H=Math.round(Math.max(200,tall*scale+52));
  // 種類は、いま作っている作物に入れた木を先に出す。並び順は、開いている間は変えない。
  const picks=orchardCrops.filter(k=>activeCrops.includes(k)), kindsList=[...new Set([...picks,...orchardCrops])], fixed=orchardCrops.includes(placeFixed(p))?placeFixed(p):'';
  const q={crop:had?.grid?.crop||treeCounts(had?.trees||[])[0]?.[0]||fixed,one:!!had,trees:(had?.trees||[]).map(t=>({...t,at:to(t.at)})),
    grid:had?.grid?{...had.grid,quad:had.grid.quad.map(to)}:null,pick:-1,past:[],view:{z:1,x:W/2,y:H/2},changed:false};
  const around=places.filter(o=>o!==p&&o.shape).map(o=>({p:o,ring:o.shape.map(to)})), roads=placesRoads.filter(r=>r.kind!=='foot'&&r.kind!=='cross').map(r=>({wide:r.wide,line:r.line.map(to)}));

  // ---- まとめて並べる
  // 並べる範囲のはじめの形。上のはしと下のはしを少し内がわに取り、そこでの畑の幅に合わせる。もう木があれば、いちばん広くあいている側に取る。
  function area() {
    let [l,b0,r,t0]=[x0,y0,x1,y1];
    if(q.trees.length){
      const [u0,v0,u1,v1]=boxOf(q.trees.map(t=>t.at)), room=[[l,b0,u0-1,t0],[u1+1,b0,r,t0],[l,b0,r,v0-1],[l,v1+1,r,t0]].filter(b=>b[2]-b[0]>5&&b[3]-b[1]>5).sort((a,b)=>(b[2]-b[0])*(b[3]-b[1])-(a[2]-a[0])*(a[3]-a[1]))[0];
      if(room)[l,b0,r,t0]=room;
      // 次の並びは小さく置く。場所と大きさは、角を引いて合わせられる。
      const most=Math.max(10,(x1-x0)*.32,(y1-y0)*.32), short=(a,b)=>b-a>most?[(a+b-most)/2,(a+b+most)/2]:[a,b];
      [l,r]=short(l,r);[b0,t0]=short(b0,t0);
    }
    const wide=r-l, tall=t0-b0, edge=Math.min(2,Math.min(wide,tall)*.14);
    const cut=v=>{const us=ring.flatMap((a,i)=>{const b=ring[(i+1)%ring.length];return a[1]>v===b[1]>v?[]:[a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1])]});const s=[Math.max(l,Math.min(...us)),Math.min(r,Math.max(...us))];return us.length&&s[1]>s[0]?s:null};
    const line=(v,step)=>{for(let k=0;;k++){const at=v+step*k,s=cut(at);if(s&&(s[1]-s[0]>wide*.45||k>5)&&at>b0&&at<t0)return [[s[0]+edge,at],[s[1]-edge,at]];if(k>12)return [[l+edge,v],[r-edge,v]]}};
    const [a,b]=line(t0-edge,-tall*.05), [d,c]=line(b0+edge,tall*.05);
    return [a,b,c,d];
  }
  const mix=(a,b,t)=>a+(b-a)*t, spot=({quad:[a,b,c,d]},u,v)=>[0,1].map(k=>mix(mix(a[k],b[k],u),mix(d[k],c[k],u),v));
  // いまの並びの木だけを並べ直す。先に並べた木と1本ずつ足した木は残し、重なる所と畑の外には置かない。
  function lay() {
    const g=q.grid, others=q.trees.filter(t=>!t.g), list=[], part=(i,n)=>n>1?i/(n-1):.5;
    for(let r=0;r<g.rows;r++)for(let c=0;c<g.cols;c++){
      const at=spot(g,part(c,g.cols),part(r,g.rows));
      if(ringGap(ring,...at)<.3&&!others.some(t=>Math.hypot(t.at[0]-at[0],t.at[1]-at[1])<1))list.push({crop:g.crop,at,g:1});
    }
    q.trees=[...others,...list].slice(0,treesMost);q.pick=-1;
  }
  const keep=()=>{q.past.push({trees:q.trees,grid:q.grid&&{...q.grid},crop:q.crop});if(q.past.length>60)q.past.shift();q.changed=true};
  const begin=crop=>{const n=q.trees.length?2:3;q.crop=crop;q.grid={crop,rows:n,cols:n,quad:area()};lay()};
  if(!had&&q.crop)begin(q.crop);

  // ---- 描く
  const px=([u,v])=>[W/2+(W/2+(u-(x0+x1)/2)*scale-q.view.x)*q.view.z,H/2+(H/2-(v-(y0+y1)/2)*scale-q.view.y)*q.view.z];
  const back=([x,y])=>[(q.view.x+(x-W/2)/q.view.z-W/2)/scale+(x0+x1)/2,(y0+y1)/2-(q.view.y+(y-H/2)/q.view.z-H/2)/scale];
  const path=(list,end='Z')=>'M'+list.map(a=>px(a).map(n=>n.toFixed(1)).join(' ')).join('L')+end, f=n=>n.toFixed(1);
  sheet(`${esc(p.name)}に果樹を配置${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body orchard">
      <div class="tree-top"><p class="tree-count" role="status"></p><button type="button" class="outline" data-tree-undo>${icon('back',18)}元に戻す</button></div>
      <svg class="field-map tree-map" viewBox="0 0 ${W} ${H}" role="img"></svg>
      <div class="segmented wide" role="group" aria-label="直し方"><button type="button" data-tree-way="">まとめて並べる</button><button type="button" data-tree-way="1">1本ずつ直す</button></div>
      <div class="tree-panel"></div></div>
    <div class="sheet-foot"><button type="button" class="outline" data-action="close">やめる</button><button type="button" class="primary" data-tree-save>${icon('check',21)}この配置で決定</button></div>`,'large');
  const body=$('#sheet .orchard'), svg=body.querySelector('.tree-map'), panel=body.querySelector('.tree-panel'), startedIn=mode;
  function paint() {
    const {z}=q.view, unit=scale*z, r=Math.max(6.5,Math.min(17,treeGap(q.trees)*unit*.47,2.6*unit)), g=!q.one&&q.grid, word=treeText(q.trees);
    const shown=a=>{const [x,y]=px(a);return x>-20&&x<W+20&&y>-20&&y<H+20};
    svg.innerHTML=`<rect width="${W}" height="${H}" fill="#eef2df"/><g pointer-events="none">
      ${roads.map(o=>`<path d="${path(o.line,'')}" fill="none" stroke="#dcd6c4" stroke-width="${f(Math.max(2,o.wide*unit))}" stroke-linejoin="round"/>`).join('')}
      ${around.map(o=>`<path d="${path(o.ring)}" fill="${o.p.kind==='home'?'#e3d3c6':'#dfe6cd'}" stroke="#fff" stroke-width="1.5"/>`).join('')}
      <path d="${path(ring)}" fill="#e9dcc3" stroke="#a98f62" stroke-width="2.4" stroke-linejoin="round"/>
      ${around.map(o=>{const [x,y]=px(middle(o.ring)), b=boxOf(o.ring.map(px));return shown(middle(o.ring))&&b[2]-b[0]>[...shortName(o.p.name)].length*11&&x>16&&x<W-16&&y>12&&y<H-8?`<text class="map-detail" x="${f(x)}" y="${f(y+4)}">${shortName(o.p.name)}</text>`:''}).join('')}
      ${g?`<path d="${path(g.quad)}" fill="#fff" fill-opacity=".2" stroke="#2a764f" stroke-width="1.8" stroke-dasharray="5 4"/>`:''}
      ${q.trees.map((t,i)=>{if(!shown(t.at))return '';const [x,y]=px(t.at);return `<g transform="translate(${f(x)} ${f(y)})">${i===q.pick?`<circle r="${f(r+5)}" fill="#fff" stroke="#c9540c" stroke-width="3.5"/>`:''}<circle r="${f(r)}" fill="#8fbd74" stroke="#4f8743" stroke-width="1.2"/><image href="${pictures[t.crop]}" x="${f(-r*.8)}" y="${f(-r*.8)}" width="${f(r*1.6)}" height="${f(r*1.6)}"/></g>`}).join('')}
      ${g?g.quad.map(a=>{const [x,y]=px(a);return `<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#fff" stroke="#2a764f" stroke-width="3.5"/>`}).join(''):''}
      <g transform="translate(${W-22} 24) rotate(${f(turn*180/Math.PI)})"><path d="M0-14 6 6 0 2-6 6Z" fill="#c2683d" stroke="#fff" stroke-width="1.5"/></g><text class="map-detail" x="${W-22}" y="46">北</text></g>`;
    svg.setAttribute('aria-label',`${p.name}を真上から見た図　${word||'木はありません'}`);
    body.querySelector('.tree-count').textContent=word||'まだ木がありません';
    body.querySelector('[data-tree-undo]').disabled=!q.past.length;
    $('[data-tree-save]').disabled=!q.trees.length&&!had;
  }
  // 木と木の間。並べる範囲の、向かい合う2辺の平均で測る。
  function gaps() {
    const {quad:[a,b,c,d],rows,cols}=q.grid, far=(m,n)=>Math.hypot(m[0]-n[0],m[1]-n[1]), meter=n=>`${n.toFixed(1)}m`;
    return [rows>1?`縦 ${meter((far(a,d)+far(b,c))/2/(rows-1))}`:'',cols>1?`横 ${meter((far(a,b)+far(d,c))/2/(cols-1))}`:''].filter(Boolean).join('・');
  }
  const gapLine=()=>{const s=gaps();return s?`間隔 ${s}`:''};
  const side=(name,label)=>{const n=q.grid[name];return `<div class="tree-side"><b>${label}</b><button type="button" class="outline" data-tree-step="${name}:-1" aria-label="${label}を1本減らす">−</button>
    <input type="range" class="slide" name="tree-${name}" aria-label="${label}の本数" min="1" max="${sideMost}" step="1" value="${n}" style="--at:${slideAt(n,1,sideMost)}">
    <button type="button" class="outline" data-tree-step="${name}:1" aria-label="${label}を1本増やす">＋</button><output>${n}本</output></div>`};
  function controls() {
    const t=q.trees[q.pick], on=t?t.crop:q.one?q.crop:q.grid?.crop||'', list=kindsList;
    const kinds=`<div class="tree-kinds" role="group" aria-label="${t?'この木の種類':'木の種類'}">${list.map(k=>`<button type="button" data-tree-crop="${k}" aria-pressed="${k===on}">${pic(k)}${cropLabel(k)}</button>`).join('')}</div>`;
    body.querySelectorAll('[data-tree-way]').forEach(b=>b.setAttribute('aria-pressed',!!b.dataset.treeWay===q.one));
    panel.innerHTML=q.one?(t?`<div class="tree-picked"><span>${pic(t.crop)}<b>${cropLabel(t.crop)}</b></span><button type="button" class="outline" data-tree-drop>${icon('trash',20)}この木を消す</button></div>${kinds}<p class="tree-hint">木を指でなぞると、動かせます。<br>上の絵を押すと、この木の種類が変わります。</p>`
        :`${kinds}<p class="tree-hint">木を押すと、動かす・種類を変える・消すができます。<br>あいている所を押すと、${q.crop?cropLabel(q.crop)+'を':''}1本足します。</p>`)
      :kinds+(q.grid?`${side('rows','縦')}${side('cols','横')}<div class="tree-more"><p class="tree-hint tree-gap">${gapLine()}</p><button type="button" class="outline" data-tree-next>${icon('plus',18)}ほかの木</button></div>`:`<p class="tree-hint">木の種類を選ぶと、${q.trees.length?'あいている所':'畑'}に並びます。</p>`);
    panel.querySelector('.tree-kinds [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  const draw=()=>{paint();controls()};

  // ---- 指の動き。1本指で木・角・範囲を動かし、2本指で拡大する。
  const fingers=new Map();
  let grip=null, pinch=null;
  const point=e=>{const b=svg.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]};
  const near=(at,list,reach)=>list.reduce((n,a,i)=>{const [x,y]=px(a), d=Math.hypot(x-at[0],y-at[1]);return d<n.d?{i,d}:n},{i:-1,d:reach}).i;
  const hold=(z,seen,at)=>{z=Math.max(1,Math.min(6,z));const fit=(n,size)=>Math.min(size-size/2/z,Math.max(size/2/z,n));q.view={z,x:fit(seen[0]-(at[0]-W/2)/z,W),y:fit(seen[1]-(at[1]-H/2)/z,H)}};
  const base=at=>[q.view.x+(at[0]-W/2)/q.view.z,q.view.y+(at[1]-H/2)/q.view.z];
  const both=()=>{const [a,b]=[...fingers.values()];return {at:[(a[0]+b[0])/2,(a[1]+b[1])/2],far:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1]))}};
  svg.onpointerdown=e=>{
    if(e.pointerType==='mouse'&&e.button)return;
    const at=point(e);
    try{svg.setPointerCapture(e.pointerId)}catch{}
    fingers.set(e.pointerId,at);
    if(fingers.size===2){
      // 2本目の指が付いたら、1本目で動かした分は取り消して、拡大にする。
      if(grip?.moved&&grip.undo)Object.assign(q,q.past.pop());
      grip=null;const {at:mid,far}=both();pinch={far,z:q.view.z,spot:base(mid)};draw();return;
    }
    if(fingers.size>2)return;
    const corner=!q.one&&q.grid?near(at,q.grid.quad,24):-1, tree=near(at,q.trees.map(t=>t.at),22), here=back(at);
    grip={at,here,view:{...q.view},moved:false,undo:false,corner,tree,kind:corner>=0?'corner':q.one&&tree>=0?'tree':!q.one&&q.grid&&!ringGap(q.grid.quad,...here)?'area':'pan',
      quad:q.grid?.quad,from:tree>=0?q.trees[tree].at:null};
  };
  svg.onpointermove=e=>{
    if(!fingers.has(e.pointerId))return;
    const at=point(e);
    fingers.set(e.pointerId,at);
    if(pinch&&fingers.size>1){const {at:mid,far}=both();hold(pinch.z*far/pinch.far,pinch.spot,mid);paint();return}
    if(!grip)return;
    if(!grip.moved){
      if(Math.hypot(at[0]-grip.at[0],at[1]-grip.at[1])<6)return;
      grip.moved=true;
      if(grip.kind!=='pan'){keep();grip.undo=true;if(grip.kind==='tree'){q.pick=grip.tree;controls()}}
    }
    const here=back(at), shift=[here[0]-grip.here[0],here[1]-grip.here[1]], inside=([u,v])=>[Math.min(x1+1,Math.max(x0-1,u)),Math.min(y1+1,Math.max(y0-1,v))], moved=a=>[a[0]+shift[0],a[1]+shift[1]];
    if(grip.kind==='tree')q.trees=q.trees.map((t,i)=>i===grip.tree?{...t,at:inside(moved(grip.from))}:t);
    else if(grip.kind==='pan'){q.view=grip.view;hold(grip.view.z,base(grip.at),at)}
    else{
      q.grid={...q.grid,quad:grip.quad.map((a,i)=>grip.kind==='area'||i===grip.corner?inside(moved(a)):a)};lay();
      panel.querySelector('.tree-gap').textContent=gapLine();
    }
    paint();
  };
  svg.onpointerup=svg.onpointercancel=e=>{
    if(!fingers.delete(e.pointerId))return;
    if(pinch){if(!fingers.size)pinch=null;return}
    const g=grip;grip=null;
    if(!g||g.moved||e.type==='pointercancel')return;
    // 動かさずに離したら、押したことにする。木の上なら、その木を選ぶ。
    if(g.tree>=0&&g.corner<0){q.pick=q.one&&q.pick===g.tree?-1:g.tree;q.one=true;return draw()}
    if(!q.one)return;
    if(q.pick>=0){q.pick=-1;return draw()}
    if(ringGap(ring,...g.here)>.3||!q.crop||q.trees.length>=treesMost)return;
    keep();q.trees=[...q.trees,{crop:q.crop,at:g.here}];draw();
  };
  svg.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const at=point(e);hold(q.view.z*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))/90),base(at),at);paint()},{passive:false});

  // ---- 下の部品
  let sliding=false;
  panel.addEventListener('input',e=>{
    const name=e.target.name?.slice(5);
    if(!sliding){keep();sliding=true}
    q.grid={...q.grid,[name]:+e.target.value};lay();paint();
    e.target.closest('.tree-side').querySelector('output').textContent=`${e.target.value}本`;panel.querySelector('.tree-gap').textContent=gapLine();
  });
  panel.addEventListener('change',()=>{sliding=false});
  body.onclick=e=>{
    const d=e.target.closest('button')?.dataset;
    if(!d)return;
    if('treeUndo' in d){Object.assign(q,q.past.pop());q.pick=-1;q.changed=q.past.length>0}
    else if('treeWay' in d){q.one=!!d.treeWay;q.pick=-1}
    // いまの並びはそのまま残して、次の並びに移る。
    else if('treeNext' in d){keep();q.trees=q.trees.map(({g,...t})=>t);q.grid=null}
    else if('treeDrop' in d){keep();q.trees=q.trees.filter((_,i)=>i!==q.pick);q.pick=-1}
    else if(d.treeStep){const [name,n]=d.treeStep.split(':'), next=q.grid[name]+ +n;if(next<1||next>sideMost)return;keep();q.grid={...q.grid,[name]:next};lay();draw();return body.querySelector(`[data-tree-step="${d.treeStep}"]`).focus({preventScroll:true})}
    else if(d.treeCrop){
      const k=d.treeCrop, t=q.trees[q.pick];
      if(t){if(t.crop===k)return;keep();q.trees=q.trees.map((o,i)=>i===q.pick?{crop:k,at:o.at}:o)}
      else if(q.one)q.crop=k;
      else{
        if(q.grid?.crop===k)return;
        keep();
        // いまの並びの木は、選び直した種類に変える。
        q.crop=k;
        if(q.grid){q.grid={...q.grid,crop:k};lay()}else begin(k);
      }
    }
    else return;
    draw();
  };
  $('[data-tree-save]').onclick=()=>{
    if(!places.includes(p)){editorGuard=null;dialog.close();return notice('地図が変わりました。もう一度開いてください。')}
    const trees=q.trees.map(t=>({...t,at:from(t.at)})), rest=orchards.filter(o=>o!==orchardOf(p)), grid=q.grid&&{...q.grid,quad:q.grid.quad.map(from)};
    if(!saveOrchards(trees.length?[...rest,{field:p.name,trees,...(grid?{grid}:{})}]:rest))return;
    // 植えた木は「いま作っている作物」に入れ、作物の決まっていない畑は、いちばん多い木の畑にする。
    const counts=treeCounts(trees), more=counts.map(([k])=>k).filter(k=>!activeCrops.includes(k)), now=placeFixed(p), top=counts[0]?.[0];
    if(more.length)save(entries,buildBoard({...board,active:[...activeCrops,...more]}));
    if(top&&!p.use&&now!==top&&(!now||orchardCrops.includes(now)))savePlaces(places.map(x=>x===p?{...x,crop:top}:x));
    editorGuard=null;dialog.close();render();
    const at=places.find(x=>x.name===p.name);
    notice(trees.length?`「${p.name}」に${treeText(trees)}を配置しました`:`「${p.name}」の木をなくしました`,...(trees.length&&strollable(at)?['見に行く',()=>openStroll(at)]:[]));
  };
  // 決める前に閉じてしまったら、続きに戻れるようにする。
  editorGuard=()=>{
    if(!q.changed||mode!==startedIn||!places.includes(p))return;
    const {trees,grid,crop,one,past}=q;
    notice('配置を保存していません','続きに戻る',()=>{if(mode===startedIn&&places.includes(p))orchardSheet(p).again({trees,grid,crop,one,past,changed:true})});
  };
  draw();
  return {again(kept){Object.assign(q,kept);draw()}};
}
