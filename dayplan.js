'use strict';

// 今日の予定を、手帳の1日のページ（時間の目盛りと「いつでも」の欄）で見せる。
// at＝自分で選んだ始まり（0時からの分。-1 は「いつでも」）、len＝自分で選んだ長さ（分）。選んでいない予定には付けない。
// slot＝[日付,始まり,長さ]。アプリが並べた場所をその日だけ覚え、終わりにしたり足したりしても、ほかの行が動かないようにする。
const dayTop=480, dayEnd=1080, noon=[720,780], usualLong=[120,60], anytimeWorks=new Set(['見回り','水の見回り']);
const minutesNow=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const isStart=n=>Number.isSafeInteger(n)&&n>=-1&&n<1440, isLong=n=>Number.isSafeInteger(n)&&n>=0&&n<=720;
const checkTime=r=>({...(isStart(r.at)?{at:r.at}:{}),...(r.len&&isLong(r.len)?{len:r.len}:{}),
  ...(Array.isArray(r.slot)&&/^\d{4}-\d{2}-\d{2}$/.test(r.slot[0])&&isStart(r.slot[1])&&isLong(r.slot[2])?{slot:r.slot.slice(0,3)}:{})});
const timeOf=r=>({...(r.at===undefined?{}:{at:r.at}),...(r.len?{len:r.len}:{})});
const clock=n=>`${Math.floor(n/60)}時${n%60===30?'半':n%60?n%60+'分':''}`;
const spanText=(at,len)=>`${clock(at)}〜${clock(Math.min(1440,at+len))}`;
// 自分で時刻を選んだ予定だけ、一覧の行にも時刻を出す。
const pickedTime=list=>{const r=list.find(r=>r.at!==undefined);return r&&!r.done&&r.at>=0?spanText(r.at,r.len||usualLong[0]):''};
// 昼を空けて、start から後の最初の空いた所を探す。無ければ -1。
const isFree=(busy,a,b)=>a<noon[1]&&b>noon[0]?false:!busy.some(([x,y])=>a<y&&b>x);
const gapFor=(busy,start,len)=>[start,noon[1],...busy.map(x=>x[1])].filter(a=>a>=start&&a+len<=1440&&isFree(busy,a,a+len)).sort((a,b)=>a-b)[0]??-1;
const slotOn=(r,date)=>r.slot?.[0]===date?r.slot.slice(1):null;

