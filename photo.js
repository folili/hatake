'use strict';

// 畑や農機具の写真。小さくしてから、この端末の中（IndexedDB）だけに置く。外へは送らない。
// 記録には写真の番号（photos）だけを書く。縮めるときに、撮った場所などの付録の情報は消える。
const photoMax=8, photoSide=1440, thumbSide=320;
const viewer=document.querySelector('#viewer');
const photoTypes={type:'image/jpeg'};
let photoBase=null, photoRestoring=false;

function openPhotos() {
  return photoBase??=new Promise((ok,no)=>{
    const q=indexedDB.open('hatake.biyori',1);
    q.onupgradeneeded=()=>{for(const name of ['photos','thumbs'])q.result.createObjectStore(name,{keyPath:'id'})};
    q.onsuccess=()=>{
      q.result.onclose=()=>{photoBase=null};
      q.result.onversionchange=()=>{q.result.close();photoBase=null};
      ok(q.result);
    };
    q.onerror=q.onblocked=()=>{photoBase=null;no(q.error||Error())};
  });
}
// work には2つの棚（元の大きさ・小さい見本）を渡す。返した要求の結果が答えになる。
async function photoWork(kind,work,again=true) {
  const base=await openPhotos();
  let deal;
  try{deal=base.transaction(['photos','thumbs'],kind)}
  catch(error){
    // スマホで裏に回っている間に切れることがある。1度だけ開き直す。
    photoBase=null;
    if(again)return photoWork(kind,work,false);
    throw error;
  }
  return new Promise((ok,no)=>{
    const asked=work(deal.objectStore('photos'),deal.objectStore('thumbs'));
    deal.oncomplete=()=>ok(asked?.result);
    deal.onerror=deal.onabort=()=>no(deal.error||Error());
  });
}
const getPhoto=id=>photoWork('readonly',photos=>photos.get(id));

const checkPhotos=list=>{
  if(!Array.isArray(list)||list.length>photoMax||new Set(list).size!==list.length||!list.every(id=>typeof id==='string'&&/^[\w-]{1,80}$/.test(id)))throw Error();
  return list.length?{photos:[...list]}:{};
};

async function shrink(img,side,quality) {
  const k=Math.min(1,side/Math.max(img.naturalWidth,img.naturalHeight)), canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.naturalWidth*k));canvas.height=Math.max(1,Math.round(img.naturalHeight*k));
  const pen=canvas.getContext('2d');
  pen.fillStyle='#fff';pen.fillRect(0,0,canvas.width,canvas.height);
  pen.drawImage(img,0,0,canvas.width,canvas.height);
  const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',quality));
  canvas.width=canvas.height=0;
  if(!blob)throw Error();
  return blob.arrayBuffer();
}
async function withPicture(blob,work) {
  const url=URL.createObjectURL(blob), img=new Image();
  try{
    img.src=url;
    await img.decode();
    return await work(img);
  }finally{URL.revokeObjectURL(url)}
}
async function addPhoto(file) {
  const [data,small]=await withPicture(file,async img=>[await shrink(img,photoSide,.8),await shrink(img,thumbSide,.72)]);
  const id=identifier();
  await photoWork('readwrite',(photos,thumbs)=>{photos.put({id,data});thumbs.put({id,data:small})});
  thumbUrls.set(id,URL.createObjectURL(new Blob([small],photoTypes)));
  return id;
}
// 入れられた写真の番号を返す。だめだった分は、理由を知らせる。
async function addPhotos(files,room) {
  const ids=[], picked=files.slice(0,Math.max(0,room));
  let failed=0;
  for(const file of picked)try{ids.push(await addPhoto(file))}catch{failed++}
  if(failed)notice(`写真${failed>1?` ${failed}枚`:''}を入れられませんでした。端末の空き容量を確かめて、もう一度お試しください。`);
  else if(files.length>picked.length)notice(`写真は1つの記録に${photoMax}枚までです。`);
  return ids;
}

