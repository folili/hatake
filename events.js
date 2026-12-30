'use strict';

// 行事・用事の予定（講習会・会合・イベント・病院など）。畑の作業とは別に覚え、収穫や出荷の集計・育ち具合・作業日誌には混ぜない（2026-12-24 本人）。
// events＝[{id,kind,text,place,date,at,len,done,updated}]。at は始まり（0時からの分）、-1＝いつでも、-2＝1日。
let events=[], eventSnapshot=null, eventBroken=false;
const eventKey=()=>storageKey+'event.'+mode, eventsMost=5000;
// 名前・絵・最初に入れておく始まりと長さ。
const eventKinds={
  lecture:['講習会','assets/lecture.svg',810,120], meeting:['会合','assets/meeting.svg',1140,120], event:['イベント','assets/event.svg',540,180],
  joint:['共同作業','assets/joint.svg',480,120], shopping:['買い物','assets/shopping.svg',-1,0], repair:['機械の修理','assets/repair.svg',-1,0],
  hospital:['病院','assets/hospital.svg',540,60], home:['家の用事','assets/home.svg',-1,0], other:['','',540,60]};
// 内容を書いたら、それを名前にする種類（「会合」に「キウイ部会」と書いたら「キウイ部会」）。ほかは「講習会　キウイの剪定」とつなぐ。
const eventNamed=new Set(['meeting','event','joint','home','other']);
// その日に済ませなければ、次の日に繰り越す用事。行事は、その日を過ぎたら繰り越さない。
const eventChores=new Set(['shopping','repair','home']);
const eventPic=k=>eventKinds[k][1]?`<img src="${eventKinds[k][1]}" alt="">`:icon('pen',30);
const eventName=e=>{const [label]=eventKinds[e.kind];return !e.text?label:eventNamed.has(e.kind)||e.text.includes(label)?e.text:label+'　'+e.text};
// カレンダーのます目に出す短い名前。
const eventShort=e=>eventNamed.has(e.kind)&&e.text||(e.kind==='repair'?'修理':eventKinds[e.kind][0]);

function checkEvents(data) {
  const ids=new Set(), fail=()=>{throw Error()}, words=s=>typeof s==='string'&&s.length<=40?s:fail();
  if(!Array.isArray(data)||data.length>eventsMost)fail();
  return data.map(e=>{
    if(!e||typeof e.id!=='string'||!/^[\w-]{1,80}$/.test(e.id)||ids.has(e.id)||!Object.hasOwn(eventKinds,e.kind)||e.kind==='other'&&!e.text?.trim?.()||
      typeof e.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||dateKey(asDate(e.date))!==e.date||e.date<'1900-01-01'||e.date>'2100-12-31'||
      e.at!==-2&&!isStart(e.at)||!isLong(e.len)||typeof e.done!=='boolean'||!Number.isSafeInteger(e.updated))fail();
    ids.add(e.id);
    return {id:e.id,kind:e.kind,text:words(e.text),place:words(e.place),date:e.date,at:e.at,len:e.at<0?0:e.len||60,done:e.done,updated:e.updated};
  });
}
function loadEvents() {
  eventBroken=false;events=[];
  try{
    eventSnapshot=localStorage.getItem(eventKey());
    events=eventSnapshot===null?[]:checkEvents(JSON.parse(eventSnapshot));
  }catch{eventBroken=true}
}
function saveEvents(list) {
  try{
    if(eventBroken||localStorage.getItem(eventKey())!==eventSnapshot){
      loadEvents();
      if(dialog.open){editorGuard=null;dialog.close()}
      render();notice('行事・用事を読み直しました。もう一度お試しください。');return false;
    }
    const data=checkEvents(list), text=JSON.stringify(data);
    localStorage.setItem(eventKey(),text);
    eventSnapshot=text;events=data;
    return true;
  }catch{notice('保存できません。ブラウザの空き容量をご確認ください。');return false}
}

