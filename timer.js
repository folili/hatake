'use strict';

// A single timer per browser and mode. The clock is repainted from wall time,
// never incremented by a tick. A hidden, sleeping or reloaded page loses no ticks.
let timerDraft=null, timerEdit=null, timerSnapshot=null, activeTimerKey='', timerError=false;
let timerPrev=null;
const longRun=6*3600*1000;
const blankSize=()=>({size:'',boxes:'',price:''});
const baseTimer=(crop=packCrops()[0])=>({
  crop,field:'',date:today(),note:'',phase:'idle',elapsedMs:0,started:0,
  hours:'0',minutes:'0',seconds:'0',rows:lastSizes(crop),autoDate:today(),finishedAt:0
});
// 前の日に開いたままの画面で計り始めても、作業日は今日にする。自分で選んだ日付は変えない。
function freshDate(t){
  if(t.phase==='idle'&&t.autoDate&&t.date===t.autoDate&&t.date!==today())t.date=t.autoDate=today();
}
function timerKey(){return storageKey+'timer.'+mode}
function readTimer(){
  timerEdit=null; timerDraft=null; timerError=false;
  activeTimerKey=timerKey();
  try{
    timerSnapshot=localStorage.getItem(activeTimerKey);
    if(!timerSnapshot)return;
    const d=JSON.parse(timerSnapshot);
    if(d)d.crop=currentCrop(d.crop);
    if(!d||!cropKeys.includes(d.crop)||!['idle','running','paused','finished'].includes(d.phase)||
      !Number.isSafeInteger(d.elapsedMs)||d.elapsedMs<0||!Number.isSafeInteger(d.started)||d.started<0||
      !Array.isArray(d.rows)||!d.rows.length||!d.rows.every(r=>r&&['size','boxes','price'].every(k=>typeof r[k]==='string'))||
      !['hours','minutes','seconds','field','date','note'].every(k=>typeof d[k]==='string'))throw Error();
    if(!Number.isSafeInteger(d.finishedAt)||d.finishedAt<0)d.finishedAt=0;
    // 箱詰めは畑を分けない。前の版が入れておいた畑は、まだ使っていなければ外す。
    if(!timerInProgress(d))d.field='';
    timerDraft=d;
  }catch{timerError=true}
}
function writeTimer(){
  if(timerEdit)return true;
  try{
    if(activeTimerKey!==timerKey()||localStorage.getItem(timerKey())!==timerSnapshot){
      readTimer();render();notice('別の画面で変更されたタイマーを読み込みました。');return false;
    }
    const next=timerDraft?JSON.stringify(timerDraft):null;
    if(next===null)localStorage.removeItem(timerKey());
    else localStorage.setItem(timerKey(),next);
    timerSnapshot=next;
    return true;
  }catch{notice('計測の途中経過を保存できません。ブラウザの保存設定をご確認ください。');return false}
}
function timerMs(d){
  return d.elapsedMs+(d.phase==='running'?Math.max(0,Date.now()-d.started):0);
}
function clockText(s) {
  return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(pad).join(':');
}
function duration(s){
  const h=Math.floor(s/3600),m=Math.floor(s%3600/60);
  return (h?h+'時間':'')+(m?m+'分':'')+(s%60||!s?s%60+'秒':'');
}
const roundYen=n=>fmt(Math.round(n));
function packingTotals(p) {
  const boxes=p.rows.reduce((n,r)=>n+Number(r.boxes),0);
  const revenue=p.rows.reduce((n,r)=>n+r.boxes*r.price,0);
  return {boxes,revenue,rate:p.seconds>0?revenue*3600/p.seconds:0};
}
function checkPacking(p) {
  if(!p||!Number.isInteger(p.seconds)||p.seconds<=0||p.seconds>=3600000||
    !Array.isArray(p.rows)||!p.rows.length||p.rows.length>60)throw Error();
  const rows=p.rows.map(r=>{
    if(!r||typeof r.size!=='string'||r.size.length>20||!Number.isInteger(r.boxes)||r.boxes<1||r.boxes>999999||
      !Number.isInteger(r.price)||r.price<0||r.price>9999999)throw Error();
    if(r.use!==undefined&&(!Array.isArray(r.use)||r.use.length>20||new Set(r.use).size!==r.use.length||r.use.some(id=>typeof id!=='string'||!/^[\w-]{1,80}$/.test(id))))throw Error();
    return {size:r.size,boxes:r.boxes,price:r.price,...(r.use?.length?{use:[...r.use]}:{})};
  });
  if(p.made!==undefined&&(!Number.isSafeInteger(p.made)||p.made<=0))throw Error();
  return {seconds:p.seconds,rows,...(p.made?{made:p.made}:{})};
}
function packingDescription(p){
  const a=packingTotals(p);
  return `${duration(p.seconds)}・${fmt(a.boxes)}箱・時給換算 ${roundYen(a.rate)}円`;
}
const sizeList=p=>p.rows.map(r=>`${r.size||'指定なし'} ${fmt(r.boxes)}箱 × ${fmt(r.price)}円`).join('、');
function packingSummary(rows) {
  const packed=rows.filter(r=>r.packing);
  if(!packed.length)return '';
  const sums=packed.reduce((a,r)=>{
    const t=packingTotals(r.packing);
    return {seconds:a.seconds+r.packing.seconds,revenue:a.revenue+t.revenue,boxes:a.boxes+t.boxes};
  },{seconds:0,revenue:0,boxes:0});
  const byCrop=cropKeys.map(k=>{
    const list=packed.filter(r=>r.crop===k), sizes=new Map();
    let seconds=0,revenue=0;
    for(const r of list){
      seconds+=r.packing.seconds;revenue+=packingTotals(r.packing).revenue;
      for(const x of r.packing.rows)sizes.set(x.size||'指定なし',(sizes.get(x.size||'指定なし')||0)+x.boxes);
    }
    return {k,seconds,rate:seconds?revenue*3600/seconds:0,sizes};
  }).filter(x=>x.seconds).sort((a,b)=>b.rate-a.rate);
  return `<section class="panel pack-summary"><div class="panel-top"><h2>${icon('timer',23)}箱詰めの集計</h2><span>${packed.length}件</span></div>
    <div class="sum-stats"><span>作業時間<b>${duration(sums.seconds)}</b></span>
    <span>箱数<b>${fmt(sums.boxes)} 箱</b></span><span>売上換算額<b>${fmt(sums.revenue)} 円</b></span>
    <span>時給換算（売上ベース）<b>${roundYen(sums.revenue*3600/sums.seconds)} 円</b></span></div>
    <div class="crop-rates">${byCrop.map(x=>`<div>${pic(x.k)}<span><b>${cropLabel(x.k)}</b><small>${duration(x.seconds)}　${[...x.sizes].map(([s,n])=>`${esc(s)} ${fmt(n)}箱`).join('・')}</small></span>
      <strong>${roundYen(x.rate)}<small> 円/時間</small></strong></div>`).join('')}</div>
    ${packed.map(r=>recentRow([r])).join('')}</section>`;
}
function timerInProgress(t) {
  return t.phase!=='idle'||t.note||t.rows.some(r=>r.boxes||(!r.carried&&(r.size||r.price)))||
    (t.field&&t.field!==usualField(t.crop));
}
function timerBanner(){
  const d=timerDraft;
  if(!d||!timerInProgress(d))return '';
  return `<button class="timer-banner" data-page="timer">${icon('timer',22)}<b>${cropLabel(d.crop)}の箱詰め</b>
    <span>${d.phase==='running'&&timerMs(d)>=longRun?'止め忘れ？':{idle:'入力中',running:'計測中',paused:'一時停止中',finished:'未保存'}[d.phase]}</span>
    <strong id="banner-clock">${clockText(secondsOf(d)||0)}</strong>${icon('right',17)}</button>`;
}
function timeFields(total){
  return {hours:String(Math.floor(total/3600)),minutes:String(Math.floor(total%3600/60)),seconds:String(total%60)};
}
function whole(raw,max){
  const n=String(raw).normalize('NFKC').trim();
  return /^\d+$/.test(n)&&Number(n)<=max?Number(n):NaN;
}
function secondsOf(d){
  if(d.phase!=='finished')return Math.floor(timerMs(d)/1000);
  return whole(d.hours||0,999)*3600+whole(d.minutes||0,59)*60+whole(d.seconds||0,59);
}
function sizeRows(d){
  return d.rows.map((r,i)=>`<div class="size-input" data-index="${i}">
    <label>サイズ<input name="size" aria-label="${i+1}行目 サイズ" placeholder="例 L" value="${esc(r.size)}" maxlength="20"></label>
    <label>単価（円/箱）<input name="price" aria-label="${i+1}行目 単価" inputmode="numeric" maxlength="7" placeholder="例 1200" value="${esc(r.price)}"></label>
    ${d.rows.length>1?`<button type="button" class="icon-btn" data-cut="${i}" aria-label="${i+1}行目を外す">${icon('close',19)}</button>`:''}
    <div class="counter">
      <button type="button" data-less="${i}" aria-label="${i+1}行目 1箱減らす">${icon('minus',24)}</button>
      <label><input name="boxes" aria-label="${i+1}行目 箱数" inputmode="numeric" maxlength="6" placeholder="0" value="${esc(r.boxes)}"><span>箱</span></label>
      <button type="button" data-count="${i}" aria-label="${i+1}行目 1箱増やす">${icon('plus',24)}1箱</button>
    </div>
    ${packLists(d,r).map(list=>`<div class="size-goods" role="group" aria-label="${i+1}行目 使う${packWord(list)}"><b>使う${packWord(list)}</b><div class="chips">${[...list.map(g=>[g.id,g.name+(g.crops.includes(d.crop)?'':'（当時）')]),['','使わない']].map(([id,name])=>
      `<button type="button" data-pack-use="${id}" data-kind="${list[0].kind}" data-row="${i}" aria-pressed="false">${esc(name)}</button>`).join('')}</div></div>`).join('')}
    <span class="subtotal" data-subtotal="${i}"></span>
  </div>`).join('');
}
// 同じ作物に箱（袋）が2つ以上あるときだけ、行ごとに選ぶ所を出す。資材とつないでいない前の記録を直すときは出さない。
const packLists=(t,row)=>timerEdit&&!timerEdit.made?[]:packChoices(t.crop,row), packWord=list=>list[0].kind==='pack'?'袋':'箱';
// 選んである箱と、保存すると減る数を描き直す。入力の途中の欄には触らない。
function drawPack(t) {
  const box=$('#pack-goods'), sums=new Map();
  if(!box||!t.rows.some(r=>packLists(t,r).length))return;
  t.rows.forEach((r,i)=>{
    for(const list of packLists(t,r)){
      const id=packPick(t.crop,r,list);
      document.querySelectorAll(`#packing-rows [data-index="${i}"] [data-kind="${list[0].kind}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.packUse===id));
    }
    const boxes=whole(r.boxes,999999);
    if(boxes>0)for(const id of packUse(t.crop,r))sums.set(id,(sums.get(id)||0)+boxes);
  });
  box.innerHTML=timerEdit?'':goodsList().filter(g=>sums.has(g.id)).map(g=>`<span>${esc(g.name)}　<b>−${goodsText(g,sums.get(g.id))}</b></span>`).join('');
}
function timerControls(d) {
  if(d.phase==='finished')return `<div class="manual">
    <div class="time-caption">実作業時間 <small>休憩を除く</small></div>
    <div class="manual-inputs">${['hours','minutes','seconds'].map((k,i)=>`
      <label><input inputmode="numeric" maxlength="${i?2:3}" name="${k}" value="${esc(d[k])}">${['時間','分','秒'][i]}</label>`).join('')}</div>
    ${timerEdit?'':`<button class="outline reopen" data-action="reopen-timer">${icon(d.finishedAt?'play':'timer',18)}${d.finishedAt?'終了を取り消して計測を続ける':'ストップウォッチに戻る'}</button>`}
  </div>`;
  const idle=d.phase==='idle', running=d.phase==='running';
  return `<div class="clock-face">
    <div class="clock-label"><i class="${d.phase}"></i>${idle?'作業時間':running?'計測中':'一時停止中'}</div>
    <output id="elapsed" aria-live="off">${clockText(secondsOf(d))}</output>
    <div class="clock-buttons">
    ${idle?`<button class="primary" data-action="start-timer">${icon('play',23)}開始</button>`:
      `<button class="primary" data-action="${running?'pause':'resume'}-timer">${icon(running?'pause':'play',21)}${running?'一時停止':'再開'}</button>
      <button class="outline" data-action="finish-timer">${icon('stop',20)}終了</button>`}
    </div>
    ${running?`<p id="long-run" ${timerMs(d)>=longRun?'':'hidden'}>6時間以上計っています。止め忘れなら、「終了」を押すと時間を直せます。</p>`:''}
    ${idle?`<button class="link" data-action="manual-timer">${icon('pen',17)}時間を手入力</button>`:''}
  </div>`;
}
function timerScreen(){
  if(timerError)return `<p class="warning">タイマーを読み込めませんでした。保存設定をご確認ください。</p>`;
  if(!timerEdit&&timerDraft&&!activeCrops.includes(timerDraft.crop)&&!timerInProgress(timerDraft))timerDraft=null;
  if(!timerEdit&&!timerDraft){
    if(!activeCrops.length)return titleRow('箱詰めタイマー')+needCrops();
    timerDraft=baseTimer();
  }
  const t=timerEdit||timerDraft;
  if(!timerEdit)freshDate(t);
  timerPrev=timerEdit?null:worked().find(r=>r.packing&&r.crop===t.crop)||null;
  const last=logs().filter(r=>r.packing&&activeCrops.includes(r.crop)).slice(0,3);
  const demoButton=isDemo()&&!timerEdit&&t.phase==='idle'&&!t.rows.some(r=>r.price||r.boxes||r.size)&&!t.note;
  return `${titleRow(timerEdit?'箱詰め記録を編集':'箱詰めタイマー',
    timerEdit?'<button class="outline" data-action="cancel-pack">編集をやめる</button>':demoButton?
      '<button class="outline" data-action="example-timer">入力例を試す</button>':'<button class="link reset-link" data-action="reset-timer">リセット</button>')}
    <div id="timer-view" class="timer-grid">
      <div class="panel timer-panel">
        ${!timerEdit&&!activeCrops.includes(t.crop)?`<p class="board-help">${cropLabel(t.crop)}は、いま作っている作物から外れています。入力中の箱詰めは引き続き保存できます。</p>`:''}
        ${cropChoices(t.crop,'timer-crop',packCrops())}
        ${timerControls(t)}
        <div class="editor-row">
          <label>作業日<input type="date" name="date" min="1900-01-01" max="${today()}" value="${esc(t.date)}"></label>
          <label>畑の名前<input name="field" value="${esc(t.field)}" maxlength="40" placeholder="任意" list="timer-fields"></label>
          <datalist id="timer-fields">${opts(fields(),'')}</datalist>
        </div>
      </div>
      <div class="panel pack-panel">
        <div class="panel-top"><h2>${icon('box',23)}サイズ別の箱詰め</h2>
          <button class="outline" data-action="add-size">${icon('plus',17)}サイズを追加</button></div>
        <div id="packing-rows">${sizeRows(t)}</div>
        <small id="price-note" ${t.rows.some(r=>r.carried)?'':'hidden'}>前回のサイズと単価を入れました。今回の単価に直せます。</small>
        <p id="pack-goods" class="pack-goods" role="status"></p>
        <div class="pack-result">
          <div class="pay-label">時給換算（売上ベース）</div>
          <div><strong id="pay-rate">—</strong> 円 / 時間</div>
          <p id="pay-before" ${timerPrev?'':'hidden'}></p>
          <div class="pack-stats"><div>合計箱数<b id="total-boxes">0 箱</b></div>
          <div>売上換算額<b id="total-value">—</b></div><div>1時間あたり<b id="speed">—</b></div></div>
        </div>
        <p class="pack-note">箱数 × 単価の合計を作業時間で割った金額です。資材費などの経費は引いていません。</p>
        <label>メモ<input name="note" maxlength="1500" value="${esc(t.note)}" placeholder="任意"></label>
        <div id="timer-warning" class="warning" role="alert" hidden></div>
        <div class="save-row">
          ${timerEdit?`<button data-remove="${timerEdit.id}" class="delete">${icon('trash',18)}削除</button>`:''}
          <button data-action="save-timer" class="primary">${icon('check',22)}${timerEdit?'変更を保存':t.phase==='running'||t.phase==='paused'?'計測を終えて日誌に保存':'日誌に保存'}</button>
        </div>
      </div>
    </div>
    ${last.length&&!timerEdit?`<div class="panel"><div class="panel-top"><h2>${icon('history',22)}最近の箱詰め</h2><button class="link" data-page="totals">集計を見る ${icon('right',17)}</button></div>${last.map(r=>recentRow([r])).join('')}</div>`:''}`;
}
function tally(t) {
  const secs=secondsOf(t);
  let error='',count=0;
  const rows=[];
  for(const [i,r] of t.rows.entries()){
    const boxes=whole(r.boxes,999999), price=whole(r.price,9999999);
    const subtotal=$(`[data-subtotal="${i}"]`);
    const used=r.boxes.trim()!=='';
    const valid=boxes>0&&price>=0;
    if(subtotal) subtotal.textContent=valid?`${fmt(boxes)}箱 × ${fmt(price)}円 ＝ ${fmt(boxes*price)}円`:'';
    if(!used)continue;
    if(boxes>0)count+=boxes;
    if(!valid)error ||= `${i+1}行目の箱数は1以上、単価は0以上の整数で入力してください。`;
    else rows.push({size:r.size.trim(),boxes,price,...(!timerEdit||timerEdit.made?{use:packUse(t.crop,r)}:{})});
  }
  const pack={seconds:secs,rows};
  const {revenue,rate}=packingTotals(pack);
  if(!count)error ||= '箱数と1箱の単価を入力してください。';
  if($('#pay-rate')){
    $('#pay-rate').textContent=!error&&secs>0?roundYen(rate):'—';
    $('#total-boxes').textContent=fmt(count)+' 箱';
    $('#total-value').textContent=!error?fmt(revenue)+' 円':'—';
    $('#speed').textContent=count&&secs>0?fmt(Math.round(count*36000/secs)/10)+' 箱':'—';
    if(timerPrev){
      const before=Math.round(packingTotals(timerPrev.packing).rate), diff=Math.round(rate)-before;
      $('#pay-before').textContent=`前回（${relative(timerPrev.date)}）は ${fmt(before)}円`+(!error&&secs>0?`　今回は ${diff>0?'+':diff<0?'−':'±'}${fmt(Math.abs(diff))}円`:'');
    }
  }
  if(!(secs>0&&secs<3600000))error='作業時間を1秒以上で入力してください。分と秒は0〜59で指定します。';
  if(!t.date||t.date>today()||t.date<'1900-01-01')error='今日までの作業日を選んでください。';
  return {pack,error};
}
function tickTimer() {
  if(page==='timer'&&!timerError){
    const d=timerEdit||timerDraft;
    if(!d)return;
    if($('#elapsed'))$('#elapsed').textContent=clockText(secondsOf(d));
    if($('#long-run'))$('#long-run').hidden=timerMs(d)<longRun;
    tally(d);
  }
  if(page==='home'&&timerDraft&&$('#banner-clock'))$('#banner-clock').textContent=clockText(secondsOf(timerDraft)||0);
}
function editPacking(r){
  timerEdit={...baseTimer(r.crop),id:r.id,field:r.field,date:r.date,note:r.note,phase:'finished',made:r.packing.made,
    ...timeFields(r.packing.seconds),rows:r.packing.rows.map(x=>({size:x.size,boxes:String(x.boxes),price:String(x.price),saved:{crop:r.crop,ids:x.use||[]}}))};
  page='timer';remember();render();window.scrollTo(0,0);
}
function showTimerError(message) {
  const box=$('#timer-warning');
  if(!box)return;
  box.hidden=false;box.textContent=message;box.scrollIntoView({block:'nearest'});
}
// next＝保存したあと、続けて計る作物。
function savePacking(t,next=''){
  const {pack,error}=tally(t);
  if(error){showTimerError(error);return}
  if(t.rows.some(r=>r.price.trim()&&!r.boxes.trim()&&!r.carried)){
    showTimerError('単価を入れた行の箱数も入力するか、その行を外してください。');return;
  }
  for(const [i,r] of t.rows.entries())for(const list of packLists(t,r))if(r.boxes.trim()&&packPick(t.crop,r,list)===undefined){
    showTimerError(`${r.size.trim()?`「${r.size.trim()}」`:i+1+'行目'}に使った${packWord(list)}を選んでください。`);return;
  }
  if(!timerEdit&&!writeTimer())return;
  const was=timerEdit&&entries.find(r=>r.id===timerEdit.id), old=was&&was.packing, stamp=timerEdit?timerEdit.made:goodsClock();
  if(stamp)pack.made=stamp;
  const made={...was,id:timerEdit?timerEdit.id:identifier(),date:t.date,crop:t.crop,field:t.field.trim(),note:t.note.trim(),
    work:'箱詰め',qty:'',unit:'箱',done:true,updated:Date.now(),packing:pack};
  const isEdit=!!timerEdit, before=JSON.stringify(timerDraft), savedIn=mode;
  const plan=isEdit?undefined:planFor(made), record=closing(plan,made);
  if(!save(isEdit||plan?entries.map(r=>r.id===record.id?record:r):[...entries,record]))return;
  finished(plan);
  if(!isEdit){timerDraft=next?baseTimer(next):null;writeTimer()}
  const rate=packingTotals(pack).rate;
  navigate(next?'timer':'journal');
  const message=`${next?crops[t.crop].name+'の':''}箱詰めを保存しました。時給換算 ${roundYen(rate)}円${goodsAfter(...[old,pack].filter(Boolean))}`;
  if(isEdit)return notice(message);
  notice(message,'計測に戻る',()=>{
    if(mode!==savedIn||!entries.some(r=>r.id===record.id))return;
    if(timerDraft&&timerInProgress(timerDraft))return notice('次の箱詰めが始まっているので戻せません。日誌から直せます。');
    if(!save(plan?entries.map(r=>r.id===record.id?plan:r):entries.filter(r=>r.id!==record.id)))return;
    justDone.delete(record.id);
    timerDraft=JSON.parse(before);
    writeTimer();navigate('timer');
  });
}
function reopenTimer(t){
  if(timerEdit||t.phase!=='finished')return;
  const typed=secondsOf(t);
  if(!t.finishedAt){
    // 手入力から戻るときは、入れた時間を捨てずに一時停止の形で残す。
    Object.assign(t,typed>0?{phase:'paused',elapsedMs:typed*1000}:{phase:'idle',elapsedMs:0});
    drawTimer();return;
  }
  const edited=Number.isFinite(typed)&&typed!==Math.floor(t.elapsedMs/1000);
  const base=edited?typed*1000:t.elapsedMs;
  const go=add=>{
    Object.assign(t,{elapsedMs:base+(add?Math.max(0,Date.now()-t.finishedAt):0),started:Date.now(),phase:'running',finishedAt:0});
    if(dialog.open)dialog.close();
    drawTimer();notice('計測を続けています');
  };
  const gap=Date.now()-t.finishedAt;
  if(gap<60000)return go(!edited);
  const passed=duration(Math.floor(gap/60000)*60);
  sheet('計測を続ける',`<div class="sheet-body"><p class="explain">「終了」を押してから${passed}たっています。その間も作業していましたか？</p>
    <button type="button" class="primary" id="gap-worked">作業していた（${passed}を足す）</button>
    <button type="button" class="outline" id="gap-rested">休んでいた（足さない）</button></div>`);
  $('#gap-worked').onclick=()=>go(true);
  $('#gap-rested').onclick=()=>go(false);
}
function lastSizes(k){
  const prev=worked().find(r=>r.crop===k&&r.packing);
  return prev?prev.packing.rows.map(r=>({size:r.size,boxes:'',price:String(r.price),carried:true})):[blankSize()];
}
function mightReuse(t) {
  return t.rows.every(r=>!r.boxes&&!r.price&&!r.size||(!r.boxes&&r.carried));
}
// 作物の名前だけを変える。入れた箱数・単価・時間はそのまま。使う箱は、その作物で選んだ物になる。
function setTimerCrop(t,crop){
  if(t.field===usualField(t.crop))t.field='';
  if(!timerEdit&&mightReuse(t))t.rows=lastSizes(crop);
  t.crop=crop;
  drawTimer();
}
// 計りかけ・入力の途中で別の作物を押したとき。
function askCrop(t,crop){
  const from=cropLabel(t.crop), to=cropLabel(crop), boxes=t.rows.reduce((n,r)=>n+(whole(r.boxes,999999)||0),0), secs=secondsOf(t);
  const has=[boxes?fmt(boxes)+'箱':'',secs>0?duration(secs):''].filter(Boolean).join('・'), go=fn=>()=>{dialog.close();if(timerDraft===t&&page==='timer')fn()};
  render();
  sheet(`${from}の箱詰めの途中です`,`<div class="sheet-body switch-crop">${has?`<p class="explain">${from}　<b>${has}</b></p>`:''}
    <button type="button" class="primary tall" id="switch-save">${icon('check',22)}<span>${from}を保存して、<wbr>${to}に移る</span></button>
    <button type="button" class="outline tall" id="switch-name">${icon('pen',20)}<span>作物だけ、<wbr>${to}に直す</span></button>
    <button type="button" class="link center" data-action="close">${from}に戻る</button></div>`);
  $('#switch-save').onclick=go(()=>{
    // 時間を入れていなければ、入れる所を出す。
    if(t.phase==='idle')return timerAction({action:'save-timer'});
    savePacking(t,crop);
  });
  $('#switch-name').onclick=go(()=>setTimerCrop(t,crop));
}
function drawTimer(){
  if(!writeTimer())return;
  render();
}
function timerInput(e){
  const node=e.target;
  if(!node.closest('#timer-view'))return;
  const t=timerEdit||timerDraft;
  const name=node.name;
  if(name==='timer-crop'){
    if(node.value===t.crop)return;
    if(!timerEdit&&timerInProgress(t))askCrop(t,node.value);else setTimerCrop(t,node.value);
    return;
  }
  if(['hours','minutes','seconds','field','note','date'].includes(name))t[name]=node.value;
  else if(['size','price','boxes'].includes(name)){
    const r=t.rows[Number(node.closest('[data-index]').dataset.index)];
    r[name]=node.value;
    if(name!=='boxes')delete r.carried;
  }else return;
  if($('#price-note'))$('#price-note').hidden=!t.rows.some(r=>r.carried);
  const example=$('[data-action=example-timer]');
  if(example&&(t.note||t.rows.some(r=>r.price||r.size||r.boxes))){
    example.textContent='リセット';example.dataset.action='reset-timer';
  }
  $('#timer-warning').hidden=true;
  writeTimer();
  tickTimer();
  drawPack(t);
}
function timerAction(d){
  const t=timerEdit||timerDraft;
  if(!t || page!=='timer')return;
  if(d.count!==undefined){
    const i=Number(d.count),r=t.rows[i];
    const n=whole(r.boxes||0,999999);
    if(!(n<999999))return notice('箱数を確認してください。');
    r.boxes=String(n+1);
    const input=$(`[data-index="${i}"] [name=boxes]`);
    input.value=r.boxes;
    navigator.vibrate?.(25);
    timerInput({target:input});return;
  }
  if(d.less!==undefined){
    const i=Number(d.less),r=t.rows[i];
    const n=whole(r.boxes||0,999999);
    if(!(n>0))return;
    r.boxes=n>1?String(n-1):'';
    const input=$(`[data-index="${i}"] [name=boxes]`);
    input.value=r.boxes;
    timerInput({target:input});return;
  }
  if(d.packUse!==undefined){
    const r=t.rows[Number(d.row)];
    r.use={...r.use,[t.crop]:{...r.use?.[t.crop],[d.kind]:d.packUse}};
    $('#timer-warning').hidden=true;
    writeTimer();drawPack(t);return;
  }
  if(d.cut!==undefined){
    const i=Number(d.cut);
    const cut=()=>{t.rows.splice(i,1);dialog.close();drawTimer()};
    if(t.rows.length<=1)return;
    if(t.rows[i].boxes)confirmSheet('行を外す',`${t.rows[i].size||'この行'}の${t.rows[i].boxes}箱を計算から外します。`,'外す',cut);
    else cut();
    return;
  }
  switch(d.action){
    case 'example-timer':
      if(!isDemo()||timerEdit||t.phase!=='idle')return;
      if(t.rows.some(r=>r.price||r.size||r.boxes)||t.note)return notice('入力例はリセットした状態で試せます。');
      t.phase='finished';t.hours='2';
      t.rows=[{size:'L',price:'1200',boxes:'8'},{size:'M',price:'900',boxes:'4'}];break;
    case 'start-timer':
    case 'resume-timer':
      if(!['idle','paused'].includes(t.phase))return;
      freshDate(t);
      t.started=Date.now();t.phase='running';break;
    case 'pause-timer':
      if(t.phase!=='running')return;
      t.elapsedMs=timerMs(t);t.started=0;t.phase='paused';break;
    case 'manual-timer':
      if(t.phase!=='idle')return;
      freshDate(t);
      Object.assign(t,timeFields(0),{phase:'finished',finishedAt:0});break;
    case 'finish-timer':
      if(!['running','paused'].includes(t.phase))return;
      Object.assign(t,{elapsedMs:timerMs(t),started:0},timeFields(secondsOf(t)),{phase:'finished',finishedAt:Date.now()});break;
    case 'reopen-timer': reopenTimer(t);return;
    case 'add-size':
      if(t.rows.length>=60)return notice('サイズは60行まで追加できます。');
      t.rows.push(blankSize());drawTimer();
      $('#packing-rows .size-input:last-child input')?.focus();return;
    case 'save-timer':
      if(t.phase==='idle'){
        t.phase='finished';drawTimer();$('#timer-view [name=hours]')?.focus();
        notice('実作業時間を入力してください。');return;
      }
      savePacking(t);return;
    case 'reset-timer':
      confirmSheet('計測と入力をリセット','今回の計測時間と入力中の内容を消します。保存済みの日誌は残ります。','リセット',()=>{
        timerDraft={...baseTimer(t.crop),rows:[blankSize()]};dialog.close();drawTimer();
      });return;
    case 'cancel-pack': navigate('journal');return;
    default:return;
  }
  drawTimer();
  if(d.action==='manual-timer')$('#timer-view [name=hours]')?.focus();
}
