(()=>{
 const buttons=Array.from(document.querySelectorAll('#channels button'));
 const ids=['fast','dongsu-five','battle','full'];
 const questions=['잃어버린 시간을 돌려드리면, 그 안에 남으시겠어요?','퇴근을 기다리던 동수는 왜 시간을 바꿨을까요?','이 전장을 만든 사람은 지금 어디 있을까요?', '당신이라면 메시아에게 어떤 시간을 맡기겠어요?'];
 const routes=[['메시아와 대화하기',()=>$('#eye').click()],['모니터 조사하기',()=>{modal.close();clue(2);document.dispatchEvent(new Event('memory-link'));$('#object').scrollIntoView({block:'center'})}],['사무실로 돌아가기','#office'],['메시아와 대화하기',()=>$('#eye').click()]];
 let selected=0;
 function play(i){
  selected=i;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  const title=buttons[i].querySelector('strong').textContent;
  $('#screen img').src=['assets/dongsu-cover.jpg','assets/dongsu-cover.jpg','assets/reel-battle.webp','assets/story-cover.jpg'][i];
  $('#screen strong').textContent=title;
  show(i===0?'SPEED CUT':i===3?'OFFICIAL TRAILER':i===1?'ARK / 17:59:57':'MESSIAH　/　0'+i+'　·　무음 기록',title,questions[i],
   [routes[i],['다음 영상　→',()=>play((i+1)%ids.length)]],i===0?'media/messiah-fast.mp4':i===3?'media/messiah-trailer.mp4':i===1?'media/dongsu-five.mp4':'media/reel-battle.mp4',true);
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
