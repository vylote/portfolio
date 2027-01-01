export const portfolioConfig = {
  site: {
    initialPage: 'about',
    defaultLanguage: 'en',
    sections: [
      { id: 'about', label: 'About' },
      { id: 'resume', label: 'Resume' },
      { id: 'projects', label: 'Projects' },
      { id: 'blog', label: 'Blog' },
      { id: 'profile', label: 'Profile' },
    ],
  },

  contactForm: {
    // Set to your public form endpoint, for example https://formspree.io/f/<form-id>.
    endpoint: 'https://formspree.io/f/moewbbyz',
  },

  seasonal: {
    activePreset: 'christmas', // 'christmas', 'tet', or null
    presets: {
      christmas: {
        background: {
          sky: {
            light: 'linear-gradient(165deg, #bed5e6, #e5edf3 72%)',
            dark: 'linear-gradient(165deg, #111c2c, #243b52 77%)',
          },
          skyDecoration: {
            light: `
    radial-gradient(circle at 86% 24%, #fffdf0 0 34px, #ffe49b 36px 43px, transparent 45px),
    radial-gradient(circle at 86% 24%, #ffd67680, transparent clamp(128px, 18vw, 275px))
            `,
            dark: `
    radial-gradient(ellipse 68% 40% at 22% -1%, transparent 43%, #62ffb474 54%, #64eec342 63%, transparent 81%),
    radial-gradient(ellipse 66% 50% at 66% -5%, transparent 45%, #6acffc60 57%, #a187ff40 67%, transparent 85%),
    radial-gradient(ellipse 42% 52% at 94% -7%, transparent 45%, #9975fc6b 60%, transparent 85%)
            `,
          },
          ground: './assets/images/seasonal/christmas/snowdrifts.svg',
          ornament: './assets/images/seasonal/christmas/snowman.svg',
        },
        falling: {
          enabled: true,
          spawnDelayMs: [0, 6500],
          // Each duration is the time to fall from the top to the bottom.
          particles: [
            { glyph: '❄', count: 6, sizePx: 11, durationMs: 19000, opacity: [0.30, 0.60], driftPx: [-45, 45] },
            { glyph: '❄', count: 6, sizePx: 16, durationMs: 22000, opacity: [0.30, 0.65], driftPx: [-45, 45] },
            { glyph: '❄', count: 4, sizePx: 22, durationMs: 25000, opacity: [0.30, 0.65], driftPx: [-45, 45] },
            { count: 10, sizePx: 2, durationMs: 16000, opacity: [0.25, 0.55], driftPx: [-26, 26] },
            { count: 10, sizePx: 3.5, durationMs: 14000, opacity: [0.25, 0.55], driftPx: [-26, 26] },
            { count: 10, sizePx: 5, durationMs: 12000, opacity: [0.25, 0.55], driftPx: [-26, 26] },
          ],
        },

        horizontal: {
          enabled: true,
          image: './assets/images/seasonal/christmas/santa-flight.svg',
          initialDelayMs: 0, // After the site is ready
          pauseMs: 20000, // Between crossings
          durationMs: 20000, // One crossing
        },
      },
      tet: {
        falling: {
          enabled: true,
          spawnDelayMs: [0, 6500],
          particles: [
            { glyph: '🌸', count: 14, sizePx: 16, durationMs: 22000, opacity: [0.35, 0.65], driftPx: [-60, 60] },
          ],
        },
        horizontal: {
          enabled: true,
          image: './assets/images/seasonal/tet/tet-lanterns.svg',
          initialDelayMs: 0,
          pauseMs: 20000,
          durationMs: 20000,
        },
      },
    },
  },

  profile: {
    name: { en: 'Le Thanh Vy', vi: 'Lê Thanh Vy' },
    slogan: {
      en: 'Dream in your sleep,\nlive the dream awake',
      vi: 'Hãy mơ về những giấc mơ khi bạn ngủ, nhưng phải sống trong giấc mơ khi bạn thức dậy',
    },
    role: 'Java Backend Developer',
    avatar: './assets/images/profile/le-thanh-vy-avatar.jpg',
    email: 'antran064969@gmail.com',
    phone: '+84 343 238 074',
    birthday: '2005-02-28',
    location: 'Hanoi, Vietnam',
    // Use a local image/GIF path or an HTTPS URL. Leave src empty for the default banner.
    contactBanner: {
      src: './assets/images/profile/natsuki-subaru-smile.gif',
      alt: 'Natsuki Subaru smiling',
      // Horizontal and vertical crop position.
      position: '50% 35%',
    },
    recordPlayer: {
      defaultVolume: 0.2, // 0 = silent, 1 = maximum
      tracks: [
        {
          src: './assets/audio/ngu-ngoan-nhe-vo-tuong-lai-remix.mp3',
          title: 'Ngủ Ngoan Nhé Vợ Tương Lai · Nightcore Remix',
        },
      ],
    },
    resume: './assets/documents/fresher_java_real_ex.pdf',
    socials: [
      { label: 'GitHub', icon: 'logo-github', url: 'https://github.com/vylote' },
      { label: 'Facebook', icon: 'logo-facebook', url: 'https://www.facebook.com/thanhvy280205' },
      { label: 'LinkedIn', icon: 'logo-linkedin', url: 'https://www.linkedin.com/in/thanh-vy-55b5a5375/' },
    ],
  },

  theme: {
    defaultMode: 'dark',
    // Set googleFont to '' when using a system font.
    fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace",
    googleFont: 'JetBrains Mono:wght@400;500;600;700',
    // Any custom property from the stylesheets in assets/css/ can be overridden here.
    cssVariables: {
      '--smoky-black': '#e3edf5', // Page background
      '--eerie-black-2': '#f8fbff', // Main panels
      '--eerie-black-1': '#edf5fb', // Recessed surfaces
      '--jet': '#b8cddd', // Borders
      '--onyx': '#e1edf6', // Secondary surfaces
      '--white-1': '#142f45',
      '--white-2': '#142f45', // Headings
      '--light-gray': '#223d54', // Body text
      '--light-gray-70': '#405e72', // Secondary text
      '--orange-yellow-crayola': '#275b86', // Accent text on white
      '--vegas-gold': '#1f537c', // Resume links and dates
      '--resume-timeline-dot': '#1a4d78',
      '--resume-timeline-ring': '#a5c8e2',
      '--lime-highlight': '#8bbde4', // Decorative accent
      '--skill-java-border': '#608fb9',
      '--skill-databases-border': '#5281a5',
      '--skill-messaging-border': '#bc703f',
      '--skill-core-border': '#a66c85',
      '--skill-testing-border': '#9168a5',
      '--skill-tools-border': '#687983',
      '--skill-frontend-border': '#b65f72',
      '--skill-deployment-border': '#397e92',
      '--skill-english-border': '#528571',
      '--bg-gradient-onyx': '#e1edf6',
      '--bg-gradient-jet': '#edf5fb',
      '--bg-gradient-yellow-1': 'var(--lime-highlight)',
      '--bg-gradient-yellow-2': '#dcecf8',
      '--border-gradient-onyx': '#b8cddd',
      '--text-gradient-yellow': 'var(--lime-highlight)',
      '--navbar-background': '#eaf3fa',
      '--sidebar-background': '#193650',
      '--sidebar-surface': '#294a68',
      '--sidebar-border': '#4a6a85',
      '--sidebar-text': '#f4f9ff',
      '--sidebar-muted': '#c7dbed',
      '--sidebar-accent': 'var(--lime-highlight)',
      '--profile-panel-background': '#d6eaf4',
      '--profile-panel-surface': '#c7e0ee',
      '--profile-panel-border': '#8eafc2',
      '--profile-panel-text': '#142f45',
      '--profile-panel-divider': '#8aa9bd',
      '--profile-panel-slogan': '#263e75',
      '--profile-panel-accent': '#31568a',
      '--profile-panel-accent-hover': '#19365d',
      '--profile-panel-muted': '#405e72',
      '--sidebar-avatar-background': 'var(--profile-panel-surface)',
      '--avatar-radius': '50%',
      '--panel-radius': '4px',
      '--shadow-1': 'none',
      '--shadow-2': 'none',
      '--shadow-3': 'none',
      '--shadow-4': 'none',
      '--shadow-5': '0 8px 24px rgb(0 0 0 / 12%)',
    },
    darkOverrides: {
      '--smoky-black': '#101d2e',
      '--eerie-black-2': '#17283e',
      '--eerie-black-1': '#203752',
      '--jet': '#395773',
      '--onyx': '#2a4561',
      '--white-2': '#edf6ff',
      '--light-gray': '#d9e8f7',
      '--light-gray-70': '#b6cde2',
      '--orange-yellow-crayola': '#a9d1ff',
      '--vegas-gold': '#acd4ff',
      '--resume-timeline-ring': '#94caff',
      '--lime-highlight': '#94caff',
      '--bg-gradient-onyx': '#294461',
      '--bg-gradient-jet': '#1d344e',
      '--bg-gradient-yellow-2': '#253f61',
      '--border-gradient-onyx': '#395773',
      '--navbar-background': '#1c324c',
      '--sidebar-background': '#13263e',
      '--sidebar-surface': '#24405f',
      '--sidebar-border': '#395773',
      '--profile-panel-background': '#172c48',
      '--profile-panel-surface': '#213958',
      '--profile-panel-border': '#3d5874',
      '--profile-panel-text': '#edf6ff',
      '--profile-panel-divider': '#56718d',
      '--profile-panel-slogan': '#d1e2ff',
      '--profile-panel-accent': '#a9cbff',
      '--profile-panel-accent-hover': '#f2f7ff',
      '--profile-panel-muted': '#b3c9df',
      '--shadow-5': '0 8px 24px rgb(0 0 0 / 30%)',
    },
  },
};
