import { vietnamese } from '../i18n/vi.js';

const translations = { vi: vietnamese, en: new Map() };
const storageKey = 'portfolio-language';

export function translate(text, language = document.documentElement.lang) {
  return translations[language]?.get(text) ?? text;
}

function collectBindings(root, bindings) {
  for (const node of root.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      const original = node.data;
      const key = original.trim().replace(/\s+/g, ' ');
      if (vietnamese.has(key)) {
        bindings.push(language => {
          node.data = original.replace(original.trim(), translate(key, language));
        });
      }
    }

    if (node.nodeType !== Node.ELEMENT_NODE || node.hasAttribute('data-language')) continue;
    for (const attribute of ['aria-label', 'alt', 'title', 'placeholder']) {
      if (attribute === 'aria-label' && node.matches('[data-record-toggle], [data-record-play], [data-record-mute]')) continue;
      const original = node.getAttribute(attribute);
      if (vietnamese.has(original)) {
        bindings.push(language => node.setAttribute(attribute, translate(original, language)));
      }
    }
    collectBindings(node instanceof HTMLTemplateElement ? node.content : node, bindings);
  }
}

export function setupLanguage(defaultLanguage) {
  const buttons = [...document.querySelectorAll('[data-language]')];
  const bindings = [];
  collectBindings(document.body, bindings);

  function setLanguage(language) {
    document.documentElement.lang = language;
    for (const update of bindings) update(language);
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    document.dispatchEvent(new Event('portfolio-language-change'));
  }

  let preferredLanguage;
  try { preferredLanguage = localStorage.getItem(storageKey); } catch { /* Storage is optional. */ }
  setLanguage(Object.hasOwn(translations, preferredLanguage) ? preferredLanguage : defaultLanguage);

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      setLanguage(language);
      try { localStorage.setItem(storageKey, language); } catch { /* Storage is optional. */ }
    });
  }
}