// ---- 小さい見本を出す
const thumbUrls=new Map();
const photoImg=(id,label='')=>`<img class="shot" data-photo="${id}" alt="${esc(label)}" ${thumbUrls.get(id)?`src="${thumbUrls.get(id)}"`:''}>`;
async function loadThumb(id) {
  if(thumbUrls.has(id))return thumbUrls.get(id);
  let small=(await photoWork('readonly',(photos,thumbs)=>thumbs.get(id)))?.data;
  if(!small){
    // バックアップから戻した写真は、初めて見るときに見本を作る。
    const full=await getPhoto(id);
    if(!full)return '';
    small=await withPicture(new Blob([full.data],photoTypes),img=>shrink(img,thumbSide,.72));
    await photoWork('readwrite',(photos,thumbs)=>{thumbs.put({id,data:small})});
  }
  if(!thumbUrls.has(id))thumbUrls.set(id,URL.createObjectURL(new Blob([small],photoTypes)));
  return thumbUrls.get(id);
}
// 日誌が長くても重くならないよう、画面に近づいた写真だけを読む。
const photoWatcher=new IntersectionObserver(seen=>{
  for(const {target,isIntersecting} of seen)if(isIntersecting){
    photoWatcher.unobserve(target);
    loadThumb(target.dataset.photo).catch(()=>'').then(url=>{
      if(url)target.src=url;
      else{target.classList.add('lost');target.alt='写真が見つかりません'}
    });
  }
},{rootMargin:'400px'});
function fillPhotos(root=document) {
  for(const img of root.querySelectorAll('img[data-photo]:not([src])'))photoWatcher.observe(img);
}
const photoLabel=r=>`${relative(r.date)}　${crops[r.crop].name}の${r.work}`;
const shotButtons=(items,data)=>items.map((s,i)=>`<button type="button" class="shot-tile" ${data} data-nth="${i}" aria-label="${esc(s.label)}の写真を大きく見る">${photoImg(s.id,s.label)}</button>`).join('');
const rowShots=r=>r.photos?`<div class="shots row-shots">${shotButtons(r.photos.map(id=>({id,label:photoLabel(r)})),`data-shot="${r.id}"`)}</div>`:'';

