import DOMPurify from '../vendor/dompurify/purify.es.mjs';

const localIconReference = /^\.\/assets\/icons\/[a-z-]+\.svg#[a-z0-9-]+$/i;

DOMPurify.addHook('uponSanitizeAttribute', (node, attribute) => {
  if (node.localName === 'use' && /^(?:xlink:)?href$/.test(attribute.attrName)) {
    attribute.keepAttr = localIconReference.test(attribute.attrValue);
  }
});

export function sanitizePartial(markup) {
  if (!DOMPurify.isSupported) throw new Error('HTML sanitization is unavailable');

  return DOMPurify.sanitize(markup, {
    RETURN_DOM_FRAGMENT: true,
    ADD_TAGS: ['ion-icon', 'use'],
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style'],
    FORBID_ATTR: ['style', 'srcset'],
  });
}
