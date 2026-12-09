
/**
 * Анимация свадебного кота.
 * Вызывать initCat() только после загрузки cake.html в DOM.
 */

function initCat() {
  const cat = document.querySelector("#wedding-cat");
  const position = document.querySelector("#cat-position");

  if (!cat || !position) return;

  // Не допускаем повторной инициализации
  if (cat.dataset.initialized === "true") return;
  cat.dataset.initialized = "true";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const sequence = [
    { state: "walking", duration: 8000 },
    { state: "curious", duration: 3200 },
    { state: "stretching", duration: 3800 },
    { state: "running", duration: 3600 },
    { state: "pouncing", duration: 4200 },
    { state: "washing", duration: 5200 },
    { state: "walking", duration: 8000 },
    { state: "tumbling", duration: 3600 },
    { state: "hopping", duration: 3400 },
    { state: "curious", duration: 3200 }
  ];

  // состояния, в которых кот идёт по кругу
  const isMoving = state => state === "walking" || state === "running";
  const ball = document.querySelector("#cat-ball");

  // Траектория перед тортом
  const centerX = 130;
  const centerY = 290;
  const radiusX = 76;
  const radiusY = 5;

  const stateClasses = [
    "is-walking",
    "is-stretching",
    "is-washing",
    "is-curious",
    "is-running",
    "is-pouncing",
    "is-tumbling",
    "is-hopping"
  ];

  let phaseIndex = 0;
  let phaseStarted = 0;
  let startAngle = 0;
  let frameId = 0;

  function setState(state) {
    cat.classList.remove(...stateClasses);
    cat.classList.add(`is-${state}`);
    if (ball) ball.classList.toggle("is-batted", state === "pouncing");
  }

  function placeCat(progress) {
    const angle = startAngle + progress * Math.PI * 2;

    const x = centerX + Math.cos(angle) * radiusX;
    const y = centerY + Math.sin(angle) * radiusY;

    // Направление движения
    const direction = -Math.sin(angle);
    const flip = direction < 0 ? -1 : 1;

    position.setAttribute(
      "transform",
      `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${flip} 1)`
    );
  }

  function stopAnimation() {
    cancelAnimationFrame(frameId);

    cat.classList.remove(...stateClasses);

    position.setAttribute(
      "transform",
      `translate(${centerX} ${centerY})`
    );
  }

  if (reduceMotion.matches) {
    stopAnimation();
    return;
  }

  function nextPhase(now) {
    const current = sequence[phaseIndex];

    if (isMoving(current.state)) {
      startAngle += Math.PI * 2;
    }

    phaseIndex = (phaseIndex + 1) % sequence.length;
    phaseStarted = now;

    setState(sequence[phaseIndex].state);
  }

  function animate(now) {
    const current = sequence[phaseIndex];

    const elapsed = now - phaseStarted;

    const progress = Math.min(
      elapsed / current.duration,
      1
    );

    if (isMoving(current.state)) {
      placeCat(progress);
    }

    if (progress >= 1) {
      nextPhase(now);
    }

    frameId = requestAnimationFrame(animate);
  }

  setState(sequence[0].state);

  phaseStarted = performance.now();

  placeCat(0);

  frameId = requestAnimationFrame(animate);

  reduceMotion.addEventListener?.("change", event => {
    if (event.matches) stopAnimation();
  });
}