// ---- 撮る・選ぶ
const hasCamera=matchMedia('(pointer:coarse)').matches;
function takePhotos(camera,done) {
  const input=document.createElement('input');
  input.type='file';input.accept='image/*';input.hidden=true;input.className='photo-input';
  if(camera)input.setAttribute('capture','environment');
  else input.multiple=true;
  input.onchange=()=>{const files=[...input.files];input.remove();if(files.length)done(files)};
  input.oncancel=()=>input.remove();
  document.querySelectorAll('.photo-input').forEach(n=>n.remove());
  (dialog.open?dialog:document.body).append(input);
  input.click();
}
const shootLabel=hasCamera?'写真を撮る':'写真を付ける';
// 作業を終えたその場で撮る。撮った写真は、いま終えた記録に付く。
function shoot(id) {
  const startedIn=mode, room=photoMax-(entries.find(r=>r.id===id)?.photos?.length||0);
  if(room<1)return notice(`写真は1つの記録に${photoMax}枚までです。`);
  takePhotos(hasCamera,async files=>{
    notice('写真を入れています…');
    const ids=await addPhotos(files,room);
    if(!ids.length||mode!==startedIn||!entries.some(r=>r.id===id))return;
    if(!save(entries.map(r=>r.id===id?{...r,photos:[...r.photos||[],...ids],updated:Date.now()}:r)))return;
    render();
    notice(ids.length>1?`写真${ids.length}枚を付けました`:'写真を付けました',hasCamera?'もう1枚撮る':'',hasCamera?()=>shoot(id):null);
  });
}
// 入力画面の写真の欄。番号は見えない入力 photos に入れ、ほかの入力と同じように保存する。
function photoField(ids,label) {
  return `<fieldset class="photo-field"><legend>${label} <small>任意</small></legend>
    <div class="shots" hidden></div>
    <div class="shot-buttons">${hasCamera?`<button type="button" class="outline" data-take="camera">${icon('camera',22)}写真を撮る</button>`:''}
      <button type="button" class="outline" data-take="album">${icon('picture',21)}${hasCamera?'アルバムから':'写真を選ぶ'}</button></div>
    <input type="hidden" name="photos" value="${(ids||[]).join(' ')}" hidden></fieldset>`;
}
const photosOf=form=>form.elements.photos.value.split(' ').filter(Boolean);
function photosWaiting(form) {
  if(!form.dataset.waiting)return false;
  notice('写真を入れています。終わってから、もう一度押してください。');
  return true;
}
// changed を渡すと、写真が増えたり減ったりするたびに呼ぶ。画面を閉じたあとに入り終えた写真も渡す。
function bindPhotos(form,label,beforeTake,changed) {
  const box=form.querySelector('.photo-field .shots'), input=form.elements.photos;
  const draw=()=>{
    const ids=photosOf(form), waiting=+form.dataset.waiting||0;
    box.innerHTML=shotButtons(ids.map(id=>({id,label:label()})),'data-mine')+'<span class="shot-tile waiting" role="status" aria-label="写真を入れています"></span>'.repeat(waiting);
    box.hidden=!ids.length&&!waiting;
    form.querySelectorAll('[data-take]').forEach(b=>{b.disabled=ids.length+waiting>=photoMax});
    fillPhotos(box);
  };
  form.addEventListener('click',e=>{
    const mine=e.target.closest('[data-mine]'), take=e.target.closest('[data-take]');
    if(mine){
      const list=()=>photosOf(form).map(id=>({id,label:label()}));
      return viewPhotos(list(),+mine.dataset.nth,id=>{input.value=photosOf(form).filter(x=>x!==id).join(' ');changed?.();draw();return list()});
    }
    if(!take)return;
    beforeTake?.();
    takePhotos(take.dataset.take==='camera',async files=>{
      const room=photoMax-photosOf(form).length;
      form.dataset.waiting=Math.min(files.length,room);draw();
      const ids=await addPhotos(files,room);
      delete form.dataset.waiting;
      if(!form.isConnected&&!changed)return;
      input.value=[...photosOf(form),...ids].join(' ');
      if(ids.length)changed?.();
      if(!form.isConnected)return;
      if(ids.length===files.length)$('#dialog-error').hidden=true;
      draw();
      box.lastElementChild?.scrollIntoView({block:'nearest'});
    });
  });
  draw();
}

