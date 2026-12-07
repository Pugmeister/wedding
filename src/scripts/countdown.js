/**
 * Обратный отсчёт до свадьбы.
 * Вызывать initCountdown() только после загрузки countdown.html в DOM.
 */
let _countdownTimer = null;

function initCountdown() {
  const nodes = [...document.querySelectorAll(".cds [data-u]")];
  if (!nodes.length) return;

  if (_countdownTimer) {
    clearInterval(_countdownTimer);
    _countdownTimer = null;
  }

  const T = new Date("2027-02-02T12:30:00+03:00");
  const W = {
    d: ["день", "дня", "дней"],
    h: ["час", "часа", "часов"],
    m: ["минута", "минуты", "минут"],
    s: ["секунда", "секунды", "секунд"],
  };

  const f = (n, w) => {
    const a = n % 100;
    const b = n % 10;
    return a > 10 && a < 20
      ? w[2]
      : b === 1
        ? w[0]
        : b > 1 && b < 5
          ? w[1]
          : w[2];
  };

  const tick = () => {
    const l = Math.max(0, Math.floor((T - Date.now()) / 1000));
    const v = {
      d: Math.floor(l / 86400),
      h: Math.floor((l % 86400) / 3600),
      m: Math.floor((l % 3600) / 60),
      s: l % 60,
    };
    nodes.forEach((el) => {
      const u = el.dataset.u;
      const b = el.querySelector("b");
      const span = el.querySelector("span");
      if (b) b.textContent = String(v[u]).padStart(u === "d" ? 1 : 2, "0");
      if (span) span.textContent = f(v[u], W[u]);
    });
  };

  tick();
  _countdownTimer = setInterval(tick, 1000);
}
