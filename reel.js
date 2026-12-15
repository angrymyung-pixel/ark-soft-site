(()=>{
 const buttons=Array.from(document.querySelectorAll('#channels button'));
 const ids=['ark-clock','eunha-audience','jihyun-office-complete'];
 const questions=['당신의 퇴근 시간을 누가 정하고 있나요?','은하가 객석에서 찾던 사람은 누구였을까요?','은정은 지현의 어떤 순간을 기억할까요?'];
 const routes=[['메시아와 대화하기',()=>$('#eye').click()],['모니터 조사하기',()=>{modal.close();clue(2);document.dispatchEvent(new Event('memory-link'));$('#object').scrollIntoView({block:'center'})}],['사무실로 돌아가기','#office'],['메시아와 대화하기',()=>$('#eye').click()]];
 let selected=0;
 function play(i){
  selected=i;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  const title=buttons[i].querySelector('strong').textContent;
  $('#screen img').src=['assets/seoul.jpg','assets/eunha-audience.jpg','assets/jihyun-office-complete.jpg'][i];
  $('#screen strong').textContent=title;
  show(['MESSIAH / 00:00:03','EUNHA / STAGE','JIHYUN / MEMORY'][i],title,questions[i],
   [routes[i],['다음 영상　→',()=>play((i+1)%ids.length)]],'media/'+ids[i]+'.mp4',true);
  const player=panel.querySelector('video');
  player.onended=()=>{
   if(player.isConnected){
    player.hidden=true;
    panel.querySelector('.actions > *').focus();
   }
  };
 }
 buttons.forEach((b,i)=>b.onclick=()=>play(i));
 $('#screen button').onclick=()=>play(selected);
 $('#watch').onclick=()=>play(0);
})();
