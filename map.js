'use strict';

// 畑の地図。場所と形はこの端末の中だけに置き、絵は毎回ここで描く。外の地図や写真は読み込まない。
let places=[], placesAround=[], placesCredit='', placesRoads=[], placesBuilt=[], placesThings=[], placesSoil='', placesSnapshot=null, placesBroken=false;
const placesKey=()=>storageKey+'places.'+mode;
const mapWidth=360, smallest=58;
const gardenColor='#cfc3e4';
const mapColors={negi:'#a5cd90',kiwi:'#c0cd7c',carrot:'#f1b384',onion:'#ecce83',rice:'#a5d3d8',tree:'#dcc8a2',other:'#a3cfb8',none:'#d3dabd'};
const cropColor=crop=>!crop?mapColors.none:crops[crop]?.tree?mapColors.tree:isGarden(crop)?gardenColor:mapColors[crop]||mapColors.other;
// 家庭菜園の畑は、何種類もの野菜を一緒に作る所。
const gardenUse=['家庭菜園',gardenColor];
// ハウスは畑と違い、育苗や道具置き場にも使う。
const houseUses={nursery:['育苗','#d3e7b4'],store:['道具置き場','#e7dac2'],garden:gardenUse};
// 畑には、いま休ませている所もある。
const fieldUses={rest:['休耕地','#dfd3b4'],garden:gardenUse};
const usesOf=p=>p.house?houseUses:p.kind==='field'?fieldUses:{};
const houseName=/(ハウス|温室)\s*[0-9０-９]*$/;

function checkPoint(p) {
  if(!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<20||p[0]>46||p[1]<122||p[1]>154)throw Error();
  return p.map(n=>Math.round(n*1e6)/1e6);
}
function checkRing(ring,max) {
  if(!Array.isArray(ring)||ring.length<3||ring.length>max)throw Error();
  return ring.map(checkPoint);
}
// 道の種類：農道・庭・舗装・歩道・横断歩道・形を描かない歩ける所
const roadKinds=['path','yard','road','side','cross','foot'];
// 散歩の3Dだけで使う見た目。使う項目と、数の幅・色の書き方を決めておき、外れたファイルは読まない。
const within=(v,[lo,hi])=>{if(typeof v!=='number'||!(v>=lo&&v<=hi))throw Error();return v}, oneOf=(v,list)=>{if(!list.includes(v))throw Error();return v};
const hue=v=>{if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))throw Error();return v}, some=(v,most)=>{if(!Array.isArray(v)||v.length>most)throw Error();return v}, flag=v=>oneOf(v,[true,false]);
// 知らない項目があれば、このアプリより新しいファイル。黙って捨てると、入ったように見えてしまう。
const newerMap='このファイルは、新しい版の農作業日誌で読み込めます。アプリを閉じて、開き直してから、もう一度選んでください。';
const checked=(value,rules)=>{
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error();
  return Object.fromEntries(Object.entries(value).map(([k,v])=>{if(!Object.hasOwn(rules,k))throw Error(newerMap);return [k,rules[k](v)]}));
};
const span=(lo,hi)=>v=>within(v,[lo,hi]), degrees=span(-360,360), edges=v=>some(v,40).map(span(0,300));
const lookRules={
  high:span(.5,20),rise:span(0,8),over:span(0,3),side:span(.5,4),skirt:span(0,3),floors:v=>oneOf(v,[1,2,3,4]),face:degrees,
  story:span(2,5),clad:flag,glaze:hue,wall:hue,base:hue,box:hue,sash:hue,roof:hue,band:hue,trim:hue,lining:hue,tape:hue,post:hue,
  tile:flag,flat:flag,low:flag,posts:flag,lean:flag,wood:flag,across:flag,floor:flag,monitor:v=>{if(some(v,2).length!==2)throw Error();return [within(v[0],[.2,10]),within(v[1],[.1,3])]},
  holes:v=>some(v,20).map(h=>{const q=checked(h,{to:degrees,at:span(0,100),wide:span(.1,40),low:span(0,10),high:span(.2,12),kind:k=>oneOf(k,['open','glass','door','slide'])});if(q.to===undefined||q.at===undefined||!q.wide||!q.high)throw Error();return q}),
  film:v=>oneOf(v,['clear','white','shade']),age:v=>oneOf(v,['old','young']),
  shutters:v=>{if(some(v,4).length!==4)throw Error();return [within(v[0],[0,40]),within(v[1],[.5,40]),oneOf(v[2],[1,2,3,4,5,6]),within(v[3],[1,10])]},
  ends:v=>some(v,2).map(e=>checked(e,{to:degrees,gap:g=>{if(some(g,2).length!==2||!(g[0]<g[1]))throw Error();return g.map(span(-1,1))},high:span(.5,20),door:q=>oneOf(q,[-1,1]),film:q=>oneOf(q,['clear','white'])})),
  fronts:v=>some(v,20).map(f=>checked(f,{edge:span(0,300),sash:hue,base:hue,box:hue,inside:hue,deep:span(.5,12),gap:span(0,6),nook:q=>{if(some(q,2).length!==2)throw Error();return [within(q[0],[.3,10]),within(q[1],[.3,6])]},walls:q=>{if(some(q,2).length!==2)throw Error();return q.map(hue)},floor:v=>oneOf(v,[0,1,2,3]),parts:q=>{if(typeof q!=='string'||!/^[wbtskdon]\d{0,2}(\.\d)?( [wbtskdon]\d{0,2}(\.\d)?){0,19}$/.test(q)||q.split(' ').some(w=>!(+w.slice(1)>0)))throw Error();return q}})),
  net:v=>checked(v,{color:hue,rolled:edges,down:edges,full:edges}),parts:v=>some(v,6).map(r=>checkRing(r,12))};
const checkLook=look=>look===undefined?{}:{look:checked(look,lookRules)};
// 庭木・電柱・道具など、道から見える物。
const thingRules={kind:v=>{if(typeof v!=='string'||!/^[a-z]{2,12}$/.test(v))throw Error();return v},at:v=>checkPoint(v),ring:v=>checkRing(v,40),line:v=>{if(some(v,60).length<2)throw Error();return v.map(checkPoint)},
  turn:degrees,high:span(.1,20),wide:span(.1,12),long:span(.2,30),tall:span(0,6),size:span(.2,4),n:span(0,40),color:v=>v==='dark'||v==='gold'?v:hue(v),tone:v=>oneOf(v,['lawn','moss','gravel','soil','puddle','green','leafy','concrete','leaf'])};
