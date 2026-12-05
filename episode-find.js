document.querySelector("#find-episode").addEventListener("submit", event => {
  event.preventDefault();
  const value = document.querySelector("#ep-query").value.trim();
  const status = document.querySelector("#find-status");
  const row = Array.from(document.querySelectorAll("#episodes li")).find(item =>
    item.querySelector("strong")?.textContent.split("화")[0] === value
  );
  if (!row) {
    status.textContent = "회차 번호를 확인해 주세요.";
    return;
  }
  row.tabIndex = -1;
  row.focus();
  status.textContent = row.textContent;
});
