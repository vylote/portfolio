export function setupHorizontalPass(config) {
  if (!config?.enabled) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sprite = new Image();
  sprite.className = 'horizontal-pass';
  sprite.alt = '';
  sprite.setAttribute('aria-hidden', 'true');
  sprite.src = config.image;
  const ready = sprite.decode().then(() => true, () => false);
  let timer;
  let flight;

  async function play() {
    if (reducedMotion.matches || !(await ready) || reducedMotion.matches) return;

    document.body.append(sprite);
    flight = sprite.animate([
      { transform: 'translate3d(0, 0, 0)' },
      { transform: 'translate3d(calc(-100vw - 100%), -18px, 0)' },
    ], {
      duration: config.durationMs,
      fill: 'both',
    });

    try {
      await flight.finished;
      timer = window.setTimeout(play, config.pauseMs);
    } catch {
      // Reduced motion may cancel the current pass.
    } finally {
      flight.cancel();
      sprite.remove();
      flight = undefined;
    }
  }

  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      window.clearTimeout(timer);
      flight?.cancel();
    } else {
      timer = window.setTimeout(play, config.initialDelayMs);
    }
  });

  if (!reducedMotion.matches) timer = window.setTimeout(play, config.initialDelayMs);
}
