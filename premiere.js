const premiereArt = document.querySelector("#premiere-art");
const stillButtons = document.querySelectorAll("[data-still]");
for (const button of stillButtons) {
  button.addEventListener("click", () => {
    premiereArt.src = button.dataset.still;
    document.querySelector("#messiah").scrollIntoView({behavior: "instant"});
    premiereArt.alt = button.textContent.trim();
    for (const option of stillButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
  });
}
