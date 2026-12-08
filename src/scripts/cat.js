/**
 * Wedding Cat
 * Инициализировать после вставки cake.html в DOM.
 */

function initCat() {
  const cat = document.querySelector("#wedding-cat");
  const position = document.querySelector("#cat-position");

  if (!cat || !position) return;
  if (cat.dataset.initialized === "true") return;

  cat.dataset.initialized = "true";

  const motion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const centerY = 290;
  const leftX = 55;
  const rightX = 205;

  const sequence = [
    { state: "walking", duration: 6500, from: leftX, to: rightX },
    { state: "stretching", duration: 3800 },
    { state: "washing", duration: 5200 },
    { state: "curious", duration: 3200 },
    { state: "resting", duration: 4500 },

    { state: "walking", duration: 6500, from: rightX, to: leftX },
    { state: "curious", duration: 3200 },
    { state: "resting", duration: 4500 }
  ];

  const classes = [
    "is-walking",
    "is-stretching",
    "is-washing",
    "is-curious",
    "is-resting"
  ];

  let phaseIndex = 0;
  let phaseStarted = 0;
  let frameId = null;
  let currentX = 130;
  let running = false;

  function setState(state) {
    cat.classList.remove(...classes);
    cat.classList.add(`is-${state}`);
  }

  function placeCat(x, direction = 1) {
    currentX = x;

    position.setAttribute(
      "transform",
      `translate(${x.toFixed(2)} ${centerY}) scale(${direction} 1)`
    );
  }

  function easeInOut(t) {
    return t * t * (3 - 2 * t);
  }

  function stop() {
    running = false;

    if (frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }

    cat.classList.remove(...classes);
    placeCat(130);
  }

  function start() {
    if (running || motion.matches) return;

    running = true;
    phaseIndex = 0;

    const first = sequence[phaseIndex];

    setState(first.state);
    placeCat(first.from, 1);

    phaseStarted = performance.now();
    frameId = requestAnimationFrame(animate);
  }

  function nextPhase(now) {
    phaseIndex = (phaseIndex + 1) % sequence.length;

    const next = sequence[phaseIndex];

    setState(next.state);

    if (next.state === "walking") {
      const direction = next.to > next.from ? 1 : -1;
      placeCat(next.from, direction);
    }

    phaseStarted = now;
  }

  function animate(now) {
    if (!running) return;

    const phase = sequence[phaseIndex];
    const elapsed = now - phaseStarted;

    const progress = Math.min(
      elapsed / phase.duration,
      1
    );

    if (phase.state === "walking") {
      const eased = easeInOut(progress);

      const x =
        phase.from + (phase.to - phase.from) * eased;

      const direction = phase.to > phase.from ? 1 : -1;

      placeCat(x, direction);
    }

    if (progress >= 1) {
      nextPhase(now);
    }

    frameId = requestAnimationFrame(animate);
  }

  if (motion.matches) {
    stop();
  } else {
    start();
  }

  motion.addEventListener("change", event => {
    if (event.matches) {
      stop();
    } else {
      start();
    }
  });
}