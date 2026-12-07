/**
 * Интерактив арки и секции места.
 * Вызывать после вставки блоков в #main.
 */
function initInteractions() {
  const arch = document.querySelector(".arch");
  const ap = document.querySelector(".ap");
  const pl = document.getElementById("place");
  const gh = document.querySelector(".ghost");

  if (arch) {
    arch.addEventListener("pointermove", (e) => {
      const r = arch.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      arch.style.setProperty("--ry", (x - 0.5) * 14 + "deg");
      arch.style.setProperty("--rx", (0.5 - y) * 10 + "deg");
      arch.style.setProperty("--mx", x * 100 + "%");
      arch.style.setProperty("--my", y * 100 + "%");
    });
    arch.addEventListener("pointerleave", () => {
      arch.style.setProperty("--rx", "0deg");
      arch.style.setProperty("--ry", "0deg");
    });
  }

  if (pl) {
    pl.addEventListener("pointermove", (e) => {
      const r = pl.getBoundingClientRect();
      pl.style.setProperty("--sx", (e.clientX - r.left) + "px");
      pl.style.setProperty("--sy", (e.clientY - r.top) + "px");
    });
  }

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && ap && gh && pl) {
    const par = () => {
      ap.style.transform =
        "translateY(" + Math.min(scrollY, innerHeight) * -0.1 + "px)";
      gh.style.transform =
        "translateX(" +
        (pl.getBoundingClientRect().top / innerHeight) * 10 +
        "vw)";
    };
    addEventListener("scroll", par, { passive: true });
    par();
  }
}
