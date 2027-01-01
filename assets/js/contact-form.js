import { translate } from './i18n.js';

export function setupContactForm({ endpoint }) {
  const triggers = document.querySelectorAll('[data-contact-open]');
  const dialog = document.querySelector('[data-contact-dialog]');
  const successDialog = document.querySelector('[data-contact-success]');
  const form = dialog.querySelector('[data-contact-form]');
  const status = dialog.querySelector('[data-contact-status]');
  const send = form.querySelector('[type="submit"]');
  const senderName = form.elements.senderName;
  const email = form.elements.email;
  const fields = [...form.querySelectorAll('[required]')];
  const requiredMessages = {
    senderName: 'Enter your name.',
    email: 'Enter your email address.',
    message: 'Enter a message.',
  };
  let statusKey = '';
  let sending = false;

  function renderStatus() {
    status.hidden = !statusKey;
    status.textContent = statusKey ? translate(statusKey) : '';
  }

  function setStatus(key) {
    statusKey = key;
    renderStatus();
  }

  function validateField(field) {
    const error = document.getElementById(field.getAttribute('aria-describedby'));
    let message = '';
    if (!field.value.trim()) message = requiredMessages[field.name];
    else if (field === email && !field.validity.valid) {
      message = 'Enter a valid email address, e.g. alex@example.com.';
    }
    error.textContent = translate(message);
    error.hidden = !message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }

  function refreshError(field) {
    if (field.getAttribute('aria-invalid') === 'true') validateField(field);
  }

  for (const field of fields) {
    field.addEventListener('blur', () => {
      if (dialog.open) validateField(field);
    });
    field.addEventListener('input', () => refreshError(field));
  }

  send.disabled = !endpoint;
  if (endpoint) form.action = endpoint;
  else setStatus('Message delivery is not configured yet.');

  document.body.append(dialog, successDialog);
  for (const trigger of triggers) {
    trigger.hidden = false;
    trigger.addEventListener('click', () => {
      dialog.showModal();
      senderName.focus();
    });
  }
  dialog.querySelector('[data-contact-close]').addEventListener('click', () => dialog.close());
  document.addEventListener('portfolio-language-change', () => {
    renderStatus();
    fields.forEach(refreshError);
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!endpoint || sending) return;

    const invalidFields = fields.filter(field => !validateField(field));
    if (invalidFields.length) {
      invalidFields[0].focus();
      return;
    }

    sending = true;
    send.disabled = true;
    form.setAttribute('aria-busy', 'true');
    setStatus('Sending…');

    try {
      const body = new FormData(form);
      body.delete('senderName');
      body.set('name', senderName.value);
      body.set('email', email.value.trim().toLowerCase());
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      });
      if (!response.ok) throw new Error('Message submission failed');
      dialog.close();
      form.reset();
      for (const field of fields) field.removeAttribute('aria-invalid');
      setStatus('');
      successDialog.showModal();
    } catch {
      setStatus('Could not send your message. Please try again.');
    } finally {
      sending = false;
      send.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}
