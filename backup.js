'use strict';
// ---- バックアップ。スマホの中へは7日ごとに自動で保存し、家族へは送り先を選んで送る。アプリが勝手に外へ送ることはない。
const backupEvery=7, sendSize=2e7;
// 送れるファイルの種類は決まっていて、ZIP や JSON は送れない。文字のファイル（.txt）に、写真も文字にして入れる。
const canSend=(()=>{
  try{return matchMedia('(pointer:coarse)').matches&&!!navigator.canShare?.({files:[new File(['x'],'x.txt',{type:'text/plain'})]})}catch{return false}
})();
const canKeep=matchMedia('(pointer:coarse)').matches;

function backupData() {
  return {type:'hatake-v1',made:Date.now(),mode,entries,board,...(placesBroken?{}:{places:{list:places,around:placesAround,credit:placesCredit,roads:placesRoads,built:placesBuilt,things:placesThings,soil:placesSoil}}),
    ...(machineBroken?{}:{machines:{list:machines,logs:machineLogs}}),...(signBroken?{}:{signs}),...(orchards.length?{orchards}:{}),...(events.length?{events}:{}),...(gears.length?{gears}:{}),...(goods.length?{goods}:{}),...(loans.length?{loans}:{}),...(drugShelf().length?{drugs:drugShelf()}:{}),...(weatherPlace?{weather:weatherPlace}:{})};
}
// 前と中身が同じかを見るための番号。
function backupMark() {
  const {made,weather,...rest}=backupData();
  return crc32(new TextEncoder().encode(JSON.stringify(rest)));
}
const backupPhotos=()=>photoNames([...entries.map(r=>({...r,where:r.field})),...machineLogs.map(r=>({...r,where:machineOf(r.machine).name})),
  ...machines.map(m=>({date:'農機具',where:m.name,work:'',photos:m.photos}))]);
const unsentPhotos=()=>{const sent=new Set(backupState().photos);return Object.entries(backupPhotos()).filter(([id])=>!sent.has(id))};
const lastBackup=()=>{const {last='',sent='',kept=''}=backupState();return [last,sent,kept].sort().at(-1)};

// ---- スマホの中へ自動で。記録を保存したときに、7日たっていたら1つ書き出す（写真は入れない）。
function keepBackup() {
  const b=backupState();
  if(!canKeep||isDemo()||needsInstall()||b.auto==='off'||entries.length<5||b.kept>addDays(today(),-backupEvery)||navigator.userActivation?.isActive===false)return;
  setBackup({kept:today()});
  // 記録の保存が終わってから。
  setTimeout(()=>{if(!isDemo())download(JSON.stringify(backupData()),'自動バックアップ.json','application/json')},300);
}

// ---- 家族へ送る
const sendDue=()=>{
  const b=backupState();
  return entries.length>=5&&!(b.later>today())&&!(b.sent>addDays(today(),-backupEvery))&&(!b.sent||b.mark!==backupMark()||unsentPhotos().length>0);
};
const toBase64=data=>new Promise((ok,no)=>{
  const r=new FileReader();
  r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(r.error);
  r.readAsDataURL(new Blob([data]));
});
// 記録は毎回全部、写真はまだ送っていない分だけ。大きくなりすぎる分は、次に回す。
async function packBackup() {
  const mark=backupMark(), data=backupData(), waiting=unsentPhotos(), photos={}, pictures={};
  let size=0, left=0;
  for(const [id,name] of waiting){
    if(left){left++;continue}
    const full=await getPhoto(id);
    if(!full)continue;
    if(size&&size+full.data.byteLength>sendSize){left++;continue}
    size+=full.data.byteLength;photos[id]=name;pictures[name]=await toBase64(full.data);
  }
  const ids=Object.keys(photos), name=`農作業日誌_バックアップ_${today()}.txt`;
  return {mark,ids,left,rows:data.entries.length,map:places.length>0,file:new File([JSON.stringify({...data,...(ids.length?{photos,pictures}:{})})],name,{type:'text/plain'})};
}
async function sendSheet() {
  sheet('バックアップを家族に送る',`<div class="sheet-body"><p class="explain" id="send-text" role="status">準備しています…</p></div>
    <div class="sheet-foot"><button type="button" class="outline" data-action="close">やめる</button><button type="button" class="primary" id="send-go" disabled>${icon('send',20)}送り先を選ぶ</button></div>`);
  const go=$('#send-go'), text=$('#send-text');
  let pack;
  try{pack=await packBackup()}
  catch{if(text.isConnected)text.textContent='準備できませんでした。アプリを開き直して、もう一度お試しください。';return}
  if(!go.isConnected)return;
  text.textContent=`記録${pack.rows}件${pack.map?'と畑の地図':''}${pack.ids.length?`、写真${pack.ids.length}枚`:''}を送ります。LINEを選んで、家族のトークに送ってください。${pack.left?`写真があと${pack.left}枚あるので、続けてもう一度送ってください。`:''}`;
  go.disabled=false;
  go.onclick=async()=>{
    go.disabled=true;
    try{await navigator.share({files:[pack.file]})}
    catch(error){
      go.disabled=false;
      // 送り先を選ばずに戻ったときは、そのまま待つ。
      if(error.name!=='AbortError')notice('送れませんでした。設定の「記録と写真をバックアップ」で、スマホに保存できます。');
      return;
    }
    const kept=Object.keys(backupPhotos()), sent=new Set([...backupState().photos||[],...pack.ids]);
    setBackup({sent:pack.left?'':today(),mark:pack.mark,photos:kept.filter(id=>sent.has(id)),later:''});
    if(go.isConnected)dialog.close();
    if(page==='home')render();
    if(pack.left)notice(`写真があと${pack.left}枚あります`,'続けて送る',sendSheet);
    else notice('送り先のアプリに渡しました');
  };
}

