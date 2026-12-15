(()=>{
 const buttons=Array.from(document.querySelectorAll('#channels button'));
 const ids=['full','office','battle'];
 const questions=['당신이라면 무엇을 허용하겠습니까?','동수가 자리를 비우면 누가 일을 끝낼까요?','이 전장을 만든 사람은 지금 어디 있을까요?'];
 const routes=[['메시아와 대화하기',()=>$('#eye').click()],['모니터 조사하기',()=>{modal.close();clue(2);$('#object').scrollIntoView({block:'center'})}],['사무실로 돌아가기','#office']];
 let selected=0;
 function play(i){
  selected=i;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  const title=buttons[i].querySelector('strong').textContent;
  $('#screen img').src='assets/reel-'+ids[i]+'.webp';
  $('#screen strong').textContent=title;
  show(i===0?'OFFICIAL TRAILER':'MESSIAH　/　0'+i+'　·　무음 기록',title,questions[i],
   [routes[i],['다음 영상　→',()=>play((i+1)%ids.length)]],i===0?'media/messiah-trailer.mp4':'media/reel-'+ids[i]+'.mp4',true);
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
