'use strict';
// ---- 気象庁の予報。送るのは予報の地域の番号だけで、記録や畑の場所は送らない。
const jmaHost='https://www.jma.go.jp/bosai/', weatherKey=()=>storageKey+'weather', forecastKey=()=>storageKey+'forecast';
// 天気の番号と言葉。「番号:絵の番号 言葉」で、絵の番号が同じ物は省いた。
const telops=Object.fromEntries('100晴れ|101晴れ時々くもり|102晴れ一時雨|103:102晴れ時々雨|104晴れ一時雪|105:104晴れ時々雪|106:102晴れ一時雨か雪|107:102晴れ時々雨か雪|108:102晴れ一時雨か雷雨|110晴れのち時々くもり|111:110晴れのちくもり|112晴れのち一時雨|113:112晴れのち時々雨|114:112晴れのち雨|115晴れのち一時雪|116:115晴れのち時々雪|117:115晴れのち雪|118:112晴れのち雨か雪|119:112晴れのち雨か雷雨|120:102晴れ朝夕一時雨|121:102晴れ朝のうち一時雨|122:112晴れ夕方一時雨|123:100晴れ山沿い雷雨|124:100晴れ山沿い雪|125:112晴れ午後は雷雨|126:112晴れ昼ごろから雨|127:112晴れ夕方から雨|128:112晴れ夜は雨|130:100朝のうち霧のち晴れ|131:100晴れ明け方霧|132:101晴れ朝夕くもり|140:102晴れ時々雨で雷を伴う|160:104晴れ一時雪か雨|170:104晴れ時々雪か雨|181:115晴れのち雪か雨|200くもり|201くもり時々晴れ|202くもり一時雨|203:202くもり時々雨|204くもり一時雪|205:204くもり時々雪|206:202くもり一時雨か雪|207:202くもり時々雨か雪|208:202くもり一時雨か雷雨|209:200霧|210くもりのち時々晴れ|211:210くもりのち晴れ|212くもりのち一時雨|213:212くもりのち時々雨|214:212くもりのち雨|215くもりのち一時雪|216:215くもりのち時々雪|217:215くもりのち雪|218:212くもりのち雨か雪|219:212くもりのち雨か雷雨|220:202くもり朝夕一時雨|221:202くもり朝のうち一時雨|222:212くもり夕方一時雨|223:201くもり日中時々晴れ|224:212くもり昼ごろから雨|225:212くもり夕方から雨|226:212くもり夜は雨|228:215くもり昼ごろから雪|229:215くもり夕方から雪|230:215くもり夜は雪|231:200くもり海上海岸は霧か霧雨|240:202くもり時々雨で雷を伴う|250:204くもり時々雪で雷を伴う|260:204くもり一時雪か雨|270:204くもり時々雪か雨|281:215くもりのち雪か雨|300雨|301雨時々晴れ|302雨時々止む|303雨時々雪|304:300雨か雪|306:300大雨|308雨で暴風を伴う|309:303雨一時雪|311雨のち晴れ|313雨のちくもり|314雨のち時々雪|315:314雨のち雪|316:311雨か雪のち晴れ|317:313雨か雪のちくもり|320:311朝のうち雨のち晴れ|321:313朝のうち雨のちくもり|322:303雨朝晩一時雪|323:311雨昼ごろから晴れ|324:311雨夕方から晴れ|325:311雨夜は晴れ|326:314雨夕方から雪|327:314雨夜は雪|328:300雨一時強く降る|329:300雨一時みぞれ|340:400雪か雨|350:300雨で雷を伴う|361:411雪か雨のち晴れ|371:413雪か雨のちくもり|400雪|401雪時々晴れ|402雪時々止む|403雪時々雨|405:400大雪|406風雪強い|407:406暴風雪|409:403雪一時雨|411雪のち晴れ|413雪のちくもり|414雪のち雨|420:411朝のうち雪のち晴れ|421:413朝のうち雪のちくもり|422:414雪昼ごろから雨|423:414雪夕方から雨|425:400雪一時強く降る|426:400雪のちみぞれ|427:400雪一時みぞれ|450:400雪で雷を伴う'.split('|').map(s=>{const [,code,img,words]=/^(\d{3})(?::(\d{3}))?(.+)$/.exec(s);return [code,{img:img||code,words}]}));
let weatherPlace=null, forecast=null, weatherAsking=null, weatherTried=0, weatherFailed=false;

