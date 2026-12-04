window.addEventListener("DOMContentLoaded", () => {
  setupFullscreen();

  const clockElement = document.getElementById("clock");
  const dateElement = document.getElementById("clockDate");
  if (!clockElement || !dateElement) return;
  const dateFormatter = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    clockElement.textContent = `${h}:${m}:${s}`;

    const formattedDate = dateFormatter.format(now);
    dateElement.textContent = formattedDate[0].toLocaleUpperCase("es-ES") + formattedDate.slice(1);
    dateElement.dateTime = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
  }

  updateClock();
  setInterval(updateClock, 1000);
});