// ---- 1日の予定に並べる
// いま済みにした用事（id→元の日付）。開いている間は同じ場所に残す。
const eventDone=new Map();
const eventDay=e=>!e.done&&eventChores.has(e.kind)&&e.date<today()?today():e.date;
const eventItems=date=>events.filter(e=>eventDay(e)===date).map(e=>{const at=e.date<date?-1:e.at;return {event:e,list:[],at,len:at<0?0:e.len,fixed:true}});
const dayItems=date=>[...dayPlan(date),...eventItems(date)].sort((a,b)=>a.at-b.at);
const eventSub=p=>({time:p.at<0?'':p.cols>1?clock(p.at)+'〜':spanText(p.at,p.len),where:p.event.place,qty:'',late:!p.event.done&&p.event.date<eventDay(p.event)?shortDate(p.event.date)+'から繰越':''});
function eventRow(p,style='') {
  const e=p.event, sub=eventSub(p);
  return `<div class="task-row event ${style?'slot':'any-row'}${p.cols>1?' narrow':''}${e.done?' done':''}"${style?` style="${style}"`:''}>
    <button type="button" class="check" data-event-check="${e.id}" role="checkbox" aria-checked="${e.done}" aria-label="${esc(eventName(e))}"><span>${e.done?icon('check',18):''}</span></button>
    <button type="button" class="row-detail" data-event="${e.id}"><b class="work">${esc(eventName(e))}</b>
      ${sub.time||sub.where||sub.late?`<span class="slot-sub">${sub.time?`<time>${sub.time}</time>`:''}${sub.where?`<span>${esc(sub.where)}</span>`:''}${sub.late?`<em>${sub.late}</em>`:''}</span>`:''}</button>${eventKinds[e.kind][1]?eventPic(e.kind):''}</div>`;
}
const eventWhen=e=>e.at===-2?'1日':e.at<0?'':clock(e.at)+'から';
// 前の日に、ホームの上のほうで知らせる。時間を決めていない買い物などは出さない。
const tomorrowEvents=()=>events.filter(e=>!e.done&&e.date===addDays(today(),1)&&(e.at!==-1||!eventChores.has(e.kind))).sort((a,b)=>a.at-b.at).map(e=>{
  const more=[eventWhen(e),esc(e.place)].filter(Boolean).join('　');
  return `<button type="button" class="next-day" data-event="${e.id}"><em>あす</em>${eventPic(e.kind)}<span><b>${esc(eventName(e))}</b>${more?`<small>${more}</small>`:''}</span></button>`;
}).join('');
// 「これからの予定」の1行。date を付けると、日にちも出す。
const nextEvent=(e,date=false)=>`<button type="button" class="next-row" data-event="${e.id}">${date?`<time datetime="${e.date}">${dayText(e.date)}</time>`:''}
  <span class="event-pic">${eventPic(e.kind)}</span><span class="event-line"><b>${esc(eventName(e))}</b>${eventWhen(e)||e.place?`<small>${[eventWhen(e),esc(e.place)].filter(Boolean).join('　')}</small>`:''}</span>${icon('right',18)}</button>`;
// 今日の行事・用事が、まだ残っているか（時間の過ぎた行事は、済みを押していなくても終わったことにする）。
const eventsLeft=()=>eventItems(today()).some(({event:e,at,len})=>!e.done&&(at<0||at+len>minutesNow()));
// カレンダーのます目。1つなら2行まで、2つなら1行ずつ、3つからは「ほか2」とまとめる。
function eventCells(list) {
  const shown=list.length>2?list.slice(0,1):list, cell=(text,cls='')=>`<em class="ev${cls}">${text}</em>`;
  return shown.map(e=>cell(esc(eventShort(e)),(list.length>1?' one':'')+(e.done||eventDay(e)<today()?' past':''))).join('')+(list.length>2?cell('ほか'+(list.length-1),' one more'):'');
}

