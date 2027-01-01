import { sanitizePartial } from './partial-sanitizer.js';
import { setupContactForm } from './contact-form.js';
import { setupSeasonalBackground } from './seasonal-background.js';
import { setupFallingParticles } from './falling-particles.js';
import { setupHorizontalPass } from './horizontal-pass.js';
import { setupBlogReader } from './blog.js';
import { setupTheme } from './theme.js';
import { portfolioConfig } from '../../portfolio.config.js';
import { setupSidebar, setupTestimonials } from './script.js';
import { applyPortfolioConfig } from './profile.js';
import { setupNavigation, setupBackToTop } from './navigation.js';
import { setupProjects } from './projects.js';
import { setupRecordPlayer } from './record-player.js';
import { setupLanguage, translate } from './i18n.js';

async function loadPartial(name) {
  const url = new URL(`../../partials/${name}.html`, import.meta.url);
  const response = await fetch(url, { mode: 'same-origin', redirect: 'error' });
  if (!response.ok) throw new Error(`Failed to load ${name} (HTTP ${response.status})`);

  const sanitized = sanitizePartial(await response.text());
  const fragment = sanitized.firstElementChild;
  if (!fragment || fragment.nextElementSibling) {
    throw new Error(`Expected a single root element in ${name}`);
  }
  return fragment;
}

function mountPages(pages, sections, initialPage) {
  const navigation = document.querySelector('.navbar-list');

  for (const [index, page] of pages.entries()) {
    const { id, label } = sections[index];
    if (page.dataset.page !== id) throw new Error(`Section ID mismatch for ${id}`);

    const active = id === initialPage;
    page.classList.toggle('active', active);

    const item = document.createElement('li');
    item.className = 'navbar-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'navbar-link';
    button.dataset.navLink = id;
    button.textContent = label;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');

    item.append(button);
    navigation.append(item);
  }

  document.querySelector('[data-page-slot]').replaceWith(...pages);
}

async function main() {
  setupTheme(portfolioConfig.theme);
  const { sections, initialPage } = portfolioConfig.site;
  if (!sections.some(({ id }) => id === initialPage)) {
    throw new Error(`Unknown initial page: ${initialPage}`);
  }

  const [sidebar, ...pages] = await Promise.all([
    loadPartial('sidebar'),
    ...sections.map(({ id }) => loadPartial(id)),
  ]);
  document.querySelector('[data-sidebar-slot]').replaceWith(sidebar);
  mountPages(pages, sections, initialPage);

  applyPortfolioConfig(portfolioConfig);
  setupSidebar();
  setupTestimonials();
  setupProjects();
  setupBlogReader();
  setupContactForm(portfolioConfig.contactForm);
  setupBackToTop();
  const stopRecord = setupRecordPlayer(
    document.querySelector('[data-record-player]'),
    portfolioConfig.profile.recordPlayer,
  );

  setupLanguage(portfolioConfig.site.defaultLanguage);
  document.querySelector('[data-site]').hidden = false;
  const { activePreset, presets } = portfolioConfig.seasonal;
  const effects = activePreset ? presets[activePreset] : undefined;
  setupSeasonalBackground(effects?.background);
  setupFallingParticles(effects?.falling);
  setupHorizontalPass(effects?.horizontal);
  setupNavigation(stopRecord);
}

main().catch((error) => {
  console.error(error);
  document.querySelector('[data-site]').hidden = true;
  const message = document.querySelector('[data-site-error]');
  message.textContent = translate(message.textContent);
  message.hidden = false;
});