// ---- 大きく見る
let viewing=null;
function viewPhotos(list,nth=0,remove=null) {
  viewing={list,nth,remove,url:'',run:0};
  drawViewer();
  if(!viewer.open)viewer.showModal();
}
function drawViewer() {
  const v=viewing, {id,label}=v.list[v.nth], many=v.list.length>1, run=++v.run;
  viewer.innerHTML=`<div class="viewer-top"><p id="viewer-label">${esc(label)}${many?`<small>${v.nth+1} / ${v.list.length}</small>`:''}</p>
      <button type="button" class="icon-btn" data-view="close" aria-label="写真を閉じる" autofocus>${icon('close',26)}</button></div>
    <div class="viewer-photo"><img alt="${esc(label)}" ${thumbUrls.get(id)?`src="${thumbUrls.get(id)}"`:''}></div>
    <div class="viewer-foot">${many?`<button type="button" data-view="-1" ${v.nth?'':'disabled'}>${icon('left',22)}前</button>`:''}
      ${v.remove?`<button type="button" data-view="remove">${icon('trash',20)}この写真を外す</button>`:''}
      ${many?`<button type="button" data-view="1" ${v.nth<v.list.length-1?'':'disabled'}>次${icon('right',22)}</button>`:''}</div>`;
  if(viewer.open)viewer.querySelector('[data-view=close]').focus({preventScroll:true});
  getPhoto(id).catch(()=>null).then(full=>{
    if(viewing!==v||v.run!==run)return;
    if(v.url)URL.revokeObjectURL(v.url);
    v.url=full?URL.createObjectURL(new Blob([full.data],photoTypes)):'';
    if(full)viewer.querySelector('img').src=v.url;
    else viewer.querySelector('.viewer-photo').textContent='写真が見つかりません。';
  });
}
function stepViewer(n) {
  if(!viewing||!viewing.list[viewing.nth+n])return;
  viewing.nth+=n;drawViewer();
}
viewer.addEventListener('close',()=>{
  if(viewing?.url)URL.revokeObjectURL(viewing.url);
  viewing=null;viewer.innerHTML='';
});
viewer.addEventListener('click',e=>{
  const what=e.target.closest('[data-view]')?.dataset.view;
  if(what==='close')return viewer.close();
  if(what==='remove'){
    const v=viewing, list=v.remove(v.list[v.nth].id);
    if(!list.length)return viewer.close();
    Object.assign(v,{list,nth:Math.min(v.nth,list.length-1)});
    return drawViewer();
  }
  if(what)stepViewer(+what);
});
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')stepViewer(-1);
  if(e.key==='ArrowRight')stepViewer(1);
});
// 指を横に払うと、前と次の写真へ移る。2本指で広げているときは動かさない。
let swipe=null;
viewer.addEventListener('touchstart',e=>{swipe=e.touches.length===1&&(visualViewport?.scale||1)<1.05?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
viewer.addEventListener('touchend',e=>{
  if(!swipe)return;
  const t=e.changedTouches[0], dx=t.clientX-swipe[0], dy=t.clientY-swipe[1];
  swipe=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)stepViewer(dx<0?1:-1);
},{passive:true});
document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-shot]');
  if(!b)return;
  const r=entries.find(x=>x.id===b.dataset.shot);
  if(r?.photos)viewPhotos(r.photos.map(id=>({id,label:photoLabel(r)})),+b.dataset.nth);
});

// ---- 使っていない写真の片づけ
// 番号の頭は撮った時刻。消した記録を元に戻せるよう、2日たつまでは残す。
async function sweepPhotos() {
  if(photoRestoring)return;
  try{
    const used=new Set();
    for(const kind of ['demo','own'])for(const key of [kind,'machines.'+kind]){
      const text=localStorage.getItem(storageKey+key);
      if(text)JSON.parse(text,(k,v)=>{if(k==='photos'&&Array.isArray(v))v.forEach(id=>used.add(id));return v});
    }
    const keys=await photoWork('readonly',photos=>photos.getAllKeys());
    const old=keys.filter(id=>!used.has(id)&&!(parseInt(id,36)>Date.now()-2*864e5));
    if(old.length&&!photoRestoring)await photoWork('readwrite',(photos,thumbs)=>{for(const id of old){photos.delete(id);thumbs.delete(id)}});
  }catch{}
}

