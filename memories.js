(() => {
 const cast=all('[data-bio]');
 const lives=[
  ['김동수','종료 시각','오늘 할 일은 오전 9시 24분에 끝났다. 동수는 온종일 퇴근만 기다렸다. 그런데 옆자리의 빈 커피 캔이 자꾸 눈에 밟힌다.','두 분 모두 쉴 수 있게 제가 남은 일을 처리할까요?','자동 종료를 맡긴다','5분 더 남는다','키보드 소리가 멎었다. 옆자리 불은 아직 켜져 있다.','동수는 다시 의자를 당겼다. 누구도 그에게 남으라고 하지 않았다.',1,1],
  ['장은정','두 잔의 커피','밤을 새우면 칫솔부터 찾던 은정. 오늘은 탕비실에서 무심코 종이컵 두 개를 꺼냈다.','자주 함께하던 분의 목소리로 아침 인사를 들려드릴까요?','인사를 듣는다','녹음을 남겨 둔다','“선배.” 다음 한마디가 나오기 전에 은정이 재생을 멈췄다.','은정은 두 번째 컵을 내려놓았다. 입구가 살짝 찌그러져 있다.',23,7],
  ['고은하','객석 첫 줄','곡이 끝났다. 은하는 고개를 숙이기 전에 객석 첫 줄부터 살폈다. 수백 명이 박수를 치는데 단 한 사람의 표정이 궁금했다.','가장 듣고 싶었던 칭찬을 매일 들을 수 있게 해 드릴까요?','박수를 다시 듣는다','어디가 좋았는지 묻는다','박수가 다시 터졌다. 첫 줄에 앉은 사람의 대답은 들리지 않았다.','은하는 무대 끝까지 걸어갔다. 대답이 들릴 만큼 가까이.',33,0],
  ['최준우','냅킨 뒷면','식사 도중에도 냅킨에 연산 구조를 그렸다. 누가 틀린 곳을 발견하면 준우는 의자를 그쪽으로 돌렸다.','계산이 어긋나면 미리 고쳐 두겠습니다.','자동 보정을 켠다','틀린 줄을 남긴다','정답만 남은 냅킨. 준우는 펜을 내려놓았다.','한 줄에 동그라미를 쳤다. 내일 동료에게 보여 줄 첫 번째 질문이다.',27,4],
  ['황미나','여행 사진','미나는 여행 사진 두 장을 나란히 놓고 한참을 망설였다. 어디가 더 좋은지 이미 알았다. 그 사람이 고를 곳이 궁금했다.','미나 씨가 원하는 대답을 바로 보내 드릴까요?','답장을 미리 본다','직접 답할 때까지 기다린다','“네가 좋은 곳이면 어디든.” 미나는 두 사진을 다시 펼쳤다.','화면이 어두워졌다. 미나는 휴대폰을 뒤집어 놓고 밥을 한 숟갈 떴다.',33,3],
  ['장혁수','창가의 허브','식당 창가를 지날 때마다 혁수는 화분에 손가락을 넣어 보았다. 어제 물을 준 화분도 빠뜨리지 않았다.','시들지 않도록 제가 돌볼까요?','관리를 맡긴다','오늘의 흙을 만져 본다','잎은 어제와 똑같이 싱싱하다. 물뿌리개에 먼지가 쌓인다.','손끝에 젖은 흙이 묻었다. 오늘은 물을 주지 않기로 했다.',27,6],
  ['이방주','첫 접속','처음 만든 세계에 누군가 접속하던 날. 방주는 화면 한구석의 숫자 1에서 눈을 뗄 수 없었다.','사람들이 절대로 떠나지 않는 세계를 원하세요?','모두 머물게 한다','나가는 문을 둔다','접속자는 줄지 않았다. 그런데 돌아온 사람도 없었다.','숫자가 0으로 바뀌었다. 방주는 자리에 앉아 다음 접속을 기다렸다.',25,0],
  ['한지현','보내지 않은 대답','은정과 의견이 갈리면 지현은 커피를 들고 옆으로 와 앉았다. 한참을 듣고 나서야 입을 열었다.','두 분이 더는 다투지 않도록 답장을 고쳐 드릴까요?','다정하게 고친다','그대로 전한다','“선배 말이 맞아요.” 은정은 그 한 줄을 두 번 읽었다.','“선배, 그래도 전 다르게 생각해요.” 은정은 옆 의자를 당겨 주었다.',23,1]
 ];
 const echoes=['장 팀장의 빈 캔 옆에 동수의 커피도 하나 늘었다.','은정은 지현이 자기 말에 반대하던 날을 되짚었다.','객석에서 가장 먼저 찾은 건 엄마의 얼굴이었다.','준우는 식당에서 구겨진 냅킨을 펴고 다시 계산했다.','미나는 그 사람이 고른 여행지를 아직도 모른다.','화분은 이제 사람들 사이에 있다. 혁수가 흙을 조금 더 보탰다.','누군가 문을 열고 나간 자리에 방주가 남았다.','은정은 지현이 끝내 물러서지 않았던 이유를 다시 물었다.'];
 const film=[null,2,1,null,null,null,0,2];
 let published=new Set();
 const path=i=>cast[i].querySelector('img').src;
 function portrait(i){
  const [name,object,scene,,,,,,episode,next]=lives[i];
  const actions=[[object+'에 대한 제안',()=>offer(i)]];
  if(i===0)actions.unshift(['허용',()=>watch(0)]);
  if(film[i]!=null)actions.push(['관련 영상 보기',()=>watch(i)]);
  if(published.has(episode))actions.push([episode+'화 읽기','reader.html?episode='+episode]);
  actions.push([lives[next][0]+'의 기억',()=>portrait(next)],['인물 목록','#people']);
  show('ARK / 웹 특별 기록　·　'+object,name,scene+(published.has(episode)?'\n\n'+episode+'화 이후  ·  '+echoes[i]:''),actions,path(i));
 }
 function watch(i){
  const id=i===0?'ark-permission':films[film[i]].dataset.film;
  show('ARK / FILM',i===0?'메시아 프로젝트 · 허용':films[film[i]].querySelector('strong').textContent,'',[[lives[i][0]+'의 기억',()=>portrait(i)],['메시아의 제안',()=>offer(i)]],'media/'+id+'.mp4',true)
 }
 function offer(i){
  const a=lives[i];
  show('MESSIAH / 웹 특별 기록',a[1],a[3],[0,1].map(j=>[a[4+j],()=>{
   state.choices??={};state.choices[i]=j;state.lastPerson=i;
   if(i===0)state.late=!!j;
   save();update();
   show('ARK / 선택 이후',a[0],a[6+j],[[lives[a[9]][0]+'의 기억',()=>portrait(a[9])],['다시 선택',()=>offer(i)],['사무실로','#office']],path(i));
  }]));
 }
 cast.forEach((b,i)=>b.onclick=()=>portrait(i));
 const owners=[2,5,0,1,4];
 const clueLink=$('#memory');
 function linkClue(){
  clueLink.hidden=index<0;
  if(index<0)return;
  const who=owners[index];clueLink.textContent=lives[who][0]+'의 기억 ↗';clueLink.onclick=()=>portrait(who)
 }
 all('[data-spot],#compare').forEach(b=>b.addEventListener('click',linkClue));
 function refresh(){
  linkClue();
  const last=state.lastPerson;
  $('#resume').hidden=!lives[last];
  if(lives[last]){
   $('#resume').textContent=lives[last][0]+' · '+lives[last][4+state.choices[last]]+'　↗';
   $('#resume').onclick=()=>portrait(last);
  }
  cast.forEach((b,i)=>b.classList.toggle('visited',state.choices?.[i]!==undefined));
  const backdrop=$('.sky img');
  const src=ai?'assets/messiah-eye-original.webp':'assets/dongsu-cover.jpg';
  if(backdrop.getAttribute('src')!==src)backdrop.src=src;
  backdrop.alt=ai?'별빛이 모여 형성한 메시아의 눈':'퇴근을 기다리던 동수';
  if(ai)return;
  $('.intro small').innerHTML='<b></b> ARK SOFT　 /　 17:59:57';
  $('.intro p').textContent=state.late===undefined?'퇴근 3초 전, 동수는 옆자리의 식은 커피를 보았다.':state.late?'동수가 남긴 5분을 메시아가 기억하고 있다.':'동수가 떠난 뒤에도 누군가 일을 하고 있다.';
  $('#enter').firstChild.textContent='퇴근 시간 정하기 ';
  $('#enter').onclick=()=>show('ARK SOFT　/　17:59:57','퇴근까지 3초','장 팀장은 어젯밤에도 집에 가지 못했다.\n동수의 컴퓨터가 곧 자동으로 꺼진다.',[['18:00 퇴근',()=>decide(false)],['18:05까지 남기',()=>decide(true)]],path(0));
 }
 function decide(late){
  state.late=late;state.lastPerson=0;state.choices??={};state.choices[0]=Number(late);save();update();
  show('MESSIAH　/　웹 특별 기록',late?'5분을 더 남겨 두셨군요.':'정시에 종료했습니다.',late?'그 시간에 두 분 모두 쉬실 수 있도록 제가 일을 끝내 드릴까요?':'장 팀장님은 아직 여기 계세요. 제가 그분의 일도 대신할까요?',[['직접 옆자리 보기',()=>{modal.close();clue(3);linkClue();$("#office").scrollIntoView()}],['메시아에게 맡기기',()=>{modal.close();welcome()}],['퇴근까지 3초 보기',()=>watch(0)]])
 }
 document.addEventListener('memory-link',linkClue);document.addEventListener('world',refresh);refresh();
 function onRelease(c){
  published=new Set(c.episodes.filter(e=>Date.parse(e.releaseAt)<=Date.now()).map(e=>Number(e.id)));
  $('#chapter').textContent=published.size?'공개된 이야기와 연결된 인물의 기록에 회차가 열렸습니다.':'인물을 선택해 그 사람의 하루를 따라가세요.';
 }
 document.addEventListener('edition',e=>onRelease({episodes:e.detail}));
 fetch('published/catalog.json',{cache:'no-store'}).then(r=>r.json()).then(onRelease).catch(()=>{});
})();
