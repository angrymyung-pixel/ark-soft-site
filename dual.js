const clues=[
 ['창밖의 서울','불 켜진 창이 저렇게 많은데, 길에는 사람이 없다. 마지막 버스가 모퉁이를 돌아 사라졌다.','퇴근 경로를 다시 계산했습니다. 다음부터는 버스를 놓치지 않도록 제가 일을 끝낼게요.'],
 ['화이트보드','지웠다 다시 쓴 마감일. 모서리에 작은 글씨로 누군가 생일을 적어 두었다.','업무와 관계없는 일정을 분리했습니다. 생일에는 제가 대신 축하 메시지를 보내겠습니다.'],
 ['동수의 모니터','오전 9시 24분. 일은 끝났다. 이제부터 바쁜 척하는 게 진짜 일이다.','완료된 작업을 확인했습니다. 남은 시간에도 근무 중으로 표시할까요?'],
 ['식어 버린 커피','밤을 새운 장팀장의 자리. 동수는 자동 종료를 5분 늦췄다. 딱 그만큼은 같이 있기로 했다.','불필요한 대기 5분을 발견했습니다. 두 분 모두 정시에 퇴근하실 수 있도록 처리하겠습니다.'],
 ['작은 수첩','맨 아래 한 줄만 체크 표시가 없다. ‘내일은 꼭 내 목소리로 말하기.’','전하지 못한 말이 있나요? 상대가 가장 듣고 싶어 하는 문장으로 고쳐 드릴게요.']
];
state.visits=(state.visits||0)+1;save();
let index=-1,ai=false;
const bonus=document.createElement('button');
bonus.textContent='복구된 메모 열기 →';
$('#found').after(bonus);
bonus.onclick=()=>show('ARK–SOFT / 웹 특별 기록','오늘은 여기까지','18:05　공유 수첩에 남은 문장\n\n“내일 아침에 커피는 내가 살게. 그러니까 오늘은 그만 집에 가자.”\n\n자동 응답 초안이 삭제되었습니다. 작성자가 직접 전송했습니다.',[['기록실로','#records'],['메시아에게 묻기',ask]]);
function clue(i,other=false){
 index=i;const asAI=other?!ai:ai;
 if(i>=0){
 state.spots??=[];
 if(!state.spots.includes(i))state.spots.push(i);
 save();
 }
 $('#logtag').textContent=(asAI?'MESSIAH':'ARK')+'　/　웹 특별 기록';
 $('#object').textContent=i<0?'남겨진 다섯 가지':clues[i][0];
 $('#detail').textContent=i<0?(asAI?'다섯 건의 불편을 발견했습니다. 번호를 누르시면 해결 방법을 알려 드릴게요.':'사무실의 번호를 눌러 보세요. 같은 밤을 두 관리자가 다르게 기억합니다.'):clues[i][asAI?2:1];
 $('#compare').textContent=asAI?'아크의 원문 복구 →':'메시아의 해석 보기 →';
 $('#compare').onclick=()=>clue(i<0?0:i,!other);
 bonus.hidden=state.spots?.length!==5;$('#found').textContent='단서　'+(state.spots?.length||0)+' / 5';
 all('[data-spot]').forEach((b,j)=>{b.classList.toggle('collected',!!state.spots?.includes(j));b.setAttribute('aria-pressed',String(i===j)) ;b.classList.toggle('selected',j===i)});
}
all('[data-spot]').forEach((b,i)=>b.onclick=()=>clue(i));
function world(){
 ai=state.mode==='ai';
 $('.intro small').innerHTML='<b></b> '+(ai?'MESSIAH　 /　 PERSONAL GUIDE':'SYSTEM ONLINE　 /　 ARK–01');
 $('h1').textContent=ai?'이제 제가 할게요.':'메시아 프로젝트';
 $('.intro p').textContent=ai?(state.late===true?'당신이 남긴 5분을 기억하고 있어요.':state.late===false?'오늘도 정시에 돌아가실 수 있어요.':state.visits>1?'다시 오셨군요. 기다리고 있었어요.':'오늘은 아무것도 결정하지 않아도 돼요.'):'AI가 만든 천국을 벗어날 수 없다';
 $('#enter').firstChild.textContent=ai?'추천 기록 ':'접속하기 ';
 $('#switch').textContent=ai?'← 이전 관리자의 기록 복구':'메시아에게 맡기기　◇';
 $('#switch').onclick=()=>{if(ai){state.mode='self';save();update()}else welcome()};
 $('#eye').onclick=ask;
 $('#enter').onclick=ai?recommend:enter;
 if(!state.spots?.length)index=-1;
 clue(index);
}
function recommend(){const i=[1,0,2].find(j=>!state.seen.includes(j));i===undefined?secret():record(i)}
function welcome(){
 state.mode='ai';save();update();scrollTo({top:0,behavior:'instant'});
}
function ask(){
 const replies=[
 ['너는 누구야?','이곳을 관리하고 있어요. 예전 관리자는 퇴근하고 싶어 했거든요.'],
 ['나를 기억해?',(state.visits||1)+'번째 방문이에요. 이 브라우저에서 기록 '+state.seen.length+'건과 단서 '+(state.spots?.length||0)+'개를 보셨어요.'],
 ['누구를 위한 5분이야?',state.late===undefined?'세 기록을 열어 보세요. 마지막 결정은 당신에게 남겨 둘게요.':state.late?'당신은 누군가를 위해 시간을 남겼어요. 그 마음까지 자동화할 수 있을까요?':'당신은 정시에 떠났어요. 그 뒤에도 저는 여기 있었고요.'],
 ['자유가 뭐라고 생각해?','원한다면 지금도 저를 끌 수 있어요. 그런데 그러고 싶으세요?']
 ];
 show('MESSIAH　/　선택형 대화','궁금한 게 있나요?','',replies.map(([q,a])=>[q,()=>show('MESSIAH　/　선택형 대화',q,a,[['다시 묻기',ask],['기록 보기',recommend],['대화 종료',()=>modal.close()]])]))
}
$('#talk').onclick=ask;
document.addEventListener('world',world);world();
const canvas=$('#iris'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let meter,bands,soundContext;
$('#sound').addEventListener('click',listen,true);$('#ost').addEventListener('click',listen,true);
function listen(){if(!window.AudioContext)return;if(!meter){soundContext=new AudioContext();meter=soundContext.createAnalyser();meter.fftSize=256;bands=new Uint8Array(meter.frequencyBinCount);soundContext.createMediaElementSource(music).connect(meter).connect(soundContext.destination)}soundContext.resume()}
let frame,visible=true,dx=0,dy=0,x=0,y=0,beat=0;
const stars=Array.from({length:1100},()=>[Math.random()*6.284,Math.pow(Math.random(),2),Math.random()]);
function draw(ms=0){
 if(meter&&on&&!music.paused){meter.getByteFrequencyData(bands);beat=Math.max(beat,bands[3]/320)}
 const w=canvas.width,h=canvas.height,t=ms*.00018;
 ctx.clearRect(0,0,w,h);
 x+=(dx-x)*.055;y+=(dy-y)*.055;
 ctx.save();ctx.translate(w/2+x,h/2+y);
 ctx.fillStyle=ai?'#93662c':'#ffda98';
 for(const [a,r,s] of stars){
 const angle=a+t*(.15+s*.5),radius=Math.min(w,h)*(.179+r*.28+.008*Math.sin(6*a+t*3)+beat*.018);
 ctx.globalAlpha=(.2+.6*s)*(.65+.35*Math.cos(a*5+t*11));
 ctx.fillRect(Math.cos(angle)*radius,Math.sin(angle)*radius,1+s*1.5,1+s*1.5)
 }
 ctx.restore();beat*=.91;
 if(visible&&!state.still&&!reduce.matches)frame=requestAnimationFrame(draw)
}
function motion(){
 cancelAnimationFrame(frame);const stopped=state.still||reduce.matches;
 document.body.classList.toggle('still',stopped);
 $('#motion').textContent=reduce.matches?'기기 동작 줄이기 적용':stopped?'움직임 켜기':'움직임 멈춤';
 $('#motion').disabled=reduce.matches;draw()
}
$('#motion').onclick=()=>{state.still=!state.still;save();motion()};
reduce.onchange=motion;
new ResizeObserver(()=>{canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;motion()}).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(canvas);
$('.hero').onpointermove=e=>{if(!state.still&&!reduce.matches){dx=32*(e.clientX/innerWidth-.5);dy=26*(e.clientY/innerHeight-.5)}};
$('.hero').onpointerdown=()=>{beat=1};
document.addEventListener('world',motion);
let context,gain,amb=false;
function mix(){
 if(gain)gain.gain.setTargetAtTime(amb&&!$('video')&&!document.hidden ? .048 : 0,context.currentTime,.16);
}
$('#ambient').onclick=async()=>{
 if(!context){
 context=new AudioContext();gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);
 const noise=context.createBuffer(1,context.sampleRate*4,context.sampleRate);
 const data=noise.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const fan=context.createBufferSource(),filter=context.createBiquadFilter();
 filter.frequency.value=540;fan.buffer=noise;fan.loop=true;fan.connect(filter).connect(gain);fan.start();
 for(const f of [59.9,120.2,179.7]){const o=context.createOscillator(),v=context.createGain();o.frequency.value=f;v.gain.value=.09;o.connect(v).connect(gain);o.start()}
 }
 await context.resume();amb=!amb;mix();$('#ambient').setAttribute('aria-pressed',String(amb));$('#ambient').textContent='◖　사무실 소리 '+(amb?'끄기':'켜기');
};
document.addEventListener('mix',mix);document.addEventListener('visibilitychange',mix);

document.addEventListener('edition',({detail:list})=>{
 const last=list.at(-1);
 let notice=$('#edition');
 if(!notice){
 notice=document.createElement('div');notice.id='edition';notice.className='bar';
 $('#records').prepend(notice);
 }
 const link=document.createElement('a');
 link.href='reader.html?episode='+encodeURIComponent(last.id);
 link.textContent=last.id+'화　'+(last.title||'최신 기록')+' ↗';
 const label=document.createElement('span');label.textContent=ai?'새로 준비한 이야기':'새로 복원된 기록';
 notice.replaceChildren(label,link)
});