// ---- 写真入りのバックアップ。圧縮しない ZIP なので、パソコンでもそのまま写真を開ける。
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});
function crc32(bytes) {
  let c=~0;
  for(let i=0;i<bytes.length;i++)c=crcTable[(c^bytes[i])&255]^c>>>8;
  return ~c>>>0;
}
// files は [名前,中身] を1つずつ渡す。写真をまとめて抱えないよう、順にしまっていく。
async function zip(files) {
  const parts=[], index=[], d=new Date();
  const stamp=[d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate()];
  const block=(...list)=>{
    const v=new DataView(new ArrayBuffer(list.reduce((n,[size])=>n+size,0)));
    let at=0;
    for(const [size,value] of list){size===2?v.setUint16(at,value,true):v.setUint32(at,value,true);at+=size}
    return v.buffer;
  };
  let at=0;
  for await(const [name,data] of files){
    const bytes=new Uint8Array(data), title=new TextEncoder().encode(name);
    // 0x800 は、名前が UTF-8 だという印。
    const same=[[2,20],[2,0x800],[2,0],[2,stamp[0]],[2,stamp[1]],[4,crc32(bytes)],[4,bytes.length],[4,bytes.length],[2,title.length],[2,0]];
    const head=block([4,0x04034b50],...same);
    parts.push(new Blob([head,title,bytes]));
    index.push(block([4,0x02014b50],[2,20],...same,[2,0],[2,0],[2,0],[4,0],[4,at]),title);
    at+=head.byteLength+title.length+bytes.length;
  }
  const size=index.reduce((n,b)=>n+b.byteLength,0), count=index.length/2;
  return new Blob([...parts,...index,block([4,0x06054b50],[2,0],[2,0],[2,count],[2,count],[4,size],[4,at],[2,0])],{type:'application/zip'});
}
// 名前から中身を読む関数を返す。全部を一度に読み込まない。
async function unzip(file) {
  const read=async(from,size)=>new DataView(await file.slice(from,from+size).arrayBuffer());
  const tailAt=Math.max(0,file.size-66000), tail=await read(tailAt,66000);
  let end=tail.byteLength-22;
  while(end>=0&&tail.getUint32(end,true)!==0x06054b50)end--;
  if(end<0)throw Error();
  const list=await read(tail.getUint32(end+16,true),tail.getUint32(end+12,true)), found=new Map();
  for(let i=0,n=tail.getUint16(end+10,true);n>0;n--){
    if(list.getUint32(i,true)!==0x02014b50||list.getUint16(i+10,true)!==0)throw Error();
    const length=list.getUint16(i+28,true);
    found.set(new TextDecoder().decode(new Uint8Array(list.buffer,i+46,length)),[list.getUint32(i+42,true),list.getUint32(i+24,true),list.getUint32(i+16,true)]);
    i+=46+length+list.getUint16(i+30,true)+list.getUint16(i+32,true);
  }
  return {has:name=>found.has(name),size:name=>found.get(name)?.[1]??0,async open(name){
    const [at,size,sum]=found.get(name), head=await read(at,30);
    const data=await file.slice(at+30+head.getUint16(26,true)+head.getUint16(28,true)).slice(0,size).arrayBuffer();
    if(data.byteLength!==size||crc32(new Uint8Array(data))!==sum)throw Error();
    return data;
  }};
}
// 控えに入れる写真の名前を決める。例　写真/2026-12-22_北の畑_収穫_1.jpg
function photoNames(rows) {
  const names={}, seen=new Map();
  for(const r of rows)for(const id of r.photos||[]){
    if(names[id])continue;
    const base=[r.date,r.where,r.work].filter(Boolean).join('_').replace(/[\\/:*?"<>|\s\u0000-\u001f]+/g,' ').trim();
    const n=(seen.get(base)||0)+1;
    seen.set(base,n);
    names[id]=`写真/${base}_${n}.jpg`;
  }
  return names;
}
async function backupWithPhotos(data,names) {
  const lost=[];
  async function* files(){
    const kept={};
    for(const [id,name] of Object.entries(names)){
      const full=await getPhoto(id);
      if(!full){lost.push(id);continue}
      kept[id]=name;
      yield [name,full.data];
    }
    yield ['記録.json',new TextEncoder().encode(JSON.stringify({...data,photos:kept}))];
  }
  return {blob:await zip(files()),lost:lost.length};
}
function checkPhotoNames(names,box) {
  if(names===undefined)return [];
  const list=Object.entries(names);
  if(!list.every(([id,name])=>/^[\w-]{1,80}$/.test(id)&&typeof name==='string'&&box?.has(name)))throw Error();
  return list;
}
async function restorePhotos(list,box) {
  for(const [id,name] of list){
    const data=await box.open(name);
    await photoWork('readwrite',(photos,thumbs)=>{photos.put({id,data});thumbs.delete(id)});
    if(thumbUrls.has(id)){URL.revokeObjectURL(thumbUrls.get(id));thumbUrls.delete(id)}
  }
}
