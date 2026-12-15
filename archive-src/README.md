# 메시아 프로젝트 비공개 기록실
Astro 6.3.0 / Node 24. archive-src에서 npm ci 후 npm run build를 실행하면 상위 폴더의 index.html이 갱신된다. ark.css와 ark.js는 루트에서 편집한다. 기존 연재 배포 작업이 루트의 HTML, CSS, JS, assets와 media를 그대로 복사한다.
정적 시안은 상위 폴더에서 python -m http.server 3000으로 확인한다. published/catalog.json은 빈 미리보기 데이터다. 실제 운영 시 기존 GitHub 예약 빌드가 공개 가능 회차만 생성한다. 운영 저장소에 시안의 빈 published 폴더를 복사하지 않는다.
메시아의 관리자 기록과 선택 반응은 웹 전용 창작이다. 실제 인증이나 AI 호출은 없다. 브라우저 저장소 ark.session.1에 선택과 열람 번호를 기록한다. 기존 게임과 갤러리는 extras.html에서 연결한다.
2.0 — dual.js와 dual.css는 두 관리자 화면, 사무실, 음향과 선택형 대화를 다룬다. gate.html은 극중 게임 영상 소개 페이지다. arkLast와 arkLead는 마지막 회차와 줄 간격 설정이다.