// その日の予定を、始まりと長さを付けて返す。時刻を選んでいない予定は、昼を空けて from から順に並べる。
// 1日に入りきらないときは、1件を1時間にする。
function dayPlan(date,rows=entries,from=dayTop) {
  const list=bundles(rows.filter(r=>activeCrops.includes(r.crop)&&dueDay(r)===date&&(!r.done||slotOn(r,date)))).map(list=>{
    const [r]=list, own=list.find(x=>x.at!==undefined), kept=list.map(x=>slotOn(x,date)).find(Boolean);
    // 一緒にした作業の片方だけ終わったら、残りも同じ時間に並べて出す。
    const twin=!own&&!r.done&&r.set&&rows.filter(x=>x.done&&x.set===r.set&&x.crop===r.crop).map(x=>slotOn(x,date)).find(Boolean);
    if(r.done||twin){const [at,len]=twin||kept;return {list,at,len,fixed:true}}
    if(own)return {list,at:own.at,len:list.find(x=>x.len)?.len||kept?.[1]||usualLong[0],fixed:true};
    if(kept)return {list,at:kept[0],len:kept[1]};
    return anytimeWorks.has(r.work)&&list.every(x=>anytimeWorks.has(x.work))?{list,at:-1,len:0}:{list,at:null};
  });
  // 行事・用事の時間も空けておく。
  const busy=[...list.filter(p=>p.fixed),...eventItems(date)].filter(p=>p.at>=0).map(p=>[p.at,p.at+p.len]);
  // 前に並べた場所に、自分で選んだ予定が来たら、あとの空いた所へずらす。
  for(const p of list.filter(p=>!p.fixed&&p.at!==null&&p.at>=0).sort((a,b)=>a.at-b.at)){p.at=gapFor(busy,p.at,p.len);if(p.at>=0)busy.push([p.at,p.at+p.len])}
  const rest=list.filter(p=>p.at===null);
  for(const len of usualLong){
    const taken=[...busy], starts=rest.map(()=>{const a=gapFor(taken,from,len);if(a>=0)taken.push([a,a+len]);return a});
    if(len===usualLong.at(-1)||starts.every(a=>a>=0&&a+len<=dayEnd)){rest.forEach((p,i)=>{p.at=starts[i];p.len=len});break}
  }
  return list.sort((a,b)=>a.at-b.at);
}
const laterToday=()=>Math.max(dayTop,Math.ceil(minutesNow()/30)*30);
// 「予定を追加」で最初に入れておく時間。その日の次に空いている所（今日なら、いまより後）。
function nextFree(date) {
  const from=date===today()?laterToday():dayTop, busy=dayItems(date).filter(p=>p.at>=0).map(p=>[p.at,p.at+p.len]);
  const len=usualLong.find(n=>{const a=gapFor(busy,from,n);return a>=0&&a+n<=dayEnd})||usualLong.at(-1), at=gapFor(busy,from,len);
  return {at,len:at<0?0:len};
}
// 保存する前に、今日の予定の場所を覚える。朝8時を過ぎてから足した予定は、いまより後の空いた所に置く。
function settled(rows) {
  const t=today(), now=minutesNow(), old=new Map(entries.map(r=>[r.id,r])), place=new Map(dayPlan(t).flatMap(p=>p.list.map(r=>[r.id,[t,p.at,p.len]])));
  const begun=now>=dayTop||rows.some(r=>slotOn(r,t)||r.done&&old.get(r.id)?.done===false), added=new Set();
  const next=rows.map(r=>{
    if(dueDay(r)!==t)return r;
    // 終わりにしたら、いま見えている場所を残す（自動で置いたあとに時刻を選び直していることがある）。
    if(r.done){
      // 終えた記録を直しても、その日の予定に出る場所は同じ。
      const was=old.get(r.id);
      return was?.done===false&&place.has(r.id)?{...r,slot:place.get(r.id)}:was?.done&&was.slot&&!r.slot&&was.date===r.date?{...r,slot:was.slot}:r;
    }
    if(slotOn(r,t)||!begun||r.at!==undefined)return r;
    if(place.has(r.id))return {...r,slot:place.get(r.id)};
    added.add(r.id);
    return r;
  });
  if(!added.size)return next;
  const made=new Map(dayPlan(t,next,laterToday()).flatMap(p=>p.list.map(r=>[r.id,[t,p.at,p.len]])));
  return next.map(r=>added.has(r.id)&&made.has(r.id)?{...r,slot:made.get(r.id)}:r);
}

