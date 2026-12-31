const preferenceKey = 'portfolio-theme';

export function setupTheme({ defaultMode, cssVariables, darkOverrides }) {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-switch]');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;

  try {
    const saved = localStorage.getItem(preferenceKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch { /* Storage is optional. */ }

  function applyTheme() {
    const mode = preference ?? (defaultMode === 'system' ? (system.matches ? 'dark' : 'light') : defaultMode);
    const dark = mode === 'dark';

    for (const property of Object.keys(darkOverrides)) root.style.removeProperty(property);
    const palette = dark ? { ...cssVariables, ...darkOverrides } : cssVariables;
    for (const [property, value] of Object.entries(palette)) root.style.setProperty(property, value);

    root.dataset.theme = dark ? 'dark' : 'light';
    toggle.setAttribute('aria-checked', String(dark));
  }

  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(preferenceKey, preference); } catch { /* Storage is optional. */ }
    applyTheme();
  });

  system.addEventListener('change', applyTheme);
  applyTheme();
}