const checkThings=list=>some(list,400).map(t=>{
  const got=checked(t,thingRules);
  if(!got.kind||!(got.kind==='patch'?got.ring&&got.tone:['wire','hedge','fence'].includes(got.kind)?got.line:got.kind==='canopy'?got.ring:got.at))throw Error();
  return got;
});
const mapParts=['type','list','around','credit','roads','built','things','soil','weather'];
function checkPlaces(data) {
  if(!data||!Array.isArray(data.list)||data.list.length>80)throw Error();
  const names=new Set();
  const list=data.list.map(p=>{
    const name=typeof p?.name==='string'?p.name.trim():'';
    if(!name||name.length>40||names.has(name)||!['field','home'].includes(p.kind))throw Error();
    names.add(name);
    const shape=p.shape?checkRing(p.shape,300):null, crop=p.crop??'';
    if(typeof crop!=='string'||!/^[\w-]{0,200}$/.test(crop))throw Error();
    const house=p.kind==='field'&&p.house===true, use=Object.hasOwn(usesOf({kind:p.kind,house}),p.use??'')?p.use:'';
    return {name,kind:p.kind,at:checkPoint(p.at),shape,crop:p.kind==='field'&&!use?currentCrop(crop):'',...(house?{house,use}:use?{use}:{}),...checkLook(p.look)};
  });
  const near=data.around===undefined?[]:data.around;
  if(!Array.isArray(near)||near.length>3000)throw Error();
  // 公開データの形を使ったときの出典と注意書き。使う人に見せるのが利用の条件。
  const credit=data.credit??'';
  if(typeof credit!=='string'||credit.length>300)throw Error();
  // 散歩する道と、まわりの建物。古いファイルには無い。
  const roads=data.roads??[], built=data.built??[];
  if(!Array.isArray(roads)||roads.length>300||!Array.isArray(built)||built.length>600)throw Error();
  return {list,around:near.map(r=>checkRing(r,80)),credit,
    roads:roads.map(r=>{
      if(typeof r?.kind==='string'&&!roadKinds.includes(r.kind))throw Error(newerMap);
      if(!roadKinds.includes(r?.kind)||!(r.wide>=1&&r.wide<=30)||!Array.isArray(r.line)||r.line.length<2||r.line.length>200)throw Error();
      return {kind:r.kind,wide:r.wide,...(r.walk===false?{walk:false}:{}),line:r.line.map(checkPoint)};
    }),
    built:built.map(b=>{if(!['home','shed','house'].includes(b?.type))throw Error();return {type:b.type,shape:checkRing(b.shape,80),...checkLook(b.look)}}),
    things:checkThings(data.things??[]),soil:oneOf(data.soil??'',['','dark'])};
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
    {name:'家',kind:'home',at:at([26,0]),shape:null}],around:near.map(r=>r.map(at)),
    roads:[['path',3.4,[-300,-86],[-155,-64],[-19,-72],[4,-75],[80,-68],[170,-59],[178,-48]],['path',3.4,[-9,-200],[-6,-74],[-20,36],[-24,60],[-24,170]],['path',3,[-151,-64],[-164,48],[-172,64],[-164,176]],
      ['path',3,[-164,53],[-22,46],[10,45],[60,41],[72,30],[170,22],[224,19]],['path',3,[170,-59],[173,22]],['yard',3,[-13,-2],[12,-1]]].map(([kind,wide,...line])=>({kind,wide,line:line.map(at)}))});
}
function loadPlaces() {
  placesBroken=false;places=[];placesAround=[];placesCredit='';placesRoads=[];placesBuilt=[];placesThings=[];placesSoil='';mapView=null;
  try{
    placesSnapshot=localStorage.getItem(placesKey());
    const data=placesSnapshot!==null?checkPlaces(JSON.parse(placesSnapshot)):isDemo()?samplePlaces():{list:[],around:[]};
    places=data.list;placesAround=data.around;placesCredit=data.credit;placesRoads=data.roads||[];placesBuilt=data.built||[];placesThings=data.things||[];placesSoil=data.soil||'';
  }catch{placesBroken=true}
}
function savePlaces(list,near=placesAround,credit=placesCredit,roads=placesRoads,built=placesBuilt,things=placesThings,soil=placesSoil) {
  try{
    if(placesBroken||localStorage.getItem(placesKey())!==placesSnapshot){
      loadPlaces();notice('地図を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkPlaces({list,around:near,credit,roads,built,things,soil}), text=JSON.stringify(data);
    if(data.list.length!==places.length)mapView=null;
    localStorage.setItem(placesKey(),text);
    placesSnapshot=text;places=data.list;placesAround=data.around;placesCredit=data.credit;placesRoads=data.roads;placesBuilt=data.built;placesThings=data.things;placesSoil=data.soil;
    return true;
  }catch{notice('地図を保存できません。名前と場所をご確認ください。');return false}
}

// ---- 今日の仕事と結びつける
const inPlace=(r,p)=>plain(r.field)===plain(p.name);
// 地図を指で動かしている間は1秒に何十回も描き直すので、記録から調べたことを覚えておく。
let placeNotes=null;
function noted(kind,p,find) {
  if(!placeNotes)return find();
  const key=kind+places.indexOf(p);
  if(!placeNotes.has(key))placeNotes.set(key,find());
  return placeNotes.get(key);
}
const placeTasks=p=>noted('tasks',p,()=>homeTasks(today()).filter(r=>inPlace(r,p)));
const placeLast=p=>noted('last',p,()=>worked().find(r=>inPlace(r,p)));
const fieldPlace=name=>name?places.find(p=>p.kind==='field'&&plain(p.name)===plain(name)):undefined;
// 田んぼやキウイのように、毎年同じ物を作る畑に決めた作物。決めていなければ空。
const placeFixed=p=>p&&cropKeys.includes(p.crop)?p.crop:'';
// 記録を始めるときに入れておく畑。前回の畑、無ければその作物に決めた畑。ほかの作物に決めた畑は出さない。
function suits(name,crop) {
  const p=fieldPlace(name);
  return ['',crop].includes(placeFixed(p))&&!['store','rest',isGarden(crop)?'':'garden'].includes(p?.use||undefined);
}
const usualFields=crop=>[...fields(crop).filter(n=>suits(n,crop)),...places.filter(p=>placeFixed(p)===crop).map(p=>p.name),...places.filter(p=>isGarden(crop)&&p.use==='garden').map(p=>p.name)];
// 木は庭や鉢にもあるので、記録か地図で決まるまで、家庭菜園を選んでおかない。
const usualField=crop=>{const [name='']=usualFields(crop);return !crops[crop]?.tree||fields(crop).includes(name)||placeFixed(fieldPlace(name))===crop?name:''};
// 地図に描く絵の作物。使い道を決めた所は、家庭菜園だけ野菜のかごを出す。
const pictureOf=p=>p.use==='garden'?'garden':p.use?'':placeCrop(p);
function placeCrop(p) {
  if(placeFixed(p))return placeFixed(p);
  const now=placeTasks(p);
  return (now.find(r=>!r.done)||now[0]||placeLast(p))?.crop||'';
}

// ---- 描く
const boxOf=list=>{const xs=list.map(q=>q[0]),ys=list.map(q=>q[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
const thin=ring=>{const b=boxOf(ring);return Math.min(b[2]-b[0],b[3]-b[1])};
function flatten(list) {
  const lat=list.reduce((n,p)=>n+p.at[0],0)/list.length, lng=list.reduce((n,p)=>n+p.at[1],0)/list.length, east=111320*Math.cos(lat*Math.PI/180);
  return p=>[(p[1]-lng)*east,(lat-p[0])*110540];
}
function mapItem(p,flat) {
  const [x,y]=flat(p.at), [w,h]=p.house?[3,10]:[22,16];
  return {p,x,y,ring:p.shape?p.shape.map(flat):p.kind==='home'?[[x,y]]:[[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]]};
}
// ハウスと、そのまわりの建物。小さいうちは「ハウス5棟」とまとめ、近づくと1棟ずつ描く。
function houseGroup(list) {
  const houses=list.filter(p=>p.house);
  return houses.length?list.filter(p=>p.house||p.kind==='home'&&p.shape&&houses.some(h=>meters(h,p)<45)):[];
}
const meters=(a,b)=>Math.hypot((a.at[0]-b.at[0])*110540,(a.at[1]-b.at[1])*111320*Math.cos(a.at[0]*Math.PI/180));
// 家のまわりから離れた畑は、下の小さい地図に分ける。1枚に収めると、どの畑も豆粒になる。
function placeGroups() {
  let groups=[];
  for(const p of places){
    const touch=groups.filter(g=>g.some(q=>meters(p,q)<700));
    groups=[...groups.filter(g=>!touch.includes(g)),[...touch.flat(),p]];
  }
  // 分けるのは、半分より多くが家のまわりに固まっているときだけ。散らばった並びは、1枚で互いの向きを見せる。
  const main=groups.find(g=>g.length>places.length/2);
  if(!main||main.length<3||!main.some(p=>p.kind==='home')&&places.some(p=>p.kind==='home'))return {main:places,far:[]};
  const first=g=>Math.min(...g.map(p=>places.indexOf(p)));
  return {main:places.filter(p=>main.includes(p)),far:groups.filter(g=>g!==main).sort((a,b)=>first(a)-first(b))};
}
// 建物の名前は、下・上・左・右のうち、畑やほかの名前にいちばん重ならない所へ出す。
function placeNames(items,taken,width,height) {
  const letters=(name,x,y)=>{const w=Math.min(8,[...name].length)*13;return [x-w/2,y-11,x+w/2,y+3]};
  taken=[...taken,...items.map(i=>boxOf(i.ring))];
  for(const item of items){
    const b=boxOf(item.seen||item.ring), half=Math.min(8,[...item.p.name].length)*6.5, cx=(b[0]+b[2])/2, cy=(b[1]+b[3])/2+4.5;
    const spots=[[cx,b[3]+14],[cx,b[1]-5],[b[0]-4-half,cy],[b[2]+4+half,cy]].map(([x,y])=>{
      const t=letters(item.p.name,x,y), out=Math.max(0,-t[0])+Math.max(0,t[2]-width)+Math.max(0,-t[1])+Math.max(0,t[3]-height);
      return {x,y,t,cost:out*100+taken.reduce((n,r)=>n+Math.max(0,Math.min(t[2],r[2])-Math.max(t[0],r[0]))*Math.max(0,Math.min(t[3],r[3])-Math.max(t[1],r[1])),0)};
    });
    item.label=spots.reduce((a,c)=>c.cost<a.cost-.5?c:a);
    taken.push(item.label.t);
  }
}
// 四角い窓からはみ出した分を切り落とす。畑の一部だけが見えているとき、名前を見えている所へ出すのに使う。
function clipRing(ring,width,height) {
  for(const [k,edge,side] of [[0,0,1],[0,width,-1],[1,0,1],[1,height,-1]]){
    const inside=q=>(q[k]-edge)*side>=0, kept=[];
    ring.forEach((q,i)=>{
      const p=ring[(i+ring.length-1)%ring.length], t=(edge-p[k])/(q[k]-p[k]);
      if(inside(p)!==inside(q))kept.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);
      if(inside(q))kept.push(q);
    });
    ring=kept;
  }
  return ring;
}
// view は拡大の様子。z＝倍率、x・y＝全体の地図のどこを真ん中に見ているか。空なら全体。
// 畑の形だけを大きくし、文字と印の大きさは変えない。
function mapLayout(list,view=null) {
  const flat=flatten(list), items=list.map(p=>mapItem(p,flat));
  const points=items.flatMap(i=>i.ring);
  const box=boxOf;
  const [x1,y1,x2,y2]=box(points), group=houseGroup(list), only=list.every(p=>p.house||p.kind==='home');
  const scale=Math.min((mapWidth-52)/Math.max(x2-x1,only?26:90),324/Math.max(y2-y1,only?26:70));
  // 縦に長い並びでも畑が小さくならないよう、地図の高さは並びに合わせる。
  const mapHeight=Math.round(Math.min(380,Math.max(group.length?320:250,(y2-y1)*scale+56)));
  const z=view?.z||1, whole=q=>[mapWidth/2+(q[0]-(x1+x2)/2)*scale,mapHeight/2+(q[1]-(y1+y2)/2)*scale];
  const place=q=>{const [x,y]=whole(q);return view?[mapWidth/2+(x-view.x)*z,mapHeight/2+(y-view.y)*z]:[x,y]};
  // ハウスのまわりが、ちょうど1枚に収まる見方。
  let houses=null;
  if(group.length){
    const b=box(items.filter(i=>group.includes(i.p)).flatMap(i=>i.ring.map(whole)));
    houses={z:Math.max(1,Math.min((mapWidth-44)/(b[2]-b[0]),(mapHeight-44)/(b[3]-b[1]),14/scale)),x:(b[0]+b[2])/2,y:(b[1]+b[3])/2};
  }
  const most=Math.max(4,14/scale,houses?houses.z*1.5:0);
  let rough=false;
  for(const item of items){
    item.spot=whole([item.x,item.y]);
    [item.x,item.y]=place([item.x,item.y]);
    item.ring=item.ring.map(place);
    // 近づいたときは、配置した木も1本ずつ出す。
    if(view&&item.p.kind==='field'){const trees=placeTrees(item.p).map(t=>({crop:t.crop,at:place(flat(t.at))}));if(trees.length){const r=Math.min(treeGap(trees)*.44,scale*z*1.7,11);if(r>2)item.trees=trees.map(t=>({...t,r}))}}
    if(item.p.kind==='home'){item.w=20;item.h=20;continue}
    const b=box(item.ring), size=Math.max(b[2]-b[0],b[3]-b[1]);
    item.size=size;
  }
  const cover=(a,b)=>{
    const [p,q]=[box(a.ring),box(b.ring)];
    return Math.min(p[2],q[2])-Math.max(p[0],q[0])>1&&Math.min(p[3],q[3])-Math.max(p[1],q[1])>1;
  };
  // 形まで入った畑は実際の並びのまま描く。豆粒になるときと、場所だけの四角い印が重なるときだけ、広げて離す。
  const zoomed=!!houses&&z<houses.z*.7&&items.some(i=>i.p.house&&thin(i.ring)<26);
  for(const item of items)item.tucked=zoomed&&group.includes(item.p)&&(!!item.p.house||Math.max(...[0,1].map(k=>box(item.ring)[k+2]-box(item.ring)[k]))<16);
  const plots=items.filter(i=>i.p.kind==='field'&&!i.tucked);
  rough=!view&&(plots.some(i=>i.size<(i.p.shape?24:40))||plots.some((a,i)=>plots.slice(i+1).some(b=>(!a.p.shape||!b.p.shape)&&cover(a,b))));
  for(const item of items){
    item.building=!rough&&!item.tucked&&item.p.kind==='home'&&!!item.p.shape;
    if(!item.building)continue;
    // 小屋のような小さい建物も、見える大きさにする。
    const b=box(item.ring), grow=Math.max(1,11/Math.max(b[2]-b[0],b[3]-b[1]));
    item.ring=item.ring.map(q=>[item.x+(q[0]-item.x)*grow,item.y+(q[1]-item.y)*grow]);
  }
  if(rough)for(const item of plots){
    const {size}=item;
    if(size<smallest){
      const grow=smallest/size;
      item.ring=item.ring.map(q=>[item.x+(q[0]-item.x)*grow,item.y+(q[1]-item.y)*grow]);
    }
    item.w=Math.max(...item.ring.map(q=>Math.abs(q[0]-item.x)))+3;
    item.h=Math.max(...item.ring.map(q=>Math.abs(q[1]-item.y)))+3;
  }
  const many=group.filter(p=>p.house), houseLabel=many.length>1?`ハウス${many.length}棟`:many[0]?.name;
  let frame=null;
  if(rough){
    // 広げて描くときは、ハウスは1つの印にまとめる。小屋は家と同じ印に戻す。
    for(const item of items)if(item.tucked&&!item.p.house){item.tucked=false;item.w=item.h=20}
    const loose=items.filter(i=>!i.tucked), hidden=items.filter(i=>i.tucked);
    if(hidden.length){
      const b=box(hidden.flatMap(i=>i.ring)), x=(b[0]+b[2])/2, y=(b[1]+b[3])/2, w=Math.min(8,[...houseLabel].length)*6.5+7;
      frame={p:{name:houseLabel},x,y,w,h:17,ring:[[x-w,y-15],[x+w,y-15],[x+w,y+15],[x-w,y+15]],mark:true};
      loose.push(frame);
    }
    const move=(item,dx,dy)=>{
      const nx=Math.min(mapWidth-item.w-6,Math.max(item.w+6,item.x+dx)), ny=Math.min(mapHeight-item.h-10,Math.max(item.h+10,item.y+dy));
      item.ring=item.ring.map(q=>[q[0]+nx-item.x,q[1]+ny-item.y]);item.x=nx;item.y=ny;
    };
    // 重なった分だけ、少なく済む向きへ離す。離しすぎると、東西南北の並びが実際と変わってしまう。
    for(let n=0;n<400;n++){
      let hit=false;
      loose.forEach((a,i)=>loose.slice(i+1).forEach(b=>{
        const dx=b.x-a.x,dy=b.y-a.y, overX=a.w+b.w-Math.abs(dx), overY=a.h+b.h-Math.abs(dy);
        if(overX<=.5||overY<=.5)return;
        hit=true;
        const sx=overX<overY?(dx<0?-1:1)*overX/2:0, sy=overX<overY?0:(dy<0?-1:1)*overY/2;
        move(a,-sx,-sy);move(b,sx,sy);
      }));
      if(!hit)break;
    }
    loose.forEach(i=>move(i,0,0));
  }
  // 家の名前は印の下に出すので、下の端で切れないように持ち上げる。
  if(!view)for(const item of items)if(item.p.kind==='home'&&!item.building)item.y=Math.min(item.y,mapHeight-37);
  // 拡大しているときは、窓の外の畑を省き、一部だけ見えている畑は見えている所に名前を出す。
  if(view)for(const item of items){
    const b=box(item.ring), point=item.p.kind==='home'&&!item.building;
    item.near=true;
    item.away=point?item.x<-20||item.x>mapWidth+20||item.y<-20||item.y>mapHeight+20:b[2]<1||b[0]>mapWidth-1||b[3]<1||b[1]>mapHeight-1;
    if(point||item.away||b[0]>=0&&b[1]>=0&&b[2]<=mapWidth&&b[3]<=mapHeight)continue;
    const seen=clipRing(item.ring,mapWidth,mapHeight);
    if(seen.length<3)item.away=true;
    else{item.seen=seen;[item.x,item.y]=middle(seen)}
  }
  const shown=items.filter(i=>!i.away), tucked=rough?[]:shown.filter(i=>i.tucked), named=shown.filter(i=>i.building);
  if(tucked.length){
    const b=box(tucked.flatMap(i=>i.ring));
    frame={p:{name:houseLabel},ring:[[b[0]-3,b[1]-3],[b[2]+3,b[1]-3],[b[2]+3,b[3]+3],[b[0]-3,b[3]+3]]};
  }
  placeNames([...named,...(frame&&!frame.mark?[frame]:[])],shown.filter(i=>!i.tucked&&!i.building).flatMap(i=>{
    const w=Math.min(8,[...i.p.name].length)*6.5;
    return i.p.kind==='field'?[box(i.seen||i.ring),[i.x-w,i.y-6,i.x+w,i.y+8]]:[[i.x-17,i.y-17,i.x+17,i.y+34]];
  }),mapWidth,mapHeight);
  const near=rough?[]:placesAround.map(r=>r.map(q=>place(flat(q)))).filter(r=>r.some(q=>q[0]>-20&&q[0]<mapWidth+20&&q[1]>-20&&q[1]<mapHeight+20));
  return {items:shown,near,rough,mapHeight,frame,houses,most};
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
const shortName=name=>esc([...name].length>8?[...name].slice(0,7).join('')+'…':name);
const taskWords=tasks=>{const left=bundles(tasks.filter(r=>!r.done)).length;return tasks.length?left?`今日の作業 残り${left}件`:'今日の作業は完了':'今日の予定なし'};
function taskMark(tasks,x,y) {
  const left=bundles(tasks.filter(r=>!r.done)).length;
  return tasks.length?`<g class="map-mark"><circle cx="${x}" cy="${y}" r="11.5"/>${left?`<text x="${x}" y="${(+y+5).toFixed(1)}">${left}</text>`:
    `<path transform="translate(${(x-7.5).toFixed(1)} ${(y-7.5).toFixed(1)}) scale(.62)" d="m4.5 12.5 5 5L20 6.5"/>`}</g>`:'';
}
// 片づいていないメモがある畑には「！」を付ける。
const signMark=(p,x,y)=>signsOf(p).length?`<g class="map-sign"><circle cx="${x}" cy="${y}" r="9.5"/><path d="M${x} ${(+y-5).toFixed(1)}v5.6m0 3.6v.4"/></g>`:'';
const signWords=p=>signsOf(p).map(s=>' '+signText(s)).join('');
const taskState=tasks=>tasks.length?tasks.some(r=>!r.done)?'today':'finished':'';
function buildingShape({p,ring,x,y,label},i) {
  return `<g class="map-home" data-place="${i}" role="button" tabindex="0" aria-label="${esc(p.name)}"><path class="building" d="${mapPath(ring)}"/>
    ${thin(ring)>13?`<path transform="translate(${(x-6).toFixed(1)} ${(y-6.5).toFixed(1)}) scale(.5)" d="M3 11 12 3l9 8v10h-6v-7H9v7H3Z" fill="#fff"/>`:''}
    <text x="${label.x.toFixed(1)}" y="${label.y.toFixed(1)}">${shortName(p.name)}</text></g>`;
}
function fieldColor(p) {
  const crop=p.use?'':placeCrop(p);
  return p.use?usesOf(p)[p.use][1]:cropColor(crop);
}
function homeShape({p,x,y},i) {
  return `<g class="map-home" data-place="${i}" role="button" tabindex="0" aria-label="${esc(p.name)}">
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="#fff"/>
    <path transform="translate(${(x-10).toFixed(1)} ${(y-11).toFixed(1)}) scale(.84)" d="M3 11 12 3l9 8v10h-6v-7H9v7H3Z" fill="#c2683d"/>
    <text x="${x.toFixed(1)}" y="${(y+30).toFixed(1)}">${shortName(p.name)}</text></g>`;
}
// 近づいたときだけ、作っている物と、今日の作業か前回の作業を書く。
function placeDetails(p,letters) {
  const next=placeTasks(p).find(r=>!r.done), r=next||placeLast(p), crop=placeCrop(p);
  const trees=placeTrees(p);
  return [trees.length&&(!p.use||p.use==='rest')?treeText(trees):p.use?usesOf(p)[p.use][0]:crop?crops[crop].name:'',
    r?`${next?'今日':relative(r.date)} ${p.use==='garden'?crops[r.crop].name+'の':''}${workNames(mates(r))}`:''].filter(Boolean)
    .map(s=>esc([...s].length>letters?[...s].slice(0,letters-1).join('')+'…':s));
}
const detailText=(lines,x,y)=>lines.map((s,n)=>`<text class="map-detail" x="${x.toFixed(1)}" y="${(y+n*15).toFixed(1)}">${s}</text>`).join('');
// 配置した木の点。畑の名前の下に敷く。
const treeDots=trees=>trees?`<g class="map-trees">${trees.filter(({at:[x,y]})=>x>-12&&x<mapWidth+12&&y>-12).map(({at:[x,y],r,crop})=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>${r>7?`<image href="${pictures[crop]}" x="${(x-r*.8).toFixed(1)}" y="${(y-r*.8).toFixed(1)}" width="${(r*1.6).toFixed(1)}" height="${(r*1.6).toFixed(1)}"/>`:''}`).join('')}</g>`:'';
function fieldShape({p,ring,x,y,trees,seen=ring,near=false},i,right=mapWidth) {
  const tasks=placeTasks(p), crop=trees?'':pictureOf(p), d=mapPath(ring), b=boxOf(seen), w=b[2]-b[0], h=b[3]-b[1];
  const lines=near&&w>110&&h>88?placeDetails(p,Math.min(13,Math.floor((w-14)/12))):[], more=lines.length*15, picture=crop&&h-more>38&&w>28;
  // 絵と名前を合わせた高さが畑からはみ出すときは、絵を小さくする。
  const size=picture?Math.min(more?42:30,h-more-20):0, top=y-(size+14+more)/2, base=picture||more?top+size+13:y+5;
  // 端に少しだけ見えている畑には、名前を出さない。
  const named=seen===ring||(h>20&&w>Math.min(8,[...p.name].length)*13);
  // 木の点に重なる名前には、読めるように白い下敷きを敷く。
  const plate=trees?Math.round(Math.max([...shortName(p.name)].length*13,...lines.map(s=>[...String(s)].reduce((n,c)=>n+(c<'\u0100'?7:12),0)))+14):0;
  // 絵が入らない小さい畑では、件数の丸を右横へ出して、自分と隣の畑の名前を隠さない。
  const bx=Math.min(right-13,b[2]+(picture?-3:9)).toFixed(1), by=(picture?Math.max(13,b[1]+5):y).toFixed(1);
  return `<g class="map-field ${taskState(tasks)}${more?' close':''}" data-place="${i}" role="button" tabindex="0"
    aria-label="${esc(p.name)} ${p.use?usesOf(p)[p.use][0]+' ':''}${taskWords(tasks)}${esc(signWords(p))}">
    <path d="${d}" fill="${fieldColor(p)}"/>${p.use==='rest'?'':`<pattern id="rows-${i}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="translate(${ring[0].map(n=>n.toFixed(1)).join(' ')}) rotate(${furrow(ring)})"><path d="M0 3.5H7" stroke="#fff" stroke-opacity=".42" stroke-width="2.2"/></pattern>
    <path d="${d}" fill="url(#rows-${i})"/>`}<path class="ground" d="${d}" fill="none"/>${treeDots(trees)}
    ${picture&&named?`<image href="${pictures[crop]||'assets/sprout.svg'}" x="${(x-size/2).toFixed(1)}" y="${(top-1).toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}"/>`:''}
    ${named&&trees?`<rect class="map-plate" x="${(x-plate/2).toFixed(1)}" y="${(base-15).toFixed(1)}" width="${plate}" height="${22+more}" rx="7"/>`:''}
    ${named?`<text x="${x.toFixed(1)}" y="${base.toFixed(1)}">${shortName(p.name)}</text>${detailText(lines,x,base+16)}`:''}
    ${taskMark(tasks,bx,by)}${signMark(p,Math.max(11,b[0]+4).toFixed(1),Math.max(11,b[1]+5).toFixed(1))}</g>`;
}
// 離れた畑の小さい地図。家から見た向きと道のりの目安（まっすぐ測った長さ）を上に書く。
function farMap(groups,main) {
  const center=list=>({at:[0,1].map(k=>list.reduce((n,p)=>n+p.at[k],0)/list.length)});
  const home=main.find(p=>p.kind==='home'), from=home||center(main), alone=groups.length===1, w=alone?mapWidth:176, h=alone?150:132;
  const cells=groups.map(group=>{
    const to=center(group), far=meters(from,to), way=Math.atan2((to.at[1]-from.at[1])*Math.cos(from.at[0]*Math.PI/180),to.at[0]-from.at[0])/Math.PI*4;
    const label=`${home?'家から':''}${['北','北東','東','南東','南','南西','西','北西'][(Math.round(way)+8)%8]}へ約${far<950?Math.round(far/100)*100+'m':(far/1000).toFixed(far<9950?1:0)+'km'}`;
    const flat=flatten(group), items=group.map(p=>mapItem(p,flat)), [x1,y1,x2,y2]=boxOf(items.flatMap(i=>i.ring)), scale=Math.min((w-28)/Math.max(x2-x1,60),(h-26)/Math.max(y2-y1,45));
    const place=q=>[w/2+(q[0]-(x1+x2)/2)*scale,h/2+(q[1]-(y1+y2)/2)*scale];
    for(const item of items){[item.x,item.y]=place([item.x,item.y]);item.ring=item.ring.map(place)}
    const order=[...items].sort((a,b)=>!!placeTasks(a.p).length-!!placeTasks(b.p).length);
    return `<figure><figcaption>${label}</figcaption><svg class="field-map far-map" viewBox="0 0 ${w} ${h}" role="group" aria-label="離れた畑の地図 ${label}">
      <rect width="${w}" height="${h}" fill="#eef2df"/>${items.map(i=>i.p.kind==='field'?`<path class="pad" data-pad="${places.indexOf(i.p)}" d="${mapPath(i.ring)}"/>`:'').join('')}
      ${order.map(i=>(i.p.kind==='home'?homeShape:i.p.house?houseShape:fieldShape)(i,places.indexOf(i.p),w)).join('')}</svg></figure>`;
  });
  const all=groups.flat(), today=all.filter(p=>placeTasks(p).some(r=>!r.done)).length;
  return `<h3 class="zoom-title">離れた${all.every(p=>placeFixed(p)==='rice')?'田んぼ':'畑'}${today?`<small>今日 ${today}か所</small>`:''}</h3><div class="far-maps${alone?' alone':''}">${cells.join('')}</div>`;
}
function houseColor(p) {
  const crop=p.use?'':placeCrop(p);
  return p.use?houseUses[p.use][1]:crop?cropColor(crop):'#fbfdfd';
}
// ハウスは縦に細長いので、名前も縦に並べて中に入れる。
function houseShape({p,ring,x,y,seen=ring,near=false},i) {
  const b=boxOf(seen), w=b[2]-b[0], h=b[3]-b[1], tasks=placeTasks(p), crop=pictureOf(p), named=seen===ring||(h>40&&w>16);
  const flatName=w>[...p.name].length*13+8, lines=near&&flatName&&h>88?placeDetails(p,Math.floor((w-4)/12)):[], more=lines.length*15;
  const mark=!named?'':p.use==='store'?`<path class="crate" d="M3 9h18v11H3Zm0 0 2.5-5h13L21 9M9.5 13h5"/>`:p.use||crop?`<image href="${pictures[crop]||'assets/sprout.svg'}" width="24" height="24"/>`:'';
  const lid=tasks.length?6:0, room=h-6-lid-(mark&&h>54?18:0);
  let cells=flatName?[shortName(p.name)]:p.name.match(/[0-9０-９]{1,2}|[^0-9０-９]/gu).map(c=>/[ー－\-]/.test(c)?'｜':c);
  if(!flatName&&cells.length*10>room)cells=[...cells.slice(0,Math.max(1,Math.floor(room/10)-1)),'︙'];
  const size=flatName?13:Math.min(14.5,Math.max(10,room/cells.length)), tall=cells.length*size, top=(b[1]+b[3]+lid)/2-(tall+more+(mark&&h>54?18:0))/2;
  return `<g class="map-field glass ${taskState(tasks)}" data-place="${i}" role="button" tabindex="0"
    aria-label="${esc(p.name)} ${p.use?houseUses[p.use][0]+' ':''}${taskWords(tasks)}${esc(signWords(p))}">
    <path class="ground" d="${mapPath(ring)}" fill="${houseColor(p)}"/>
    ${named?`<text style="font-size:${(size*.93).toFixed(1)}px">${cells.map((c,n)=>`<tspan x="${x.toFixed(1)}" y="${(top+size*(n+.86)).toFixed(1)}">${flatName?c:esc(c)}</tspan>`).join('')}</text>${detailText(lines,x,top+tall+12)}`:''}
    ${mark&&h>54?`<g transform="translate(${(x-8).toFixed(1)} ${(top+tall+more+2).toFixed(1)}) scale(.667)">${mark}</g>`:''}
    ${taskMark(tasks,x.toFixed(1),Math.max(13,b[1]-7).toFixed(1))}${signMark(p,x.toFixed(1),(b[3]+3).toFixed(1))}</g>`;
}
// 地図の中身。指で動かすたびに、ここだけを描き直す。
let mapBase=null;
function drawMap() {
  const {main}=placeGroups(), {items,near,rough,mapHeight,frame,houses,most}=mapLayout(main,mapView);
  mapBase={height:mapHeight,most,houses,rough,spots:items.map(i=>({at:[i.x,i.y],spot:i.spot}))};
  const shapes=items.map(item=>{
    const {p}=item, i=places.indexOf(p);
    if(item.tucked)return '';
    if(item.building)return buildingShape(item,i);
    return (p.house?houseShape:p.kind==='home'?homeShape:fieldShape)(item,i);
  });
  // 小さい畑も指で押せるよう、見えない押ししろを下に敷く。隣の畑の上には広げない。
  const pads=items.map(item=>!item.tucked&&(item.p.kind==='field'||item.building)?`<path class="pad" data-pad="${places.indexOf(item.p)}" d="${mapPath(item.ring)}"/>`:'').join('');
  // 今日の畑を最後に描き、隣の畑に印が隠れないようにする。
  const order=shapes.map((s,i)=>[s,items[i].p.kind==='field'&&placeTasks(items[i].p).length?1:0]).sort((a,b)=>a[1]-b[1]).map(s=>s[0]);
  // 遠くから見ているうちは、ハウスは形だけを描く。押すと、1棟ずつ見える所まで近づく。
  const inside=items.filter(i=>i.tucked), waiting=inside.flatMap(i=>i.p.house?placeTasks(i.p):[]), label=frame?.label||frame&&{x:frame.x,y:frame.y+5};
  const tuck=frame?`<g class="map-zoom ${frame.mark?'loose ':''}${taskState(waiting)}" data-zoom role="button" tabindex="0" aria-label="${esc(frame.p.name)} ${taskWords(waiting)} 近づいて見る">
    <path class="frame" d="${mapPath(frame.ring)}"/>${frame.mark?'':inside.map(i=>`<path class="${i.p.house?'tiny':'tiny building'}" d="${mapPath(i.ring)}" ${i.p.house?`fill="${houseColor(i.p)}"`:''}/>`).join('')}
    <text x="${label.x.toFixed(1)}" y="${label.y.toFixed(1)}">${shortName(frame.p.name)}</text>${taskMark(waiting,Math.min(mapWidth-13,label.x+[...frame.p.name].length*6.5+13).toFixed(1),Math.max(13,label.y-4.5-(frame.mark?15:0)).toFixed(1))}</g>`:'';
  return `<rect width="${mapWidth}" height="${mapHeight}" fill="#eef2df"/>
    ${near.length?`<path class="near" d="${near.map(mapPath).join('')}"/>`:''}${pads}${tuck}${order.join('')}
    <g class="north"><path d="M0 -9 5 5 0 2 -5 5Z"/><text y="17">北</text></g>`;
}
// 一度でも2本指で広げた端末には、使い方の案内を出さない。
const pinchKnown=()=>{try{return !!localStorage.getItem(storageKey+'pinch')}catch{return true}};
// 地図の使い方。覚えた分は消える。2本指の分は、指で触れる画面だけに出す。
function mapHint() {
  const tap=!tapKnown(), pinch=!pinchKnown();
  return tap||pinch?`<p class="map-hint${tap?' always':''}">${tap?'畑を押して記録':''}${pinch?`<span class="pinch-hint">${tap?'、':''}2本指で拡大</span>`:''}</p>`:'';
}
// 地図の出典。いつもは1行だけ見せ、押すと注意書きまで出る。
function mapCredit() {
  const i=placesCredit.indexOf('。')+1, rest=i&&placesCredit.slice(i).trim();
  return !placesCredit?'':rest?`<details class="map-credit"><summary>${esc(placesCredit.slice(0,i-1).replace(/（[^（）]*）/g,''))}</summary>${esc(placesCredit)}</details>`:`<p class="map-credit">${esc(placesCredit)}</p>`;
}
function fieldMap() {
  const {main,far}=placeGroups(), shapes=drawMap();
  return `<div class="map-view"><svg class="field-map" viewBox="0 0 ${mapWidth} ${mapBase.height}" role="group" aria-label="畑の地図"><g class="map-ink">${shapes}</g></svg></div>
    ${mapHint()}
    ${mapBase.rough?'<p class="map-note">見やすいように、大きさと間隔は実際と変えています。</p>':''}${far.length?farMap(far,main):''}`;
}

// ---- 2本指で拡大、拡大中は1本指で移動
let mapView=null, mapGrip=null, mapMoved=false, mapFrame=0;
const mapFingers=new Map();
function paintMap() {
  const box=$('.map-view');
  if(!box)return;
  // 触れている部品を消すと、指の動きがページへ流れてしまう。指を離すまでは隠すだけにして、新しい絵を上に描く。
  const svg=box.querySelector('svg');
  let ink=svg.lastElementChild;
  if(ink.dataset.held){
    ink.style.display='none';
    for(const n of ink.querySelectorAll('[id]'))n.removeAttribute('id');
    ink=svg.appendChild(ink.cloneNode(false));
    ink.removeAttribute('style');delete ink.dataset.held;
  }
  ink.innerHTML=drawMap();
  box.closest('.map-panel').classList.toggle('zoomed',!!mapView);
}
// 地図の spot（全体の地図での位置）が、窓の at に来るように見る。端より外は見せない。
function lookAt(z,spot,at) {
  const {height,most}=mapBase, keep=(n,size)=>Math.min(size-size/2/z,Math.max(size/2/z,n));
  z=Math.min(most,z);
  return z<1.04?null:{z,x:keep(spot[0]-(at[0]-mapWidth/2)/z,mapWidth),y:keep(spot[1]-(at[1]-height/2)/z,height)};
}
function spotAt([x,y]) {
  if(mapView)return [mapView.x+(x-mapWidth/2)/mapView.z,mapView.y+(y-mapBase.height/2)/mapView.z];
  if(!mapBase.rough)return [x,y];
  // 広げて描いた地図では、いちばん近い畑の本当の位置へ寄る。
  return mapBase.spots.reduce((a,b)=>Math.hypot(b.at[0]-x,b.at[1]-y)<Math.hypot(a.at[0]-x,a.at[1]-y)?b:a).spot;
}
function moveMap(view) {
  mapView=view;
  placeNotes??=new Map();
  if(!mapFrame)mapFrame=requestAnimationFrame(()=>{mapFrame=0;paintMap()});
}
function mapPoint(e) {
  const r=$('.map-view svg').getBoundingClientRect(), k=mapWidth/r.width;
  return [(e.clientX-r.left)*k,(e.clientY-r.top)*k];
}
// 指が増えたり減ったりするたびに、いまの見え方を起点に取り直す。
function gripMap() {
  const f=[...mapFingers.values()];
  if(!f.length){mapGrip=null;placeNotes=null;return}
  const at=[0,1].map(k=>f.reduce((n,p)=>n+p[k],0)/f.length);
  mapGrip={z:mapView?.z||1,at,spot:spotAt(at),spread:f.length>1?Math.max(20,Math.hypot(f[0][0]-f[1][0],f[0][1]-f[1][1])):0};
}
let mapGlide=0;
// 押して近づくときは、どこへ動いたか分かるように、なめらかに寄る。
function glideMap(to,after) {
  const whole={z:1,x:mapWidth/2,y:mapBase.height/2}, from=mapView||whole, end=to||whole, run=++mapGlide;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches, start=performance.now();
  const step=()=>{
    if(run!==mapGlide)return;
    const t=still?1:Math.min(1,(performance.now()-start)/320), e=t*t*(3-2*t), mix=(a,b)=>a+(b-a)*e;
    mapView=t<1?{z:1/mix(1/from.z,1/end.z),x:mix(from.x,end.x),y:mix(from.y,end.y)}:to;
    placeNotes??=new Map();
    paintMap();
    if(t<1)return requestAnimationFrame(step);
    placeNotes=null;
    after?.();
  };
  step();
}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest?.('.map-view')||e.pointerType==='mouse'&&e.button)return;
  if(!mapFingers.size)mapMoved=false;
  mapGlide++;
  mapFingers.set(e.pointerId,mapPoint(e));
  $('.map-view svg').lastElementChild.dataset.held='1';
  gripMap();
  if(mapFingers.size<2)return;
  mapMoved=true;
  holdFingers();
  try{localStorage.setItem(storageKey+'pinch','1')}catch{}
  const hint=$('.map-hint');if(hint)hint.outerHTML=mapHint();
});
// 描き直しで指の下の畑が入れ替わっても、動きを受け取り続ける。
function holdFingers() {
  for(const id of mapFingers.keys())try{$('.map-view').setPointerCapture(id)}catch{}
}
document.addEventListener('pointermove',e=>{
  if(!mapFingers.has(e.pointerId)||!$('.map-view'))return;
  mapFingers.set(e.pointerId,mapPoint(e));
  const f=[...mapFingers.values()], at=[0,1].map(k=>f.reduce((n,p)=>n+p[k],0)/f.length);
  if(f.length<2){
    if(!mapView||!mapMoved&&Math.hypot(at[0]-mapGrip.at[0],at[1]-mapGrip.at[1])<7)return;
    if(!mapMoved){mapMoved=true;holdFingers()}
  }
  moveMap(lookAt(f.length>1&&mapGrip.spread?Math.max(1,mapGrip.z*Math.hypot(f[0][0]-f[1][0],f[0][1]-f[1][1])/mapGrip.spread):mapGrip.z,mapGrip.spot,at));
});
for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{
  if(!mapFingers.delete(e.pointerId)||!$('.map-view'))return;
  gripMap();
  if(!mapFingers.size)setTimeout(()=>{
    const inks=[...document.querySelectorAll('.map-ink')], last=inks.pop();
    if(mapFingers.size||!last)return;
    inks.forEach(n=>n.remove());
    delete last.dataset.held;
  });
});
// 動かし終えた指で、下の畑を開いてしまわないようにする。
document.addEventListener('click',e=>{
  if(!mapMoved||!e.detail||!e.target.closest?.('.map-view'))return;
  mapMoved=false;e.stopPropagation();e.preventDefault();
},true);
// 画面を作り直すたびに呼ぶ。2本指と、拡大中の1本指では、ページのほうを動かさない。
function watchMap() {
  const box=$('.map-view');
  if(!box)return;
  const hold=e=>{if((e.touches.length>1||mapView&&e.type==='touchmove')&&e.cancelable)e.preventDefault()};
  box.addEventListener('touchstart',hold,{passive:false});
  box.addEventListener('touchmove',hold,{passive:false});
  // パソコンでは、タッチパッドの2本指か、Ctrlを押しながらのホイール。
  box.addEventListener('wheel',e=>{
    if(!e.ctrlKey)return;
    e.preventDefault();
    mapGlide++;
    const at=mapPoint(e);
    moveMap(lookAt(Math.max(1,(mapView?.z||1)*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))/90)),spotAt(at),at));
    clearTimeout(watchMap.rest);
    watchMap.rest=setTimeout(()=>{if(!mapFingers.size)placeNotes=null},400);
  },{passive:false});
}
function mapPanel() {
  if(placesBroken)return '<section class="panel map-panel"><p class="map-note">畑の地図を読み込めませんでした。記録はそのまま使えます。</p></section>';
  const tasks=homeTasks(today());
  if(!places.some(p=>p.kind==='field'))return `<section class="panel map-panel map-empty"><span>${icon('pin',22)}畑の場所を入れると、今日やる畑が地図でわかります</span>
    <button class="outline" data-action="places">畑の地図を作る</button></section>`;
  const busy=places.filter(p=>p.kind==='field'&&placeTasks(p).some(r=>!r.done)).length;
  const missing=[...new Set(tasks.filter(r=>!r.done&&r.field&&!places.some(p=>inPlace(r,p))).map(r=>r.field))];
  return `<section class="panel map-panel${mapView?' zoomed':''}"><div class="panel-top"><h2>${icon('pin',23)}今日の畑<small>${busy?`${busy}か所`:tasks.length?'':'予定なし'}</small></h2>
      ${isDemo()?`<button class="link" data-action="own-map">${icon('pin',17)}自分の地図</button>`:`<button class="link" data-action="places">${icon('pen',17)}地図を直す</button>`}<button type="button" class="outline map-whole" data-whole>全体に戻す</button></div>
    ${fieldMap()}
    ${places.some(strollable)?`<button type="button" class="outline stroll-open" data-action="stroll">${icon('walk',24)}道を散歩する</button>`:''}
    ${isDemo()?'<p class="map-note">これは見本の地図です。</p>':''}
    ${missing.length?`<p class="map-note">地図に無い畑の作業もあります：${missing.map(esc).join('、')}</p>`:''}
    ${mapCredit()}</section>`;
}

const usualLabel=p=>p.use?usesOf(p)[p.use][0]:placeFixed(p)?cropLabel(placeFixed(p)):'';
// ---- 畑を押したとき
function placeSheet(p,start=null,noting=false) {
  const tasks=placeTasks(p), last=worked().find(r=>inPlace(r,p)&&r.date<today());
  // 道具置き場と休耕地では、作業の絵は並べず、押したら出す。
  const field=p.kind==='field', working=field&&!['store','rest'].includes(p.use)&&activeCrops.length>0, stored=machines.filter(m=>m.place&&plain(m.place)===plain(p.name)), counted=gears.filter(g=>g.place&&plain(g.place)===plain(p.name));
  // 新しい順に並べ、前へたどると畑の移り変わりが見られるようにする。
  const shots=field?logs().filter(r=>r.photos&&inPlace(r,p)).flatMap(r=>r.photos.map(id=>({id,label:photoLabel(r)}))):[];
  const route=`https://www.google.com/maps/dir/?api=1&destination=${p.at.join('%2C')}`;
  sheet(`${esc(p.name)}${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body options">
    ${strollable(p)?`<div class="place-ways${field?'':' one'}"><button type="button" id="walk-open">${icon('walk',26)}<span>見に行く</span></button>`:field?'<div class="place-ways">':''}${field?`${!p.use&&!placeCrop(p)?`<button type="button" id="place-crop">${icon('sprout',24)}<span>${p.house?'使い道':'作物'}を<wbr>決める</span></button>`:''}<button type="button" id="sign-open" aria-expanded="${noting}">${icon('pen',24)}<span>様子を<wbr>メモ</span></button></div>
    <section class="signs" aria-label="様子をメモ" ${noting?'':'hidden'}></section><p class="sign-tags"></p>`:strollable(p)?'</div>':''}
    ${stored.length?`<div class="machine-grid" role="group" aria-label="置いてある農機具">${stored.map(machineCard).join('')}</div>`:''}
    ${counted.length?gearRows(counted):''}
    ${tasks.length?`<div class="place-tasks">${bundles(tasks).map(([r])=>taskRow(mates(r))).join('')}</div>`:''}
    ${working?`<div class="quick" id="quick"></div>`:''}
    ${field?`${last?`<p>前回は${relative(last.date)}、${cropLabel(last.crop)}の${esc(workNames(mates(last)))}${last.qty?`（${amount(last)}）`:''}です。${last.note?`<br>メモ：${esc(last.note)}`:''}</p>`:''}
    ${shots.length?`<div class="place-photos"><h3>${p.house?'このハウス':'この畑'}の写真</h3><div class="shots">${shotButtons(shots.slice(0,12),'data-place-shot')}</div>${shots.length>12?`<small>ほか${shots.length-12}枚は、写真を開いて「次」で見られます。</small>`:''}</div>`:''}
    ${working?'':`<button class="setting" id="place-log">${icon('check',22)}ここでの作業を記録${icon('right')}</button>`}
    ${yearPlace(p)?`<button class="setting" id="place-year">${icon('calendar',22)}1年の予定${yearNext(p)?`<small>次は${md(yearNext(p).date)}　${esc(yearNext(p).work)}</small>`:''}${icon('right')}</button>`:''}
    ${orchardable(p)?`<button class="setting" id="place-trees">${icon('tree',22)}${placeTrees(p).length?`果樹の配置<small>${treeText(placeTrees(p))}</small>`:'果樹を配置する'}${icon('right')}</button>`:''}
    <button class="setting" id="place-journal">${icon('book',22)}${p.house?'このハウス':'この畑'}の日誌${icon('right')}</button>`:''}
    <button class="setting" id="place-edit-open">${icon('pen',22)}${field?`名前・${p.house?'使い道':'いつも作る物'}${usualLabel(p)?`<small>${usualLabel(p)}</small>`:''}`:'名前を直す'}${icon('right')}</button>
    ${isDemo()?'<p>自分の畑では、ここからGoogleマップの道案内を開けます。</p>':`<a class="setting" target="_blank" rel="noopener noreferrer" href="${route}">${icon('pin',22)}Googleマップで道案内${icon('right')}</a>`}
  </div>`);
  fillPhotos(dialog);
  $('.place-photos')?.addEventListener('click',e=>{const b=e.target.closest('[data-place-shot]');if(b)viewPhotos(shots,+b.dataset.nth)});
  for(const b of dialog.querySelectorAll('#place-edit-open,#place-crop'))b.onclick=()=>editPlace(p);
  if(strollable(p))$('#walk-open').onclick=()=>openStroll(p);
  if(!field)return;
  const memo=$('#sheet .signs'), tags=()=>{$('.sign-tags').innerHTML=memo.hidden?signsOf(p).map(s=>`<span>${esc(signText(s))}</span>`).join(''):''};
  bindSigns(memo,p);tags();
  $('#sign-open').onclick=e=>{memo.hidden=!memo.hidden;e.currentTarget.setAttribute('aria-expanded',!memo.hidden);tags()};
  if(working)bindQuick(start||quickStart({place:p}));
  else $('#place-log').onclick=()=>quickSheet({field:p.name});
  if(yearPlace(p))$('#place-year').onclick=()=>yearSheet(p);
  if(orchardable(p))$('#place-trees').onclick=()=>orchardSheet(p);
  $('#place-journal').onclick=()=>{dialog.close();navigate('journal');filter.field=p.name;render()};
}

// ---- 名前と、いつも作る物を決める
// 畑ぜんぶの作物に選べる物＝出荷する作物と、いま育てている木。
const fieldCrop=k=>!isGarden(k)||!!crops[k].tree&&activeCrops.includes(k);
// 使い道の絵と、決めたあとの知らせ。
const useImage=k=>k==='nursery'?pic(''):k==='garden'?pic(k):icon(k==='rest'?'grass':'box',32);
const settledNote=(p,name,crop,use)=>use?`「${name}」を${usesOf(p)[use][0]}に決めました`:p.house&&!crop?`「${name}」は使い道を決めないハウスにしました`:crop?`「${name}」の作物を${crops[crop].name}に決めました`:`「${name}」は作物を決めない畑にしました`;
// 作物か使い道だけを変える。picked＝作物の記号か、頭に「:」を付けた使い道。記録は変えない。変えたあとの場所を返す。
function settlePlace(p,picked) {
  const use=picked[0]===':'?picked.slice(1):'', crop=use?'':picked, config=crop&&!activeCrops.includes(crop)?buildBoard({...board,active:[...activeCrops,crop]}):null;
  if(config&&!save(entries,config)||!savePlaces(places.map(x=>x===p?{...x,crop,use}:x)))return null;
  render();
  return places.find(x=>x.name===p.name);
}
function editPlace(p,back=null) {
  // ハウスの使い道は、作物の記号とぶつからないよう頭に「:」を付けて選ぶ。
  const field=p.kind==='field', fixed=p.use?':'+p.use:placeFixed(p), uses=Object.entries(usesOf(p)), options=cropKeys.filter(k=>fieldCrop(k)||k===fixed);
  const choice=(k,inside)=>`<label><input type="radio" name="usual" value="${k}" ${k===fixed?'checked':''}><span>${inside}</span></label>`;
  sheet(`${p.house?'ハウスの名前と使い道':field?'畑の名前と作物':'場所の名前'}${isDemo()?'<small>お試し</small>':''}`,`<form id="place-edit">
    <div class="sheet-body">
      <label>名前<input name="name" maxlength="40" value="${esc(p.name)}" autocomplete="off" required></label>
      ${field?`<fieldset><legend>${p.house?'使い道':'いつも作る物'}</legend><div class="crop-choice" style="--columns:${cropColumns(options.length+1+uses.length)}">
        ${choice('',`決めない<small>${p.house?'時期で変わる':'年で変わる'}</small>`)}${uses.map(([k,[label]])=>choice(':'+k,useImage(k)+label)).join('')}${options.map(k=>choice(k,pic(k)+cropLabel(k))).join('')}</div></fieldset>
      <p class="place-help">${p.house?'育苗や道具置き場のように決まっているハウスは、ここで決めておくと地図でわかります。使い方が変わったら、いつでも変えられます。':'田んぼやキウイのように毎年同じ畑は、ここで決めておきます。地図の色と、記録を始めるときの作物がそろいます。白菜や大根などを少しずつ作る畑は「家庭菜園」、休ませている畑は「休耕地」にします。'}</p>`:''}
    </div>
    <div class="sheet-foot"><button type="button" data-action="close" class="outline">キャンセル</button>
      <button type="submit" class="primary">保存</button></div>
  </form>`);
  $('#place-edit').onsubmit=e=>{
    e.preventDefault();
    const f=e.target.elements, name=f.name.value.trim(), picked=field?f.usual.value:'', use=picked[0]===':'?picked.slice(1):'', crop=use?'':picked;
    if(!name)return notice('名前を入れてください。');
    if(!places.includes(p)){dialog.close();return notice('地図が変わりました。もう一度開いてください。')}
    if(places.some(x=>x!==p&&plain(x.name)===plain(name)))return notice(`「${name}」はもう地図にあります。別の名前にしてください。`);
    // 名前を変えても前の記録とつながるよう、日誌の畑の名前も一緒に変える。
    const before=entries, moved=field&&name!==p.name&&before.some(r=>inPlace(r,p));
    const rows=moved?before.map(r=>inPlace(r,p)?{...r,field:name,...(isDemo()?{updated:Date.now()}:{})}:r):before;
    const config=crop&&crop!==fixed&&!activeCrops.includes(crop)?buildBoard({...board,active:[...activeCrops,crop]}):null;
    const unused=timerDraft&&!timerInProgress(timerDraft);
    if((moved||config)&&!save(rows,config))return;
    if(!savePlaces(places.map(x=>x===p?{...x,name,crop,use}:x))){if(moved)save(before);return}
    if(field&&name!==p.name&&signs.some(s=>inPlace(s,p)))saveSigns(signs.map(s=>inPlace(s,p)?{...s,field:name}:s));
    if(field&&name!==p.name&&orchardOf(p))saveOrchards(orchards.map(o=>o===orchardOf(p)?{...o,field:name}:o));
    if(name!==p.name&&machines.some(m=>m.place&&plain(m.place)===plain(p.name)))saveMachines(machines.map(m=>m.place&&plain(m.place)===plain(p.name)?{...m,place:name}:m));
    if(name!==p.name&&gears.some(g=>g.place&&plain(g.place)===plain(p.name)))saveGears(gears.map(g=>g.place&&plain(g.place)===plain(p.name)?{...g,place:name}:g));
    for(const t of [timerDraft,timerEdit])if(t&&field&&inPlace(t,p))t.field=name;
    if(unused)timerDraft=null;
    if(filter.field===p.name)filter.field=name;
    writeTimer();render();
    if(back)back();else dialog.close();
    // 作物を決めたら、そのまま畑の中を見られる。
    const set=picked!==fixed&&!back&&places.find(x=>x.name===name), look=set&&walkable(set)?['見に行く',()=>openStroll(set)]:[];
    notice(picked===fixed?`「${name}」を保存しました`:settledNote(p,name,crop,use),...look);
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
const homeName=/(家|自宅|母屋|作業場|小屋|倉庫|納屋)$/;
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
    return {name,kind,at:ring?middle(ring):points[0],shape:kind==='field'?ring:null,house:houseName.test(name)};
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
    list.push({name,kind:!area&&homeName.test(name)?'home':'field',at:area?middle(ring):ring[0],shape:area?ring:null,house:houseName.test(name)});
  }
  if(!list.length)throw Error();
  return list;
}
const unreadable='読めないファイルです。畑の名前と角の数字を並べた文章か、GoogleマイマップのKMLを選んでください。';
// 地図のファイルの中身を読んで、入れてよいか聞く。
async function takeMap(text) {
  let own=false;
  try{
    let list,near=placesAround,credit=placesCredit,roads,built,things,soil,region=null;
    if(!text.trimStart().startsWith('{')){
      const added=text.trimStart().startsWith('<')?readKml(text):readList(text);
      list=[...places.filter(p=>!added.some(a=>plain(a.name)===plain(p.name))),...added];
    }else{
      const data=JSON.parse(text);
      if(data.type!=='hatake-places-v1')throw Error();
      own=true;
      if(Object.keys(data).some(k=>!mapParts.includes(k)))throw Error(newerMap);
      // 天気の地域を入れてあるファイルなら、まだ選んでいないときだけ使う。
      if(data.weather!==undefined&&!weatherPlace)region=checkWeatherPlace(data.weather);
      ({list,around:near,credit,roads,built,things,soil}=checkPlaces(data));
      // 道の入っていない古いファイルなら、いまの道を残す。
      if(data.roads===undefined)roads=built=undefined;
      if(data.things===undefined)things=soil=undefined;
    }
    // 場所を入れ直しても、決めてある作物は残す。
    list=list.map(p=>{
      const old=places.find(x=>plain(x.name)===plain(p.name));
      return {...p,...(p.crop||p.use||!old?{}:{crop:old.crop,use:old.use||''}),...(!p.look&&old?.look?{look:old.look}:{})};
    });
    confirmSheet('地図のファイルを読み込む',`地図を${list.length}か所にします（今は${places.length}か所）。日誌の記録は変わりません。${region?`ホームに${region.name}の天気を出します。`:''}`,'読み込む',()=>{
      if(savePlaces(list,near,credit,roads,built,things,soil)){
        // 地図の畑に入っている作物は、いま作っている作物に入れる。
        const more=cropKeys.filter(k=>!activeCrops.includes(k)&&places.some(p=>placeFixed(p)===k));
        if(more.length)save(entries,buildBoard({...board,active:[...activeCrops,...more]}));
        if(region)setWeatherPlace(region);dialog.close();navigate('home');notice(things?.length?'地図と敷地の姿を読み込みました':'地図を読み込みました')}
    },false);
  }catch(error){
    // このアプリの地図なのに読めない＝アプリのほうが古いことがある。新しい版があれば入れ替わって、この地図の続きから始める。
    if(own){notice('新しい版があるか確かめています…');if(await renewWith(text))return}
    notice(/[ぁ-ん]/.test(error.message)?error.message:unreadable);
  }
}
function managePlaces() {
  if(placesBroken)return notice('地図を読み込めないため、直せません。');
  sheet(`畑の地図${isDemo()?'<small>お試し</small>':''}`,`<div class="sheet-body">
    ${isDemo()?`<p class="place-help">これは見本の地図です。ここを直しても、自分の畑の地図にはなりません。</p>
    <button type="button" class="primary" data-action="own-map">${icon('pin',20)}自分の地図を作る</button>`:''}
    ${places.length?`<p class="place-help">押すと、名前と、いつも作る物を決められます。</p>
    <div class="place-list">${places.map((p,i)=>`<div><button type="button" class="place-name" data-fix="${i}">${placeFixed(p)?pic(placeFixed(p)):''}<b>${esc(p.name)}</b>
      <small>${p.kind==='home'?'家・作業場':usualLabel(p)||(p.house?'ハウス':p.shape?'形あり':'場所だけ')}</small>${icon('pen',17)}</button>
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
    <input type="file" id="place-file" accept=".json,.kml,.txt,text/plain,application/json,application/vnd.google-earth.kml+xml,application/octet-stream" hidden>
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
    const old=places.find(p=>plain(p.name)===plain(name)), next={name,kind,at:ring.length>2?middle(ring):ring[0],shape,crop:old?.crop||'',house:old?.house??houseName.test(name),use:old?.use||'',...(old?.look?{look:old.look}:{})};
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
      await takeMap(await file.text());
    }catch{notice(unreadable)}
    finally{e.target.value=''}
  };
}
function openPlace(e) {
  const node=e.target.closest?.('[data-place],[data-pad],[data-zoom],[data-whole]');
  if(!node||(e.type==='keydown'&&!['Enter',' '].includes(e.key)))return;
  e.preventDefault();
  if('zoom' in node.dataset||'whole' in node.dataset){
    const near='zoom' in node.dataset, byKey=e.type==='keydown'||!e.detail;
    return glideMap(near?mapBase.houses:null,()=>{if(byKey)$(near?'.map-view .glass':'.map-view [data-place]')?.focus({preventScroll:true})});
  }
  const place=places[+(node.dataset.place??node.dataset.pad)];
  if(place)placeSheet(place);
}
document.addEventListener('click',openPlace);
document.addEventListener('keydown',openPlace);