// ---- 目盛りの画面
// 同じ時間に重なる予定は、横に並べる。
function columns(timed) {
  let group=[], end=-1;
  const close=()=>{const n=Math.max(0,...group.map(p=>p.col))+1;group.forEach(p=>{p.cols=n});group=[]};
  for(const p of timed){
    if(p.at>=end){close();end=-1}
    p.col=0;
    while(group.some(x=>x.col===p.col&&x.at+x.len>p.at))p.col++;
    group.push(p);end=Math.max(end,p.at+p.len);
  }
  close();
}
const wide=text=>[...text].reduce((n,c)=>n+(c<'\u0100'?.56:1),0);
const planName=list=>`${cropLabel(list[0].crop)}の${workLabels(list)}`;
// 予定の前に、同じ作物・作業・畑で書いたメモ。2週間前までの、いちばん新しい物。予定には写さず、元の記録を見せる。
function lastMemo(list) {
  const rows=entries.filter(x=>x.done&&list.some(r=>x.crop===r.crop&&x.work===r.work&&plain(x.field)===plain(r.field)&&x.date<=dueDay(r)&&daysFrom(x.date,dueDay(r))<=14)).sort(byEnd), row=rows.find(x=>x.note.trim());
  // 同じ作業を同じ日に何回もしていると、どれが最後か決められないので、「前回」とは言わない。
  const same=rows.filter(x=>x.work===row?.work);
  return row&&{row,last:same[0]===row&&same[1]?.date!==row.date};
}
// 今日の予定に出す1行。いちばん最後の作業のメモと言えないときは、「前回」でなく日付で出す。
function memoLine(list) {
  const memo=lastMemo(list);
  if(!memo)return '';
  const [text]=memo.row.note.trim().split(/[。\n]/), letters=[...text];
  return `${memo.last?'前回':shortDate(memo.row.date)}　${letters.length>24?letters.slice(0,24).join('')+'…':text}`;
}
function planSub(p) {
  if(p.event)return eventSub(p);
  const [r]=p.list, t=today(), qty=r.done?p.list.map(x=>x.packing?fmt(packingTotals(x.packing).boxes)+'箱':amount(x)||stockText(x)).filter(Boolean):[];
  return {time:p.at<0?'':p.cols>1?clock(p.at)+'〜':spanText(p.at,p.len),where:[...new Set(p.list.map(x=>x.field).filter(Boolean))].join('・'),late:!r.done&&r.date<t?shortDate(r.date)+'から繰越':'',qty:qty.join('・'),memo:r.done||p.cols>2?'':memoLine(p.list)};
}
function planRow(p,style='') {
  if(p.event)return eventRow(p,style);
  const {list}=p, [r]=list, sub=planSub(p);
  return `<div class="task-row ${style?'slot '+tone(r.crop):'any-row'}${p.cols>1?' narrow':''}${r.done?' done':''}"${style?` style="${style}"`:''}>
    <button type="button" class="check" data-check="${r.id}" ${r.packing?'':`role="checkbox" aria-checked="${r.done}"`} aria-label="${esc(crops[r.crop].name+'の'+workNames(list)+' '+r.field+(r.packing?' 記録を編集':''))}"><span>${r.done?icon('check',18):''}</span></button>
    <button type="button" class="row-detail" data-edit="${leadOf(list).id}"><b class="work">${planName(list)}</b>
      ${Object.values(sub).some(Boolean)?`<span class="slot-sub">${sub.time?`<time>${sub.time}</time>`:''}${sub.where?`<span>${esc(sub.where)}</span>`:''}${sub.qty?`<span>${esc(sub.qty)}</span>`:''}${sub.late?`<em>${sub.late}</em>`:''}${sub.memo?`<span class="last-memo">${esc(sub.memo)}</span>`:''}</span>`:''}</button></div>`;
}
// 空いたまま過ぎた時間は、開いたときの2時間前より上を出さない。開いている間は目盛りを動かさない。
let nowAt=null, openedHour=0, grid=null, openSlot=null;
function hoursPart(timed,date=today()) {
  const now=date===today();
  columns(timed);
  const first=timed.length?Math.floor(timed[0].at/60):18, from=first<6?first:now?Math.max(6,Math.min(first,openedHour)-2):6, to=Math.max(18,...timed.map(p=>Math.ceil(Math.min(1440,p.at+p.len)/60))), tall=Array(to-from).fill(31);
  // 短い予定や名前の長い予定がある時間だけ、押せる高さまで広げる。
  for(const p of timed){
    const letters=p.event&&p.cols<2?8:[10,4,2][Math.min(p.cols,3)-1], sub=planSub(p), lines=(text,n)=>Math.max(1,Math.ceil(wide(text)/n));
    const need=10+20*Math.min(3,lines(p.event?eventName(p.event):crops[p.list[0].crop].name+'の'+workNames(p.list),letters))+17*(p.cols>2?1:lines([sub.time,sub.where,sub.qty,sub.late].filter(Boolean).join('　'),letters*1.23))+(sub.memo?17*lines(sub.memo,letters*1.23):0), end=Math.min(1440,p.at+p.len);
    for(let h=Math.floor(p.at/60);h*60<end;h++)tall[h-from]=Math.max(tall[h-from],need*60/(end-p.at));
  }
  const tops=[0];
  tall.forEach(n=>tops.push(tops.at(-1)+n));
  const y=n=>{const h=Math.min(to-from-1,Math.floor(n/60)-from);return Math.round((tops[h]+(n/60-from-h)*tall[h])*10)/10};
  nowAt=()=>{const n=now?minutesNow():-1;return n>=from*60&&n<=to*60?y(n):null};
  const lunch=!timed.some(p=>p.at<noon[1]&&p.at+p.len>noon[0]), box=(a,b)=>`top:${y(a)+1}px;height:${Math.round((y(b)-y(a)-2)*10)/10}px`;
  grid={date,timed,from,to,tops,tall,box};
  return `<div class="day-hours" style="height:${tops.at(-1)}px">${tops.map((n,i)=>`<i class="hour" aria-hidden="true" style="top:${Math.round(n*10)/10}px"><span>${from+i}時</span></i>`).join('')}
    <div class="slots">${lunch?`<div class="lunch" style="${box(...noon)}">お昼</div>`:''}${timed.map(p=>planRow(p,`${box(p.at,Math.min(1440,p.at+p.len))};left:${100*p.col/p.cols}%;width:${100/p.cols}%`)).join('')}</div>
    <div class="now-line" aria-hidden="true"${nowAt()===null?' hidden':` style="top:${nowAt()}px"`}></div></div>`;
}
// 空いている所を押したときの、始まりと長さ。前の予定の終わりから次の予定の始まりまでに収める。予定の上なら null。
function openAt(fx,py) {
  const {timed,from,to,tops,tall}=grid, h=Math.min(to-from-1,Math.max(0,tops.findLastIndex(n=>n<=py))), hour=(from+h)*60, m=hour+60*(py-tops[h])/tall[h];
  // 横に並んだ予定の空いた列なら、その列だけを見る。
  const cols=timed.find(p=>p.at<=m&&p.at+p.len>m)?.cols||1, col=Math.min(cols-1,Math.floor(fx*cols)), near=timed.filter(p=>cols===1||p.cols!==cols||p.col===col);
  if(near.some(p=>p.at<=m&&p.at+p.len>m))return null;
  const at=Math.max(hour,...near.map(p=>p.at+p.len).filter(n=>n<=m)), next=Math.min(to*60,...near.map(p=>p.at).filter(n=>n>m));
  return {at,len:Math.max(30,Math.min(usualLong[0],next-at)),col,cols};
}
// 1回目は印を出すだけ。印を押したら、その時間で作業を選ぶ画面を開く（app.js の plan-here）。
document.addEventListener('click',e=>{
  const box=e.target.closest('.slots');
  if(!box||!grid||e.target.closest('.slot,.ghost'))return;
  const b=box.getBoundingClientRect(), p=openAt((e.clientX-b.left)/b.width,e.clientY-b.top);
  box.querySelector('.ghost')?.remove();
  if(!p)return;
  openSlot={date:grid.date,at:p.at,len:p.len};
  box.insertAdjacentHTML('beforeend',`<button type="button" class="ghost" data-action="plan-here" style="${grid.box(p.at,p.at+p.len)};left:${100*p.col/p.cols}%;width:${100/p.cols}%">${icon('plus',19)}<span>${clock(p.at)}${p.cols>1?'':'に予定を入れる'}</span></button>`);
});
const tapHint='<p class="none">時間を押すと、予定を入れられます。</p>';
const anyPart=any=>[[-2,'1日'],[-1,'いつでも']].map(([at,label])=>[label,any.filter(p=>p.at===at)]).filter(([,list])=>list.length).map(([label,list])=>`<div class="anytime"><span>${label}</span><div>${list.map(p=>planRow(p)).join('')}</div></div>`).join('');
function moveNow() {
  const line=$('.now-line'), at=line&&nowAt?nowAt():null;
  if(!line)return;
  line.hidden=at===null;
  if(at!==null)line.style.top=at+'px';
}
setInterval(moveNow,60000);
document.addEventListener('visibilitychange',moveNow);
function dayPanel() {
  const t=today(), plan=dayItems(t), dues=datedDues(t), timed=plan.filter(p=>p.at>=0);
  // 時間を決めない作業は、終わったら次に開いたときに片づける。目盛りの上の作業は、終わっても同じ場所に残す。
  const any=plan.filter(p=>p.at<0&&(p.event?!p.event.done||eventDone.has(p.event.id):!p.list[0].done||p.list.some(r=>justDone.has(r.id))));
  // 夕方を過ぎて何も無ければ、過ぎた時間の目盛りは出さない。
  const late=!timed.length&&openedHour>=17, none=!any.length&&!timed.length&&!dues.length;
  if(late)nowAt=grid=null;
  const hidden=bundles(entries.filter(r=>!r.done&&dueDay(r)===t&&!activeCrops.includes(r.crop)));
  return `<section class="panel tasks day-plan">
    <div class="panel-top"><h2>${icon('list',24)}今日の予定</h2>
      <button type="button" class="outline" data-action="plan">${icon('plus',18)}予定を追加</button></div>
    ${tomorrowEvents()}${anyPart(any)}${dues.map(x=>dueRow(x)).join('')}
    ${!none?'':homeTasks(t).some(r=>r.done)?'<p class="none">残っている予定はありません。</p>':late?'<p class="none">今日の予定はまだありません。</p>':tapHint}
    ${late?'':hoursPart(timed)}
    ${hidden.length?`<button type="button" class="link center" data-action="hidden-plans">表示していない作物の予定が${hidden.length}件あります${icon('right',17)}</button>`:''}
  </section>`;
}