// ---- 1日の終わりに見る所に出す。
function backupNote() {
  if(isDemo()||needsInstall())return '';
  const b=backupState();
  if(canSend)return sendDue()?`<div class="note-bar" id="backup-note"><span>${b.sent?`前に送ったのは${md(b.sent)}です。`:''}記録はこのスマホの中だけに入っています。家族に送っておくと、壊れても戻せます。</span>
    <span class="note-buttons"><button class="outline" data-action="send">バックアップを送る</button><button class="link" data-action="backup-later">あとで</button></span></div>`:'';
  // 送れない端末では、10件を超えたら月に一度、保存を勧める。
  if(entries.length<10||b.later>today()||b.last>addDays(today(),-30))return '';
  return `<div class="note-bar" id="backup-note"><span>${b.last?`前のバックアップは${md(b.last)}です。`:'まだバックアップがありません。'}記録はこの端末の中だけに入っています。</span>
    <span class="note-buttons"><button class="outline" data-action="backup">バックアップを保存</button><button class="link" data-action="backup-later">あとで</button></span></div>`;
}
function backupSettings() {
  const {sent,auto}=backupState();
  return isDemo()?'':`${canSend?`<button class="setting" data-action="send">${icon('send',22)}バックアップを送る${sent?`<small>前回 ${md(sent)}</small>`:''}${icon('right')}</button>`:''}
    ${canKeep?`<button class="setting" data-action="auto-keep">${icon('download',22)}自動でスマホに保存<small>${auto==='off'?'しない':`${backupEvery}日ごと`}</small>${icon('right')}</button>`:''}`;
}

let packingBackup=false;
async function saveBackup() {
  if(packingBackup)return;
  const data=backupData(), names=backupPhotos(), count=Object.keys(names).length;
  if(count){
    packingBackup=true;
    notice(`写真${count}枚を入れて、バックアップを作っています…`);
    try{
      const {blob,lost}=await backupWithPhotos(data,names);
      download(blob,'バックアップ.zip','application/zip');
      notice(lost?`バックアップを保存しました。写真${lost}枚は見つからず、入っていません。`:`写真${count}枚も入れて、バックアップを保存しました`);
    }catch{
      notice('写真入りのバックアップを作れませんでした。端末の空き容量を確かめて、もう一度お試しください。');
      return;
    }finally{packingBackup=false}
  }else download(JSON.stringify(data),'バックアップ.json','application/json');
  setBackup({last:today(),later:''});
  if(page==='home'&&!dialog.open)render();
}

