// ---- 畑ごとの1年の予定
// 作物と植える日を決めると、いつもの日数と時期で1年分の予定を入れる。入れた物はふつうの予定で、ホーム・カレンダー・地図にもそのまま出る。
// rough＝だいたいの日で入れた予定の印。同じ回に作った予定は同じ記号を持ち、まとめてずらしたり消したりできる。
// 植える前の作業は、植える日の何日前か。元の資料は research/作業の一覧.md。
const yearBefore={土づくり:14,耕うん:14,種いも準備:14,元肥:7,うね立て:7,マルチ張り:7,代かき:4,溝切り:3};
// 植える日と関係なく、毎年の時期で決まる作業（月-日）。
const yearFixed={
  kiwi:{剪定:['01-15'],誘引:['04-15'],芽かき:['04-25'],摘蕾:['05-08'],追肥:['05-28','09-15'],夏の剪定:['07-05'],元肥:['11-25']},
  rice:{田起こし:['03-15'],あぜ塗り:['03-25'],秋起こし:['10-25']},
  // 木（research/veg-h.md の月のまん中）。
  kuri:{剪定:['01-20'],枝の片づけ:['02-15'],草刈り:['04-25','06-15','08-25'],追肥:['06-30','09-25'],台風対策:['08-20'],収穫:['09-15'],片づけ:['11-15'],元肥:['11-25']},
  kaki:{剪定:['01-20'],枝の片づけ:['02-15'],草刈り:['04-25','07-20'],摘蕾:['05-10'],追肥:['06-20','11-05'],摘果:['07-15'],収穫:['10-25'],渋抜き:['10-28'],干し柿作り:['11-15'],元肥:['12-20']},
  mikan:{元肥:['03-05'],剪定:['03-15'],草刈り:['05-10','07-15','09-10'],追肥:['06-10','11-10'],摘果:['07-20','08-25'],収穫:['11-25'],防寒:['12-15']},
  yuzu:{元肥:['03-05'],剪定:['03-15'],草刈り:['05-10','07-15'],追肥:['06-15','11-12'],摘果:['07-25'],収穫:['11-20'],防寒:['01-10']},
  lemon:{元肥:['03-05'],剪定:['03-20'],芽かき:['06-25','08-25'],追肥:['06-10','09-15'],摘果:['08-05'],収穫:['11-25'],防寒:['12-05']},
  avocado:{元肥:['03-15'],剪定:['04-05'],追肥:['04-20','07-10','10-05'],草刈り:['05-15','07-20'],摘果:['06-15'],収穫:['11-10'],防寒:['11-25']},
  gekkeiju:{元肥:['02-20'],剪定:['04-10','10-05'],芽かき:['06-10'],草刈り:['06-20','08-20'],追肥:['08-10'],収穫:['10-10'],乾燥:['10-12'],防寒:['12-10']}
};
const yearMonth=d=>+d.slice(5,7), yearSpot=(month,n)=>`${month}-${String(n).padStart(2,'0')}`;
// 1年の予定を持てる場所。道具置き場と休耕地には出さない。
const yearPlace=p=>p?.kind==='field'&&!['store','rest'].includes(p.use);
const yearRows=p=>entries.filter(r=>r.field&&inPlace(r,p)&&!stale(r)&&!r.packing&&!r.stock);
const yearNext=p=>yearRows(p).filter(r=>!r.done).sort((a,b)=>a.date.localeCompare(b.date))[0];
const yearDay=r=>`${+r.date.slice(8)}日${r.rough&&!r.done?'ごろ':''}`;

