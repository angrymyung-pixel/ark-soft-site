const localTime = document.querySelector("#readerLocalTime");
if (localTime) {
  const instant = localTime.previousElementSibling?.previousElementSibling?.dateTime;
  if (instant) {
    const formatter = new Intl.DateTimeFormat(undefined, {
      year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit", timeZoneName: "short"
    });
    localTime.textContent = "현지 시각 · " + formatter.format(new Date(instant));
  }
}