function checkWeatherPlace(p) {
  const six=/^\d{6}$/;
  if(!p||!six.test(p.office)||!six.test(p.area)||!/^\d{5}$/.test(p.point)||!Array.isArray(p.week)||!p.week.length||p.week.length>4||!p.week.every(c=>six.test(c))||
    typeof p.name!=='string'||!p.name||p.name.length>40)throw Error();
  return {office:p.office,area:p.area,point:p.point,week:[...p.week],name:p.name};
}
function loadWeather() {
  weatherPlace=forecast=null;
  try{weatherPlace=checkWeatherPlace(JSON.parse(localStorage.getItem(weatherKey())))}catch{return}
  try{const d=JSON.parse(localStorage.getItem(forecastKey()));if(d.area===weatherPlace.area&&Array.isArray(d.days)&&Array.isArray(d.hours))forecast=d}catch{}
}
function setWeatherPlace(place) {
  const next=checkWeatherPlace(place);
  try{localStorage.setItem(weatherKey(),JSON.stringify(next))}catch{notice('設定を保存できません。');return false}
  if(next.area!==weatherPlace?.area)forecast=null;
  weatherPlace=next;weatherFailed=false;
  refreshWeather(true);
  return true;
}
async function askJma(path) {
  const stop=new AbortController(), timer=setTimeout(()=>stop.abort(),15000);
  try{
    const r=await fetch(jmaHost+path,{signal:stop.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!r.ok)throw Error();
    return await r.json();
  }finally{clearTimeout(timer)}
}

// ---- 読み取る。気象庁の時刻は日本時間なので、文字のまま日付と時に分ける。
const jmaDay=s=>s.slice(0,10), jmaHour=s=>+s.slice(11,13), jmaNumber=s=>/^-?\d+$/.test(s??'')?+s:null;
function readForecast(data,wide,place,old) {
  const [near,week]=data, days=new Map(), day=date=>{if(!/^\d{4}-\d\d-\d\d$/.test(date))throw Error();if(!days.has(date))days.set(date,{date,code:'',low:null,high:null,rain:null,slots:[]});return days.get(date)};
  const pick=(series,code)=>series?.areas.find(a=>a.area.code===code), put=(date,values)=>{const d=day(date);for(const [k,v] of Object.entries(values))if(v!==null&&v!=='')d[k]=v};
  if(!/^\d{4}-\d\d-\d\dT\d\d/.test(near.reportDatetime))throw Error();
  // 1週間の分を先に置き、今日と明日は、細かいほうの予報で置き換える。
  if(week){
    const [sky,heat]=week.timeSeries, k=Math.max(0,sky.areas.findIndex(a=>place.week.includes(a.area.code))), a=sky.areas[k], t=heat.areas[k]||heat.areas[0];
    sky.timeDefines.forEach((s,i)=>put(jmaDay(s),{code:Object.hasOwn(telops,a.weatherCodes[i])?a.weatherCodes[i]:'',rain:jmaNumber(a.pops[i])}));
    heat.timeDefines.forEach((s,i)=>put(jmaDay(s),{low:jmaNumber(t.tempsMin[i]),high:jmaNumber(t.tempsMax[i])}));
  }
  const [sky,rain,heat]=near.timeSeries, a=pick(sky,place.area), p=pick(rain,place.area), t=pick(heat,place.point)||(heat?.areas.length===sky.areas.length?heat.areas[sky.areas.indexOf(a)]:null), first=jmaDay(near.reportDatetime);
  if(!a)throw Error();
  sky.timeDefines.forEach((s,i)=>{if(i<2||!day(jmaDay(s)).code)put(jmaDay(s),{code:Object.hasOwn(telops,a.weatherCodes[i])?a.weatherCodes[i]:''})});
  if(p)rain.timeDefines.forEach((s,i)=>{const n=jmaNumber(p.pops[i]);if(n!==null)day(jmaDay(s)).slots.push([jmaHour(s),n])});
  for(const d of days.values())if(d.slots.length)d.rain=Math.max(...d.slots.map(([,n])=>n));
  // 0時の値は朝の最低、9時の値は昼の最高。発表した日の朝は過ぎているので、その日の最低は入っていない。
  if(t)heat.timeDefines.forEach((s,i)=>{const n=jmaNumber(t.temps[i]), low=jmaHour(s)<9;if(!(low&&jmaDay(s)===first))put(jmaDay(s),{[low?'low':'high']:n})});
  // 夕方の発表には今日の気温が無い。朝に見た値を残す。
  for(const o of old?.days||[]){const d=days.get(o.date);if(d)for(const k of ['low','high'])d[k]??=o[k]}
  const hours=[];
  try{
    const {timeDefines,weather,wind}=wide.areaTimeSeries, {timeDefines:at,temperature}=wide.pointTimeSeries;
    timeDefines.forEach(({dateTime:s},i)=>{
      const [,from,to]=/^(\d+) (\d+)$/.exec(wind[i].range)||[], n=at.findIndex(x=>x.dateTime===s), heat=temperature[n];
      hours.push({date:jmaDay(s),hour:jmaHour(s),words:String(weather[i]).slice(0,12),heat:Number.isFinite(heat)?heat:null,wind:from===undefined?'':`${+from}〜${+to}`});
    });
  }catch{hours.length=0}
  // 新しい発表は次の時間帯から始まる。それまでの分は、前の発表の物を取っておく。
  const begin=hours[0]&&hours[0].date+String(hours[0].hour).padStart(2,'0'), past=[...old?.past||[],...old?.hours||[]].filter(h=>h.date>=first&&begin&&h.date+String(h.hour).padStart(2,'0')<begin).slice(-9);
  return {past,area:place.area,at:Date.now(),report:near.reportDatetime.slice(0,16),days:[...days.values()].sort((a,b)=>a.date.localeCompare(b.date)),hours};
}
// 予報は1日3回（5時・11時・17時）出る。30分たっていたら取り直す。
function refreshWeather(now=false) {
  if(!weatherPlace||weatherAsking&&!now||document.hidden)return;
  const since=t=>Math.abs(Date.now()-t);
  if(!now&&(forecast&&since(forecast.at)<18e5||since(weatherTried)<12e4))return;
  weatherTried=Date.now();
  const place=weatherPlace, asking=weatherAsking=Promise.all([askJma(`forecast/data/forecast/${place.office}.json`),askJma(`jmatile/data/wdist/VPFD/${place.area}.json`).catch(()=>null)])
    .then(([data,wide])=>{
      if(place!==weatherPlace)return;
      forecast=readForecast(data,wide,place,forecast);weatherFailed=false;
      try{localStorage.setItem(forecastKey(),JSON.stringify(forecast))}catch{}
    }).catch(()=>{if(place===weatherPlace)weatherFailed=true})
    .finally(()=>{if(weatherAsking===asking){weatherAsking=null;drawWeather()}});
  if(!forecast)drawWeather();
}

// ---- 見せる
const skyShapes={
  sun:'<g fill="none" stroke="#f0921e" stroke-width="2.6" stroke-linecap="round"><path d="M16 3v3.4M16 25.6V29M3 16h3.4M25.6 16H29M6.8 6.8l2.4 2.4M22.8 22.8l2.4 2.4M25.2 6.8l-2.4 2.4M9.2 22.8l-2.4 2.4"/></g><circle cx="16" cy="16" r="6.6" fill="#f8b133" stroke="#f0921e" stroke-width="1.6"/>',
  cloud:'<path d="M9 25.5a6 6 0 0 1-.7-12 8.3 8.3 0 0 1 15.9-1.3A6.7 6.7 0 0 1 23 25.5Z" fill="#c3ccd3" stroke="#8b99a4" stroke-width="1.6"/>',
  rain:'<path d="M16 4.6v-2" stroke="#2f6fb7" stroke-width="2.4" stroke-linecap="round"/><path d="M3.4 17C3.4 9.8 9 4.6 16 4.6S28.6 9.8 28.6 17c-2-1.9-4.5-1.9-6.3 0-1.8-1.9-4.5-1.9-6.3 0-1.8-1.9-4.5-1.9-6.3 0-1.8-1.9-4.3-1.9-6.3 0Z" fill="#4b8fd6" stroke="#2f6fb7" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 17v8.6a2.7 2.7 0 0 0 5.4 0" fill="none" stroke="#2f6fb7" stroke-width="2.2" stroke-linecap="round"/>',
  snow:'<g fill="none" stroke="#5aa7d8" stroke-width="2.3" stroke-linecap="round"><path d="M16 3.5v25M5.2 9.75l21.6 12.5M5.2 22.25l21.6-12.5M12.5 5.5l3.5 3 3.5-3M12.5 26.5l3.5-3 3.5 3M5 14.2l4.3-1.7-.9-4.5M27 17.8l-4.3 1.7.9 4.5M27 14.2l-4.3-1.7.9-4.5M5 17.8l4.3 1.7-.9 4.5"/></g>'
};
// 番号の1桁目が主な天気、2桁目が「のち」かどうか、3桁目がもう1つの天気。
const skyOther={1:{1:'cloud',2:'rain',4:'snow',0:'cloud',5:'snow'},2:{1:'sun',2:'rain',4:'snow',0:'sun',5:'snow'},3:{1:'sun',2:'cloud',3:'snow'},4:{1:'sun',2:'cloud',3:'rain'}};
function skyParts(code) {
  const img=telops[code]?.img, main=img&&['sun','cloud','rain','snow'][img[0]-1];
  if(!main)return null;
  const then=img[1]==='1', n=+img[2];
  if(!then&&!n||n===6||n===8)return {main};
  const late={3:{1:'sun',3:'cloud',4:'snow'},4:{1:'sun',3:'cloud',4:'rain'}}[img[0]];
  return {main,then,other:then&&late?late[n]:skyOther[img[0]][n]};
}
function skyPic({main,then,other},height=40) {
  const shape=(k,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${skyShapes[k]}</g>`;
  if(!other)return `<svg class="sky" aria-hidden="true" height="${height}" width="${height}" viewBox="0 0 32 32">${skyShapes[main]}</svg>`;
  // 「のち」は三角、「時々」「一時」は斜めの線でつなぐ。
  return `<svg class="sky" aria-hidden="true" height="${height}" width="${height*2}" viewBox="0 0 64 32">${shape(main,0,2,.875)}${then?'<path d="m31 11.500 6 4.500-6 4.500Z" fill="#7d8a83"/>':'<path d="m36.500 8-5 16" stroke="#7d8a83" stroke-width="2" stroke-linecap="round"/>'}${shape(other,40,4.500,.75)}</svg>`;
}
const heatText=(d,big='')=>d.high===null&&d.low===null?'':`<span class="heat${big}">${d.high===null?'':`<b class="high"><i>最高</i>${d.high}°</b>`}${d.low===null?'':`<b class="low"><i>最低</i>${d.low}°</b>`}</span>`;
const rainText=n=>n===null?'':`<span class="rain">${icon('drop',16)}<i>雨の確率</i>${n}%</span>`;
function reportText() {
  const date=jmaDay(forecast.report), hour=jmaHour(forecast.report);
  return `気象庁 ${date===today()?'':shortDate(date)+' '}${hour}時の発表`;
}
// 今日の雨の確率は、これから先の分だけを見る。
function rainAhead(d) {
  const now=new Date().getHours(), left=d.date===today()?d.slots.filter(([h])=>h+6>now):d.slots;
  return left.length?Math.max(...left.map(([,n])=>n)):d.rain;
}
const skyWords=code=>telops[code]?.words||'';
function weatherPanel() {
  if(!weatherPlace)return `<section class="weather" id="weather"><button type="button" class="weather-set" data-action="weather-place">${skyPic({main:'sun',other:'cloud'},28)}<span>天気を出す<wbr>地域を選ぶ</span>${icon('right')}</button></section>`;
  const t=today(), days=[t,addDays(t,1)].map(date=>forecast?.days.find(d=>d.date===date&&skyParts(d.code)));
  if(!days[0]&&!days[1])return `<section class="weather" id="weather"><button type="button" class="weather-set" data-action="weather-again" ${weatherAsking?'disabled':''}>${skyPic({main:'sun',other:'cloud'},28)}<span>${weatherAsking||!weatherFailed?'天気を読み込んでいます…':'天気を取れませんでした'}</span>${weatherAsking||!weatherFailed?'':`<em>もう一度</em>`}</button></section>`;
  return `<section class="weather" id="weather"><button type="button" class="weather-days" data-action="weather">${days.map((d,i)=>d?`<span class="weather-day"><b>${i?'明日':'今日'}</b>${skyPic(skyParts(d.code))}<span class="words">${skyWords(d.code)}</span><span class="figures">${heatText(d)}${rainText(rainAhead(d))}</span></span>`:'').join('')}
    <span class="weather-foot"><span>${esc(weatherPlace.name)}</span><small>${reportText()}</small><em>1週間${icon('right',17)}</em></span></button></section>`;
}
const hourSky=words=>({main:/^晴/.test(words)?'sun':/雪/.test(words)?'snow':/雨|みぞれ/.test(words)?'rain':'cloud'});
// いまの天気（sun・cloud・rain・snow）。3時間ごとの予報から選び、無ければ今日の予報で決める。予報が無ければ空。
function skyNow() {
  const t=today(), now=new Date().getHours(), at=forecast&&[...forecast.hours,...forecast.past||[]].find(h=>h.date===t&&h.hour<=now&&now<h.hour+3);
  if(at)return /雨|みぞれ/.test(at.words)?'rain':hourSky(at.words).main;
  const day=forecast?.days.find(d=>d.date===t), sky=day&&skyParts(day.code);
  return sky?sky.then&&now>=12?sky.other:sky.main:'';
}
function weatherBody() {
  const t=today(), now=new Date().getHours(), hours=forecast.hours.filter(h=>h.date>t||h.date===t&&h.hour+3>now), days=forecast.days.filter(d=>d.date>=t&&skyParts(d.code));
  const cells=hours.map((h,i)=>`<li${i&&h.date!==hours[i-1].date?' class="next"':''}><small>${!i||h.date!==hours[i-1].date?h.date===t?'今日':h.date===addDays(t,1)?'明日':shortDate(h.date):''}</small><b>${h.hour}時</b>${skyPic(hourSky(h.words),30)}<span>${esc(h.words)}</span><strong>${h.heat===null?'':h.heat+'°'}</strong>${h.wind?`<span class="wind">風<wbr>${h.wind}m</span>`:''}</li>`).join('');
  return `${hours.length?`<h3>3時間ごと</h3><ul class="hours" tabindex="0" aria-label="3時間ごとの天気・気温・風の強さ">${cells}</ul>`:''}
    <h3>1週間</h3><ul class="forecast-week">${days.map(d=>`<li><b class="${['sun','','','','','','sat'][asDate(d.date).getDay()]}">${d.date===t?'今日':`${shortDate(d.date)}<small>（${dayName(d.date)}）</small>`}</b>${skyPic(skyParts(d.code),30)}<span class="words">${skyWords(d.code)}</span><span class="figures">${heatText(d)}${rainText(rainAhead(d))}</span></li>`).join('')}</ul>
    <p class="weather-credit">${weatherFailed?'いまは取り直せないので、前に取った予報です。<br>':''}出典：<a href="${jmaHost}forecast/#area_type=offices&amp;area_code=${weatherPlace.office}" target="_blank" rel="noopener noreferrer">気象庁ホームページ</a>の予報（${md(jmaDay(forecast.report))} ${jmaHour(forecast.report)}時の発表）を加工して作成</p>`;
}
function weatherSheet() {
  if(!forecast)return;
  sheet(`天気<small>${esc(weatherPlace.name)}</small>`,`<div class="sheet-body weather-body" id="weather-body">${weatherBody()}</div>
    <div class="sheet-foot"><button type="button" class="outline" data-action="weather-place">${icon('pin',18)}地域を変える</button><button type="button" class="primary" data-action="close">閉じる</button></div>`);
  refreshWeather();
}
function drawWeather() {
  walkWeather();
  const box=$('#weather'), body=$('#weather-body');
  if(box){
    const held=box.contains(document.activeElement);
    box.outerHTML=weatherPanel();
    if(held)$('#weather button')?.focus({preventScroll:true});
  }
  if(body&&forecast)body.innerHTML=weatherBody();
}

// ---- 地域を選ぶ。市町村の一覧は、選ぶときだけ気象庁から取る。
let jmaAreas=null;
function weatherPlaceOf([area,points,weeks],office,code) {
  const region=area.class10s[code].name, whole=area.offices[office].name.replace(/（.*?）/g,'');
  // 十勝と奄美の予報は、となりの地方のファイルに入っている。
  return checkWeatherPlace({office:{'014030':'014100','460040':'460100'}[office]||office,area:code,point:points[office].find(x=>x.class10===code).amedas[0],week:weeks[code],
    name:/[都道府県]$/.test(whole)&&!region.startsWith(whole)&&!/地方$/.test(region)?whole+region:region});
}
async function weatherPlaceSheet() {
  sheet('天気の地域',`<div class="sheet-body" id="weather-place"><p class="explain" role="status">市町村の一覧を読み込んでいます…</p></div>`);
  const box=$('#weather-place');
  try{jmaAreas??=await Promise.all([askJma('common/const/area.json'),askJma('forecast/const/forecast_area.json'),askJma('forecast/const/week_area05.json')])}
  catch{
    if(!box.isConnected)return;
    box.innerHTML=`<p class="explain" role="status">市町村の一覧を取れませんでした。電波のある所で、もう一度お試しください。</p><button type="button" class="primary tall" data-action="weather-place">もう一度</button>`;
    return;
  }
  if(!box.isConnected)return;
  const [area,points,weeks]=jmaAreas, byCode=(a,b)=>a[0].localeCompare(b[0]);
  const towns=office=>Object.entries(area.class20s).map(([code,v])=>[code,v.name,area.class15s[v.parent]?.parent]).filter(([,,c])=>area.class10s[c]?.parent===office).sort(byCode);
  const offices=Object.entries(area.offices).sort(byCode), old=weatherPlace&&offices.find(([,v])=>v.children?.includes(weatherPlace.area))?.[0];
  box.innerHTML=`<form id="weather-form"><label>都道府県<select name="office" required><option value="">選んでください</option>${offices.map(([c,v])=>`<option value="${esc(c)}" ${c===old?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label>
    <label id="weather-town" hidden>市町村<select name="town" required></select></label>
    <button type="submit" class="primary tall" disabled>この地域の天気を出す</button></form>`;
  const form=$('#weather-form'), f=form.elements, go=form.querySelector('[type=submit]');
  const fill=()=>{
    const list=f.office.value?towns(f.office.value):[];
    $('#weather-town').hidden=!list.length;go.disabled=true;
    f.town.innerHTML=`<option value="">選んでください</option>${list.map(([c,name])=>`<option value="${esc(c)}">${esc(name)}</option>`).join('')}`;
  };
  f.office.onchange=fill;
  f.town.onchange=()=>{go.disabled=!f.town.value};
  if(old)fill();
  form.onsubmit=e=>{
    e.preventDefault();
    try{
      const place=weatherPlaceOf(jmaAreas,f.office.value,towns(f.office.value).find(([c])=>c===f.town.value)[2]);
      if(!setWeatherPlace(place))return;
    }catch{return notice('この地域の予報は出せません。となりの市町村を選んでください。')}
    dialog.close();
    if(page!=='home')navigate('home');else drawWeather();
    $('#weather')?.scrollIntoView({block:'nearest'});
  };
}
