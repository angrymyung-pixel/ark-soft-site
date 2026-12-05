const player = document.querySelector("#screening-player");
const titles = document.querySelectorAll("[data-film]");
for (const choice of titles) {
  choice.addEventListener("click", () => {
    const title = choice.querySelector("span").textContent;
    player.pause();
    player.poster = choice.querySelector("img").src;
    player.src = "media/" + choice.dataset.film + ".mp4";
    player.setAttribute("aria-label", title);
    document.querySelector("#screening-title").textContent = title;
    document.querySelector("#screening-note").textContent = choice.dataset.note;
    for (const button of titles) button.setAttribute("aria-pressed", String(button === choice));
    player.play().catch(() => player.focus());
  });
}
document.addEventListener("play", event => {
  if (!(event.target instanceof HTMLVideoElement)) return;
  document.querySelectorAll("audio, video").forEach(media => {
    if (media !== event.target && !media.paused) media.pause();
  });
}, true);
