import { translate } from './i18n.js';

export function setupBlogReader() {
  const reader = document.querySelector('[data-blog-reader]');
  if (!reader) return;

  const title = reader.querySelector('#blog-reader-title');
  const content = reader.querySelector('[data-blog-content]');
  const scrollArea = reader.querySelector('[data-blog-scroll]');
  const expand = reader.querySelector('[data-blog-expand]');

  function setExpanded(expanded) {
    reader.toggleAttribute('data-expanded', expanded);
    expand.setAttribute('aria-pressed', String(expanded));
    expand.setAttribute('aria-label', translate(expanded ? 'Restore reader' : 'Expand reader'));
  }

  for (const card of document.querySelectorAll('[data-blog-open]')) {
    card.addEventListener('click', () => {
      title.textContent = card.querySelector('.blog-item-title').textContent;
      const language = card.closest('[lang]')?.lang;
      if (language) {
        title.lang = language;
        content.lang = language;
      } else {
        title.removeAttribute('lang');
        content.removeAttribute('lang');
      }

      const image = card.querySelector('img')?.cloneNode();
      image?.removeAttribute('loading');
      const metadata = card.querySelector('.blog-meta').cloneNode(true);
      const article = card.closest('.blog-post-item').querySelector('template[data-blog-article]');

      content.replaceChildren();
      if (image) content.append(image);
      content.append(metadata);
      if (article) {
        content.append(article.content.cloneNode(true));
      } else {
        const preview = document.createElement('p');
        preview.textContent = translate('This is a preview. The full article has not been published yet.');
        content.append(preview);
      }

      setExpanded(false);
      reader.showModal();
      scrollArea.scrollTop = 0;
    });
  }

  expand.addEventListener('click', () => setExpanded(!reader.hasAttribute('data-expanded')));
  reader.addEventListener('click', event => {
    if (event.target === reader) reader.close();
  });
}