// その年の、植える日の見込み。前に植えた記録があれば同じ日、無ければいつもの月のまん中。
function yearStart(crop,field,year) {
  const {grow,year:months}=crops[crop], work=grow.start, past=logs().find(r=>r.crop===crop&&r.work===work&&plain(r.field)===plain(field));
  if(past&&`${year}${past.date.slice(4)}`>=today()&&past.date.slice(5)!=='02-29')return `${year}${past.date.slice(4)}`;
  const usual=crops[crop].tree&&yearFixed[crop]?.[work]?.[0];
  if(usual&&`${year}-${usual}`>=today())return `${year}-${usual}`;
  const spans=[];
  for(const m of months[work]||[])if(spans.at(-1)?.at(-1)===m-1)spans.at(-1).push(m);else spans.push([m]);
  const days=spans.map(s=>`${year}-${String(s[Math.ceil(s.length/2)-1]).padStart(2,'0')}-${s.length%2?15:20}`), left=days.filter(d=>d>=today());
  return left.at(-1)||(String(year)===today().slice(0,4)?today():days.at(-1)||`${year}-04-15`);
}
// 植える日から、1年分の作業と日付を出す。薬は、使える時期も回数もラベルで決まるので入れない。
function yearWorks(crop,start) {
  const {grow,tasks,year}=crops[crop], months=w=>year[w]||[], out=[];
  const add=(work,date)=>{if(date&&!out.some(x=>x.work===work&&x.date===date))out.push({work,date})};
  // 時期に合わない日は、次に合う月の頭へ送る。2か月たっても合わなければ入れない。
  const fit=(w,d)=>{for(let n=0;n<3;n++){const e=n?changeMonth(d,n):d;if(!months(w).length||months(w).includes(yearMonth(e)))return e}return ''};
  const fixed=yearFixed[crop]||{}, free=w=>!Object.hasOwn(fixed,w)&&!drugWorks.includes(w)&&!postWorks.has(w);
  // 木の剪定は、選んだ日が1回目になる。剪定の時期を過ぎてから作る年は、入れない。
  const tree=!!crops[crop].tree;
  for(const [w,days] of Object.entries(fixed))for(const d of tree&&w===grow.start?days.slice(1):days)add(w,`${start.slice(0,4)}-${d}`);
  for(const w of tasks.slice(0,Math.max(0,tasks.indexOf(grow.start)))){
    const d=yearBefore[w]&&free(w)&&addDays(start,-yearBefore[w]), near=d&&[-1,0,1].some(n=>months(w).includes((yearMonth(d)+n+11)%12+1));
    if(near)add(w,d);
  }
  if(!tree||months(grow.start).includes(yearMonth(start)))add(grow.start,start);
  const reap=tasks.find(w=>totalKind(w)==='収穫'), [key,base,gap]=grow.after, held=key&&fit(base,addDays(start,grow.due[base][0]));
  const reaped=reap&&grow.due[reap]&&fit(reap,held?addDays(held,+gap):addDays(start,grow.due[reap][0]));
  for(const [w,[first,every,until]] of Object.entries(grow.due)){
    if(!free(w)||w===grow.start)continue;
    if(w===reap){add(w,reaped);continue}
    if(w===base){add(w,held);continue}
    // くり返す作業は、とり始め（何度もとる野菜は決まった期間）か、仕上げの作業の10日前まで。10日おきより短い物は、始める日だけ入れる。
    const stop=held&&addDays(held,-10)||(!crops[crop].picks&&reaped)||addDays(start,grow.last);
    for(let day=first;;){
      const d=fit(w,addDays(start,day));
      if(!d||d>=stop)break;
      add(w,d);
      day=daysFrom(start,d)+every;
      if(every<=10||day>(until??grow.last))break;
    }
  }
  return out.filter(x=>x.date>=today()).sort((a,b)=>a.date.localeCompare(b.date)||tasks.indexOf(a.work)-tasks.indexOf(b.work));
}

