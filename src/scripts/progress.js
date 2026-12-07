/**
 * Индикатор прокрутки. Бар #p уже есть в index.html.
 */
function initProgress() {
  const p = document.getElementById("p");
  if (!p) return;
  addEventListener("scroll", () => {
    const m = document.documentElement.scrollHeight - innerHeight;
    p.style.width = (m > 0 ? (scrollY / m) * 100 : 0) + "%";
  }, { passive: true });
}
