/**
 * Появление секций и покадровая анимация заголовка.
 * Вызывать после вставки блоков в #main.
 */
function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("v");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".r").forEach((el) => io.observe(el));

  document.querySelectorAll("h1 .a, h1 .amp, h1 .b").forEach((el, k) => {
    const text = el.textContent;
    el.textContent = "";
    [...text].forEach((c, i) => {
      const s = document.createElement("i");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i + k * 6);
      s.textContent = c;
      el.appendChild(s);
    });
  });
}