function yearSheet(p,year=+today().slice(0,4)+(yearMonth(today())>10)) {
  const usable=k=>!!crops[k].grow, garden=p.use==='garden', usual=placeFixed(p), picks=activeCrops.filter(k=>usable(k)&&(!garden||isGarden(k)));
  const q={year,crop:picks.includes(usual)?usual:'',start:'',making:false,others:false,row:'',add:'',kind:'',more:false,note:'',undo:null};
  const mine=()=>yearRows(p), planned=y=>mine().some(r=>!r.done&&r.date>=`${y}-01-01`&&r.date<=`${y}-12-31`);
  sheet(`${esc(p.name)}の1年の予定`,'<div class="sheet-body" id="year"></div>','large');
  const box=$('#year');
  const keep=(next,note)=>{const before=entries;if(!save(next))return false;q.note=note;q.undo=before;q.now=entries;render();return true};
  function maker() {
    if(p.use==='nursery'||!picks.length)return '';
    const list=usual&&!q.others&&picks.includes(usual)?[usual]:picks, word=q.crop&&crops[q.crop].grow.start;
    if(q.crop&&!q.start)q.start=yearStart(q.crop,p.name,q.year);
    return `<section class="year-make"><h3>作る物</h3><div class="chips" role="group" aria-label="作る物">${list.map(k=>`<button type="button" data-year-crop="${k}" aria-pressed="${k===q.crop}">${pic(k)}${cropLabel(k)}</button>`).join('')}${list.length<picks.length?'<button type="button" data-year-others>ほかの作物</button>':''}</div>
      ${q.crop?`<label class="chip-date grow-when">${icon('calendar',22)}<span><b>${word}の日</b><strong>${md(q.start)}</strong></span><input type="date" name="year-start" aria-label="${word}の日" value="${q.start}" min="${today()>`${q.year}-01-01`?today():`${q.year}-01-01`}" max="${q.year}-12-31"></label>
      <button type="button" class="primary year-go" data-year-make>${icon('check',21)}<span>1年分の予定を入れる</span></button>`:''}</section>`;
  }
  const chip=(r,mixed)=>`<button type="button" class="year-work${r.done?' done':''}" ${r.done?`data-year-log="${r.id}"`:`data-year-row="${r.id}" aria-expanded="${q.row===r.id}"`}>${mixed?pic(r.crop):''}<span class="year-pic">${workPic(r.work,r.crop)}</span><span><b>${esc(r.work)}</b><small>${r.done?icon('check',15):''}${yearDay(r)}</small></span></button>`;
  function editor(r) {
    return `<div class="year-edit"><label class="chip-date">${icon('calendar',20)}<span>日付を変える</span><input type="date" name="year-date" aria-label="${esc(r.work)}の日付" value="${r.date}" min="${today()}" max="2100-12-31"></label><button type="button" data-year-drop="${r.id}">${icon('trash',19)}消す</button></div>`;
  }
  function adder(month) {
    const list=garden||!usual?activeCrops.filter(k=>!garden||isGarden(k)):[usual], k=q.kind=list.includes(q.kind)?q.kind:list[0];
    if(!k)return '';
    const {tasks,year:when={}}=crops[k], n=yearMonth(month+'-01'), all=tasks.filter(w=>!postWorks.has(w)), now=all.filter(w=>when[w]?.includes(n)), rest=all.filter(w=>!now.includes(w)), works=q.more||!now.length?[...now,...rest]:now;
    return `<div class="year-more">${list.length>1?`<div class="chips" role="group" aria-label="作物">${list.map(c=>`<button type="button" data-year-kind="${c}" aria-pressed="${c===k}">${pic(c)}${cropLabel(c)}</button>`).join('')}</div>`:''}
      <div class="year-tiles">${works.map(w=>`<button type="button" data-year-put="${esc(w)}">${workPic(w,k)}<span>${esc(w)}</span></button>`).join('')}</div>${works.length<all.length?'<button type="button" class="link center" data-year-more>ほかの作業</button>':''}</div>`;
  }
  function show() {
    const rows=mine().sort((a,b)=>a.date.localeCompare(b.date)||a.updated-b.updated), of=m=>rows.filter(r=>r.date.startsWith(m)), first=`${q.year}-01`, now=today().slice(0,7);
    // 植えた年のうちに終わらない作物は、続きの月も下に出す。
    const last=rows.filter(r=>!r.done&&r.date>`${q.year}-12-31`&&r.date<=`${q.year+1}-08-31`&&rows.some(x=>x.rough&&x.rough===r.rough&&x.date.startsWith(String(q.year)))).at(-1)?.date.slice(0,7)||`${q.year}-12`;
    const months=Array.from({length:20},(_,i)=>changeMonth(first+'-01',i).slice(0,7)).filter(m=>m<=last), mixed=garden||new Set(rows.map(r=>r.crop)).size>1, have=planned(q.year), left=rows.filter(r=>!r.done&&r.date>=today()&&r.date>=first&&r.date.slice(0,7)<=last);
    box.innerHTML=`<div class="pager"><button type="button" class="icon-btn" data-year-step="-1" aria-label="前の年" ${q.year<=1900?'disabled':''}>${icon('left')}</button><strong>${q.year}年</strong><button type="button" class="icon-btn" data-year-step="1" aria-label="次の年" ${q.year>=2099?'disabled':''}>${icon('right')}</button></div>
      ${q.year>=+today().slice(0,4)&&(!have||q.making)?maker():''}
      <ol class="year-months">${months.map((m,i)=>{
        const list=of(m), past=m<now, open=list.find(r=>r.id===q.row&&!r.done);
        return `${i===12?`<li class="year-turn">${q.year+1}年</li>`:''}<li class="${m===now?'now ':''}${past?'past ':''}${list.length?'':'bare'}"><strong>${+m.slice(5)}<small>月</small></strong><div class="year-works">${list.map(r=>chip(r,mixed)).join('')}</div>${past?'':`<button type="button" class="year-plus" data-year-add="${m}" aria-expanded="${q.add===m}" aria-label="${+m.slice(5)}月に作業を足す">${icon('plus',22)}</button>`}${open?editor(open):''}${q.add===m?adder(m):''}</li>`;
      }).join('')}</ol>
      ${have&&!q.making&&picks.length&&p.use!=='nursery'&&q.year>=+today().slice(0,4)?`<button type="button" class="setting" data-year-open>${icon('sprout',22)}${garden?'ほかの作物の1年分を入れる':'1年分を入れ直す・ほかの作物を足す'}${icon('right')}</button>`:''}
      ${left.length?`<button type="button" class="link center" data-year-clear>${icon('trash',17)}この年の残りの予定をまとめて消す</button>`:''}
      ${q.note?`<p class="year-note" role="status"><span>${esc(q.note)}</span>${q.follow?`<button type="button" data-year-follow>${esc(q.follow.text)}</button>`:''}${q.undo?'<button type="button" data-year-undo>元に戻す</button>':''}</p>`:''}`;
  }
  // 同じ作物で作ってあった予定は、入れ直す。もう終わった作業と、手で足した予定はそのまま。
  function make() {
    const {grow}=crops[q.crop], list=yearWorks(q.crop,q.start), rough=identifier(), now=Date.now(), from=addDays(q.start,-60), to=addDays(q.start,grow.last);
    const old=new Set(mine().filter(r=>!r.done&&r.crop===q.crop&&r.rough&&!r.rough.startsWith('one-')&&r.date>=from&&r.date<=to).map(r=>r.rough)), rest=entries.filter(r=>r.done||!old.has(r.rough));
    const fresh=list.filter(x=>!rest.some(r=>r.crop===q.crop&&r.work===x.work&&inPlace(r,p)&&r.date===x.date)).map((x,i)=>({id:identifier(),crop:q.crop,field:p.name,date:x.date,work:x.work,done:false,qty:'',unit:'kg',note:'',updated:now+i,rough}));
    if(!fresh.length){q.note='この年に入れられる作業は、もうありません。';q.undo=null;return}
    if(keep([...rest,...fresh],`${cropLabel(q.crop)}の予定を${fresh.length}件入れました`))q.making=false;
  }
  // 日付を変えたら、同じ回に作ったあとの予定も、同じ日数だけずらせるようにする。植える日を変えたときは、その前の準備も。
  function move(row,date) {
    const days=daysFrom(row.date,date), fixed=yearFixed[row.crop]||{}, starts=row.work===crops[row.crop].grow?.start;
    if(!days||!keep(entries.map(r=>r.id===row.id?{...r,date,updated:Date.now()}:r),`${row.work}を${md(date)}に変えました`))return;
    const rest=row.rough?entries.filter(r=>!r.done&&r.rough===row.rough&&r.id!==row.id&&!Object.hasOwn(fixed,r.work)&&(r.date>row.date||starts)):[];
    q.follow=rest.length?{ids:new Set(rest.map(r=>r.id)),days,text:`${starts?'ほかの':'あとの'}${rest.length}件も${Math.abs(days)}日${days>0?'うしろ':'前'}へ`}:null;
  }
  box.onclick=e=>{
    if(e.target.type==='date'){try{e.target.showPicker()}catch{}return}
    const d=e.target.closest('button')?.dataset;
    if(!d)return;
    const {row}=q, clear=()=>{q.note='';q.undo=q.follow=null};
    if(d.yearLog)return recordSheet(entries.find(r=>r.id===d.yearLog));
    if(d.yearStep){q.year+=+d.yearStep;q.start='';q.row=q.add='';q.making=false;clear()}
    else if(d.yearCrop){q.crop=d.yearCrop;q.start=''}
    else if('yearOthers' in d)q.others=true;
    else if('yearOpen' in d){q.making=q.others=true;clear()}
    else if('yearMake' in d){clear();make()}
    else if(d.yearRow){q.row=row===d.yearRow?'':d.yearRow;q.add=''}
    else if(d.yearAdd){q.add=q.add===d.yearAdd?'':d.yearAdd;q.row='';q.more=false}
    else if(d.yearKind){q.kind=d.yearKind;q.more=false}
    else if('yearMore' in d)q.more=true;
    else if(d.yearPut){
      const spot=yearSpot(q.add,15), date=spot<today()?today():spot, made={id:identifier(),crop:q.kind,field:p.name,date,work:d.yearPut,done:false,qty:'',unit:'kg',note:'',updated:Date.now(),rough:'one-'+identifier()};
      clear();
      if(keep([...entries,made],`${md(date)}ごろに${d.yearPut}を足しました`)){q.row=made.id;q.add=''}
    }
    else if(d.yearDrop){const r=entries.find(x=>x.id===d.yearDrop);clear();if(keep(entries.filter(x=>x!==r),`${md(r.date)}の${r.work}を消しました`))q.row=''}
    else if('yearFollow' in d){
      const {ids,days,text}=q.follow, before=q.undo, move=r=>{const to=addDays(r.date,days);return to<today()?today():to};
      q.follow=null;
      if(keep(entries.map(r=>ids.has(r.id)?{...r,date:move(r),updated:Date.now()}:r),`${text.replace('へ','へずらしました')}`))q.undo=before;
    }
    else if('yearUndo' in d){const before=q.undo;clear();if(entries===q.now&&save(before)){render();q.note='元に戻しました'}}
    else if('yearClear' in d){
      const gone=mine().filter(r=>!r.done&&r.date>=today()&&r.date>=`${q.year}-01-01`&&(r.date<=`${q.year}-12-31`||mine().some(x=>x.rough&&x.rough===r.rough&&x.date.startsWith(String(q.year)))));
      clear();
      if(keep(entries.filter(r=>!gone.includes(r)),`予定を${gone.length}件消しました`))q.row=q.add='';
    }
    if(!dialog.open||!box.isConnected)return;
    show();
    // 押した所が下の方でも、知らせと次に押す所が見えるようにする。
    if(['yearMake','yearClear','yearOpen'].some(k=>k in d))dialog.scrollTop=0;
    else box.querySelector(d.yearAdd||d.yearKind||'yearMore' in d?'.year-more':d.yearPut||d.yearRow?'.year-edit':'none')?.scrollIntoView({block:'nearest'});
  };
  box.onchange=e=>{
    const {name,value,min,max}=e.target;
    if(!value||value<min||value>max)return show();
    if(name==='year-start')q.start=value;
    else if(name==='year-date')move(entries.find(r=>r.id===q.row),value);
    if(box.isConnected)show();
  };
  show();
}
// カレンダーから開くとき。どの畑の予定かを選ぶ。
function yearFields() {
  const list=places.filter(yearPlace);
  if(!list.length)return notice('先に地図へ畑を入れてください。');
  sheet('どの畑の1年の予定？',`<div class="sheet-body options"><div class="year-fields">${list.map(p=>{const next=yearNext(p);return `<button type="button" data-year-field="${places.indexOf(p)}">${placeFixed(p)||p.use==='garden'?pic(placeFixed(p)||'garden'):icon(p.house?'home':'sprout',34)}<span><b>${esc(p.name)}</b><small>${next?`次は${md(next.date)}<br>${esc(next.work)}`:'予定なし'}</small></span></button>`}).join('')}</div></div>`);
  $('.year-fields').onclick=e=>{const b=e.target.closest('button');if(b)yearSheet(places[b.dataset.yearField])};
}

