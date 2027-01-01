import { translate } from './i18n.js';

export function setupBlogReader() {
  const reader = document.querySelector('[data-blog-reader]');
  if (!reader) return;

  const title = reader.querySelector('#blog-reader-title');
  const content = reader.querySelector('[data-blog-content]');
  const scrollArea = reader.querySelector('[data-blog-scroll]');
  setupBlogFilters(reader.closest('[data-page]'));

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

      const metadata = card.querySelector('.blog-meta').cloneNode(true);
      const article = card.closest('.blog-post-item').querySelector('template[data-blog-article]');

      content.replaceChildren();
      content.append(metadata);
      if (article) {
        content.append(article.content.cloneNode(true));
      } else {
        const preview = document.createElement('p');
        preview.textContent = translate('This is a preview. The full article has not been published yet.');
        content.append(preview);
      }

      reader.showModal();
      scrollArea.scrollTop = 0;
    });
  }

  reader.addEventListener('click', event => {
    if (event.target === reader) reader.close();
  });
}

function setupBlogFilters(page) {
  const list = page.querySelector('.blog-posts-list');
  const search = page.querySelector('[data-blog-search]');
  const tag = page.querySelector('[data-blog-tag]');
  const sort = page.querySelector('[data-blog-sort]');
  const empty = page.querySelector('[data-blog-empty]');
  const posts = [...list.children].map(item => ({
    item,
    title: normalizeTitle(item.querySelector('.blog-item-title').textContent),
    tags: [...item.querySelectorAll('.blog-tag')].map(label => label.textContent.trim()),
    date: item.querySelector('time[datetime]')?.dateTime,
  }));

  for (const hashtag of new Set(posts.flatMap(post => post.tags))) {
    tag.add(new Option(hashtag, hashtag));
  }

  function updateResults() {
    const query = normalizeTitle(search.value.trim());
    let hasMatches = false;
    for (const post of posts) {
      const matches = post.title.includes(query) && (!tag.value || post.tags.includes(tag.value));
      post.item.hidden = !matches;
      hasMatches ||= matches;
    }
    empty.hidden = hasMatches;
  }

  function sortPosts() {
    const direction = sort.value === 'oldest' ? 1 : -1;
    posts.sort((a, b) => {
      if (!a.date || !b.date) return Number(Boolean(b.date)) - Number(Boolean(a.date));
      return direction * a.date.localeCompare(b.date);
    });
    list.append(...posts.map(post => post.item));
  }

  search.addEventListener('input', updateResults);
  tag.addEventListener('change', updateResults);
  sort.addEventListener('change', sortPosts);
  sortPosts();
  updateResults();
}

function normalizeTitle(title) {
  return title.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}
