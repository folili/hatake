'use strict';

// 1年の作業を「作業:月」で、土づくりから片づけまでの順に並べる。月は関東の平野部での一般的な時期（出典と決め方は research/作業の一覧.md）。月が無い物は、いつでも出す。
const yearly = text => {
  const year={};
  for(const item of text.trim().split(/\s+/)) {
    const [work,when='']=item.split(':');
    year[work]=when.split(',').filter(Boolean).flatMap(span=>{
      const [a,b=a]=span.split('-').map(Number);
      return Array.from({length:(b-a+12)%12+1},(_,i)=>(a-1+i)%12+1);
    });
  }
  return {year,tasks:Object.keys(year)};
};
// 育ち具合の読み方。start＝起点の作業、last＝1作の長さ（日）、due＝「作業:起点から1回目までの日数/くり返す間隔/起点から何日で終わりか」。
// 1回だけの作業は最初の数字だけ。終わりを書いた物とくり返す物は、月も合うときだけ「そろそろ」と出す。
// ask＝起点の日の聞き方、idle＝起点より前の段階の呼び方、after＝「作業:先にする作業+日数」（起点からの日数だけでは決まらない物）。日数の出典と決め方も research/作業の一覧.md。
const growing = (start,last,due,ask='',idle='',after='') => ({grow:{start,last,ask,idle,after:after.split(/[:+]/),due:Object.fromEntries(due.split(' ').map(s=>{
  const [work,days]=s.split(':'), [first,every=0,until]=days.split('/').map(Number);
  return [work,[first,every,until]];
}))}});
const standardCrops = {
  negi:   {name:'ネギ', ...yearly(`土づくり:10-5 耕うん:12-6 元肥:12-6 溝切り:1-3,5-7 種まき:3-5,10-12 育苗:3-6,10-2 定植:1-3,5-7 水やり:4-8 追肥:3-7,9-11 土寄せ:3-7,9-12 止め土:4-7,10-2
    草取り:3-10 除草剤:2-9 薬剤散布:3-10 収穫:11-3,5-8 皮むき:11-3,5-8 選別:11-3,5-8 箱詰め:11-3,5-8 出荷:11-3,5-8 片づけ:12-3,7-8 見回り`),
    ...growing('定植',330,'追肥:30/25 土寄せ:30/25 止め土:105/0/300 収穫:105/0/330','定植した日','','収穫:止め土+30')},
  kiwi:   {name:'キウイ', ...yearly(`剪定:12-2 枝の片づけ:12-3 土づくり:11-2 元肥:3,11-12 誘引:2-6 芽かき:4-5 摘蕾:5 花粉取り:5 受粉:5 摘果:6-7 夏の剪定:6-8 追肥:5-6,9-10 草刈り:4-9
    水やり:7-9 薬剤散布:3-12 台風対策:8-10 収穫:10-12 選別:10-12 追熟:11-4 箱詰め:11-4 出荷:11-4 見回り`),
    ...growing('受粉',240,'摘果:12/25/50 収穫:170/0/230','','受粉の前の手入れ')},
  carrot: {name:'ニンジン', ...yearly(`土づくり:2-3,5-7 耕うん:2-4,6-8 元肥:3-4,7-8 うね立て:3-4,7-8 種まき:3-4,7-8 水やり:3-5,7-9 除草剤:3-4,7-8 草取り:4-6,8-10 間引き:4-5,8-10 追肥:4-5,9-10
    中耕:4-5,8-10 土寄せ:5,9-12 薬剤散布:4-6,7-10 収穫:6-7,11-2 洗い:6-7,11-3 選別:6-7,11-3 箱詰め:6-7,11-3 出荷:6-7,11-3 片づけ:1-3,7-8 見回り`),
    ...growing('種まき',260,'除草剤:0 間引き:30/18/50 中耕:30 追肥:47 土寄せ:47/15/62 収穫:90','種をまいた日')},
  onion:  {name:'玉ねぎ', ...yearly(`種まき:9 育苗:9-11 土づくり:9-10 耕うん:10-11 元肥:10-11 うね立て:10-11 マルチ張り:10-11 定植:11-12 追肥:12-3 草取り:12-5 水やり:11,3-5 薬剤散布:3-5
    収穫:4-6 葉切り:4-7 乾燥:4-7 貯蔵:5-8 選別:4-8 箱詰め:4-8 出荷:4-8 マルチはぎ:5-7 見回り`),
    ...growing('定植',280,'追肥:25/45 収穫:170/0/280','定植した日')},
  rice:   {name:'米', ...yearly(`土づくり:10-3 田起こし:11-4 あぜ塗り:2-4 種もみ準備:3-5 種まき:3-5 育苗:3-6 元肥:4-6 代かき:4-6 田植え:4-6 除草剤:4-7 水の見回り:4-9 中干し:6-7 穂肥:7-8 草刈り:4-9
    薬剤散布:5-9 落水:8-9 稲刈り:8-10 乾燥:8-10 もみすり:8-10 袋詰め:8-11 出荷:8-12 秋起こし:10-11`),
    ...growing('田植え',200,'除草剤:0/7/30 中干し:33 穂肥:68/0/90 落水:111/0/140 稲刈り:125','田植えの日')},
  // garden＝家庭菜園の野菜。出荷する作物とは分けて並べる。
  hakusai: {name:'白菜', garden:true, ...yearly(`土づくり:7-8 耕うん:8-9 元肥:8-9 うね立て:8-9 マルチ張り:8-9 種まき:7-9 育苗:7-9 定植:8-10 水やり:8-10 追肥:9-10 草取り:9-11 薬剤散布:9-11 頭しばり:12-1 収穫:10-3 貯蔵:12-3 片づけ:1-3 見回り`),
    ...growing('定植',200,'追肥:14/14/45 収穫:60','定植した日')},
  daikon:  {name:'大根', garden:true, ...yearly(`土づくり:2-3,7-8 耕うん:2-4,8-9 元肥:3-4,8-9 うね立て:3-4,8-9 マルチ張り:3-4 種まき:3-4,8-10 水やり:3-4,8-10 間引き:4-5,9-10 追肥:4-5,9-10 草取り:4-5,9-11 土寄せ:4-5,9-12 薬剤散布:3-5,9-12 収穫:5-6,10-3 洗い:5-6,10-3 貯蔵:12-2 片づけ:1-3,6 見回り`),
    ...growing('種まき',200,'間引き:15/12/40 追肥:22/21/50 土寄せ:20/10/40 収穫:60','種をまいた日')},
  potato:  {name:'ジャガイモ', garden:true, ...yearly(`土づくり:12-2 耕うん:2-3 元肥:2-3 種いも準備:2-3 植え付け:2-4 マルチ張り:2-4 芽かき:4-5 追肥:4-5 土寄せ:4-5 草取り:4-6 薬剤散布:5-7 収穫:6-8 乾燥:6-8 選別:6-8 貯蔵:6-9 見回り`),
    ...growing('植え付け',170,'芽かき:25 追肥:25/18/50 土寄せ:25/18/50 収穫:100','植え付けた日')},
  // spare＝見本では作っていない野菜。「いま作っている作物」に足すと出る。picks＝何度もとる野菜（とり始めても、追肥や芽かきが続く）。
  cabbage: {name:'キャベツ', garden:true, spare:true, ...yearly(`土づくり:7-8 耕うん:8-9 元肥:8-9 うね立て:8-9 種まき:7-8 育苗:7-9 定植:8-9 水やり:8-10 追肥:9-10 土寄せ:9-10 草取り:9-11 薬剤散布:9-11 収穫:10-2 片づけ:12-3 見回り`),
    ...growing('定植',200,'追肥:14/20/40 土寄せ:30 収穫:70','定植した日')},
  lettuce: {name:'レタス', garden:true, spare:true, ...yearly(`土づくり:7-8 耕うん:8-9 元肥:8-9 うね立て:8-9 マルチ張り:8-9 種まき:8-9 育苗:8-10 定植:8-10 水やり:8-10 追肥:9-11 草取り:9-11 薬剤散布:9-11 収穫:10-2 片づけ:11-3 見回り`),
    ...growing('定植',170,'追肥:28 収穫:45','定植した日')},
  spinach: {name:'ホウレンソウ', garden:true, spare:true, ...yearly(`土づくり:8-10 耕うん:9-11 元肥:9-11 うね立て:9-11 種まき:9-11 水やり:9-11 間引き:9-11 追肥:10-12 草取り:9-12 薬剤散布:9-11 収穫:10-2 片づけ:12-3 見回り`),
    ...growing('種まき',160,'間引き:6/9/18 追肥:20 収穫:40','種をまいた日')},
  broccoli:{name:'ブロッコリー', garden:true, spare:true, ...yearly(`土づくり:7-8 耕うん:7-8 元肥:7-8 うね立て:7-8 種まき:7-8 育苗:7-8 定植:7-9 水やり:7-9 追肥:8-10 土寄せ:8-10 草取り:8-10 薬剤散布:8-10 収穫:10-3 片づけ:12-3 見回り`),
    ...growing('定植',240,'追肥:18/35/60 土寄せ:18/35/60 収穫:75','定植した日')},
  tomato:  {name:'トマト', garden:true, spare:true, picks:true, ...yearly(`土づくり:3-4 種まき:3 育苗:3-5 耕うん:4 元肥:4-5 うね立て:4-5 マルチ張り:4-5 定植:4-5 支柱立て:4-5 誘引:5-8 芽かき:5-8 追肥:6-8 水やり:5-9 草取り:5-8 薬剤散布:5-8 収穫:6-10 片づけ:8-11 見回り`),
    ...growing('定植',220,'支柱立て:0 誘引:14/10/100 芽かき:14/10/100 追肥:30/15/90 収穫:50','定植した日')},
  nasu:    {name:'ナス', garden:true, spare:true, picks:true, ...yearly(`種まき:2-3 育苗:2-5 土づくり:3-4 耕うん:4 元肥:4 うね立て:4-5 マルチ張り:4-5 定植:4-5 支柱立て:4-6 誘引:6-8 芽かき:5-7 追肥:5-9 水やり:5-9 草取り:5-9 薬剤散布:5-9 剪定:7-8 収穫:6-10 片づけ:10-11 見回り`),
    ...growing('定植',220,'支柱立て:14 芽かき:14 追肥:21/14/150 収穫:35','定植した日')},
  cucumber:{name:'キュウリ', garden:true, spare:true, picks:true, ...yearly(`土づくり:3-4 耕うん:4 元肥:4 種まき:4-5 育苗:4-5 うね立て:4-5 マルチ張り:4-5 定植:4-5 支柱立て:4-5 誘引:5-7 芽かき:5-6 追肥:6-8 水やり:5-8 草取り:5-8 薬剤散布:5-8 収穫:6-8 片づけ:8-9 見回り`),
    ...growing('定植',150,'支柱立て:7 誘引:14/7/80 芽かき:14 追肥:45/14/100 収穫:45','定植した日')},
  piman:   {name:'ピーマン', garden:true, spare:true, picks:true, ...yearly(`種まき:2-3 育苗:2-5 土づくり:4 耕うん:4 元肥:4-5 うね立て:4-5 マルチ張り:4-5 定植:4-6 支柱立て:4-6 誘引:6-8 芽かき:5-6 追肥:5-9 水やり:5-9 草取り:5-9 薬剤散布:5-9 収穫:6-10 片づけ:10-11 見回り`),
    ...growing('定植',220,'支柱立て:0 芽かき:14 追肥:28/17/140 収穫:30','定植した日')},
  satoimo: {name:'サトイモ', garden:true, spare:true, ...yearly(`土づくり:2-3 耕うん:3-4 元肥:3-4 うね立て:3-4 種いも準備:3-4 植え付け:4-5 マルチ張り:4-5 芽かき:5-6 追肥:5-7 土寄せ:5-7 草取り:5-8 水やり:7-9 薬剤散布:6-8 収穫:10-11 貯蔵:11-12 片づけ:11-12 見回り`),
    ...growing('植え付け',280,'芽かき:45 追肥:45/20/90 土寄せ:45/20/90 収穫:180','植え付けた日')},
  corn:    {name:'トウモロコシ', garden:true, spare:true, ...yearly(`土づくり:3-4 耕うん:3-4 元肥:4 うね立て:4 マルチ張り:4-5 種まき:4-5 鳥よけ:4-5 間引き:5-6 追肥:5-6 土寄せ:5-6 受粉:6-7 水やり:4-7 草取り:5-7 薬剤散布:6-7 収穫:7-8 片づけ:8-9 見回り`),
    ...growing('種まき',130,'鳥よけ:0 間引き:20 追肥:30/20/60 土寄せ:40 受粉:65 収穫:86','種をまいた日')},
  edamame: {name:'枝豆', garden:true, spare:true, ...yearly(`土づくり:3-4 耕うん:4 元肥:4 うね立て:4 マルチ張り:4-5 種まき:4-5 鳥よけ:4-5 間引き:5 土寄せ:5-6 摘心:6 追肥:6-7 水やり:6-7 草取り:5-7 薬剤散布:5-7 収穫:6-8 片づけ:7-9 見回り`),
    ...growing('種まき',120,'鳥よけ:0 間引き:15 土寄せ:25/15/45 摘心:30 追肥:45 収穫:80','種をまいた日')},
  soramame:{name:'ソラマメ', garden:true, spare:true, ...yearly(`土づくり:9-10 耕うん:10 元肥:10-11 うね立て:10-11 マルチ張り:10-11 種まき:10-11 育苗:10-11 定植:11 防寒:12-2 追肥:2-3 土寄せ:2-3 整枝:3 支柱立て:3-4 摘心:4 水やり:3-5 草取り:11-4 薬剤散布:3-5 収穫:5-6 片づけ:6-7 見回り`),
    ...growing('定植',230,'防寒:20 追肥:105/28/140 土寄せ:105 整枝:115 支柱立て:135 摘心:150 収穫:190','定植した日')},
  peanut:  {name:'落花生', garden:true, spare:true, ...yearly(`土づくり:4-5 耕うん:5 元肥:5 うね立て:5 マルチ張り:5 種の準備:5 種まき:5-6 鳥よけ:5-6 マルチ外し:7 追肥:7 土寄せ:7 水やり:7-8 草取り:5-7 薬剤散布:7-9 収穫:9-10 乾燥:9-10 貯蔵:10-12 片づけ:9-12 見回り`),
    ...growing('種まき',190,'鳥よけ:0 マルチ外し:55 追肥:55 土寄せ:55 収穫:130','種をまいた日')},
  ingen:   {name:'インゲン', garden:true, spare:true, picks:true, ...yearly(`土づくり:4,7 耕うん:4,7 元肥:4,7 うね立て:4,7 マルチ張り:4-5,7-8 種まき:4-5,7-8 鳥よけ:4-5,8 間引き:5,8 支柱立て:5,8 土寄せ:5-6,8-9 誘引:5-6,8-9 追肥:6-7,9 水やり:5-7,8-9 草取り:5-7,8-10 薬剤散布:5-7,8-10 収穫:6-7,9-10 片づけ:7-8,10-11 見回り`),
    ...growing('種まき',110,'鳥よけ:0 間引き:20 支柱立て:20 土寄せ:25 追肥:40/14/70 収穫:50','種をまいた日')},
  endo:    {name:'サヤエンドウ', garden:true, spare:true, picks:true, ...yearly(`土づくり:9-10 耕うん:10 元肥:10-11 うね立て:10-11 マルチ張り:10-11 種まき:10-11 鳥よけ:10-11 防寒:12-2 土寄せ:12,3 間引き:3 支柱立て:3 誘引:3-5 追肥:3-5 水やり:3-5 草取り:12-4 薬剤散布:3-5 収穫:4-6 片づけ:5-7 見回り`),
    ...growing('種まき',240,'鳥よけ:0 防寒:40 土寄せ:45/85/140 間引き:130 支柱立て:130 誘引:140/10/200 追肥:155/20/200 収穫:175','種をまいた日')},
  kabocha: {name:'カボチャ', garden:true, spare:true, ...yearly(`土づくり:3-4 種まき:3-4 育苗:3-5 耕うん:4 元肥:4 うね立て:4 マルチ張り:4 定植:4-5 摘心:5 敷きわら:5-6 整枝:5-6 受粉:5-6 摘果:6 追肥:5-7 玉直し:6-7 水やり:5-7 草取り:5-7 薬剤散布:5-7 収穫:7-8 乾燥:7-8 貯蔵:7-10 片づけ:8-9 見回り`),
    ...growing('定植',140,'摘心:15 敷きわら:20 整枝:25/10/45 受粉:35 摘果:45 追肥:45/20/70 玉直し:70 収穫:85','定植した日')},
  suika:   {name:'スイカ', garden:true, spare:true, ...yearly(`土づくり:3-4 種まき:3-4 育苗:3-5 耕うん:4 元肥:4-5 うね立て:4-5 マルチ張り:4-5 定植:5 摘心:5-6 敷きわら:5-6 整枝:5-6 受粉:6-7 摘果:6-7 追肥:6-7 鳥よけ:6-7 玉直し:7 水やり:5-7 草取り:5-7 薬剤散布:5-7 収穫:7-8 片づけ:8-9 見回り`),
    ...growing('定植',130,'摘心:10 敷きわら:20 整枝:20/10/40 受粉:38 摘果:48 追肥:48 鳥よけ:55 玉直し:60 収穫:75','定植した日')},
  zucchini:{name:'ズッキーニ', garden:true, spare:true, picks:true, ...yearly(`土づくり:3-4 種まき:3-4 育苗:3-5 耕うん:4 元肥:4 うね立て:4 マルチ張り:4-5 定植:4-5 支柱立て:4-5 敷きわら:5 受粉:5-7 追肥:6-8 下葉かき:6-8 水やり:5-8 草取り:5-7 薬剤散布:5-7 収穫:6-8 片づけ:8-9 見回り`),
    ...growing('定植',140,'支柱立て:0 受粉:28 追肥:42/10/100 下葉かき:45/14/100 収穫:42','定植した日')},
  goya:    {name:'ゴーヤ', garden:true, spare:true, picks:true, ...yearly(`土づくり:3-4 種まき:4-5 育苗:4-6 耕うん:4-5 元肥:5 うね立て:5 マルチ張り:5 定植:5-6 支柱立て:5-6 摘心:6 誘引:6-8 整枝:6-7 受粉:7 追肥:7-9 水やり:5-9 草取り:5-8 薬剤散布:6-9 収穫:7-10 片づけ:9-10 見回り`),
    ...growing('定植',170,'支柱立て:0 摘心:19 誘引:21/7/90 整枝:30/14/90 受粉:50 追肥:60/10/120 収穫:84','定植した日')},
  kansho:  {name:'サツマイモ', garden:true, spare:true, ...yearly(`土づくり:3-4 耕うん:4-5 元肥:5 うね立て:5 マルチ張り:5 植え付け:5-6 つる返し:8 水やり:5-6 草取り:5-7 薬剤散布:6-9 つる刈り:9-11 収穫:9-11 乾燥:9-11 貯蔵:10-12 片づけ:9-11 見回り`),
    ...growing('植え付け',190,'つる返し:75 つる刈り:125 収穫:125','植え付けた日')},
  shoga:   {name:'ショウガ', garden:true, spare:true, ...yearly(`土づくり:2-3 耕うん:3-4 元肥:3-4 うね立て:4 種の準備:4 植え付け:4-5 追肥:6-7 土寄せ:6-7 敷きわら:7 水やり:5,7-9 草取り:5-8 薬剤散布:5-9 収穫:10-11 貯蔵:11 片づけ:11-12 見回り`),
    ...growing('植え付け',230,'追肥:65 土寄せ:65 敷きわら:80 収穫:175','植え付けた日')},
  gobo:    {name:'ゴボウ', garden:true, spare:true, ...yearly(`土づくり:2-4 耕うん:3-5 元肥:3-5 うね立て:3-5 種まき:3-5 間引き:4-7 追肥:4-7 土寄せ:5-7 水やり:3-6 草取り:4-7 薬剤散布:4-7,9-10 収穫:11-2 貯蔵:11-2 片づけ:12-3 見回り`),
    ...growing('種まき',340,'間引き:30/25/65 追肥:35/30/95 土寄せ:35/30/95 収穫:150/0/340','種をまいた日')},
  kabu:    {name:'カブ', garden:true, spare:true, ...yearly(`土づくり:2-3,8-9 耕うん:3-4,8-9 元肥:3-4,9 うね立て:3-4,9 種まき:3-4,9-10 防虫ネット:3-4,9-10 間引き:4-5,9-10 追肥:4-5,10 土寄せ:4-5,10-11 水やり:3-4,9-10 草取り:4-5,9-11 薬剤散布:4-5,9-11 収穫:5-6,10-12 片づけ:6,11-1 見回り`),
    ...growing('種まき',120,'防虫ネット:0 間引き:12/10/30 土寄せ:22 収穫:50','種をまいた日')},
  ninniku: {name:'ニンニク', garden:true, spare:true, ...yearly(`土づくり:8-9 耕うん:9 元肥:9-10 うね立て:9-10 マルチ張り:9-10 種の準備:9-10 植え付け:9-10 芽かき:10-11,3 追肥:2-3 とう摘み:4-5 水やり:3-5 草取り:10-12,2-4 薬剤散布:11,2-4 収穫:5-6 乾燥:5-6 貯蔵:6-9 片づけ:6-7 見回り`),
    ...growing('植え付け',280,'芽かき:30 追肥:140/30/180 とう摘み:205 収穫:235','植え付けた日')},
  okra:    {name:'オクラ', garden:true, spare:true, picks:true, ...yearly(`土づくり:4 耕うん:4-5 元肥:4-5 うね立て:4-5 マルチ張り:4-5 種まき:5 間引き:5-6 支柱立て:6-7 敷きわら:7 追肥:7-9 下葉かき:7-10 水やり:5-9 草取り:5-8 薬剤散布:5-9 収穫:7-10 片づけ:10-11 見回り`),
    ...growing('種まき',190,'間引き:18 支柱立て:45 追肥:68/17/130 下葉かき:75/10/160 収穫:68','種をまいた日')},
  ichigo:  {name:'イチゴ', garden:true, spare:true, ...yearly(`土づくり:9 耕うん:9 元肥:9-10 うね立て:10 定植:10 追肥:11,2-3 防寒:12-2 下葉かき:3 マルチ張り:2-3 受粉:4 鳥よけ:4-5 摘果:4-5 水やり:10-11,3-5 草取り:11,2-4 薬剤散布:10-11,3-4 収穫:5-6 子株取り:6-8 育苗:6-10 片づけ:6-7 見回り`),
    ...growing('定植',320,'追肥:30/105/150 下葉かき:140 マルチ張り:142 受粉:175 鳥よけ:195 収穫:210','定植した日')},
  komatsuna:{name:'小松菜', garden:true, spare:true, ...yearly(`土づくり:2-3,8-9 耕うん:3-5,8-10 元肥:3-5,8-10 うね立て:3-5,8-10 種まき:3-11 防虫ネット:3-11 間引き:3-11 追肥:4-11 水やり:3-11 草取り:4-11 薬剤散布:4-11 収穫:4-12 片づけ:5-1 見回り`),
    ...growing('種まき',90,'防虫ネット:0 間引き:6/9/20 追肥:15 収穫:35','種をまいた日')},
  shungiku:{name:'春菊', garden:true, spare:true, picks:true, ...yearly(`土づくり:3,8 耕うん:3-4,8-9 元肥:3-4,8-9 うね立て:3-4,8-9 種まき:4,8-9 防虫ネット:4,8-9 間引き:4-5,9-10 追肥:5,9-11 防寒:10-12 水やり:4-5,8-10 草取り:4-5,9-11 薬剤散布:4-5,9-11 収穫:5-6,10-12 片づけ:6-7,12-1 見回り`),
    ...growing('種まき',140,'防虫ネット:0 間引き:8/12/25 追肥:25/15/90 収穫:42','種をまいた日')},
  nira:    {name:'ニラ', garden:true, spare:true, picks:true, ...yearly(`種まき:3-4 育苗:3-6 土づくり:5-6 耕うん:6 元肥:6 うね立て:6 定植:6-7 追肥:4-10 土寄せ:7-8 とう摘み:7-8 水やり:6-9 草取り:4-10 薬剤散布:4-10 収穫:4-10 株分け:2-3 片づけ:2-3 見回り`),
    ...growing('定植',480,'追肥:20/20/120 土寄せ:20/20/60 収穫:290','定植した日')},
  // tree＝庭や家庭菜園の木。植え替えないので植えた日は聞かず、キウイと同じように月で育つ。1年は剪定から数える。
  kuri:    {name:'栗', garden:true, spare:true, tree:true, ...yearly(`剪定:12-3 枝の片づけ:2-3,5 元肥:11-12,3 草刈り:3-8 追肥:6-7,9 水やり:7-8 薬剤散布:6-8 台風対策:8-9 収穫:9-10 選別:9-10 貯蔵:9-11 片づけ:10-12 見回り`),
    ...growing('剪定',330,'収穫:180/0/330')},
  kaki:    {name:'柿', garden:true, spare:true, tree:true, ...yearly(`剪定:12-2 枝の片づけ:12-3 元肥:12-2 草刈り:4,7-8 摘蕾:5 受粉:5 芽かき:5,7 追肥:6,10-11 摘果:7-8 夏の剪定:7-8 水やり:7-8 薬剤散布:12-9 鳥よけ:9-11 収穫:9-11 渋抜き:9-11 干し柿作り:11-12 貯蔵:10-12 片づけ:11-12 見回り`),
    ...growing('剪定',340,'摘果:150/0/240 収穫:220/0/340')},
  mikan:   {name:'ミカン', garden:true, spare:true, tree:true, ...yearly(`剪定:3 枝の片づけ:1-3 元肥:2-3 鉢の植え替え:3-4 草刈り:3-9 芽かき:4-5 摘蕾:5 追肥:5-6,11 摘果:7-9 水やり:7-9 薬剤散布:12-1,3-11 収穫:11-12 貯蔵:12-1 防寒:12-3 見回り`),
    ...growing('剪定',310,'摘果:110/0/180 収穫:220/0/310')},
  yuzu:    {name:'柚子', garden:true, spare:true, tree:true, ...yearly(`剪定:2-4 枝の片づけ:2-3,5-6 元肥:3 鉢の植え替え:3-4 草刈り:3-7 追肥:6,11 摘果:7-8 夏の剪定:8 水やり:7-8 薬剤散布:4-9,12 収穫:9-12 貯蔵:11-1 防寒:1-2 見回り`),
    ...growing('剪定',310,'摘果:110/0/180 収穫:200/0/310')},
  lemon:   {name:'レモン', garden:true, spare:true, tree:true, ...yearly(`剪定:2-4 枝の片づけ:2-4 元肥:2-3 鉢の植え替え:3-4 追肥:3,6,9-10 芽かき:4,6-10 受粉:5-6 摘蕾:6-7,9-10 草刈り:5-9 摘果:7-9 水やり:1-12 薬剤散布:4-11 収穫:10-1 貯蔵:11-2 防寒:11-3 見回り`),
    ...growing('剪定',310,'摘果:110/0/180 収穫:200/0/310')},
  avocado: {name:'アボカド', garden:true, spare:true, tree:true, ...yearly(`剪定:3-5 枝の片づけ:3-5 元肥:3 追肥:4-10 草刈り:3-10 受粉:4-5 鉢の植え替え:5-6 摘果:5-6 水やり:7-9 薬剤散布 収穫:10-12 追熟:10-1 貯蔵:10-1 防寒:11-3 見回り`),
    ...growing('剪定',340,'収穫:220/0/340')},
  gekkeiju:{name:'月桂樹', garden:true, spare:true, tree:true, ...yearly(`元肥:2-3 剪定:3-4,9-10 枝の片づけ:3-4,9-10 鉢の植え替え:5 芽かき:6 夏の剪定:6-7 草刈り:5-9 追肥:8 水やり:7-8 薬剤散布 収穫:10 乾燥:10-11 貯蔵:10-12 防寒:12-2 見回り`),
    ...growing('剪定',330,'収穫:60/0/330')}
};
// 前の版では「防除」と呼んでいた。前の記録も、読み込むときに同じ名前へそろえる。
const currentWork = w => w==='防除'?'薬剤散布':w;
// 薬剤散布・追肥などのときだけ、使った物の欄を出す。
const supplyWorks = {薬剤散布:'使った薬',除草剤:'使った薬',種もみ準備:'使った薬',追肥:'使った肥料',穂肥:'使った肥料',元肥:'使った肥料',施肥:'使った肥料',土づくり:'使った資材'};
// 稲刈りは「収穫」として数量を書けるようにし、集計でも収穫量に入れる。
// とったあとの作業。どの畑の物かは混ざって分からないので、畑を聞かずに作物ごとに書く。
const postWorks = new Set(['皮むき','洗い','選別','箱詰め','袋詰め','貯蔵','追熟','乾燥','もみすり','渋抜き','干し柿作り','出荷']);
const workField = (work,field) => postWorks.has(work)?'':field;
const totalKind = work => work==='稲刈り'?'収穫':['収穫','出荷'].includes(work)?work:'';
const units = ['kg','俵','箱','袋','個','本','束','ケース','コンテナ'];
const pictures = {negi:'assets/negi.svg',kiwi:'assets/kiwi.svg',carrot:'assets/carrot.svg',onion:'assets/onion.svg',rice:'assets/rice.svg',
  hakusai:'assets/hakusai.svg',daikon:'assets/daikon.svg',potato:'assets/potato.svg',cabbage:'assets/cabbage.svg',lettuce:'assets/lettuce.svg',
  spinach:'assets/spinach.svg',broccoli:'assets/broccoli.svg',tomato:'assets/tomato.svg',nasu:'assets/nasu.svg',cucumber:'assets/cucumber.svg',
  piman:'assets/piman.svg',satoimo:'assets/satoimo.svg',garden:'assets/garden.svg',
  corn:'assets/corn.svg',edamame:'assets/edamame.svg',soramame:'assets/soramame.svg',peanut:'assets/peanut.svg',ingen:'assets/ingen.svg',
  endo:'assets/endo.svg',kabocha:'assets/kabocha.svg',suika:'assets/suika.svg',zucchini:'assets/zucchini.svg',goya:'assets/goya.svg',
  kansho:'assets/kansho.svg',shoga:'assets/shoga.svg',gobo:'assets/gobo.svg',kabu:'assets/kabu.svg',ninniku:'assets/ninniku.svg',
  okra:'assets/okra.svg',ichigo:'assets/ichigo.svg',komatsuna:'assets/komatsuna.svg',shungiku:'assets/shungiku.svg',nira:'assets/nira.svg',
  kuri:'assets/kuri.svg',kaki:'assets/kaki.svg',lemon:'assets/lemon.svg',avocado:'assets/avocado.svg',gekkeiju:'assets/gekkeiju.svg',mikan:'assets/mikan.svg',yuzu:'assets/yuzu.svg'};
