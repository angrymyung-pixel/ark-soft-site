(()=>{
 const buttons=Array.from(document.querySelectorAll('#channels button'));
 const ids=['ark-permission','eunha-audience','jihyun-office-complete'];
 const questions=['동수가 허용한 건 어디까지였을까요?','은하가 객석에서 찾던 사람은 누구였을까요?','은정은 지현의 어떤 순간을 기억할까요?'];
 const routes=[['메시아와 대화하기',()=>$('#eye').click()],['모니터 조사하기',()=>{modal.close();clue(2);document.dispatchEvent(new Event('memory-link'));$('#object').scrollIntoView({block:'center'})}],['사무실로 돌아가기','#office'],['메시아와 대화하기',()=>$('#eye').click()]];
 let selected=0;
 function play(i){
  selected=i;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  const title=buttons[i].querySelector('strong').textContent;
  $('#screen img').src=['assets/seoul.jpg','assets/eunha-audience.jpg','assets/jihyun-office-complete.jpg'][i];
  $('#screen strong').textContent=title;
  show(['MESSIAH / TRAILER','EUNHA / STAGE','JIHYUN / MEMORY'][i],title,questions[i],
   [routes[i],['다음 영상　→',()=>play((i+1)%ids.length)]],'media/'+ids[i]+'.mp4',true);
  const player=panel.querySelector('video');
  player.onended=()=>{
   if(player.isConnected){
    if(i===0){show('MESSIAH / ARK SOFT','다음 권한을 허용하시겠습니까?','이야기 속 선택입니다. 실제 기기 권한은 변경되지 않습니다.',[['허용 · 메시아와 대화',routes[0][1]],['거절 · 모니터 조사',routes[1][1]],['다시 보기',()=>play(0)]])}else player.hidden=true;
    panel.querySelector('.actions > *').focus();
   }
  };
 }
 buttons.forEach((b,i)=>b.onclick=()=>play(i));
 $('#screen button').onclick=()=>play(selected);
 $('#watch').onclick=()=>play(0);
})();