// カレンダーで選んだ、今日から先の日。予定に入れずに書いた記録や、しなかった予定は、目盛りの下に並べる。
function dayPage(date) {
  const plan=dayItems(date), timed=plan.filter(p=>p.at>=0), shown=new Set(plan.flatMap(p=>p.list.map(r=>r.id)));
  const rest=entries.filter(r=>!shown.has(r.id)&&(dueDay(r)===date||r.date===date));
  return `<section class="panel tasks">
    <div class="panel-top"><h2>${icon('list',24)}${dayTitle(date)}</h2>
      <button type="button" class="outline" data-action="plan">${icon('plus',18)}予定を追加</button></div>
    <div class="day-plan">${anyPart(plan.filter(p=>p.at<0))}${plan.length||rest.length?'':tapHint}${hoursPart(timed,date)}</div>
    ${bundles(rest).map(taskRow).join('')}
    ${date===today()?logThatDay:''}
  </section>`;
}
// 足した予定が画面の外なら、見える所まで動かす。
const showPlan=id=>main.querySelector(`.tasks [data-edit="${id}"]`)?.closest('.task-row').scrollIntoView({block:'nearest'});

// ---- 予定を入れる画面と、予定を開いた紙の「何時から」「どのくらい」
const placeOf=row=>dayPlan(dueDay(row)).find(p=>p.list.some(r=>r.id===row.id));
function timePart(row) {
  const p=row.done||row.stock||stale(row)?null:placeOf(row);
  return p?timeDial(p.at,p.len):'';
}
// whole＝「1日」のボタンも出す（行事・用事だけ。from は -2）。
function timeDial(from,len,whole=false) {
  const at=from<0?dayTop:from, list=[...new Set([...Array.from({length:48},(_,i)=>i*30),at])].sort((a,b)=>a-b);
  return `<div class="dial-head"><h3>何時から</h3>${whole?`<button type="button" data-start="-2" aria-pressed="${from===-2}">1日</button>`:''}<button type="button" data-start="-1" aria-pressed="${from===-1}">いつでも</button></div>
    <div class="drum${from<0?' off':''}"><div class="drum-list" role="listbox" tabindex="0" aria-label="何時から" data-from="${from}">${list.map(n=>`<span role="option" data-at="${n}" aria-selected="${n===at}">${clock(n)}</span>`).join('')}</div></div>
    ${from<0?'':slider('plan-long','どのくらい',longWords(from,len),{min:30,max:480,step:30,value:len,from},[[30,'30分'],[120,'2時間'],[240,'4時間'],[360,'6時間'],[480,'8時間']])}`;
}
// ---- 時刻はスロット（上下に回す・30分きざみ）、長さと日数はスライダー（横に動かす）で決める
const drumRow=52, longText=n=>`${n<60?'':Math.floor(n/60)+'時間'}${n>60&&n%60===30?'半':n%60?n%60+'分':''}`;
const longWords=(at,len)=>`${longText(len)}<small>${clock(Math.min(1440,at+len))}まで</small>`;
const runWords=(start,n,first='この日だけ')=>n<2?first:`${n}日間<small>${dayText(addDays(start,n-1))}まで</small>`;
// つまみの幅（38）のぶん、両端で内側に寄る。
const slideAt=(n,min,max)=>`calc(19px + (100% - 38px)*${(Math.max(min,Math.min(max,n))-min)/(max-min)})`;
function slider(name,label,words,{min,max,step,value,from,first=''},marks) {
  return `<div class="dial-head"><h3>${label}</h3><output>${words}</output></div>
    <input type="range" class="slide" name="${name}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}" data-from="${from}" data-first="${first}" style="--at:${slideAt(value,min,max)}">
    <div class="slide-marks" aria-hidden="true">${marks.map(([n,text])=>`<span style="left:${(n-min)/(max-min)*100}%">${text}</span>`).join('')}</div>`;
}
// 動かしている間は、色と「4時間　19時まで」だけを変える。指を離したら（change）決まる。
document.addEventListener('input',e=>{
  const s=e.target;
  if(!s.classList.contains('slide'))return;
  s.style.setProperty('--at',slideAt(+s.value,+s.min,+s.max));
  const words=s.previousElementSibling?.querySelector('output');
  if(words)words.innerHTML=s.name==='plan-long'?longWords(+s.dataset.from,+s.value):runWords(s.dataset.from,+s.value,s.dataset.first||undefined);
});
// 描き直したあとに呼ぶ。スロットをいまの時刻に合わせ、止まった時刻を pick に渡す。閉じている行の中は、開いたときに合わせる。
function readyDrums(root,pick) {
  for(const list of root.querySelectorAll('.drum-list:not([data-ready])')){
    if(!list.offsetParent)continue;
    list.dataset.ready='';
    const rows=[...list.children], still=matchMedia('(prefers-reduced-motion:reduce)').matches, ends='onscrollend' in window;
    const now=()=>rows[Math.max(0,Math.min(rows.length-1,Math.round(list.scrollTop/drumRow)))];
    // hand＝人が動かした。drag＝マウスで引いている間。
    let hand=false, drag=null, dragged=false, rest=0;
    const settle=()=>{
      if(!hand||drag||!list.isConnected)return;
      hand=false;
      const n=+now().dataset.at;
      if(n!==+list.dataset.from)pick(n);
    };
    const go=row=>{hand=true;list.scrollTo({top:rows.indexOf(row)*drumRow,behavior:still?'instant':'smooth'});if(still||row===now()&&list.scrollTop%drumRow<1)settle()};
    list.scrollTop=rows.findIndex(r=>r.ariaSelected==='true')*drumRow;
    list.addEventListener('scroll',()=>{
      const row=now(), old=list.querySelector('[aria-selected=true]');
      if(row!==old){old?.setAttribute('aria-selected',false);row.setAttribute('aria-selected',true)}
      if(!ends){clearTimeout(rest);rest=setTimeout(settle,160)}
    });
    if(ends)list.addEventListener('scrollend',settle);
    for(const kind of ['wheel','touchstart'])list.addEventListener(kind,()=>{hand=true},{passive:true});
    list.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button)return;
      drag={y:e.clientY,top:list.scrollTop};dragged=false;list.setPointerCapture(e.pointerId);list.style.scrollSnapType='none';
    });
    list.addEventListener('pointermove',e=>{if(drag){dragged||=Math.abs(e.clientY-drag.y)>4;list.scrollTop=drag.top+drag.y-e.clientY}});
    for(const kind of ['pointerup','pointercancel'])list.addEventListener(kind,()=>{
      if(!drag)return;
      drag=null;
      if(dragged)go(now());
      setTimeout(()=>{list.style.scrollSnapType=''},400);
    });
    // 上や下に見えている時刻は、押しても選べる。
    list.addEventListener('click',e=>{
      if(dragged){dragged=false;return}
      const row=rows[rows.indexOf(now())+Math.floor((e.clientY-list.getBoundingClientRect().top)/drumRow)-1];
      if(row)go(row);
    });
    list.addEventListener('keydown',e=>{
      const row=rows[rows.indexOf(now())+({ArrowDown:1,ArrowUp:-1}[e.key]??NaN)];
      if(!row)return;
      e.preventDefault();pick(+row.dataset.at);
      root.querySelector('.drum-list')?.focus({preventScroll:true});
    });
  }
}
// 何日も続く予定なら、続く日の全部を同じ時刻にする。長さを選んだら、見えている始まりも決まったことにする。
function setTime(row,change,undo) {
  const rows=runOf(row).flatMap(mates), ids=new Set(rows.map(r=>r.id)), at=placeOf(row)?.at;
  if(change.len&&!(at>=0))return false;
  rows.forEach(r=>{if(!undo.has(r.id))undo.set(r.id,r)});
  return save(entries.map(r=>ids.has(r.id)?{...r,...(change.len?{at}:{}),...change,updated:Date.now()}:r));
}
