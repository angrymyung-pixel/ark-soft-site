const opening = document.querySelector(".premiere");
const art = document.querySelector("#premiere-art");
const novel = opening.querySelector(".premiere-body");
const feature = opening.querySelector(".edition-feature");
const film = document.querySelector("#edition-film");
const music = document.querySelector("#heroMusic");
const editions = document.querySelectorAll("[data-edition]");
const artwork = {
  novel: ["messiah-eye-original.webp", "메시아의 눈 원화"],
  gate: ["seoul.jpg", "서울 전광판의 메시아"],
  score: ["eunha-ballet-complete.jpg", "은하의 무대 스틸"]
};
function selectEdition(key) {
  opening.dataset.scene = key;
  art.src = "assets/" + artwork[key][0];
  art.alt = artwork[key][1];
  novel.hidden = key !== "novel";
  feature.hidden = key === "novel";
  film.hidden = key !== "gate";
  music.hidden = key !== "score";
  feature.querySelector(".edition-kind").textContent = key === "gate" ? "TRAILER" : "ORIGINAL SOUNDTRACK";
  feature.querySelector("h2").textContent = key === "gate" ? "메시아 프로젝트 · 허용" : "The Golden Question";
  feature.querySelector(".edition-description").textContent = key === "gate" ? "동수가 허용한 건 어디까지였을까?" : "메시아프로젝트의 음악을 감상하세요.";
  for (const button of editions) button.setAttribute("aria-pressed", String(button.dataset.edition === key));
}
for (const button of editions) {
  button.onclick = () => {
    const update = () => selectEdition(button.dataset.edition);
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches && !document.body.classList.contains("motion-paused")) document.startViewTransition(update);
    else update();
  };
}
film.onclick = () => {
  const choice = document.querySelector('[data-film="ark-permission"]');
  choice.click();
  const player = document.querySelector("#screening-player");
  player.scrollIntoView({block:"center",behavior:"instant"});
  player.focus({preventScroll:true});
};
