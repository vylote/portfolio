export function applyPortfolioConfig({ profile, theme }) {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--font-family', theme.fontFamily);

  if (theme.googleFont) {
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?' + new URLSearchParams({
      family: theme.googleFont,
      display: 'swap',
    });
    document.head.append(font);
  }

  const field = (key) => document.querySelector(`[data-profile="${key}"]`);

  const avatar = field('avatar');
  const name = field('name');
  const slogan = field('slogan');
  const birthday = field('birthday');
  birthday.dateTime = profile.birthday;
  avatar.src = profile.avatar;

  function updateProfileLanguage() {
    const language = document.documentElement.lang;
    const displayName = profile.name[language] ?? profile.name.en;
    avatar.alt = displayName;
    name.textContent = displayName;
    name.title = displayName;
    slogan.textContent = profile.slogan[language] ?? profile.slogan.en;
    birthday.textContent = new Intl.DateTimeFormat(language, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(profile.birthday));
  }
  updateProfileLanguage();
  document.addEventListener('portfolio-language-change', updateProfileLanguage);
  field('role').textContent = profile.role;
  field('email').textContent = profile.email;
  field('email').href = `mailto:${profile.email}`;
  const phone = field('phone');
  phone.textContent = profile.phone;
  phone.href = `tel:${profile.phone.replace(/[^+\d]/g, '')}`;
  const compose = new URL('https://mail.google.com/mail/');
  compose.search = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email });
  field('email-cta').href = compose.href;

  for (const location of document.querySelectorAll('[data-profile="location"]')) {
    location.textContent = profile.location;
  }

  const banner = field('contact-banner');
  if (profile.contactBanner?.src) {
    banner.alt = profile.contactBanner.alt ?? '';
    banner.style.setProperty('--profile-banner-position', profile.contactBanner.position ?? '50% 50%');
    banner.addEventListener('error', () => { banner.hidden = true; }, { once: true });
    banner.src = profile.contactBanner.src;
    banner.hidden = false;
  }

  for (const link of document.querySelectorAll('[data-profile="resume"]')) {
    link.href = profile.resume;
  }

  const socials = field('socials');
  for (const { label, icon, url } of profile.socials) {
    const item = document.createElement('li');
    item.className = 'social-item';

    const link = document.createElement('a');
    link.className = 'social-link';
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', label);

    const graphic = document.createElement('ion-icon');
    graphic.setAttribute('name', icon);
    graphic.setAttribute('aria-hidden', 'true');

    link.append(graphic);
    item.append(link);
    socials.append(item);
  }
}