// ---- 入れる画面。種類→日にち→時間の順に進む。日にちが決まっている所から開いたら、日にちは聞かない。
const planSides=event=>`<div class="segmented wide plan-kind" role="group" aria-label="予定の種類">${[['field','畑の作業',!event],['event','行事・用事',event]].map(([k,label,on])=>`<button type="button" data-plan-side="${k}" aria-pressed="${on}">${label}</button>`).join('')}</div>`;
const eventsBefore=()=>lately(events.filter(e=>e.text).sort((a,b)=>b.updated-a.updated),eventName,6);
const eventInput=(name,label,q,hint)=>`<label class="event-field"><span>${label}</span><input name="${name}" maxlength="40" value="${esc(q[name])}" placeholder="${hint}" autocomplete="off"${name==='place'?' list="event-places"':''}></label>`;
function eventCard(q) {
  const [label]=eventKinds[q.kind];
  return `<div class="picked-work">${eventPic(q.kind)}<b>${q.kind==='other'?`<input name="text" maxlength="40" value="${esc(q.text)}" placeholder="例　お祭りの準備" aria-label="何の予定ですか" autocomplete="off" enterkeyhint="done">`:q.step==='day'?esc(eventName({...q,text:q.text.trim()})):label}
    ${q.step==='time'?`<button type="button" class="event-date" data-event-day>${md(q.date)}（${dayName(q.date)}）${icon('pen',15)}</button>`:''}</b><button type="button" class="link" data-event-again>選び直す</button></div>`;
}
function eventMonth(q) {
  const first=q.month, from=q.row?'1900-01-01':today();
  return `<div class="dial-head"><h3>いつですか</h3></div><div class="calendar event-month"><div class="pager">
      <button type="button" class="icon-btn" data-event-month="-1" aria-label="前の月" ${first<=from.slice(0,7)+'-01'?'disabled':''}>${icon('left')}</button><strong>${monthName(first)}</strong>
      <button type="button" class="icon-btn" data-event-month="1" aria-label="次の月" ${first>='2100-12'?'disabled':''}>${icon('right')}</button></div>
    <div class="week">${[...week].map(w=>`<b>${w}</b>`).join('')}</div>
    <div class="days">${monthDays(first).map(d=>`<button type="button" data-event-date="${d}" aria-label="${md(d)}（${dayName(d)}）" aria-pressed="${q.known&&d===q.date}" class="${d===today()?'now ':''}${d.slice(0,7)!==first.slice(0,7)?'muted':''}" ${d<from||d>'2100-12-31'?'disabled':''}>${+d.slice(8)}</button>`).join('')}</div></div>`;
}
function eventHtml(q) {
  if(q.step==='kind'){
    const before=q.row?[]:eventsBefore();
    return `${q.row?'':planSides(true)}${q.row?'':planHead(q)}
      <fieldset><legend>どんな予定ですか</legend><div class="work-tiles">${Object.entries(eventKinds).map(([k,[label]])=>`<button type="button" data-event-kind="${k}"${label?'':' class="quick-full"'}>${eventPic(k)}<span>${label||'自分で書く'}</span></button>`).join('')}</div></fieldset>
      ${before.length?`<fieldset><legend>前に入れた予定</legend><div class="chips event-before">${before.map(e=>`<button type="button" data-event-copy="${e.id}">${esc(eventName(e))}</button>`).join('')}</div></fieldset>`:''}`;
  }
  if(q.step==='day')return eventCard(q)+eventMonth(q);
  const places=[...new Set([...events].sort((a,b)=>b.updated-a.updated).map(e=>e.place).filter(Boolean))].slice(0,20);
  return `${eventCard(q)}
    <div class="record-part time-part">${timeDial(q.at,q.len,true)}
      <div class="event-fields">${q.kind==='other'?'':eventInput('text','内容',q,{lecture:'例　キウイの剪定',meeting:'例　キウイ部会',event:'例　直売会',joint:'例　用水の掃除',shopping:'例　肥料',repair:'例　管理機',hospital:'例　歯医者',home:'例　車検'}[q.kind])}${eventInput('place','場所',q,'')}</div>
      <datalist id="event-places">${opts(places,'')}</datalist></div>
    ${q.row?`<button type="button" class="link center event-remove" data-event-remove>${icon('trash',18)}この予定を消す</button>`:''}
    <div class="plan-foot"><p><small>${dayText(q.date)}</small>${q.at===-2?'1日':q.at<0?'いつでも':spanText(q.at,q.len)}</p><button type="button" class="primary" data-event-put>${q.row?'変更を保存':'予定に入れる'}</button></div>`;
}
// row＝もう入っている予定を直す。picked・at・len＝手帳の空いた時間を押して開いたとき。from＝「畑の作業」に戻るときの中身。
function eventSheet({row=null,date=today(),picked=false,at,len,from=null,back=null}={}) {
  const q=row?{...row,row,step:'time',known:true,timed:true}:{row:null,step:'kind',kind:'',text:'',place:'',date,at:picked?at:-1,len:picked?len:0,known:picked||date!==today(),timed:picked,picked};
  if(eventBroken)return notice('行事・用事を読み込めません。バックアップから復元してください。');
  q.month=q.date.slice(0,7)+'-01';
  sheet(`${row?'予定を直す':'予定を追加'}${isDemo()?'<small>お試し</small>':''}`,'<div class="sheet-body"><div class="quick" id="event-box"></div></div>','large');
  const box=$('#event-box'), startedIn=mode, state=()=>JSON.stringify([q.kind,q.text,q.place,q.date,q.at,q.len]), initial=state();
  if(back)Object.assign(q,back,{row});
  const draw=()=>{
    const parts=()=>[...box.querySelectorAll('button,input')], at=parts().indexOf(document.activeElement);
    box.innerHTML=eventHtml(q);
    if(at>=0)parts()[at]?.focus({preventScroll:true});
    readyDrums(box,n=>{setStart(n);draw()});
  };
  const setStart=n=>{q.at=n;q.timed=true;if(n>=0)q.len||=60};
  // 次の画面へ。続けて2回押しても、次の画面のボタンまでは押さない。
  const go=step=>{
    q.step=step;box.replaceChildren();draw();hush(box);
    box.scrollIntoView({block:'start'});
    (q.kind==='other'&&!q.text&&step!=='kind'?box.querySelector('[name=text]'):box.querySelector({kind:'[data-event-kind]',day:'[data-event-date].now,[data-event-date]:not(:disabled)',time:'[data-event-put]'}[step]))?.focus({preventScroll:true});
  };
  const pick=(kind,old=null)=>{
    const [,,start,long]=eventKinds[kind], last=old||events.filter(e=>e.kind===kind).sort((a,b)=>b.updated-a.updated)[0];
    // 前に同じ種類を入れていれば、その時間から始める。
    if(!q.timed)Object.assign(q,last?{at:last.at,len:last.len}:{at:start,len:long});
    q.kind=kind;
    if(old)Object.assign(q,{text:old.text,place:old.place});
    go(q.known?'time':'day');
  };
  box.addEventListener('input',e=>{if(['text','place'].includes(e.target.name))q[e.target.name]=e.target.value});
  box.addEventListener('keydown',e=>{if(e.key==='Enter'&&['text','place'].includes(e.target.name)&&!e.isComposing){e.preventDefault();e.target.blur()}});
  box.addEventListener('change',e=>{if(e.target.name==='plan-long'){q.len=+e.target.value;q.timed=true;draw()}});
  box.addEventListener('click',e=>{
    const d=e.target.closest('button')?.dataset;
    if(!d)return;
    if(d.planSide)return d.planSide==='field'&&quickSheet({...(from||{done:false}),...(from?{date:q.date}:{})});
    if(d.eventKind)return pick(d.eventKind);
    if(d.eventCopy)return pick(events.find(x=>x.id===d.eventCopy).kind,events.find(x=>x.id===d.eventCopy));
    if('eventAgain' in d)return go('kind');
    if('eventDay' in d){q.month=q.date.slice(0,7)+'-01';return go('day')}
    if(d.eventDate){q.date=d.eventDate;q.known=true;return go('time')}
    if(d.eventMonth){q.month=changeMonth(q.month,+d.eventMonth);return draw()}
    if(d.start!==undefined){setStart(+d.start);return draw()}
    if('eventRemove' in d)return removeEvent(row);
    if('eventPut' in d)return putEvent(q);
  });
  draw();
  // 直しかけや書きかけが、閉じるボタンや端末の「戻る」で消えないようにする。
  editorGuard=()=>{
    if(mode!==startedIn||(row?state()===initial:!q.text.trim()&&!q.place.trim()))return;
    const kept={...q};
    notice('保存していない入力があります','入力に戻る',()=>{
      if(mode!==startedIn||row&&!events.some(x=>x.id===row.id))return;
      eventSheet({row:row&&events.find(x=>x.id===row.id),date,picked,at,len,from,back:kept});
    });
  };
}
const swapEvent=(id,next)=>saveEvents(events.some(e=>e.id===id)?events.flatMap(e=>e.id===id?next||[]:e):next?[...events,next]:events);
function putEvent(q) {
  const {row}=q, text=q.text.trim(), place=q.place.trim();
  if(q.kind==='other'&&!text){notice('何の予定か書いてください。');$('#event-box [name=text]').focus();return}
  const made={id:row?.id||identifier(),kind:q.kind,text,place,date:q.date,at:q.at,len:q.at<0?0:q.len,done:!!row?.done&&q.date===row.date,updated:Date.now()};
  if(!swapEvent(made.id,made))return;
  const startedIn=mode, t=today(), day=made.date===addDays(t,1)?'明日':made.date===t?'':dayText(made.date);
  editorGuard=null;
  if(page==='calendar')selected=made.date;
  dialog.close();render();
  main.querySelector(`.tasks [data-event="${made.id}"]`)?.closest('.task-row').scrollIntoView({block:'nearest'});
  document.body.classList.remove('calm');void document.body.offsetWidth;document.body.classList.add('calm');
  notice(row?'予定を直しました':`${day}${made.at<0?(day?'の':'')+'予定':(day?' ':'')+clock(made.at)}に入れました`,'取り消す',()=>{if(mode===startedIn&&swapEvent(made.id,row)){render();notice('取り消しました')}});
}
function removeEvent(row) {
  const startedIn=mode;
  if(!swapEvent(row.id,null))return;
  editorGuard=null;dialog.close();render();
  notice(`「${eventName(row)}」を消しました`,'元に戻す',()=>{if(mode===startedIn&&swapEvent(row.id,row)){render();notice('元に戻しました')}});
}
function checkEvent(id) {
  const e=events.find(x=>x.id===id);
  // 繰り越した用事は、済ませた日に移す。済みを外したら、元の日に戻す。
  const next=e.done?{...e,done:false,date:eventDone.get(id)||e.date}:{...e,done:true,date:eventDay(e)};
  if(!swapEvent(id,{...next,updated:e.updated}))return;
  if(next.done)eventDone.set(id,e.date);else eventDone.delete(id);
  render();
  $(`[data-event-check="${id}"]`)?.focus({preventScroll:true});
  notice(next.done?'済みにしました':'予定に戻しました');
}
document.addEventListener('click',e=>{
  const d=e.target.closest('button')?.dataset, id=d&&(d.event||d.eventCheck), row=id&&events.find(x=>x.id===id);
  if(row)d.event?eventSheet({row}):checkEvent(id);
});
