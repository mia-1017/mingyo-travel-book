(()=>{
let n=0;
const el=(type,x,y,w,h,extra={})=>({id:'seed-'+(++n),type,x,y,w,h,rot:0,...extra});
const text=(x,y,w,h,value,size=27,extra={})=>el('text',x,y,w,h,{text:value,size,font:'hand',color:'#252520',align:'left',...extra});
const photo=(x,y,w,h,caption,extra={})=>el('photo',x,y,w,h,{src:'',caption,fit:'cover',tape:true,...extra});
const mark=(x,y,w,h,extra={})=>el('highlight',x,y,w,h,{fill:'#fff18b',...extra});
const sticker=(x,y,value,size=45,extra={})=>el('sticker',x,y,80,80,{text:value,size,font:'hand',color:'#252520',align:'center',...extra});
const page=(id,label,kind,elements,left='#fdfdfb',right='#fdfdfb')=>({id,label,kind,left,right,layout:'free',elements});
const day=(id,num)=>page(id,`DAY ${num}`,'day',[
 text(51,35,390,110,`DAY ${num}`,102,{font:'marker'}),
 text(59,171,370,45,num===1?'설레는 첫 번째 하루.':'조금 더 느리게, 두 번째 하루.',30),
 mark(63,259,51,52,{rot:-8}),text(69,256,45,52,'1',38,{font:'marker',align:'center'}),text(137,263,300,50,'첫 번째 장소를 적어주세요',25),
 mark(61,360,52,52,{rot:4}),text(68,357,45,52,'2',38,{font:'marker',align:'center'}),text(137,365,300,50,'두 번째 장소를 적어주세요',25),
 mark(62,461,52,52,{rot:-5}),text(69,458,45,52,'3',38,{font:'marker',align:'center'}),text(137,466,300,50,'세 번째 장소를 적어주세요',25),
 photo(558,112,383,405,'지도나 여행 사진을 붙여주세요',{rot:1}),
 text(574,546,340,50,'오늘의 발걸음을 따라,',28,{align:'center',rot:-2}),sticker(847,37,'✳',53,{rot:12})
]);
window.makeDefaultBook=()=>({schema:1,title:'나의 여행책자',pages:[
 page('cover','표지','cover',[
  text(55,47,360,40,'a little trip,',33,{rot:-3}),text(74,90,360,40,'a lot of memories.',33,{rot:-3}),
  sticker(143,265,'✳',105,{w:200,h:140,rot:-9}),
  text(59,566,380,45,'나의 작은 여행 기록',26),
  text(585,74,335,225,'OUR\nTRIP',120,{font:'marker',align:'center',rot:-2}),
  sticker(855,265,'✈',55,{rot:10}),
  text(602,325,300,160,'DAY 1\nDAY 2',75,{font:'marker',align:'center',rot:-1}),
  mark(623,546,258,32,{rot:-2}),text(575,535,350,55,'여행 이름을 적어주세요',25,{align:'center'})
 ],'#fff09a'),
 day('day-one',1),
 page('day-one-a','첫 번째 기록','story',[
  photo(66,66,367,500,'첫날의 사진 또는 티켓',{rot:-1}),
  text(564,62,365,78,'여행의 시작!',52,{font:'marker'}),
  text(568,169,366,330,'드디어 기다리던 여행의 시작.\n가방을 챙겨 문을 나서는 순간부터\n작은 모험이 시작되었다.\n\n이곳에 첫 번째 장소와 시간을 적고,\n함께 기억하고 싶은 이야기를\n자유롭게 채워보세요.',29),
  mark(586,531,283,45,{rot:-3}),text(591,531,300,65,'오늘의 기분을 한마디로!',29,{rot:-3}),sticker(875,572,'☆',50)
 ]),
 page('day-one-b','두 번째 기록','story',[
  text(58,45,380,60,'작은 발견들',49,{font:'hand'}),
  photo(65,145,187,222,'작은 사진',{rot:-5}),
  text(279,155,164,235,'걷다가 만난\n좋아하는 장면.\n\n이 순간을\n오래 기억하고\n싶어서.',26),
  mark(70,416,340,30,{rot:1}),text(68,409,370,160,'예상하지 못한 순간들이\n여행을 더 재미있게 만든다.\n여기에 나만의 이야기를 적어보세요.',28),
  photo(566,65,365,500,'영수증 · 음식 · 기념품',{rot:1})
 ]),
 page('day-one-c','세 번째 기록','story',[
  photo(60,55,381,355,'오늘 가장 좋았던 장면'),
  text(68,446,370,130,'첫날의 마지막 페이지.\n가장 좋았던 장소와 순간을\n짧게 남겨보세요.',28),
  text(565,63,360,65,'ONE FINE DAY',51,{font:'marker'}),
  text(568,157,366,185,'오늘은 이런 곳들을 걸었다.\n맛있는 것을 먹고, 잠깐 쉬고,\n마음에 드는 풍경 앞에서 멈췄다.\n\n내일은 또 어떤 하루가 기다릴까?',28),
  photo(590,380,310,208,'하루를 마무리하는 사진',{rot:3}),sticker(854,329,'✦',44,{rot:10})
 ]),
 day('day-two',2),
 page('day-two-a','네 번째 기록','story',[
  text(59,57,380,74,'GOOD MORNING',57,{font:'marker'}),
  text(65,171,367,287,'느긋하게 시작하는 두 번째 날.\n어제와는 다른 길을 걸어본다.\n\n아침에 방문할 곳과\n먹고 싶은 음식, 작은 계획을\n이곳에 적어보세요.',29),
  el('note',76,487,334,96,{text:'오늘도 좋은 하루가 되기를 :)',size:26,color:'#252520',font:'hand',fill:'#fff3a4',rot:-4}),
  photo(560,63,380,511,'두 번째 날의 첫 사진',{rot:1})
 ]),
 page('day-two-b','다섯 번째 기록','story',[
  photo(66,63,367,336,'마음에 드는 장소',{rot:-2}),
  text(67,433,367,140,'사진으로 다 담을 수 없었던\n분위기와 향기, 그날의 이야기를\n내 말로 남겨보세요.',29),
  mark(560,68,370,40,{rot:1}),text(567,52,366,70,'기억하고 싶은 것들',39),
  photo(578,164,162,209,'작은 사진',{rot:-4}),photo(763,166,162,209,'작은 사진',{rot:4}),
  text(570,420,367,155,'하나. 가장 맛있었던 음식\n둘. 다시 가보고 싶은 장소\n셋. 잊고 싶지 않은 순간',29)
 ]),
 page('day-two-c','마지막 기록','story',[
  photo(65,64,369,365,'여행의 마지막 장면',{rot:-1}),
  text(76,463,345,110,'이 여행에서 가져온 건\n가방 속 기념품보다 많은 기억.',30,{align:'center'}),
  text(574,78,355,145,'SEE YOU,\nNEXT TRIP!',67,{font:'marker',align:'center',rot:-2}),
  text(575,279,355,201,'짧았지만 충분히 행복했던 여행.\n다음에는 어디로 떠나볼까?\n\n함께한 사람에게 건네고 싶은 말,\n나에게 남기고 싶은 말을 적어보세요.',29),
  mark(628,544,249,34,{rot:-2}),text(615,530,275,60,'우리의 여행, 끝.',35,{align:'center',rot:-2}),sticker(848,496,'♡',46,{rot:10})
 ])]});
})();
