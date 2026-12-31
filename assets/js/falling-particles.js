function randomBetween([min, max]) {
  return min + Math.random() * (max - min);
}

export function setupFallingParticles(config) {
  if (!config?.enabled) return;

  const layer = document.createElement('div');
  layer.className = 'falling-particles';
  layer.setAttribute('aria-hidden', 'true');

  for (const settings of config.particles) {
    const { image, glyph } = settings;
    for (let index = 0; index < settings.count; index += 1) {
      const particle = document.createElement(image ? 'img' : 'span');
      particle.classList.add('falling-particle');
      if (image) {
        particle.src = image;
        particle.alt = '';
        particle.classList.add('falling-image');
      } else if (glyph) {
        particle.textContent = glyph;
        particle.classList.add('falling-glyph');
      } else {
        particle.classList.add('falling-dot');
      }
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.setProperty('--particle-size', `${settings.sizePx}px`);
      particle.style.setProperty('--particle-drift', `${randomBetween(settings.driftPx)}px`);
      particle.style.opacity = randomBetween(settings.opacity);
      particle.style.animationDuration = `${settings.durationMs}ms`;
      particle.style.animationDelay = `${randomBetween(config.spawnDelayMs)}ms`;
      layer.append(particle);
    }
  }

  document.body.append(layer);
}
