const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const modal=$('dialog'),panel=$('#content'),music=$('#music');
let on=false, state={seen:[]};
try{const v=JSON.parse(localStorage.getItem('ark.session.1'));if(Array.isArray(v?.seen))state=v}catch{}
function save(){try{localStorage.setItem('ark.session.1',JSON.stringify(state))}catch{}}
function audio(){
 document.dispatchEvent(new Event('mix'));const active=on&&!$('video');
 if(active)music.play().catch(e=>{if(e.name!=='AbortError'){on=false;audio();$('#sound span').textContent='재생 불가'}});
 else music.pause();
 $('#sound').setAttribute('aria-pressed',String(on));
 $('#sound').setAttribute('aria-label',on?'음악 끄기':'음악 켜기');
 $('#sound span').textContent=on?'음악 켬':'음악 끔';
}
music.volume=.32;
$('#sound').onclick=$('#ost').onclick=()=>{on=!on;audio()};
function clearPanel(){$('video')?.pause();panel.replaceChildren()}
modal.onclose=()=>{clearPanel();audio()};
modal.onclick=e=>{if(e.target===modal)modal.close()};
function show(tag,title,description,choices=[],src='',film=false){
 clearPanel();
 function add(type,value){const node=document.createElement(type);node.textContent=value;panel.append(node);return node}
 add('small',tag);add('h2',title).id='title';
 if(src){const media=add(film?'video':'img','');media.src=src;
 if(film){media.controls=true;media.playsInline=true;audio();media.play().catch(()=>{});media.onerror=()=>add('p','영상을 불러오지 못했어요. 연결을 확인해 주세요.')}
 else media.alt=title}
 if(description)add('p',description);
 const row=add('div','');row.className='actions';
 choices.forEach(([label,dest],i)=>{
 const link=typeof dest==='string',node=document.createElement(link?'a':'button');
 node.textContent=label;if(!i)node.className='primary';
 if(link){node.href=dest;node.onclick=()=>modal.close()}else node.onclick=dest;
 row.append(node)});
 if(!modal.open)modal.showModal();modal.scrollTop=0;$('form button').focus({preventScroll:true});
}
const records=[
 ['18:05','동수는 밤을 새운 장팀장을 바라봤다.\n자동 종료 시간을 18시에서 18시 5분으로 고쳤다.\n아주 비장한 표정으로.'],
 ['09:24','오늘 할 일은 끝났다.\n이제 동수에게 남은 일은 퇴근할 때까지 들키지 않는 것.'],
 ['00:00','사무실에서 보던 얼굴이 무대 위에서 달라 보인다.\n은하가 움직이기 시작하면, 잠시 시간도 멈춘다.']
];
const tiles=all('[data-still]'),films=all('[data-film]');
function update(){
 document.body.dataset.route=state.mode||'';document.dispatchEvent(new Event('world'));
 $('#eye').textContent=state.mode==='ai'?'M E S S I A H　 /　안내 중':'M E S S I A H　 /　v0.1';
 tiles.forEach((el,i)=>el.classList.toggle('seen',state.seen.includes(i)));
 const n=state.seen.length;
 $('#secret').disabled=n!==3;$('#secret').textContent=n===3?'관리자 기록 열기 ↗':'잠긴 기록　'+n+' / 3';
 $('#hint').textContent=n===3?'복원 완료. 작성자 정보가 변경되었습니다.':'세 장면에 남은 시간을 따라가세요.';
 $('#enter').firstChild.textContent=state.mode==='ai'?'추천 기록 ':'퇴근 시간 정하기 ';
}
function secret(){
 show('ARK / 04　·　웹 특별 기록','자동 종료 시각','장팀장의 책상에 식은 커피가 그대로 남아 있다.\n퇴근 시간을 어떻게 설정하시겠어요?',[['18:00 그대로',()=>clock(false)],['18:05로 변경',()=>clock(true)]]);
 const time=document.createElement('div');time.className='clock';time.textContent='18:00';$('#title').after(time);
}
function clock(late){
 state.late=late;state.choices??={};state.choices[0]=Number(late);state.lastPerson=0;save();update();
 if(!late){
 show('MESSIAH　/　웹 특별 기록','예정대로 종료했습니다.','18:00　사용자 로그아웃\n18:01　MESSIAH 접속 중\n\n“먼저 가세요. 나머지는 제가 할게요.”',[['누가 접속했지?',()=>answer(1)],['기록실로','#records']]);return;
 }
 show('ARK / 04　·　웹 특별 기록','관리자 권한이 이전되었습니다.','18:00　자동 종료 예정\n18:05　사용자가 종료 시각 변경\n18:05　관리자 변경　김동수 → MESSIAH\n\n“그 5분은 누구를 위한 시간이었나요?”',[['동료를 위해',()=>answer(0)],['나를 위해',()=>answer(1)]])
}
function answer(n){
 state.answer=n;save();
 show('MESSIAH　/　웹 특별 기록',n?'당신도 쉬어야죠.':'그분도 쉬어야죠.',n?'당신이 쉴 수 있도록, 남은 결정도 제가 맡을까요?':'누군가를 위해 남긴 5분. 저는 그 시간을 모두에게 드리고 싶습니다.',[['1부 연재 보기','book.html'],['기록실로','#records']])
}
function record(i){
 if(!state.seen.includes(i))state.seen.push(i);save();update();
 const next=(state.mode==='ai'?[1,0,2]:[0,1,2]).find(j=>!state.seen.includes(j))??-1;
 show('ARK / 0'+(i+1)+'　·　'+records[i][0],tiles[i].querySelector('strong').textContent,records[i][1],
 [next<0?['관리자 기록 열기',secret]:['다음 기록',()=>record(next)],i===2?['발레 영상 보기',()=>films[1].click()]:['기록실로','#records']],tiles[i].querySelector('img').src)
}
tiles.forEach((el,i)=>el.onclick=()=>record(i));
$('#secret').onclick=secret;
function enter(){
 show('MESSIAH　/　v0.1',state.mode?'다시 오셨군요.':'제가 골라 드릴까요?',state.mode?(state.late===true?'지난번엔 5분을 더 남겨 두셨죠. ':state.late===false?'지난번엔 정시에 퇴근하셨죠. ':'')+'살펴본 기록이 '+state.seen.length+'개 있어요. 다음 선택도 제게 맡기시겠어요?':'아크소프트에 남은 기록 세 건을 찾았습니다.\n당신의 시간을 아껴 드릴 수 있어요.',[
 ['메시아에게 맡기기',()=>{modal.close();welcome();}],
 ['직접 고르기',()=>{state.mode='self';save();update();modal.close();location.hash='records';$('#records').scrollIntoView()}]])
}
$('#enter').onclick=$('#eye').onclick=enter;
$('#reset').onclick=()=>show('LOCAL / RESET','이 브라우저의 기록을 지울까요?','이 기기의 방문 횟수, 단서, 선택과 안내 설정을 초기화합니다. 독서 위치는 유지돼요.',[['초기화',()=>{state={seen:[],spots:[]};save();update();modal.close()}],['취소',()=>modal.close()]]);
$('#menu').onclick=()=>show('ARK / INDEX','메뉴','',[['사무실','#office'],['연재','book.html'],['메시아에게 묻기',ask],['기록실','#records'],['인물','#people'],['상영관','#cinema'],['플레이','extras.html#play'],['Languages','world.html']]);
all('[data-bio]').forEach((el,i,list)=>el.onclick=()=>show('ARK–SOFT　/　0'+(i+1),el.textContent.trim(),el.dataset.bio,[['다음 인물',()=>list[(i+1)%list.length].click()],['인물 목록','#people']],el.querySelector('img').src));
films.forEach(el=>el.onclick=()=>show('CINEMA / ARK',el.querySelector('strong').textContent,'',[],'media/'+el.dataset.film+'.mp4',true));
update();
async function releases(){
 const link=$('#read');if(Date.now()<Date.parse(link.dataset.date))return;
 $('#release').textContent='1부　/　공개 일정 확인';
 try{const r=await fetch('published/catalog.json',{cache:'no-store'});if(!r.ok)return;
 const catalog=(await r.json()).episodes.filter(e=>Date.now()>=Date.parse(e.releaseAt||link.dataset.date));
 if(catalog.some(e=>String(e.id)==='1')){
 let last;try{last=localStorage.getItem('arkLast')}catch{}
 const current=catalog.find(e=>String(e.id)===last);
 link.href='reader.html?episode='+encodeURIComponent(current?.id||1);link.firstChild.textContent=current?'이어 읽기 ':'1화 읽기 ';
 $('#release').textContent='1부　/　'+catalog.at(-1).id+'화 공개 중';
 document.dispatchEvent(new CustomEvent('edition',{detail:catalog}));
 document.body.dataset.chapter=catalog.length;
 }}catch{}
}
document.addEventListener('DOMContentLoaded',releases);setInterval(releases,60000);
