export function setupSeasonalBackground(config) {
  if (!config) return;

  const scene = document.createElement('div');
  scene.className = 'seasonal-background';
  scene.setAttribute('aria-hidden', 'true');
  scene.style.setProperty('--seasonal-sky-light', config.sky.light);
  scene.style.setProperty('--seasonal-sky-dark', config.sky.dark);

  for (const [mode, decoration] of Object.entries(config.skyDecoration ?? {})) {
    scene.style.setProperty(`--seasonal-decoration-${mode}`, decoration);
  }

  for (const [kind, asset] of Object.entries({ ground: config.ground, ornament: config.ornament })) {
    if (!asset) continue;
    const image = new Image();
    image.className = `seasonal-background-${kind}`;
    image.alt = '';
    image.src = asset;
    scene.append(image);
  }

  document.body.prepend(scene);
}