// ---- 戻す。いくつか選ぶと、記録はいちばん新しい物から、写真は全部から集める。
function textBox(pictures={}) {
  if(!pictures||typeof pictures!=='object'||!Object.values(pictures).every(v=>typeof v==='string'))throw Error();
  return {has:name=>Object.hasOwn(pictures,name),async open(name){
    const data=Uint8Array.from(atob(pictures[name]),c=>c.charCodeAt(0));
    if(data[0]!==0xff||data[1]!==0xd8)throw Error();
    return data.buffer;
  }};
}
async function readBackup(file) {
  // 保存した物は ZIP か JSON、送った物は写真も入った文字のファイル。
  const zipped=new Uint8Array(await file.slice(0,2).arrayBuffer()).join()==='80,75', zip=zipped?await unzip(file):null;
  if(zip?zip.size('記録.json')>1e7:file.size>8e7)throw Error();
  const data=JSON.parse(zip?new TextDecoder().decode(await zip.open('記録.json')):await file.text());
  if(data.type!=='hatake-v1'||!['demo','own'].includes(data.mode))throw Error();
  const box=zip||textBox(data.pictures);
  return {data,made:Number.isSafeInteger(data.made)?data.made:file.lastModified,shots:checkPhotoNames(data.photos,box).map(([id,name])=>({id,name,box}))};
}
async function restoreFrom(files) {
  const packs=(await Promise.all(files.map(readBackup))).sort((a,b)=>b.made-a.made), {data,made}=packs[0];
  if(packs.some(p=>p.data.mode!==data.mode))throw Error();
  // 新しいスマホや、消えてしまったあとは、お試しから始まる。自分の畑が空なら、切り替えて戻す。
  const moving=data.mode==='own'&&isDemo()&&['[]',null].includes(localStorage.getItem(storageKey+'own'));
  if(data.mode!==mode&&!moving) {notice(`このファイルは「${data.mode==='own'?'自分の畑':'お試し'}」用です。先に切り替えてください。`);return}
  const restored=buildBoard(data.board===undefined?board:data.board);
  const replacement=validated(data.entries,restored.keys);
  const map=data.places===undefined?null:checkPlaces(data.places), tools=data.machines===undefined?null:checkMachines(data.machines), seen=data.signs===undefined?null:checkSigns(data.signs), grove=data.orchards===undefined?null:checkOrchards(data.orchards), happen=data.events===undefined?null:checkEvents(data.events), counts=data.gears===undefined?null:checkGears(data.gears), stuff=data.goods===undefined?null:checkGoods(data.goods), lent=data.loans===undefined?null:checkLoans(data.loans), shelf=data.drugs===undefined?null:checkShelf(data.drugs), region=data.weather===undefined||weatherPlace?null:checkWeatherPlace(data.weather);
  const used=new Set([replacement,tools?.list||[],tools?.logs||[]].flat().flatMap(r=>r.photos||[])), found=new Map();
  for(const {shots} of packs)for(const s of shots)if(used.has(s.id)&&!found.has(s.id))found.set(s.id,s);
  const here=new Set(await photoWork('readonly',photos=>photos.getAllKeys()).catch(()=>[])), shots=[...found.values()], lost=[...used].filter(id=>!found.has(id)&&!here.has(id)).length;
  if(timerDraft&&!restored.keys.includes(timerDraft.crop)&&timerInProgress(timerDraft)){
    notice('入力中の箱詰めを保存してから復元してください。');return;
  }
  confirmSheet('バックアップから復元',`${data.made?`${md(dateKey(new Date(made)))}のバックアップです。`:''}${moving?`自分の畑に切り替えて、記録${replacement.length}件を入れます。`:`今の${entries.length}件をファイルの${replacement.length}件に置き換えます。`}${data.board?'作物の表示も復元します。':''}${map?'畑の地図も復元します。':''}${happen?.length?`行事・用事${happen.length}件も復元します。`:''}${counts?.length?`道具${counts.length}つの数も復元します。`:''}${stuff?.length?`資材${stuff.length}つの残りも復元します。`:''}${lent?.length?`貸し借り${lent.length}件も復元します。`:''}${tools&&(tools.list.length||machines.length)&&!(moving&&!tools.list.length)?`農機具は${tools.list.length}台になります。`:''}${shots.length?`写真${shots.length}枚も入れます。`:''}${lost?`写真${lost}枚は、このファイルに入っていません。前に送ったファイルも一緒に選ぶと戻せます。`:''}${moving?'':'元には戻せません。'}`,moving?'復元する':'置き換える',async()=>{
    const button=$('#confirm'), label=button.textContent;
    if(shots.length){
      // 写真を先に入れる。途中でだめになっても、今の記録はそのまま残る。
      button.disabled=true;button.textContent='写真を入れています…';photoRestoring=true;
      try{for(const {id,name,box} of shots)await restorePhotos([[id,name]],box)}
      catch{
        button.disabled=false;button.textContent=label;
        return notice('写真を入れられませんでした。端末の空き容量を確かめてください。今の記録は変えていません。');
      }finally{photoRestoring=false}
      if(!button.isConnected||!dialog.open)return;
    }
    if(moving){
      try{localStorage.setItem(storageKey+'mode','own')}catch{return notice('このブラウザでは保存できません。')}
      loadData();startSitting();keepStorage();
    }
    if(!save(replacement,restored))return;
    if(map&&!placesBroken){const {roads,things}=data.places;savePlaces(map.list,map.around,map.credit,roads&&map.roads,roads&&map.built,things&&map.things,things&&map.soil)}
    if(tools&&!machineBroken)saveMachines(tools.list,tools.logs);
    if(seen&&!signBroken)saveSigns(seen);
    if(grove&&!orchardBroken)saveOrchards(grove);
    if(happen&&!eventBroken)saveEvents(happen);
    if(counts&&!gearBroken)saveGears(counts);
    if(stuff&&!goodsBroken)saveGoods(stuff);
    if(lent&&!loanBroken)saveLoans(lent);
    if(shelf)saveShelf(shelf);
    if(region)setWeatherPlace(region);
    if(timerDraft&&!cropKeys.includes(timerDraft.crop)){timerDraft=null;writeTimer()}
    // 戻したばかりの物は、もう外に控えがある。
    if(data.made)setBackup({sent:dateKey(new Date(made)),mark:backupMark(),photos:[...found.keys()],later:''});
    dialog.close();navigate('home');notice('復元しました');
  },!moving);
}