// ---- 作物ごとの1年の時期（カレンダーの「1年」）
// 種まき・植え付け・収穫などの月を帯で並べる。種まき（無ければ植え付け）の時期が2つある作物は、段を分ける。
const seasonKinds={sow:['種まき',['種まき']],put:['植え付け',['定植','植え付け','田植え']],reap:['収穫',['収穫','稲刈り']],cut:['剪定',['剪定']],pol:['受粉',['受粉']]};
// season.on＝「1年」を開いている。kind＝「ほかの作物」で開いている分け方。
const season={on:false,kind:''};
const calendarDay=()=>page==='calendar'&&!season.on;
// 続いた月をひとまとめにする。年をまたぐ時期は [11,15] のように12を足して持つ。
function monthSpans(crop,kind) {
  const months=new Set(seasonKinds[kind][1].flatMap(w=>crops[crop].year[w]||[])), out=[];
  if(months.size===12)return [[1,12]];
  for(const m of [...months].sort((a,b)=>a-b)){
    if(months.has((m+10)%12+1))continue;
    let end=m;
    while(months.has(end%12+1))end++;
    out.push([m,end]);
  }
  return out;
}
const spanMonths=([a,b])=>Array.from({length:Math.min(12,b-a+1)},(_,i)=>(a+i-1)%12+1);
const spansMeet=(a,b)=>spanMonths(a).some(m=>spanMonths(b).includes(m));
// 1つの作物の段。bars＝帯（月が重なる帯は上下に分ける）、line＝植えてから取り終わるまでの線。
function seasonLanes(crop) {
  const of=kind=>monthSpans(crop,kind), from=(list,m)=>list.map(([a,b])=>{const d=a<m?Math.ceil((m-a)/12)*12:0;return [a+d,b+d]}).sort((x,y)=>x[0]-y[0])[0];
  const lane=(bars,line=null,tag='')=>{
    const placed=[];
    for(const bar of bars.filter(x=>x.span)){
      const near=placed.filter(x=>spansMeet(x.span,bar.span));
      placed.push({...bar,low:near.length?!near.some(x=>x.low):false,alone:!bars.some(x=>x!==bar&&x.span&&spansMeet(x.span,bar.span))});
    }
    return {bars:placed,line,tag};
  };
  if(crop==='kiwi'||crops[crop].tree)return [lane(['cut','pol','reap'].flatMap(kind=>of(kind).map(span=>({kind,span}))))];
  const sow=of('sow'), put=of('put'), reap=of('reap'), heads=sow.length?sow:put;
  return heads.map(head=>{
    const plant=!sow.length?head:put.length?from(put,head[0]):null, pick=from(reap,(plant||head)[0]+1), m=head[0];
    return lane([{kind:'sow',span:sow.length?head:null},{kind:'put',span:plant},{kind:'reap',span:pick}],[m,pick[1]],heads.length<2?'':m>=2&&m<=6?'春まき':m===7?'夏まき':'秋まき');
  });
}
const seasonText=([a,b])=>a===b?`${(a-1)%12+1}月`:`${(a-1)%12+1}月から${(b-1)%12+1}月`;
function seasonRow(crop) {
  const lanes=seasonLanes(crop), work=kind=>workPic(seasonKinds[kind][1].find(w=>crops[crop].year[w]),crop);
  // 12月を越える帯は、12月までと1月からの2本に切る。
  const strip=(cls,[a,b],inside=()=>'')=>{
    const start=(a-1)%12+1, end=start+Math.min(12,b-a+1)-1;
    return (end>12?[[start,12],[1,end-12]]:[[start,end]]).map(([x,y])=>`<i class="${cls}" style="--from:${x-1};--long:${y-x+1}">${inside(y-x+1)}</i>`).join('');
  };
  const bar=({kind,span,low,alone})=>strip(`${kind}${alone?'':low?' low':' up'}`,span,n=>kind==='reap'?`<span>${pic(crop)}</span>`.repeat(n):`<span>${work(kind)}</span>`);
  const words=lanes.map(({bars,tag})=>(tag?tag+'　':'')+bars.map(x=>`${seasonKinds[x.kind][0]} ${seasonText(x.span)}`).join('、')).join('。');
  return `<div class="season-row" role="group" aria-label="${cropLabel(crop)}　${words}" data-season-crop="${crop}">
    <div class="season-names" aria-hidden="true">${lanes.map(({tag},i)=>`<span>${i?'':`${pic(crop)}<b${crops[crop].name.length>5?' class="long"':''}>${cropLabel(crop)}</b>`}${tag?`<small>${tag}</small>`:''}</span>`).join('')}</div>
    <div class="season-lanes" aria-hidden="true">${lanes.map(({bars,line})=>`<div>${line?strip('line',line):''}${bars.map(bar).join('')}</div>`).join('')}</div></div>`;
}
function seasonTable(list) {
  const day=asDate(today()), at=day.getMonth()+(day.getDate()-.5)/new Date(day.getFullYear(),day.getMonth()+1,0).getDate();
  return `<div class="season-table"><div class="season-months" aria-hidden="true">${Array.from({length:12},(_,i)=>`<b>${i+1}</b>`).join('')}</div>${list.map(seasonRow).join('')}<i class="season-today" style="--at:${at.toFixed(3)}"></i></div>`;
}
const spanTabs=()=>`<div class="segmented wide span-tabs">${[['month','1か月'],['year','1年']].map(([v,label])=>`<button type="button" data-span="${v}" aria-pressed="${season.on===(v==='year')}">${label}</button>`).join('')}</div>`;
// はじめは、いま作っている作物だけ。ほかの作物は、分け方を押したときに出す。自分で名前を入れた作物は時期が分からないので出さない。
function seasonScreen() {
  const known=cropKeys.filter(k=>crops[k].year), list=known.filter(k=>activeCrops.includes(k)), rest=known.filter(k=>!list.includes(k));
  const kinds=[['出荷する作物',rest.filter(k=>!isGarden(k))],...vegKinds.map(([name,keys])=>[name,keys.filter(k=>rest.includes(k))])].filter(([,keys])=>keys.length);
  const shown=[...list,...kinds.find(([name])=>name===season.kind)?.[1]||[]], used=Object.keys(seasonKinds).filter(kind=>shown.some(k=>seasonLanes(k).some(l=>l.bars.some(x=>x.kind===kind))));
  return `${list.length?seasonTable(list):''}
    ${shown.length?`<div class="season-key" aria-hidden="true">${used.map(kind=>`<span><i class="${kind}"></i>${seasonKinds[kind][0]}</span>`).join('')}<span><i class="season-now"></i>今日</span></div>`:''}
    ${kinds.length?`<section class="season-more"><h2>ほかの作物</h2>${kinds.map(([name,keys])=>`<button type="button" class="kind-row" data-season-kind="${name}" aria-expanded="${season.kind===name}"><span>${name}</span>${icon('right',20)}</button>${season.kind===name?seasonTable(keys):''}`).join('')}</section>`:''}`;
}
// 押したボタンに戻し、開いた表の頭が見えるようにする。
function seasonAction(d) {
  if(d.span)season.on=d.span==='year';
  else season.kind=season.kind===d.seasonKind?'':d.seasonKind;
  render();
  const b=d.span?$(`[data-span="${d.span}"]`):$(`[data-season-kind="${d.seasonKind}"]`);
  b.focus({preventScroll:true});
  if(season.kind&&d.seasonKind&&b.getBoundingClientRect().top>innerHeight*.4)b.scrollIntoView({block:'start'});
}