const pages = {home:['ホーム','home'], journal:['作業日誌','book'], timer:['タイマー','timer'], calendar:['カレンダー','calendar'], totals:['収穫・出荷','chart'], machines:['農機具','wrench'], gears:['道具を管理する','wrench']};
// 農機具と道具は、下の並びには出さず、ホームから開く。
const navPages = Object.entries(pages).filter(([k])=>!['machines','gears'].includes(k));
const icons = {
  timer:'<circle cx="12" cy="14" r="8.25"/><path d="M10 2h4m-2 0v3m0 9 3-4m3-2 2-2"/>',
  box:'<path d="M3 7l9-5 9 5v10l-9 5-9-5zm0 0 9 5 9-5m-9 5v10m-4-18 9 5"/>',
  play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  stop:'<rect x="5" y="5" height="14" width="14" rx="1" fill="currentColor"/>',
  home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3 10h18M8 14h.1M12 14h.1M16 14h.1M8 17.5h.1M12 17.5h.1"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  chart:'<rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="4" width="4" height="17" rx="1"/><rect x="17" y="8" width="4" height="13" rx="1"/>',
  gear:'<path d="m10 2-.7 2.3-2 1.1L5 5 3 8.5l1.6 1.8v3.4L3 15.5 5 19l2.3-.4 2 1.1L10 22h4l.7-2.3 2-1.1 2.3.4 2-3.5-1.6-1.8v-3.4L21 8.5 19 5l-2.3.4-2-1.1L14 2z"/><circle cx="12" cy="12" r="3.5"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>', text:'<path d="M3 19 8.5 5 14 19M5 14.5h7M15 19l3-8 3 8m-5-2.5h4"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
  walk:'<circle cx="13.2" cy="4" r="2"/><path d="m9 21.5 2.6-6.2L9.4 12l1.1-4.6 2.8.2 2 3.2 3 1.2M7.3 12.2l.9-3.4 2.3-1.4m1.1 7.9 2.9 2.4.8 3.8"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  list:'<rect x="4" y="4.5" width="16" height="17.5" rx="2.8"/><rect x="8" y="2" width="8" height="5" rx="1.5" fill="var(--paper)"/><path d="m8.4 14 2.6 2.5 4.8-5"/>',
  check:'<path d="m4.5 12.5 5 5L20 6.5" stroke-width="2.6"/>',
  history:'<path d="M3 12a9 9 0 1 0 2-5.6L3 9m0-5v5h5M12 7v5l3 2"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  upload:'<path d="M12 16V3M7 8l5-5 5 5M4 15v5h16v-5"/>',
  back:'<path d="m9 14-5-5 5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  sprout:'<path d="M12 21v-6C6 15 3 13 2 7c6 0 10 2 10 8m0-3c0-6 3-9 10-9-1 6-4 9-10 9ZM5 21h14"/>',
  trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  pen:'<path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  camera:'<path d="M4 7h3.5L9 4.5h6L16.5 7H20a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 4 7Z"/><circle cx="12" cy="13" r="4"/>',
  picture:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.8"/><path d="m3.5 18 5.5-5 3.5 3 3.5-4 5 5"/>',
  wrench:'<path d="M20.5 6.5 17 10l-3-3 3.5-3.5a5.5 5.5 0 0 0-7.2 7L3.5 17.3a2.25 2.25 0 0 0 3.2 3.2l6.8-6.8a5.5 5.5 0 0 0 7-7.2Z"/>',
  tree:'<path d="M12 22v-9m0 4 3.5-3M12 15l-3-2.6"/><path d="M7.5 16a5 5 0 0 1-1.4-9.6 6 6 0 0 1 11.8 0A5 5 0 0 1 16.5 16"/>',
  gauge:'<path d="M4.5 18.5a9.5 9.5 0 1 1 15 0M12 14l4-5"/><circle cx="12" cy="14.5" r="1.6"/>',
  snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 3.5 12 6l2.5-2.5m-5 17L12 18l2.5 2.5M3 10.5l3.4-1L5.5 6m13 12-.9-3.5 3.4-1m-18 0 3.4 1-.9 3.5m13-12-.9 3.5 3.4 1"/>',
  send:'<path d="m21 3-9.5 9.5M21 3l-6 18-3.5-8.5L3 9Z"/>',
  drop:'<path d="M12 3s7 7.6 7 12a7 7 0 0 1-14 0c0-4.4 7-12 7-12Z" fill="currentColor"/>',
  grass:'<path d="M12 20V8m0 12c0-6-2-9-6-11m6 11c0-6 2-9 6-11M3 20.5h18"/>'
};
const $ = s => document.querySelector(s);
const main = $('#main'), header = $('#header'), dialog = $('#sheet'), toast = $('#toast');
const esc = val => String(val ?? '').replace(/[<>&"']/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[s]));
const icon = (id,size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
const pic = k => `<img class="crop-img" src="${pictures[k]||'assets/sprout.svg'}" alt="">`;
const tone = k => isGarden(k)?'garden':pictures[k]?k:'extra';
const badge = k => `<span class="badge ${tone(k)}">${cropLabel(k)}</span>`;
const pad = n => String(n).padStart(2,'0');
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const asDate = s => new Date(s+'T12:00:00');
const today = () => dateKey(new Date());
function addDays(s, n) {
  const d = asDate(s);
  d.setDate(d.getDate()+n);
  return dateKey(d);
}
function changeMonth(s,n) {
  const d = asDate(s);
  d.setDate(1);
  d.setMonth(d.getMonth()+n);
  return dateKey(d);
}
const week = '日月火水木金土';
const dayName = s => week[asDate(s).getDay()];
const shortDate = s => `${+s.slice(5,7)}/${+s.slice(8)}`;
const md = s => `${+s.slice(5,7)}月${+s.slice(8)}日`;
const monthName = s => `${s.slice(0,4)}年${+s.slice(5,7)}月`;
const relative = s => s===today()?'今日':s===addDays(today(),-1)?'昨日':(s.slice(0,4)===today().slice(0,4)?'':s.slice(0,4)+'/')+shortDate(s);
const fmt = n => Number(n).toLocaleString('ja-JP',{maximumFractionDigits:3});
const identifier = () => Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const storageKey = 'hatake.biyori.v1.';
const emptyFilters = () => ({crop:'',field:'',text:'',month:''});
let page = 'home', selected = today(), period = today(), annual = false, filter = emptyFilters(), currentDay = today();
let mode = 'demo', entries = [], snapshot = null, storageOk = true, toastTimer;
const isDemo = () => mode === 'demo';
const byDate = (a,b) => b.date.localeCompare(a.date) || b.updated-a.updated;
const logs = () => entries.filter(r=>r.done).sort(byDate);
// 終えた順。記録をあとから直しても変わらないので、「前回」を探すときはこちらを使う。時刻の無い前の記録は、その日の先に終えた物とみなす。
const byEnd = (a,b) => b.date.localeCompare(a.date) || (b.ended||b.packing?.made||0)-(a.ended||a.packing?.made||0) || workedAt(b)-workedAt(a);
const worked = () => logs().sort(byEnd);
// 畑のメモや、選んだ生育と比べるときの、作業を終えた時刻。分からなければ、遅くとも終えていた時刻（goods.js の checkEnded）。
const workedAt = r => Math.min(r.ended||r.by||Infinity,r.updated);
const fields = (crop='') => [...new Set(entries.filter(r=>inCrop(r.crop,crop)&&r.field).sort(byDate).map(r=>r.field))];
const plain = s => s.normalize('NFKC').trim().toLowerCase();
const supplyText = s => [s.name,s.rate,s.amount].filter(Boolean).join('　');
function checkSupply(s) {
  if(!s||!['name','rate','amount'].every(k=>typeof s[k]==='string'&&s[k].length<=40)||!s.name.trim())throw Error();
  return {name:s.name,rate:s.rate,amount:s.amount,...(s.use?{use:checkUse(s.use)}:{})};
}
// 入力欄に書いた薬や肥料。倍率は数字だけでも受け取る。
function readSupply(name,rate,amount) {
  const half=s=>s.normalize('NFKC').trim(), s={name:name.trim(),rate:half(rate),amount:half(amount)};
  if(/^[\d,]+$/.test(s.rate))s.rate+='倍';
  return s;
}
// 数量は半角・全角の数字で受け取る。空は空のまま、数字でなければ null。
const readQty = raw => {const s=raw.normalize('NFKC').trim();return !s||/^\d{1,8}(\.\d{1,3})?$/.test(s)&&Number(s)>0?s:null};
const qtyHelp = '数量は0より大きい数を小数点以下3桁までで入力してください。';
// 同じ作物に、同じ薬や肥料を使った記録。
const usedBefore = (crop,work,name,id) => name.trim()?worked().filter(x=>x.id!==id&&x.supply&&x.crop===crop&&x.work===work&&plain(x.supply.name)===plain(name)):[];
function usedText(crop,work,name,date,id) {
  const used=date?usedBefore(crop,work,name,id).filter(x=>x.date<=date&&x.date>addDays(date,-365)):[];
  return used.length?`${crops[crop].name}には、この1年で${used.length}回使った記録があります（前回 ${relative(used[0].date)}）。`:'';
}
const amount = r => r.qty ? `${fmt(r.qty)} ${r.unit}` : '';

// Keep board preferences separate from logs so changing the season never rewrites a record.
let board, boardSnapshot, crops, cropKeys, activeCrops;
const boardKey = () => storageKey+'board.'+mode;
const cropId = name => 'extra-'+Array.from(name,c=>c.codePointAt(0).toString(16)).join('-');
// 「米」や「大根」を自分で足していた場合は、あとから入った標準の作物にまとめる。
const renamedCrops = Object.fromEntries(Object.entries({米:'rice',白菜:'hakusai',ハクサイ:'hakusai',はくさい:'hakusai',大根:'daikon',ダイコン:'daikon',だいこん:'daikon',
  ジャガイモ:'potato',じゃがいも:'potato',馬鈴薯:'potato',キャベツ:'cabbage',きゃべつ:'cabbage',レタス:'lettuce',れたす:'lettuce',ホウレンソウ:'spinach',ほうれんそう:'spinach',
  ほうれん草:'spinach',ホウレン草:'spinach',ブロッコリー:'broccoli',ぶろっこりー:'broccoli',ブロッコリ:'broccoli',トマト:'tomato',とまと:'tomato',ナス:'nasu',なす:'nasu',茄子:'nasu',
  キュウリ:'cucumber',きゅうり:'cucumber',胡瓜:'cucumber',ピーマン:'piman',ぴーまん:'piman',サトイモ:'satoimo',さといも:'satoimo',里芋:'satoimo',里いも:'satoimo',
  トウモロコシ:'corn',とうもろこし:'corn',玉蜀黍:'corn',スイートコーン:'corn',コーン:'corn',枝豆:'edamame',エダマメ:'edamame',えだまめ:'edamame',ソラマメ:'soramame',そらまめ:'soramame',そら豆:'soramame',ソラ豆:'soramame',空豆:'soramame',落花生:'peanut',ラッカセイ:'peanut',らっかせい:'peanut',ピーナッツ:'peanut',
  インゲン:'ingen',いんげん:'ingen',サヤインゲン:'ingen',さやいんげん:'ingen',インゲン豆:'ingen',いんげん豆:'ingen',サヤエンドウ:'endo',さやえんどう:'endo',エンドウ:'endo',えんどう:'endo',絹さや:'endo',キヌサヤ:'endo',スナップエンドウ:'endo',スナップえんどう:'endo',カボチャ:'kabocha',かぼちゃ:'kabocha',南瓜:'kabocha',スイカ:'suika',すいか:'suika',西瓜:'suika',
  ズッキーニ:'zucchini',ずっきーに:'zucchini',ゴーヤ:'goya',ゴーヤー:'goya',ごーや:'goya',ニガウリ:'goya',にがうり:'goya',サツマイモ:'kansho',さつまいも:'kansho',さつま芋:'kansho',薩摩芋:'kansho',甘藷:'kansho',ショウガ:'shoga',しょうが:'shoga',生姜:'shoga',
  ゴボウ:'gobo',ごぼう:'gobo',牛蒡:'gobo',カブ:'kabu',かぶ:'kabu',小カブ:'kabu',小かぶ:'kabu',蕪:'kabu',ニンニク:'ninniku',にんにく:'ninniku',オクラ:'okra',おくら:'okra',
  イチゴ:'ichigo',いちご:'ichigo',苺:'ichigo',小松菜:'komatsuna',コマツナ:'komatsuna',こまつな:'komatsuna',春菊:'shungiku',シュンギク:'shungiku',しゅんぎく:'shungiku',ニラ:'nira',にら:'nira',栗:'kuri',クリ:'kuri',くり:'kuri',栗の木:'kuri',柿:'kaki',カキ:'kaki',かき:'kaki',柿の木:'kaki',レモン:'lemon',れもん:'lemon',檸檬:'lemon',アボカド:'avocado',アボガド:'avocado',あぼかど:'avocado',
  月桂樹:'gekkeiju',ゲッケイジュ:'gekkeiju',げっけいじゅ:'gekkeiju',ローリエ:'gekkeiju',ローレル:'gekkeiju',ミカン:'mikan',みかん:'mikan',蜜柑:'mikan',温州ミカン:'mikan',温州みかん:'mikan',柚子:'yuzu',ユズ:'yuzu',ゆず:'yuzu'}).map(([name,k])=>[cropId(name),k]));
const currentCrop = k => Object.hasOwn(renamedCrops,k)?renamedCrops[k]:k;
const cropLabel = k => esc(crops[k].name);
// 作物を足すときの、家庭菜園の分け方。
const vegKinds = [['実がなる野菜','tomato nasu cucumber piman okra corn kabocha suika zucchini goya ichigo'],['葉の野菜','hakusai cabbage lettuce spinach broccoli komatsuna shungiku nira'],
  ['根・いも','daikon potato satoimo kansho shoga gobo kabu ninniku'],['豆','edamame ingen endo soramame peanut'],['果樹・庭の木',treeCrops.join(' ')]].map(([name,list])=>[name,list.split(' ')]);
const extraTasks = ['土づくり','耕うん','元肥','種まき','定植','水やり','追肥','草取り','薬剤散布','収穫','選別','箱詰め','出荷','片づけ','見回り'];
const gardenTasks = ['土づくり','耕うん','元肥','種まき','植え付け','間引き','水やり','追肥','草取り','薬剤散布','収穫','片づけ','見回り'];
// 'garden' は家庭菜園の野菜ぜんぶを指す。日誌の絞り込みとホームのカードで使う。
const isGarden = k => k==='garden'||!!crops[k]?.garden;
const inCrop = (k,wanted) => !wanted||k===wanted||(wanted==='garden'&&isGarden(k));
const knownFilter = k => k==='garden'||cropKeys.includes(k);
// 家庭菜園の野菜は1つにまとめ、出荷する作物のボタンを探しやすく保つ。野菜が1つだけのとき、野菜しか無いときは分けない。
function cropGroups(list) {
  const main=list.filter(k=>!isGarden(k)), garden=list.filter(isGarden);
  return main.length&&garden.length>1?{main,garden}:{main:list,garden:[]};
}
// 箱詰めは出荷する作物の仕事なので、家庭菜園の野菜は出さない。
const packCrops = () => {const main=activeCrops.filter(k=>!isGarden(k));return main.length?main:activeCrops};
const lastGarden = () => logs().find(r=>isGarden(r.crop)&&activeCrops.includes(r.crop))?.crop||activeCrops.find(isGarden);
const defaultBoard = () => ({extra:[],active:Object.keys(standardCrops).filter(k=>!standardCrops[k].spare)});
// 自分の畑で、いま作っている作物をまだ決めていないとき＝地図の畑に入れてある作物と、記録や予定のある作物から始める。
const startBoard = () => ({extra:[],active:cropKeys.filter(k=>places.some(p=>placeFixed(p)===k)||entries.some(r=>r.crop===k))});
function buildBoard(value) {
  if(!value||!Array.isArray(value.extra)||!Array.isArray(value.active)||!Array.isArray(value.garden??[])) throw Error();
  const catalog={...standardCrops};
  const names=new Set(Object.values(catalog).map(c=>c.name));
  const extra=value.extra.filter(name=>typeof name!=='string'||!Object.hasOwn(renamedCrops,cropId(name)));
  const garden=extra.filter(name=>value.garden?.includes(name));
  const wanted=new Set(value.active.map(currentCrop));
  for(const name of extra) {
    if(typeof name!=='string'||!name||name.trim()!==name||name.length>16||names.has(name))throw Error();
    names.add(name);
    catalog[cropId(name)]=garden.includes(name)?{name,garden:true,tasks:gardenTasks}:{name,tasks:extraTasks};
  }
  const keys=Object.keys(catalog).sort((a,b)=>!!catalog[a].garden-!!catalog[b].garden);
  const active=keys.filter(k=>wanted.has(k));
  if(active.length!==wanted.size)throw Error();
  return {catalog,keys,settings:{extra,...(garden.length?{garden}:{}),active}};
}
function applyBoard(config) {
  board=config.settings;
  crops=config.catalog;
  cropKeys=config.keys;
  activeCrops=board.active;
  if(filter.crop&&!knownFilter(filter.crop))filter=emptyFilters();
}
const cropColumns = n => [5,6,9].includes(n)?3:Math.min(4,n);
function cropChoices(current,name,list=activeCrops) {
  // Existing records and unfinished timers must stay attached to their original crop.
  const {main,garden}=cropGroups(list.includes(current)?list:[current,...list]), open=garden.includes(current);
  const choice=k=>`<label><input type="radio" name="${name}" value="${k}" ${k===current?'checked':''}><span>${pic(k)}${cropLabel(k)}</span></label>`;
  // 予定と記録の画面では、ここから作り始めた作物を足せる。
  const more=name==='quick-crop'?`<button type="button" class="garden-tile crop-add" data-crop-add>${icon('plus',20)}<b>作物を<wbr>足す</b></button>`:'';
  const tiles=main.length+(garden.length?1:0)+(more?1:0);
  return `<div class="crop-choice" style="--columns:${!more?cropColumns(tiles):tiles===4?2:Math.min(3,tiles)}">${main.map(choice).join('')}${garden.length?
    `<button type="button" class="garden-tile" data-garden aria-expanded="${open}" aria-controls="garden-choice">${pic('garden')}家庭菜園</button>${more}</div>
    <div class="garden-choice" id="garden-choice" role="group" aria-label="家庭菜園の野菜" ${open?'':'hidden'}>${garden.map(choice).join('')}`:more}</div>`;
}
function needCrops(){
  return `<section class="panel no-crops">${empty('作っている作物がまだありません','入れた作物が、予定や記録に並びます。')}
    <button class="primary" data-action="manage-crops">${icon('plus',19)}作っている作物を入れる</button>
    <button class="outline" data-page="journal">${icon('book',19)}過去の日誌を見る</button></section>`;
}

function samples() {
  const t = today();
  return validated(storeHarvest([
    [0,'negi','土寄せ','北の畑',false,'2列目から再開する'],
    [0,'kiwi','剪定','果樹園',false,'入口側の棚から'],
    [0,'carrot','収穫','東の畑',false,''],
    [0,'onion','追肥','南の畑',true,'奥の畝まで完了'],
    [0,'rice','草刈り','田んぼ',false,'あぜの東側から'],
    [-1,'negi','収穫','北の畑',true,'太いものから収穫','35','kg'],
    [-1,'kiwi','出荷','',true,'直売所へ','8','箱'],
    [-2,'carrot','収穫','東の畑',true,'','48','kg'],
    [-3,'onion','薬剤散布','南の畑',true,'','','kg',{name:'薬剤A（見本）',rate:'1000倍',amount:'100L'}],
    [-4,'kiwi','収穫','果樹園',true,'','20','コンテナ'],
    [-5,'negi','追肥','北の畑',true,'','','kg',{name:'肥料A（見本）',rate:'',amount:'20kg'}],
    [-6,'rice','田起こし','田んぼ',true,''],
    [1,'carrot','出荷','',false,'出荷伝票を用意'],
    [2,'negi','収穫','北の畑',false,''],
    [4,'onion','見回り','南の畑',false,'']
  ].map(([offset,crop,work,field,done,note,qty='',unit='kg',supply],i) =>
    ({id:identifier(),date:addDays(t,offset),crop,work,field,done,note,qty,unit,updated:Date.now()-i,...(supply?{supply}:{})}))));
}
// 一度も触っていない見本は、開いた日の日付で作り直す。触った見本はそのまま残す。
function agedSamples(rows) {
  const times=rows.map(r=>r.updated), newest=Math.max(...times);
  // 前の版の見本は15件か16件。
  return [15,16].includes(rows.length)&&newest-Math.min(...times)<1000&&dateKey(new Date(newest))!==today();
}
function validated(rows,keys=cropKeys) {
  const ids = new Set();
  if (!Array.isArray(rows)) throw Error();
  return rows.map(r=>{
    if (r?.crop) r={...r,crop:currentCrop(r.crop),work:currentWork(r.work)};
    if (!r || !/^[\w-]{1,80}$/.test(r.id) || typeof r.id!=='string' || ids.has(r.id) ||
      !keys.includes(r.crop) || typeof r.work!=='string' || !r.work.trim() || r.work.length>40 ||
      typeof r.field!=='string'||r.field.length>40 || typeof r.note!=='string'||r.note.length>1500 ||
      typeof r.done!=='boolean'||!Number.isSafeInteger(r.updated)||!units.includes(r.unit)||
      typeof r.qty!=='string' || (r.qty && (!/^\d{1,8}(\.\d{1,3})?$/.test(r.qty)||Number(r.qty)<=0||!totalKind(r.work))) ||
      typeof r.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||dateKey(asDate(r.date))!==r.date||r.date<'1900-01-01'||r.date>'2100-12-31') throw Error();
    ids.add(r.id);
    const {id,crop,work,field,note,date,done,qty,unit,updated}=r;
    if(r.packing && (work!=='箱詰め'||qty||!done))throw Error();
    if(r.supply && !Object.hasOwn(supplyWorks,work))throw Error();
    return {id,crop,work,field,note,date,done,qty,unit,updated,...(r.packing?{packing:checkPacking(r.packing)}:{}),
      ...(r.supply?{supply:checkSupply(r.supply)}:{}),...checkEnded(r),...(r.stock?{stock:checkStock(r.stock,work)}:{}),...(Number.isSafeInteger(r.stored)&&crop===fridgeCrop&&work==='収穫'?{stored:r.stored}:{}),...(typeof r.set==='string'&&/^[\w-]{1,80}$/.test(r.set)?{set:r.set}:{}),...checkTime(r),...(typeof r.rough==='string'&&/^[\w-]{1,80}$/.test(r.rough)?{rough:r.rough}:{}),...checkPhotos(r.photos??[])};
  });
}
function loadData() {
  storageOk = true;
  applyBoard(buildBoard(defaultBoard()));
  try {
    mode = localStorage.getItem(storageKey+'mode')==='own' ? 'own' : 'demo';
    boardSnapshot=localStorage.getItem(boardKey());
    if(boardSnapshot!==null)applyBoard(buildBoard(JSON.parse(boardSnapshot)));
    snapshot = localStorage.getItem(storageKey+mode);
    entries = snapshot!==null ? validated(JSON.parse(snapshot)) : isDemo()?samples():[];
    if (isDemo()&&snapshot!==null&&agedSamples(entries)) {entries=samples();snapshot=null}
    if (snapshot===null) {
      snapshot = JSON.stringify(entries);
      localStorage.setItem(storageKey+mode,snapshot);
    }
  } catch {
    storageOk = false;
    entries = [];
  }
  loadPlaces();
  if(!isDemo()&&boardSnapshot===null&&!placesBroken)applyBoard(buildBoard(startBoard()));
  loadMachines();
  loadSigns();
  loadOrchards();
  loadEvents();
  loadGears();
  loadGoods();
  loadLoans();
  readTimer();
}
function staleData(){
  return localStorage.getItem(placesKey())!==placesSnapshot||localStorage.getItem(machineKey())!==machineSnapshot||localStorage.getItem(signKey())!==signSnapshot||localStorage.getItem(orchardKey())!==orchardSnapshot||localStorage.getItem(eventKey())!==eventSnapshot||localStorage.getItem(gearKey())!==gearSnapshot||localStorage.getItem(goodsKey())!==goodsSnapshot||localStorage.getItem(loanKey())!==loanSnapshot||localStorage.getItem(storageKey+mode)!==snapshot||localStorage.getItem(boardKey())!==boardSnapshot||
    (localStorage.getItem(storageKey+'mode')||'demo')!==mode;
}
function save(rows,config=null) {
  if (!storageOk) {notice('保存できません。ブラウザの保存設定をご確認ください。'); return false}
  try {
    if (staleData()) {
      dialog.close(); loadData(); render(); notice('別の画面の変更を読み込みました。もう一度お試しください。'); return false;
    }
    // 控えから戻すときなど（config あり）は、書いてあるとおりに入れる。
    if(rows!==entries&&!config)rows=stampEnd(settled(storeHarvest(rows)));
    const next=rows===entries?snapshot:JSON.stringify(validated(rows,config?.keys||cropKeys));
    // 作物の並びをまだ保存していなければ、はじめて何か書いたときに一緒に残す。
    const nextBoard=config||boardSnapshot===null?JSON.stringify((config||{settings:board}).settings):boardSnapshot;
    if(nextBoard!==boardSnapshot)localStorage.setItem(boardKey(),nextBoard);
    try {
      if(next!==snapshot)localStorage.setItem(storageKey+mode,next);
    } catch (error) {
      if(nextBoard!==boardSnapshot){
        if(boardSnapshot===null)localStorage.removeItem(boardKey());
        else localStorage.setItem(boardKey(),boardSnapshot);
      }
      throw error;
    }
    boardSnapshot=nextBoard;
    if(config)applyBoard(config);
    snapshot = next;
    entries = rows;
    if(!config)keepBackup();
    return true;
  } catch {
    notice('保存できません。入力内容とブラウザの空き容量をご確認ください。');
    return false;
  }
}
function notice(message,label='',action=null) {
  clearTimeout(toastTimer);
  if (dialog.open&&!action) {
    const node = $('#dialog-error');
    if(node) {node.textContent=message; node.hidden=false; node.scrollIntoView({block:'nearest'});return}
  }
  const over=walker.open?walker:document.body;
  if(toast.parentNode!==over)over.append(toast);
  toast.textContent=message;
  if(action){
    const button=document.createElement('button');
    button.type='button';button.textContent=label;
    button.onclick=()=>{toast.hidden=true;action()};
    toast.append(button);
  }
  toast.hidden=false;
  toastTimer=setTimeout(()=>toast.hidden=true,action?10000:3300);
}
function renderHeader() {
  header.innerHTML=`<div class="shell bar">
    <button type="button" data-page="home" class="logo" aria-label="農作業日誌 ホーム"><img width="44" height="44" src="assets/mark.svg" alt="">農作業日誌</button>
    <nav aria-label="メイン">${navPages.map(([k,[label,img]])=>
      `<button type="button" data-page="${k}" ${page===k?'aria-current="page"':''}>${icon(img,21)}${label}</button>`).join('')}</nav>
    <div class="tools">
      ${isDemo()?`<button class="demo" data-action="mode">お試し中 ${icon('down',15)}</button>`:''}
      <button class="icon-btn" aria-label="設定とデータ管理" data-action="settings">${icon('gear',23)}</button>
      <button class="primary" data-action="add">${icon('plus',22)}<span>作業を記録</span></button>
    </div>
  </div>`;
}
function remember() {
  const now=history.state;
  if((now?.page||'home')===page&&(now?.crop||'')===filter.crop)return;
  try{history.pushState({page,crop:filter.crop},'')}catch{}
}
window.addEventListener('popstate',e=>{
  const next=e.state?.page||(location.hash==='#timer'?'timer':'home');
  if(viewer.open)viewer.close();
  if(walker.open)walker.close();
  if(dialog.open)dialog.close();
  timerEdit=null;
  page=Object.hasOwn(pages,next)?next:'home';
  filter=emptyFilters();
  if(knownFilter(e.state?.crop))filter.crop=e.state.crop;
  selected=today();
  render();
  window.scrollTo(0,0);
});
function navigate(next,key='') {
  if(dialog.open)dialog.close();
  if(walker.open)walker.close();
  timerEdit=null;
  mapView=null;
  if(location.hash==='#timer'&&next!=='timer'&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search);
  page=next;
  filter=emptyFilters();
  filter.crop=key;
  selected=today();
  season.on=false;season.kind='';
  if(page==='totals') period=today();
  remember();
  render();
  window.scrollTo(0,0);
}
function render() {
  if(page!=='gears'&&page!=='machines')toolOpen.clear();
  renderHeader();
  main.innerHTML=({home:homeScreen,journal:journalScreen,calendar:calendarScreen,totals:totalsScreen,timer:timerScreen,machines:machineScreen,gears:gearScreen})[page]();
  fillPhotos(main);
  watchMap();
  tickTimer();
  if(page==='timer'&&!timerError&&(timerEdit||timerDraft))drawPack(timerEdit||timerDraft);
  if(!storageOk) main.insertAdjacentHTML('afterbegin','<div class="warning">データを読み書きできません。ブラウザの保存設定をご確認ください。既存の記録は上書きしません。</div>');
}
// ---- 予定・今日やること・記録の数をそろえる
// 終わっていない予定は、その日を過ぎたら今日の分に数える。ホーム・地図・カレンダーで同じ数になる。
const dueDay=r=>!r.done&&r.date<today()&&!stale(r)?today():r.date;
// 連日の予定のやり残し。後の日（今日まで）に同じ作業の予定か記録があれば、そちらにまとめて二重に数えない。
let staleNotes={};
function stale(r) {
  const t=today();
  if(r.done||r.date>=t)return false;
  // 1年の予定で入れた作業は、30日たってもしなければ、今日の分から外す（やらない作業がたまらないように）。
  if(r.rough&&daysFrom(r.date,t)>30)return true;
  if(staleNotes.rows!==entries||staleNotes.day!==t)staleNotes={rows:entries,day:t,ids:new Map()};
  if(!staleNotes.ids.has(r.id))staleNotes.ids.set(r.id,entries.some(x=>x.date>r.date&&x.date<=t&&sameWork(r,x)));
  return staleNotes.ids.get(r.id);
}
const homeTasks=date=>entries.filter(r=>activeCrops.includes(r.crop)&&dueDay(r)===date);
// 同じ作業の予定。記録したらその予定を終わりにして、二重に残さない。
const sameWork=(r,x)=>r.id!==x.id&&r.crop===x.crop&&r.work===x.work&&(!r.field||!x.field||plain(r.field)===plain(x.field));
const samePlan=(r,x)=>!r.done&&sameWork(r,x);
const planFor=x=>x.done?entries.filter(r=>samePlan(r,x)&&r.date<=x.date&&(r.date===x.date||!stale(r))).sort((a,b)=>!!b.field-!!a.field||b.date.localeCompare(a.date))[0]||roughFor(x):undefined;
// 1年の予定で入れた「だいたいの日」の作業は、10日前までなら、早めにしたものとして終わりにする。
const roughFor=x=>entries.filter(r=>r.rough&&samePlan(r,x)&&r.date>x.date&&daysFrom(x.date,r.date)<=10).sort((a,b)=>a.date.localeCompare(b.date))[0];
// 予定を終わりにした記録。メモと畑は、書いていなければ予定の物を残す。
const closing=(plan,x)=>plan?{...x,id:plan.id,field:x.field||plan.field,note:x.note||plan.note,...(plan.set&&!x.set?{set:plan.set}:{})}:x;
// 変える前の行（無かった物は null）を覚えておき、まとめて元に戻す。
const putBack=undo=>save([...entries.flatMap(r=>undo.has(r.id)?undo.get(r.id)||[]:r),...[...undo.values()].filter(r=>r&&!entries.some(x=>x.id===r.id))]);
// 過ぎた日のページで終わりにしたら、その日にやったことにする。ほかは今日。
const doneDay=r=>page==='calendar'&&selected===r.date&&r.date<today()?r.date:today();

// ---- 一緒にした作業（選別と箱詰めなど）。記録は作業ごとに分けたまま、同じ set を付けて、1行・1件として見せる。
// 片方だけ終わったら別の行になり、両方終わったらまた1行に戻る。箱詰めタイマーと冷蔵庫の記録は、中身があるので1行のまま。
const bundleKey=r=>r.set&&!r.packing&&!r.stock?[r.set,r.crop,r.done,dueDay(r)].join():r.id;
const workOrder=r=>{const i=crops[r.crop].tasks.indexOf(r.work);return i<0?99:i};
function bundles(rows) {
  const map=new Map();
  for(const r of rows){
    const k=bundleKey(r);
    if(map.has(k))map.get(k).push(r);else map.set(k,[r]);
  }
  return [...map.values()].map(list=>list.length>1?list.sort((a,b)=>workOrder(a)-workOrder(b)):list);
}
const mates=row=>row.set?bundles(entries.filter(r=>r.set===row.set&&bundleKey(r)===bundleKey(row)))[0]||[row]:[row];
const workNames=list=>list.map(r=>r.work).join('・');
// 画面に出すときは、作業の名前の途中で折り返さない（自分で書いた長い名前は折り返す）。
const workLabel=r=>[...r.work].length>8?esc(r.work):`<span class="nowrap">${esc(r.work)}</span>`;
const workLabels=list=>list.length>1?list.map(workLabel).join('・'):esc(list[0].work);
// 押したときに開く記録。数量・薬・写真・メモのある物を先にする。
const leadOf=list=>list.find(r=>r.qty||r.supply||r.photos||r.note)||list.find(r=>totalKind(r.work)||Object.hasOwn(supplyWorks,r.work))||list[0];
// 畑の名前。畑を分けない作業には、何も書かない（12-23 本人）。
function whereText(list,size=16) {
  const names=[...new Set(list.map(r=>r.field).filter(Boolean))];
  return names.length?icon('pin',size)+esc(names.join('・')):'';
}

// ---- 1日の区切り
// いま終わりにした予定（id→元の日付）は、開いているあいだは同じ場所に残す。続けて押しても、別の行を押さない。
const justDone=new Map(), plannedKey=()=>storageKey+'planned.'+mode;
let foldDay=false;
function finished(plan) {
  if(!plan)return;
  if(!justDone.has(plan.id))justDone.set(plan.id,plan.date);
  try{localStorage.setItem(plannedKey(),today())}catch{}
}
// 予定に入れた作業が、今日は全部終わっているか。
function dayFinished() {
  const t=today();
  try{if(localStorage.getItem(plannedKey())!==t)return false}catch{return false}
  const rows=homeTasks(t);
  return rows.length>0&&rows.every(r=>r.done)&&!datedDues(t).length&&!eventsLeft();
}
// アプリを開いたとき・しばらくして戻ったとき。終わった物を片づける。
function startSitting() {
  justDone.clear();
  eventDone.clear();
  openedHour=new Date().getHours();
  foldDay=dayFinished();
}
const taskRow=list=>{
  const [r]=list, names=workNames(list);
  return `<div class="task-row ${r.done?'done':''}">
    <button type="button" class="check" data-check="${r.id}" ${r.packing?'':`role="checkbox" aria-checked="${r.done}"`} aria-label="${esc(crops[r.crop].name+'の'+names+' '+r.field+(r.packing?' 記録を編集':''))}">
      <span>${r.done?icon('check',18):''}</span></button>
    <button class="row-detail" data-edit="${leadOf(list).id}">
      ${badge(r.crop)}<b class="work">${list.map(r=>(list[1]?workLabel(r):esc(r.work))+(r.qty||r.stock?.qty?` <span class="nowrap">${r.qty?amount(r):stockQty(r.stock)}</span>`:'')).join('・')}${r.packing?' '+fmt(packingTotals(r.packing).boxes)+'箱':''}</b>
      <span class="location">${r.date<today()&&!r.done?`<small>${stale(r)?r.rough&&daysFrom(r.date,today())>30?'しなかった作業':'あとの日にまとめ':page==='calendar'&&selected===r.date?'今日に繰越中':shortDate(r.date)+'から繰越'}</small>`:''}${pickedTime(list)?`<span class="when">${pickedTime(list)}</span>`:''}${whereText(list)}</span>${icon('right',18)}
    </button></div>`;
};
const dayTitle=date=>`${md(date)}（${dayName(date)}）`, logThatDay=`<button class="link center" data-action="day-log">${icon('plus',18)}この日の作業を記録</button>`;
function taskList(date) {
  if(date>=today())return dayPage(date);
  // 過ぎた日には、まだ終わっていない予定も残す。
  const rows=entries.filter(r=>dueDay(r)===date||r.date===date), happened=eventItems(date);
  return `<section class="panel tasks">
    <div class="panel-top"><h2>${icon('list',24)}${dayTitle(date)}</h2>
      <button type="button" class="outline" data-action="plan">${icon('plus',18)}予定を追加</button></div>
    ${happened.length?`<div class="day-plan">${happened.map(p=>eventRow(p)).join('')}</div>`:''}${bundles(rows).map(taskRow).join('')}
    ${rows.length||happened.length?'':empty('この日の作業はありません','「予定を追加」で作業を入れられます。')}
    ${logThatDay}
  </section>`;
}
// 予定が全部終わった日は、次に開いたときに地図と予定をたたむ。
const foldedDay=()=>`<section class="panel day-done"><b>${icon('check',22)}今日の作業は全部終わりました</b>
  <span class="note-buttons"><button type="button" class="outline" data-action="unfold">地図を出す</button><button type="button" class="outline" data-action="plan">${icon('plus',18)}予定を追加</button></span>${tomorrowEvents()}</section>`;
// とったあと、まだ出荷を書いていない作物。
function waitingShip() {
  const from=addDays(today(),-7), rows=logs();
  return activeCrops.filter(k=>!isGarden(k)&&crops[k].tasks.includes('出荷')).flatMap(k=>{
    const i=rows.findIndex(r=>r.crop===k&&totalKind(r.work)==='収穫'), out=rows.findIndex(r=>r.crop===k&&r.work==='出荷');
    if(i<0||rows[i].date<from||out>=0&&out<i||entries.some(r=>!r.done&&r.crop===k&&r.work==='出荷'))return [];
    // 冷蔵庫に入れてあるキウイは、冷蔵庫の札から出す。
    return k===fridgeCrop&&fridgeState().left.length?[]:[rows[i]];
  });
}
// 「出荷した」を押したら出荷を記録し、数は次の画面で足す。
function shipSheet() {
  const list=waitingShip();
  sheet('出荷',`<div class="sheet-body">${list.map(r=>`<div class="ship-row">${pic(r.crop)}<span><b>${cropLabel(r.crop)}</b><small>${relative(r.date)}　${esc(r.work)}${r.qty?` <span class="nowrap">${amount(r)}</span>`:''}</small></span>
      <button type="button" class="outline" data-ship="${r.id}">${icon('check',18)}出荷した</button></div>`).join('')||'<p class="none">出荷していない収穫はありません。</p>'}
    <button type="button" class="setting" data-page="totals">${icon('chart',22)}収穫・出荷の合計${icon('right')}</button></div>`);
}
// ---- ホームの下の小さい札。押すと、それぞれの画面が開く。
const homeTile=(name,sub,mark,attrs,kind='')=>`<button type="button" class="home-tile ${kind}" ${attrs}><span class="tile-mark">${mark}</span><span><b>${name}</b><small>${sub}</small></span></button>`;
function shipTile() {
  if(!activeCrops.some(k=>!isGarden(k)&&crops[k].tasks.includes('出荷')))return '';
  const [r,...more]=waitingShip();
  return homeTile('出荷',!r?'出荷待ちなし':more.length?`${cropLabel(r.crop)}など${more.length+1}つ`:`${cropLabel(r.crop)}${r.qty?` <span class="nowrap">${amount(r)}</span>`:''}`,icon('box',26),'data-action="ship"',r?'ship waiting':'ship');
}
const homeTiles=()=>`<div class="home-tiles">${shipTile()}${fridgeTile()}${toolsTile()}${activeCrops.length?medicTile():''}</div>${machineTrouble()}${gearTrouble()}${goodsTrouble()}${loanTrouble()}`;
function todayPanel() {
  const t=today(), rows=logs().filter(r=>r.date===t), works=logsOf().filter(r=>r.date===t);
  return rows.length||works.length?`<section class="panel recent today-log"><div class="panel-top"><h2>${icon('check',24)}今日やったこと</h2></div>
    ${bundles(rows).map(list=>recentRow(list,false,false)).join('')}${works.map(r=>machineLogRow(r)).join('')}</section>`:'';
}
// last＝続きの最後の日。何日も続く予定は「12/24（木）〜12/28（月）」と1行にする。
const dayText=d=>`${shortDate(d)}（${dayName(d)}）`;
function nextRow(list,last='') {
  const [r]=list, time=pickedTime(list), where=[time?`<span class="when">${last?time.replace(/〜.*/,'〜'):time}</span>`:'',last?'':whereText(list,15)].filter(Boolean).join(' ');
  return `<button class="next-row" data-edit="${leadOf(list).id}">${last?`<time datetime="${r.date}"${last>r.date?` class="span">${dayText(r.date)}<br>〜${dayText(last)}`:`>${dayText(r.date)}`}</time>`:''}
  ${badge(r.crop)}<b>${workLabels(list)}</b>${where?`<small>${where}</small>`:''}${icon('right',18)}</button>`;
}
function spans(rows) {
  const out=[], same=list=>[list[0].crop,workNames(list),pickedTime(list),...list.map(r=>plain(r.field))].join();
  for(const list of bundles(rows).sort((a,b)=>a[0].date.localeCompare(b[0].date))){
    const key=same(list), before=out.find(s=>s.key===key&&addDays(s.last,1)===list[0].date);
    if(before)before.last=list[0].date;else out.push({key,list,last:list[0].date});
  }
  return out;
}
function plansPanel() {
  const d=addDays(today(),1), rows=homeTasks(d), dues=datedDues(d), plan=dayItems(d), later=laterRows();
  return `<section class="panel next-plans"><div class="panel-top"><h2>${icon('calendar',23)}これからの予定</h2>
      <button type="button" class="outline" data-action="plan-tomorrow">${icon('plus',18)}予定を追加</button></div>
    <div class="tomorrow"><h3>明日<small>${md(d)}（${dayName(d)}）</small></h3>
      ${plan.map(p=>p.event?nextEvent(p.event):nextRow(p.list)).join('')}${dues.map(x=>dueRow(x)).join('')}${rows.length||dues.length||plan.length?'':'<p class="none">予定はまだありません。</p>'}</div>
    ${later.length?`<div class="later">${later.slice(0,6).join('')}</div>${later.length>6?`<button type="button" class="link center" data-page="calendar">ほか ${later.length-6}件をカレンダーで見る${icon('right',17)}</button>`:''}`:''}</section>`;
}
function empty(title,hint) {
  return `<div class="empty">${icon('sprout',32)}<b>${title}</b><p>${hint}</p></div>`;
}
function recentRow(list,full=false,when=true) {
  const [r]=list, own=x=>[amount(x),stockText(x),x.supply?esc(supplyText(x.supply)):''].filter(Boolean).join('　'), shot=list.find(x=>x.photos);
  const details=r.packing?packingDescription(r.packing):[...new Set(list.map(x=>esc(x.field))),...list.map(x=>list[1]&&own(x)?`${esc(x.work)} ${own(x)}`:own(x))].filter(Boolean).join('　');
  return `<button class="recent-row ${full?'full':''}" data-edit="${leadOf(list).id}">${pic(r.crop)}
    <span class="record-body"><b>${cropLabel(r.crop)}の${workLabels(list)}</b>${details?`<span>${details}</span>`:''}
    ${full&&r.packing?`<span class="memo">${esc([r.field,sizeList(r.packing)].filter(Boolean).join('　'))}</span><span>売上換算額 ${fmt(packingTotals(r.packing).revenue)}円</span>`:''}
    ${full?list.filter(x=>x.note).map(x=>`<span class="memo">${esc(x.note)}</span>`).join(''):''}</span>${!full&&shot?photoImg(shot.photos[0],'写真あり'):''}
    ${when?`<time datetime="${r.date}">${full?md(r.date)+'（'+dayName(r.date)+'）':relative(r.date)}</time>`:''}${icon('right',18)}</button>${full?list.map(rowShots).join(''):''}`;
}
// あさってから1週間の予定。
function laterRows() {
  const from=addDays(today(),2), end=addDays(today(),7), soon=d=>d>=from&&d<=end;
  return [...spans(entries.filter(r=>!r.done&&r.date>=from&&activeCrops.includes(r.crop))).filter(s=>s.list[0].date<=end).map(s=>[s.list[0].date,nextRow(s.list,s.last)]),
    ...events.filter(e=>!e.done&&soon(e.date)).map(e=>[e.date,nextEvent(e,true)]),
    ...machineDues().filter(x=>x.d.date&&soon(x.d.date)).map(x=>[x.d.date,dueRow(x)])].sort((a,b)=>a[0].localeCompare(b[0])).map(x=>x[1]);
}
const backupKey=()=>storageKey+'backup.'+mode;
function backupState() {
  try{return JSON.parse(localStorage.getItem(backupKey()))||{}}catch{return {}}
}
function setBackup(change) {
  try{localStorage.setItem(backupKey(),JSON.stringify({...backupState(),...change}))}catch{}
}
// iPhoneのSafariは、7日使わないと記録を消すことがあり、ホーム画面のアプリとも記録を分けている。先に追加してもらう。
const iphone='standalone' in navigator;
const installed=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const needsInstall=()=>isSecureContext&&location.protocol!=='file:'&&matchMedia('(pointer:coarse)').matches&&!installed()&&(isDemo()||iphone);
function installGuide() {
  const steps=iphone?['画面の下か右上にある共有ボタン（四角から上矢印）を押す','一覧を下へ動かし、「ホーム画面に追加」を押す','「ウェブアプリとして開く」が出たらオンのまま、「追加」を押す','ホーム画面にできた「農作業日誌」から開く']:
    ['Chromeの右上の「︙」を押す','「ホーム画面に追加」か「アプリをインストール」を押す','ホーム画面にできた「農作業日誌」から開く'];
  sheet('ホーム画面に追加する',`<div class="sheet-body"><ol class="steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    <p class="explain">追加すると、電波の届かない所でも開けます。${iphone?'ここに書いた記録は、追加したアプリには移りません。記録は追加してから始めてください。':''}</p></div>`);
}
function homeNotes() {
  if(needsInstall())return `<div class="note-bar" id="install-note"><span>${isDemo()?'記録を始める前に、ホーム画面に追加してください':'ここの記録は消えることがあります。ホーム画面に追加したアプリに書いてください'}</span>
    <button class="outline" data-action="install">追加のしかた</button></div>`;
  if(isDemo())return `<div class="note-bar"><span>見本が入ったお試しです</span>
    <button class="outline" data-action="mode">自分の畑で始める</button></div>`;
  return '';
}
function homeScreen() {
  const t=today(), records=logs().filter(r=>activeCrops.includes(r.crop));
  // 農機具の整備も、日にちを決めた物とその日に済ませた物を、同じ数に入れる。
  const tasks=bundles(homeTasks(t)), works=logsOf().filter(r=>r.date===t).length, total=tasks.length+datedDues(t).length+works, n=tasks.filter(list=>list[0].done).length+works;
  const head=`<div class="home">${timerBanner()}<section class="hero">
    <div class="hero-text"><div><div class="year">${t.slice(0,4)}年</div>
      <h1>${md(t)}<span>（${dayName(t)}）</span></h1></div>
      ${total?`<div class="hero-day"><div class="progress-text"><strong><i>今日の</i>作業</strong><span><b>${n}</b> / ${total} 件完了</span></div>
        <progress aria-label="今日の作業の進み具合" max="${total}" value="${n}"></progress></div>`:
        activeCrops.length?`<button class="hero-link" data-action="plan">${icon('plus',18)}<span><i>今日の</i>予定を追加</span></button>`:'<strong class="hero-day">作物を入れて始めましょう</strong>'}
    </div>
  </section>
  ${weatherPanel()}${homeNotes()}${machineAlert()}${goodsAlert()}`;
  const bar=`<div class="board-bar">
    <h2>${icon('pen',22)}作業を記録</h2>
    <button class="link" data-action="manage-crops">${icon('pen',17)}いま作っている作物</button>
  </div>`;
  if(!activeCrops.length)return `${head}${needCrops()}${mapPanel()}${homeTiles()}${backupNote()}</div>`;
  const {main,garden}=cropGroups(activeCrops), cards=garden.length?[...main,'garden']:main;
  // 開いてすぐ見えるのは、今日の作業。そのあと、畑の地図、記録、今日やったこと、これからの予定。たまに見る物は、下の小さい札から開く。
  return `${head}${foldDay&&dayFinished()?foldedDay():`<div class="dashboard morning">${dayPanel()}${mapPanel()}</div>`}
  ${signPanel()}  ${bar}<div class="crop-row" style="--columns:${cropColumns(cards.length)}" aria-label="作物を選んで記録">${cards.map(k=>{
    const last=records.find(r=>inCrop(r.crop,k));
    return `<button type="button" class="crop-card ${tone(k)}" data-crop="${k}">${pic(k)}
      <span><b>${k==='garden'?'家庭菜園':cropLabel(k)}</b><small>${last?`${relative(last.date)}　${k==='garden'?cropLabel(last.crop):esc(mates(last).length>1?mates(last)[0].work+'など':last.work)}`:k==='garden'?`${cropLabel(garden[0])}など${garden.length}種類`:'まだ記録なし'}</small></span>
      ${icon('plus',20)}</button>`;
  }).join('')}</div>
  <div class="dashboard"><div class="stack">${todayPanel()}${plansPanel()}</div>
    <div class="stack">${homeTiles()}${backupNote()}</div>
  </div></div>`;
}

function opts(values,current) {
  return values.map(v=>`<option ${v===current?'selected':''} value="${esc(v)}">${esc(v)}</option>`).join('');
}
function titleRow(title,action) {
  return `<div class="title-row"><h1>${title}</h1>${action||''}</div>`;
}
function journalScreen() {
  const months=[...new Set(logs().map(r=>r.date.slice(0,7)))];
  const {main,garden}=cropGroups(cropKeys.filter(k=>activeCrops.includes(k)||k===filter.crop||entries.some(r=>r.done&&r.crop===k)));
  if(filter.crop==='garden'&&!garden.length)filter.crop=main.find(isGarden)||'';
  const tab=(k,label)=>`<button data-filter="${k}" aria-pressed="${filter.crop===k}">${label}</button>`, inGarden=garden.length&&isGarden(filter.crop);
  return `${titleRow('作業日誌',`<button class="outline" data-action="csv">${icon('download',18)}CSV保存</button>`)}
    <section class="panel filters">
      <div class="crop-tabs">${tab('','すべて')}${main.map(k=>tab(k,pic(k)+cropLabel(k))).join('')}
        ${garden.length?`<button data-filter="garden" aria-pressed="${!!inGarden}">${pic('garden')}家庭菜園</button>`:''}
      </div>
      ${inGarden?`<div class="garden-tabs" role="group" aria-label="家庭菜園の野菜">${tab('garden',garden.some(k=>crops[k].tree)?'全部':'全部の野菜')}${garden.map(k=>tab(k,pic(k)+cropLabel(k))).join('')}</div>`:''}
      <div class="form-row">
        <label class="search">${icon('search',19)}<input id="search" type="search" placeholder="作業やメモを検索" aria-label="作業やメモを検索" value="${esc(filter.text)}"></label>
        <select aria-label="畑で絞る" id="field-filter"><option value="">すべての畑</option>${opts(fields(filter.crop),filter.field)}</select>
        <select aria-label="月で絞る" id="month-filter"><option value="">すべての月</option>${months.map(m=>`<option value="${m}" ${filter.month===m?'selected':''}>${monthName(m)}</option>`).join('')}</select>
      </div>
    </section>
    <div id="results">${journalResults()}</div>`;
}
function filteredLogs() {
  const needle=filter.text.trim().toLowerCase();
  return logs().filter(r=>inCrop(r.crop,filter.crop)&&(!filter.field||r.field===filter.field)&&r.date.startsWith(filter.month)&&
    [r.work,r.field,r.note,crops[r.crop].name,r.packing?sizeList(r.packing):'',r.supply?supplyText(r.supply):'',stockText(r)].some(s=>s.toLowerCase().includes(needle)));
}
function journalResults() {
  const list=filteredLogs(), memos=filteredSigns();
  if (!list.length&&!memos.length) return `<div class="panel">${logs().length?empty('該当する記録はありません','絞り込み条件を変更してください。'):empty('まだ記録はありません','「作業を記録」から追加できます。')}</div>`;
  // 検索に片方だけ当たっても、一緒にした作業は1行で出す。
  const groups = new Map(), whole=new Map(bundles(logs()).flatMap(rows=>rows.map(r=>[r.id,rows])));
  for (const r of new Set(list.map(r=>whole.get(r.id)))) {
    const m=r[0].date.slice(0,7);
    if(!groups.has(m)) groups.set(m,[]);
    groups.get(m).push(r);
  }
  // 畑のメモも、日付の順に作業の間へ入れる。
  for(const s of memos){const m=s.date.slice(0,7);groups.set(m,[...groups.get(m)||[],[s]])}
  return [...groups].sort((a,b)=>b[0].localeCompare(a[0])).map(([m,rows])=>`<section class="panel month-panel"><div class="panel-top"><h2>${monthName(m)}</h2><span>${rows.length}件</span></div>
    ${(memos.length?rows.sort((a,b)=>byDate(a[0],b[0])):rows).map(r=>r[0].kind?signLog(r[0]):recentRow(r,true)).join('')}</section>`).join('');
}
function pager(date,year=false) {
  return `<div class="pager">
    <button class="icon-btn" data-step="-1" aria-label="前の${year?'年':'月'}" ${date.slice(0,year?4:7)===(year?'1900':'1900-01')?'disabled':''}>${icon('left')}</button>
    <strong>${year?date.slice(0,4)+'年':monthName(date)}</strong>
    <button class="icon-btn" data-step="1" aria-label="次の${year?'年':'月'}" ${date.slice(0,year?4:7)===(year?'2100':'2100-12')?'disabled':''}>${icon('right')}</button>
  </div>`;
}
// その月の表に出す日。前と後ろの月の日も、週がそろうまで入れる。
function monthDays(first) {
  const lead=asDate(first).getDay(), start=addDays(first,-lead);
  return Array.from({length:Math.ceil((lead+asDate(addDays(changeMonth(first,1),-1)).getDate())/7)*7},(_,i)=>addDays(start,i));
}
function calendarScreen() {
  const title=titleRow('カレンダー',`<button class="outline" data-action="today">今日に戻る</button>`);
  if(season.on)return title+spanTabs()+seasonScreen();
  const first=selected.slice(0,7)+'-01', days=monthDays(first), happen=new Map(days.map(d=>[d,eventItems(d).sort((a,b)=>a.at-b.at).map(p=>p.event)])), named=days.some(d=>happen.get(d).length);
  const monthRows=new Map();
  for(const r of entries) {
    if(stale(r))continue;
    const d=dueDay(r);
    if(!monthRows.has(d)) monthRows.set(d,[]);
    monthRows.get(d).push(r);
  }
  const machineDay=machineDays();
  return `${title}${spanTabs()}
    ${places.some(yearPlace)?`<button type="button" class="setting year-open" data-action="year">${icon('calendar',22)}畑ごとの1年の予定${icon('right')}</button>`:''}
    <div class="calendar-grid">
      <div class="panel calendar">${pager(selected)}
        <div class="week">${[...week].map(w=>`<b>${w}</b>`).join('')}</div>
        <div class="days${named?' names':''}">${days.map(d=>{
          const rows=bundles(monthRows.get(d)||[]);
          const extra=machineDay.get(d), dues=extra?.dues.length||0, todo=rows.filter(list=>!list[0].done).length+dues, finished=rows.length+dues-todo+(extra?.logs.length||0);
          return `<button type="button" aria-pressed="${d===selected}" data-day="${d}" aria-label="${md(d)} 予定${todo}件 記録${finished}件${happen.get(d).map(e=>'　'+esc(eventName(e))).join('')}"
            class="${d===today()?'now ':''}${d.slice(0,7)!==first.slice(0,7)?'muted':''}" ${d<'1900-01-01'||d>'2100-12-31'?'disabled':''}>
            ${+d.slice(8)}<span>${todo?'<i class="dot plan"></i>':''}${finished?'<i class="dot"></i>':''}</span>${eventCells(happen.get(d))}</button>`;
        }).join('')}</div>
        <div class="legend"><i class="dot plan"></i>${named?'畑の予定':'予定'}<i class="dot"></i>記録${named?'<i class="dot event"></i>行事・用事':''}</div>
      </div>
      <div class="stack">${taskList(selected)}${machineDayPanel(selected)}</div>
    </div>`;
}
function totalsScreen() {
  const inPeriod=start=>logs().filter(r=>r.date.startsWith(start.slice(0,annual?4:7))&&totalKind(r.work));
  const rows=inPeriod(period), lastYear=inPeriod(changeMonth(period,-12));
  function sumUnits(list,crop,work) {
    const counts=new Map();
    let blank=0;
    for(const r of list) {
      if(r.crop!==crop||totalKind(r.work)!==work)continue;
      if(!r.qty) {blank++;continue}
      counts.set(r.unit,(counts.get(r.unit)||0)+Math.round(Number(r.qty)*1000));
    }
    return {counts:[...counts],blank};
  }
  function total(crop,work) {
    const {counts,blank}=sumUnits(rows,crop,work), before=sumUnits(lastYear,crop,work).counts;
    return (counts.map(([u,n])=>`<strong>${fmt(n/1000)} <small>${u}</small></strong>`).join('')+(blank?`<small>数量未入力 ${blank}件</small>`:'')||'—')+
      (before.length?`<small class="last-year">前年 ${before.map(([u,n])=>`${fmt(n/1000)} ${u}`).join('・')}</small>`:'');
  }
  // 家庭菜園の野菜は、この期間に収穫か出荷の記録がある物だけを、下にまとめて出す。
  const {main}=cropGroups(activeCrops), sumRow=k=>`<div class="sum-row"><b>${pic(k)}${cropLabel(k)}</b><div>${total(k,'収穫')}</div><div>${total(k,'出荷')}</div></div>`;
  const shown=cropKeys.filter(k=>main.includes(k)||rows.some(r=>r.crop===k)), garden=shown.filter(k=>isGarden(k)&&!main.includes(k));
  return `${titleRow('収穫・出荷',`<div class="segmented"><button data-period="month" aria-pressed="${!annual}">月別</button><button data-period="year" aria-pressed="${annual}">年別</button></div>`)}
    <div class="panel sums">${pager(period,annual)}
    <div class="sum-row headings"><span>作物</span><span>収穫量</span><span>出荷量</span></div>
    ${shown.filter(k=>!garden.includes(k)).map(sumRow).join('')}${garden.length?`<h3 class="garden-head">家庭菜園</h3>${garden.map(sumRow).join('')}`:''}
    </div>
    ${fridgePanel()}
    ${packingSummary(logs().filter(r=>r.date.startsWith(period.slice(0,annual?4:7))))}
    <div class="panel"><div class="panel-top"><h2>${icon('book',23)}収穫・出荷の記録</h2><span>${rows.length}件</span></div>
    ${rows.map(r=>recentRow([r],true)).join('')||empty('この期間の記録はありません','作業に「収穫」「稲刈り」「出荷」を選ぶと、ここに集計されます。')}</div>`;
}
let editorGuard=null;
function sheet(title,body,kind='') {
  editorGuard=null;
  openRecord=null;
  dialog.className=kind;
  dialog.innerHTML=`<div class="sheet-title"><h2 id="dialog-title">${title}</h2><button data-action="close" class="icon-btn" type="button" aria-label="閉じる" autofocus>${icon('close',24)}</button></div>
    <p role="alert" id="dialog-error" class="warning" hidden></p>${body}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function compose({row,draft,field,at,len,restored=false,done=true,date=today(),crop=activeCrops.includes(filter.crop)?filter.crop:filter.crop==='garden'&&lastGarden()||activeCrops[0]}={}) {
  if(!row&&!draft&&!crop)return manageCrops(crop=>compose({date,done,crop}));
  const r=draft||row||{crop,date,done,work:'',field:field??usualField(crop),qty:'',unit:'kg',note:'',...timeOf({at,len})};
  const key=r.crop, supply=r.supply||{name:'',rate:'',amount:''}, group=row?mates(row).filter(x=>x.id!==row.id):[];
  sheet(`${row?'内容を編集':r.done?'作業を記録':'予定を追加'}${isDemo()?'<small>お試し</small>':''}`,
  `<form id="editor" data-id="${row?.id||''}">
    <div class="sheet-body">
      ${group.length?`<p class="explain">一緒にした「${esc(workNames(group))}」の日付も、同じ日にそろえます。</p>`:''}
      <div class="segmented wide">
        ${[['done','作業の記録'],['plan','これからの予定']].map(([v,t])=>`<label><input type="radio" name="status" value="${v}" ${r.done===(v==='done')?'checked':''}><span>${t}</span></label>`).join('')}
      </div>
      <fieldset><legend>作物</legend>${cropChoices(key,'crop')}</fieldset>
      <div class="editor-row">
        <label>日付<input type="date" name="date" min="1900-01-01" max="${r.done?today():'2100-12-31'}" value="${r.date}" required></label>
        <label>畑の名前<input name="field" maxlength="40" value="${esc(r.field)}" placeholder="例　北の畑" list="fields" autocomplete="off"></label>
        <datalist id="fields">${opts([...new Set([...fields(),...places.filter(p=>p.kind==='field').map(p=>p.name)])],'')}</datalist>
      </div>
      <fieldset><legend>作業内容</legend><div class="choices" id="work-list"></div>
        <input name="work" aria-label="作業内容を入力" maxlength="40" placeholder="上から選ぶか、作業名を入力" value="${esc(r.work)}" required></fieldset>
      <div id="quantity" hidden>
        <label for="qty">数量 <small>任意</small></label>
        <div class="quantity"><input id="qty" name="qty" type="text" inputmode="decimal" value="${esc(r.qty)}" maxlength="12" placeholder="例　20.5">
        <select name="unit" aria-label="数量の単位">${opts(units,r.unit)}</select></div>
      </div>
      <div id="supply" hidden>
        <label><span id="supply-label"></span> <small>任意</small><input name="supply" maxlength="40" value="${esc(supply.name)}" placeholder="名前" list="supplies" autocomplete="off"></label>
        <datalist id="supplies"></datalist>
        <div class="editor-row">
          <label>倍率 <small>任意</small><input name="rate" maxlength="20" value="${esc(supply.rate)}" placeholder="例　1000倍" autocomplete="off"></label>
          <label>使った量 <small>任意</small><input name="used" maxlength="20" value="${esc(supply.amount)}" placeholder="例　100L" autocomplete="off"></label>
        </div>
        <p id="supply-left" role="status"></p>
        <p id="supply-note" role="status"></p>
        <button type="button" class="link" id="supply-medic">${icon('search',18)}症状から薬を選ぶ</button>
      </div>
      ${photoField(r.photos,'畑の写真')}
      <label>メモ <small>任意</small><textarea name="note" maxlength="1500" placeholder="作業の続きや気づいたこと" rows="2">${esc(r.note)}</textarea></label>
    </div>
    <div class="sheet-foot">${row?`<button type="button" class="delete" data-remove="${r.id}" data-one>${icon('trash',18)}削除</button>`:''}
      <button class="primary" type="submit" id="save">${icon('check',21)}<span>${row?'変更を保存':r.done?'記録を保存':'予定を保存'}</span></button></div>
  </form>`,'large');
  const form=$('#editor'), f=form.elements;
  let unitPicked=!!draft, prevCrop=key, cropPicked=!!draft, fieldTyped=!!row||!!draft, keptField=r.field;
  // とったあとの作業を選んだら、入れておいた畑は外す。自分で書いた畑は残す。
  function fitField(){
    if(!fieldTyped)f.field.value=workField(f.work.value.trim(),keptField);
  }
  function cropChanged(){
    if(!fieldTyped){if(keptField===usualField(prevCrop))keptField=usualField(f.crop.value)}
    else if(f.field.value===usualField(prevCrop)) f.field.value=usualField(f.crop.value);
    if(!row&&crops[prevCrop].tasks.includes(f.work.value)&&!crops[f.crop.value].tasks.includes(f.work.value)) f.work.value='';
    prevCrop=f.crop.value;
    showGarden();
    workOptions();
  }
  function pickCrop(k){
    const radio=k&&form.querySelector(`[name=crop][value="${k}"]`);
    if(radio&&!radio.checked){radio.checked=true;cropChanged()}
  }
  function showGarden(){
    const tile=form.querySelector('[data-garden]'), list=$('#garden-choice');
    if(!tile)return;
    const open=!!list.querySelector(':checked');
    tile.setAttribute('aria-expanded',open);
    list.hidden=!open;
  }
  const workOptions=()=>{
    fitField();
    const {now,later}=seasonWorks(f.crop.value,f.date.value||today(),f.field.value,f.status.value==='done');
    $('#work-list').innerHTML=[...now,...later].map(w=>`<button type="button" data-work="${w}" aria-pressed="${w===f.work.value.trim()}">${w}</button>`).join('');
    const work=currentWork(f.work.value.trim()), kind=Object.hasOwn(supplyWorks,work)?supplyWorks[work]:'';
    $('#quantity').hidden=!totalKind(work);
    if(!unitPicked&&!f.qty.value)f.unit.value=usualUnit(f.crop.value,work);
    $('#supply').hidden=!kind;
    if(kind){
      $('#supply-label').textContent=kind;
      $('#supply-medic').hidden=work!=='薬剤散布';
      $('#supplies').innerHTML=opts([...new Set([...(kind===fertWork?goodsList().filter(g=>g.kind==='fert').map(g=>g.name):[]),...logs().filter(x=>x.supply&&x.work===work).map(x=>x.supply.name)])],'');
      supplyNote();
    }
  };
  function supplyNote(){
    const work=currentWork(f.work.value.trim()), s=readSupply(f.supply.value,f.rate.value,f.used.value), supply=s.name?linkGoods(work,s,row?.supply):null, g=supply?.use&&goodsOf(supply.use.id);
    $('#supply-left').innerHTML=g&&f.date.value?`${esc(g.name)}　${useText(g,{id:row?.id,date:f.date.value,done:f.status.value==='done',supply,ended:row?.done?row.ended||0:Infinity})}`:'';
    $('#supply-note').textContent=usedText(f.crop.value,f.work.value.trim(),f.supply.value,f.date.value,row?.id);
  }
  workOptions();
  const state=()=>JSON.stringify([...new FormData(form)]), initial=restored?null:state(), startedIn=mode;
  // 閉じるボタンや端末の「戻る」で書きかけが消えないようにする。
  const typed=()=>({...r,crop:f.crop.value,date:f.date.value||today(),done:f.status.value==='done',work:f.work.value,field:f.field.value,
      qty:f.qty.value,unit:f.unit.value,note:f.note.value,supply:{name:f.supply.value,rate:f.rate.value,amount:f.used.value},photos:photosOf(form)});
  // 写真は、終わった作業だけに付ける。
  const showPhotos=()=>{form.querySelector('.photo-field').hidden=f.status.value!=='done'&&!photosOf(form).length};
  showPhotos();
  bindPhotos(form,()=>`${f.date.value?relative(f.date.value):''}　${crops[f.crop.value].name}の${f.work.value.trim()||'作業'}`,()=>keepDraft({form:'entry',id:row?.id,values:typed()}));
  editorGuard=()=>{
    if(mode!==startedIn||state()===initial)return;
    const kept=typed();
    notice('保存していない入力があります','入力に戻る',()=>{
      if(mode===startedIn)compose({row:row&&entries.find(x=>x.id===row.id),draft:kept,restored:true});
    });
  };
  f.field.addEventListener('input',()=>{fieldTyped=true});
  form.addEventListener('change',e=>{
    if(e.target.name==='unit')unitPicked=true;
    if(e.target.name==='crop'){cropPicked=true;cropChanged()}
    // 作物を決めてある畑を入れたら、作物もそろえる。自分で選んだ作物や作業は変えない。
    if(e.target.name==='field'&&!row&&!cropPicked){
      const place=fieldPlace(f.field.value), usual=placeFixed(place)||(place?.use==='garden'&&!isGarden(f.crop.value)?lastGarden():'');
      if(usual&&(!f.work.value||crops[usual].tasks.includes(f.work.value)))pickCrop(usual);
    }
    if(e.target.name==='supply'&&!f.rate.value&&!f.used.value){
      const last=usedBefore(f.crop.value,f.work.value.trim(),f.supply.value,row?.id)[0]?.supply;
      if(last){f.rate.value=last.rate;f.used.value=last.amount}
    }
    if(['date','status','supply'].includes(e.target.name)&&!$('#supply').hidden)supplyNote();
    if(e.target.name==='status'){
      const log=f.status.value==='done';
      showPhotos();
      f.date.max=log?today():'2100-12-31';
      if(log&&f.date.value>today()) f.date.value=today();
      if(!row) {
        $('#dialog-title').firstChild.nodeValue=log?'作業を記録':'予定を追加';
        $('#save span').textContent=log?'記録を保存':'予定を保存';
      }
    }
  });
  f.work.addEventListener('input',workOptions);
  f.supply.addEventListener('input',supplyNote);
  f.used.addEventListener('input',supplyNote);
  $('#supply-medic').onclick=()=>openMedic({crop:f.crop.value,field:f.field.value.trim(),date:f.date.value||today(),fill:s=>{
    if(!f.supply.isConnected)return;
    f.supply.value=s.name;f.rate.value=s.rate;f.used.value=s.amount;supplyNote();
  }});
  form.addEventListener('click',e=>{
    if(e.target.closest('[data-garden]')){
      if(!isGarden(f.crop.value)){cropPicked=true;pickCrop(lastGarden())}
      return;
    }
    const b=e.target.closest('[data-work]');
    if(!b)return;
    f.work.value=b.dataset.work;
    workOptions();
    $('#work-list [aria-pressed=true]')?.focus({preventScroll:true});
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(photosWaiting(form))return;
    const work=currentWork(f.work.value.trim());
    if(!work) {notice('作業内容を選ぶか入力してください。');f.work.focus();return}
    const qty=$('#quantity').hidden?'':readQty(f.qty.value);
    if(qty===null){notice(qtyHelp);f.qty.focus();return}
    let used=null;
    if(!$('#supply').hidden){
      used=readSupply(f.supply.value,f.rate.value,f.used.value);
      if(!used.name){
        if(used.rate||used.amount){notice(`${supplyWorks[work]}の名前も入れてください。`);f.supply.focus();return}
        used=null;
      }
      used=linkGoods(work,used,row?.supply);
    }
    const typedRow={id:row?.id||identifier(),crop:f.crop.value,field:f.field.value.trim(),date:f.date.value,work,
      done:f.status.value==='done',qty,unit:f.unit.value,note:f.note.value.trim(),updated:Date.now(),...(used?{supply:used}:{}),...checkPhotos(photosOf(form)),...((row?row.done:f.status.value==='done')?{}:timeOf(row||r))};
    const plan=row?undefined:planFor(typedRow), next=closing(plan,typedRow), old=row||plan;
    if(row?.set&&!next.set)next.set=row.set;
    let rows=old?entries.map(x=>x.id===old.id?next:x):[...entries,next];
    // 一緒にした作業は、日付と済みをそろえて動かす。
    if(group.length)rows=rows.map(x=>group.some(g=>g.id===x.id)?{...x,crop:next.crop,date:next.date,done:next.done,field:x.field&&x.field===row.field?next.field:x.field}:x);
    if(!save(rows))return;
    if(next.done)[plan,...(row&&!row.done?[row,...group]:[])].forEach(finished);
    if(page==='calendar') selected=next.date;
    if(page==='totals') period=next.date;
    if(page==='journal' && !row) {
      filter=emptyFilters();
      if(!next.done) {page='calendar';selected=next.date}
      remember();
    }
    editorGuard=null;
    dialog.close();render();
    notice(`${md(next.date)}の${next.done?'作業を記録':'予定を保存'}しました${plan?'。予定も終わりにしました':''}`);
  });
}

const textKey=storageKey+'text';
const bigText=()=>document.documentElement.dataset.text==='large';
// カメラを開いている間に、スマホがこの画面を閉じることがある。書きかけを残し、開き直したときに戻す。
const draftKey=storageKey+'draft';
function keepDraft(what) {
  try{localStorage.setItem(draftKey,JSON.stringify({...what,mode,at:Date.now()}))}catch{}
}
function dropDraft() {
  try{localStorage.removeItem(draftKey)}catch{}
}
function reopenDraft() {
  try{
    const d=JSON.parse(localStorage.getItem(draftKey));
    if(!d)return;
    dropDraft();
    if(d.mode!==mode||!(Date.now()-d.at<36e5))return;
    const m=machineOf(d.id), written=d.form==='record'&&entries.find(r=>r.id===d.id);
    if(written){recordSheet(written);notice('記録は残っています。今の写真が入っていなければ、もう一度撮ってください。');return}
    if(d.form==='entry'&&cropKeys.includes(d.values.crop))compose({row:entries.find(r=>r.id===d.id),draft:d.values,restored:true});
    else if(d.form==='machine')editMachine(m||null,d.values);
    else if(d.form==='machineLog'&&m)editMachineLog(m,machineLogs.find(r=>r.id===d.row)||null,d.values,true);
    if(dialog.open)notice('書きかけの入力を戻しました。今の写真が入っていなければ、もう一度撮ってください。');
  }catch{}
}
function settings() {
  const last=lastBackup();
  sheet('設定とデータ管理',`<div class="sheet-body options">
    <button class="setting" data-action="manage-crops">${icon('sprout',22)}いま作っている作物${icon('right')}</button>
    <button class="setting" data-action="places">${icon('pin',22)}畑の地図${icon('right')}</button>
    ${activeCrops.includes(fridgeCrop)||fridgeState().list.length?`<button class="setting" data-fridge>${icon('snow',22)}冷蔵庫のキウイ${icon('right')}</button>`:''}
    <button class="setting" data-action="weather-place">${icon('drop',22)}天気の地域${weatherPlace?`<small>${esc(weatherPlace.name)}</small>`:''}${icon('right')}</button>
    <button class="setting" data-page="gears">${icon('wrench',22)}道具を管理する${icon('right')}</button>
    <button class="setting" data-action="mode">${icon('sprout',22)}${isDemo()?'お試し中・自分の畑に切り替える':'お試しに切り替える'}${icon('right')}</button>
    <p>現在は${isDemo()?'お試し':'自分の畑'}のデータです。記録はこのブラウザ内に保存されます。機種変更やブラウザのデータを消す前にバックアップしてください。${last?`前のバックアップは${md(last)}です。`:''}</p>
    ${matchMedia('(pointer:coarse)').matches?`<button class="setting" data-action="text-size">${icon('text',22)}文字の大きさ：${bigText()?'大きめ':'標準'}<small>押すと${bigText()?'標準':'大きめ'}に</small>${icon('right')}</button>`:''}
    ${backupSettings()}
    <button class="setting" data-action="backup">${icon('download',22)}記録と写真をバックアップ</button>
    <button class="setting" data-action="import">${icon('upload',22)}バックアップから復元</button>
    <input type="file" accept=".json,.zip,.txt,application/json,application/zip,text/plain,application/octet-stream" id="restore-file" multiple hidden>
    <button class="setting" data-action="allcsv">${icon('book',22)}作業日誌をCSVで保存</button>
    ${isDemo()?'<button class="link" data-action="reset">お試しの見本を初期状態に戻す</button>':''}
    </div>`);
  $('#restore-file').addEventListener('change',async e=>{
    const files=[...e.target.files];
    if(!files.length)return;
    try {
      await restoreFrom(files);
    } catch {notice('農作業日誌のバックアップファイルを選んでください。')}
    finally {e.target.value=''}
  });
}
function confirmSheet(title,body,action,fn,danger=true) {
  sheet(title,`<div class="sheet-body"><p class="explain">${esc(body)}</p></div>
    <div class="sheet-foot"><button data-action="close" class="outline">キャンセル</button>
    <button id="confirm" class="primary ${danger?'danger':''}">${action}</button></div>`);
  $('#confirm').onclick=fn;
}
function switchMode(toMap=false) {
  const next=isDemo()?'own':'demo';
  const title=isDemo()?'自分の畑に切り替える':'お試しに切り替える';
  confirmSheet(title,isDemo()?'お試しの予定や記録は、自分の畑には入りません。設定からいつでもお試しに戻れます。':
    '自分の畑のデータはそのまま残ります。お試しでは見本の予定や記録を自由に編集できます。','切り替える',()=>{
      try {localStorage.setItem(storageKey+'mode',next)}
      catch {notice('このブラウザでは保存できません。');return}
      dialog.close();loadData();startSitting();navigate('home');keepStorage();
      if(toMap&&!placesBroken&&!places.length)return managePlaces();
      notice(isDemo()?'お試しに切り替えました':'自分の畑に切り替えました');
    },false);
}
function download(data,filename,mime) {
  const url=URL.createObjectURL(new Blob([data],{type:mime}));
  const link=document.createElement('a');
  link.href=url;link.download=`農作業日誌_${isDemo()?'お試し_':''}${today()}_${filename}`;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function saveCsv(lines,filename) {
  function cell(val) {
    const s=String(val);
    return `"${/^[\s]*[=+\-@＝＋－＠]/u.test(s)?"'":''}${s.replace(/"/g,'""')}"`;
  }
  download('\uFEFF'+lines.map(line=>line.map(cell).join(',')).join('\r\n'),filename,'text/csv;charset=utf-8');
}
function csv(rows,memos=[]) {
  if(!rows.length&&!memos.length) {notice('保存する記録がありません。');return}
  const data=[['日付','作物','畑','作業','数量','単位','メモ','作業秒数','サイズ別内訳','売上換算額（円）','時給換算（円・売上ベース）','薬・肥料','倍率','使った量','冷蔵庫の出し入れ'],...rows.map(r=>{
    const p=r.packing, sums=p?packingTotals(p):null, s=r.done?stockOf(r):null;
    return [r.date,crops[r.crop].name,r.field,r.work,sums?sums.boxes:r.qty,sums?'箱':r.qty?r.unit:'',r.note,
      p?p.seconds:'',p?sizeList(p):'',sums?sums.revenue:'',sums?Math.round(sums.rate):'',
      r.supply?.name||'',r.supply?.rate||'',r.supply?.amount||'',s?.qty?`${{in:'入れた',out:'出した',count:'数え直し'}[s.dir]} ${s.qty} ${s.unit}`:''];
  }),...memos.map(s=>[s.date,crops[s.crop]?.name||'',s.field,'メモ','','',signText(s),...Array(8).fill('')])];
  saveCsv(data,'作業日誌.csv');
}
function toggle(row) {
  if(row.packing)return editPacking(row);
  // 畑の画面の中で終わりにしたとき、先の日の予定を終わりにしたときは、日付と中身を見せる。
  if(!row.done&&(dialog.open||row.date>today()))return finishPlan(row);
  // 済みを外したら、繰り越していた元の日付に戻す。
  const list=mates(row), change=r=>({...r,done:!r.done,date:r.done?justDone.get(r.id)||r.date:doneDay(r),updated:Date.now()});
  if(!save(entries.map(r=>list.some(x=>x.id===r.id)?change(r):r)))return;
  const changed=entries.find(r=>r.id===leadOf(list).id);
  list.forEach(r=>changed.done?finished(r):justDone.delete(r.id));
  render();
  // 畑の画面で「済み」を外したら、その画面も描き直す。
  const spot=dialog.open&&list.map(r=>fieldPlace(r.field)).find(Boolean);
  if(spot)placeSheet(spot);
  const box=$(`[data-check="${row.id}"]`);
  box?.focus({preventScroll:true});
  // 終えたその場で、畑の写真を撮って付けられるようにする。
  const more=totalKind(changed.work)?'数量':Object.hasOwn(supplyWorks,changed.work)?supplyWorks[changed.work].slice(3):'';
  if(changed.done&&more)notice('日誌に記録しました',`${more}・写真を足す`,()=>{const now=entries.find(r=>r.id===changed.id);if(now?.done)recordSheet(now)});
  else if(changed.done)notice('日誌に記録しました',shootLabel,()=>shoot(row.id));
  else notice('予定に戻しました');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.page) return navigate(d.page);
  if(d.count!==undefined||d.less!==undefined||d.cut!==undefined||d.packUse!==undefined||d.action?.endsWith('-timer')||d.action==='add-size'||d.action==='cancel-pack')return timerAction(d);
  if(d.ship){
    const r=entries.find(x=>x.id===d.ship);
    return r&&quickSave(quickStart({crop:r.crop,field:r.field}),'出荷');
  }
  if(d.crop) return quickSheet({crop:d.crop==='garden'?lastGarden():d.crop});
  if(d.filter!==undefined) {
    filter.crop=d.filter;filter.field='';render();return;
  }
  if(d.day) {selected=d.day;render();return}
  if(d.step) {
    if(page==='calendar')selected=changeMonth(selected,Number(d.step));
    else period=changeMonth(period,Number(d.step)*(annual?12:1));
    render();return;
  }
  if(d.period) {annual=d.period==='year';render();return}
  if(d.span||d.seasonKind)return seasonAction(d);
  if(d.check||d.edit||d.remove){
    const row=entries.find(r=>r.id===(d.check||d.edit||d.remove));
    if(!row)return;
    if(d.check)return toggle(row);
    if(d.edit&&row.packing)return editPacking(row);
    if(d.edit)return recordSheet(row);
    const list=d.one===undefined?mates(row):[row];
    return confirmSheet(`${row.done?'記録':'予定'}を削除`,`${md(row.date)}の「${crops[row.crop].name}の${workNames(list)}」を削除します。`,'削除する',()=>{
      if(!save(entries.filter(r=>!list.some(x=>x.id===r.id))))return;
      const deletedIn=mode;
      dialog.close();if(timerEdit)navigate('journal');else render();
      notice('削除しました','元に戻す',()=>{
        if(mode!==deletedIn||entries.some(r=>r.id===row.id)||!cropKeys.includes(row.crop)||!save([...entries,...list]))return;
        render();notice('元に戻しました');
      });
    });
  }
  switch(d.action){
    case 'add': quickSheet(calendarDay()?{date:selected}:page==='journal'&&filter.field?{field:filter.field}:{}); break;
    case 'plan': quickSheet({done:false,date:calendarDay()&&selected>today()?selected:today()});break;
    case 'plan-here': quickSheet({done:false,...openSlot});break;
    case 'plan-tomorrow': quickSheet({done:false,date:addDays(today(),1)});break;
    case 'hidden-plans': navigate('calendar');break;
    case 'unfold': foldDay=false;render();break;
    case 'ship': shipSheet();break;
    case 'year': yearFields();break;
    case 'day-log': quickSheet({date:selected});break;
    case 'today': selected=today();season.on=false;render();break;
    case 'settings': settings();break;
    case 'weather': weatherSheet();break;
    case 'weather-place': weatherPlaceSheet();break;
    case 'weather-again': refreshWeather(true);break;
    case 'manage-crops': manageCrops();break;
    case 'mode': switchMode();break;
    case 'close': dialog.close();break;
    case 'csv': csv(filteredLogs(),filteredSigns());break;
    case 'allcsv': csv(logs(),[...signs].sort(byDate));break;
    case 'places': managePlaces();break;
    case 'stroll': openStroll();break;
    case 'own-map': switchMode(true);break;
    case 'install': installGuide();break;
    case 'backup': saveBackup();break;
    case 'backup-later': setBackup({later:addDays(today(),canSend?3:7)});render();break;
    case 'send': sendSheet();break;
    case 'auto-keep': setBackup({auto:backupState().auto==='off'?'':'off'});settings();break;
    case 'text-size':
      try{localStorage.setItem(textKey,bigText()?'normal':'large')}catch{notice('設定を保存できません。');break}
      location.reload();break;
    case 'import': $('#restore-file').click();break;
    case 'reset':
      if(isDemo()) confirmSheet('お試しを初期状態に戻す','お試しで入力した内容を消して、今日の日付で見本を作り直します。自分の畑のデータは残ります。','初期状態に戻す',()=>{
        if(!save(samples(),buildBoard(defaultBoard())))return;
        localStorage.removeItem(placesKey());loadPlaces();
        localStorage.removeItem(machineKey());loadMachines();
        localStorage.removeItem(signKey());loadSigns();
        localStorage.removeItem(orchardKey());loadOrchards();
        localStorage.removeItem(eventKey());loadEvents();
        localStorage.removeItem(gearKey());loadGears();
        localStorage.removeItem(goodsKey());loadGoods();
        localStorage.removeItem(loanKey());loadLoans();
        localStorage.removeItem(shelfKey());
        timerEdit=null;timerDraft=null;writeTimer();
        dialog.close();navigate('home');notice('見本を作り直しました');
      });
      break;
  }
});
main.addEventListener('input',timerInput);
main.addEventListener('focusin',e=>{if(e.target.matches('.manual-inputs input'))e.target.select()});
main.addEventListener('input',e=>{
  const key={'search':'text','field-filter':'field','month-filter':'month'}[e.target.id];
  if(!key)return;
  filter[key]=e.target.value;
  $('#results').innerHTML=journalResults();
  fillPhotos(main);
});
window.addEventListener('storage',e=>{
  if((!e.key||e.key.startsWith(storageKey))&&!dialog.open){loadData();render()}
});
function refreshDate(){
  if(!dialog.open&&today()!==currentDay){
    if(selected===currentDay)selected=today();
    currentDay=today();startSitting();render();
  }
}
// 写真を撮って戻っただけのときは、並びを変えない。5分たって戻ったら、開き直したのと同じにする。
let leftAt=0;
function comeBack() {
  if(document.hidden){leftAt=Date.now();return}
  if(!leftAt||Date.now()-leftAt<3e5||dialog.open)return;
  leftAt=0;
  startSitting();
  if(page==='home')render();
}
dialog.addEventListener('close',()=>{
  const guard=dialog.open?null:editorGuard;
  if(!dialog.open)closeRecord();
  if(guard)editorGuard=null;
  if(!dialog.open)dropDraft();
  refreshDate();
  try {
    if(staleData()) {
      loadData();render();
    }
  } catch {}
  guard?.();
  walkLogged();
});
document.addEventListener('visibilitychange',()=>{refreshDate();comeBack();tickTimer();refreshWeather()});
addEventListener('online',()=>refreshWeather(true));
setInterval(()=>refreshWeather(),300000);
setInterval(()=>{if(timerDraft?.phase==='running'&&!timerEdit)tickTimer()},500);
setInterval(refreshDate,60000);
// 自分の畑の記録を、空き容量が減ったときに端末が勝手に消さないよう頼んでおく。
function keepStorage(){
  if(!isDemo())navigator.storage?.persist?.().catch(()=>{});
}
loadData();
loadWeather();
startSitting();
keepStorage();
if(location.hash==='#timer')page='timer';
else if(Object.hasOwn(pages,history.state?.page||''))page=history.state.page;
if(knownFilter(history.state?.crop)&&page==='journal')filter.crop=history.state.crop;
try{history.replaceState({page,crop:filter.crop},'')}catch{}
window.addEventListener('hashchange',()=>{if(location.hash==='#timer')navigate('timer')});
render();
refreshWeather();
reopenDraft();
setTimeout(sweepPhotos,8000);
// 新しい版があれば、地図を預けて入れ替わる。無ければ false。
const mapKept=storageKey+'mapkept';
let renewed=async()=>false;
async function renewWith(text) {
  if(!await renewed().catch(()=>false))return false;
  try{sessionStorage.setItem(mapKept,text)}catch{return false}
  location.reload();return true;
}
try{const text=sessionStorage.getItem(mapKept);if(text){sessionStorage.removeItem(mapKept);takeMap(text)}}catch{}
if('serviceWorker' in navigator && location.protocol!=='file:') {
  const updating=!!navigator.serviceWorker.controller, swapped=storageKey+'swapped';
  let asked=Date.now(), touched=0, fresh=false;
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
  // 畑の3Dの絵は、画面が落ち着いてから端末に入れる。電波の無い畑でも出るようにするため。
  navigator.serviceWorker.ready.then(r=>setTimeout(()=>r.active?.postMessage('views'),4000)).catch(()=>{});
  for(const kind of ['pointerdown','keydown','input','scroll'])addEventListener(kind,()=>{touched=Date.now()},{capture:true,passive:true});
  // 新しい版がそろったら、自分で入れ替わる。入力や操作の途中なら、終わるまで待つ。
  const swap=()=>{
    if(document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select')||!toast.hidden&&toast.querySelector('button')||Date.now()-touched<1500)return setTimeout(swap,700);
    try{sessionStorage.setItem(swapped,'1')}catch{}
    location.reload();
  };
  renewed=async()=>{
    if(!updating||fresh)return fresh;
    const r=await navigator.serviceWorker.getRegistration();await r?.update();
    // 届いている途中なら、そろうまで待つ（長くて20秒）。
    for(let k=0;k<100&&!fresh&&(k<3||r?.installing||r?.waiting||r?.active?.state==='activating');k++)await new Promise(done=>setTimeout(done,200));
    return fresh;
  };
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating&&!fresh){fresh=true;swap()}});
  // 開いたままのアプリに戻ってきた時も、新しい版があるかを見る。
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden||Date.now()-asked<60000)return;
    asked=Date.now();navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{});
  });
  try{if(sessionStorage.getItem(swapped)){sessionStorage.removeItem(swapped);if(!dialog.open)notice('新しい版になりました')}}catch{}
}
