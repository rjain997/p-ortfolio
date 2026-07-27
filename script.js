// Animate the hero CI/CD pipeline through its stages on load.
// Purely visual — no real deployment happens here.
(function () {
  const stages = Array.from(document.querySelectorAll('.stage'));
  const rails = Array.from(document.querySelectorAll('.rail'));
  const statusEl = document.getElementById('pipelineStatus');
  const timeEls = stages.map((s) => s.querySelector('.stage-time'));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const statusByStage = ['queued', 'building', 'testing', 'packaging', 'deploying', 'monitoring'];

  if (prefersReducedMotion) {
    // Jump straight to the "done" state, no animation.
    stages.forEach((stage, i) => {
      stage.classList.add('is-done');
      if (timeEls[i]) timeEls[i].textContent = 'ok';
    });
    rails.forEach((r) => r.classList.add('filled'));
    if (statusEl) statusEl.textContent = 'deployed';
    return;
  }

  let i = 0;
  const stepDelay = 650;

  function step() {
    if (i > 0) {
      stages[i - 1].classList.remove('is-active');
      stages[i - 1].classList.add('is-done');
      if (timeEls[i - 1]) timeEls[i - 1].textContent = 'ok';
      if (rails[i - 1]) rails[i - 1].classList.add('filled');
    }

    if (i < stages.length) {
      stages[i].classList.add('is-active');
      if (statusEl) statusEl.textContent = statusByStage[i + 1] || 'running';
      i++;
      setTimeout(step, stepDelay);
    } else if (statusEl) {
      statusEl.textContent = 'deployed';
    }
  }

  // Kick off shortly after paint so the page doesn't feel like it's fighting load.
  setTimeout(step, 400);
})();
