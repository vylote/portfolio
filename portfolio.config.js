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

  profile: {
    name: 'Lê Thanh Vy',
    role: 'Backend Developer (Collaborator)',
    avatar: './assets/images/jack.webp',
    email: 'antran064969@gmail.com',
    phone: '+84 343 238 074',
    birthday: '2005-02-28',
    location: 'Hanoi, Vietnam',
    // Use a local image/GIF path or an HTTPS URL. Leave src empty for the default banner.
    contactBanner: {
      src: './assets/images/natsuki-subaru-smile.gif',
      alt: 'Natsuki Subaru smiling',
      // Horizontal and vertical crop position.
      position: '50% 35%',
    },
    recordPlayer: {
      tracks: [
        {
          src: './assets/audio/ngu-ngoan-nhe-vo-tuong-lai-remix.mp3',
          title: 'Ngủ Ngoan Nhé Vợ Tương Lai · Nightcore Remix',
        },
      ],
    },
    resume: './LeThanhVy-CV.pdf',
    socials: [
      { label: 'GitHub', icon: 'logo-github', url: 'https://github.com/vylote' },
      { label: 'Facebook', icon: 'logo-facebook', url: 'https://www.facebook.com/thanhvy280205' },
      { label: 'LinkedIn', icon: 'logo-linkedin', url: 'https://www.linkedin.com/in/thanh-vy-55b5a5375/' },
    ],
  },

  theme: {
    // Set googleFont to '' when using a system font.
    fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace",
    googleFont: 'JetBrains Mono:wght@400;500;600;700',
    // Any custom property from assets/css/style.css can be overridden here.
    cssVariables: {
      '--smoky-black': '#deddda', // Page background
      '--eerie-black-2': '#ffffff', // Main panels
      '--eerie-black-1': '#f3f2ef', // Recessed surfaces
      '--jet': '#d6d4cf', // Borders
      '--onyx': '#e9e7e2', // Secondary surfaces
      '--white-1': '#242424',
      '--white-2': '#171714', // Headings
      '--light-gray': '#252521', // Body text
      '--light-gray-70': '#4b4941', // Secondary text
      '--orange-yellow-crayola': '#4d5900', // Accent text on white
      '--vegas-gold': '#364000', // Resume links and dates
      '--lime-highlight': '#c4d322', // Decorative accent
      '--skill-java-border': '#9cae19',
      '--skill-databases-border': '#5281a5',
      '--skill-messaging-border': '#bc703f',
      '--skill-testing-border': '#9168a5',
      '--skill-tools-border': '#687983',
      '--skill-frontend-border': '#b65f72',
      '--skill-english-border': '#528571',
      '--bg-gradient-onyx': '#e9e7e2',
      '--bg-gradient-jet': '#f6f5f2',
      '--bg-gradient-yellow-1': 'var(--lime-highlight)',
      '--bg-gradient-yellow-2': '#f3f6d6',
      '--border-gradient-onyx': '#d6d4cf',
      '--text-gradient-yellow': 'var(--lime-highlight)',
      '--navbar-background': '#f7f6f3',
      '--sidebar-background': '#303030',
      '--sidebar-surface': '#3c3b39',
      '--sidebar-border': '#595752',
      '--sidebar-text': '#faf8f4',
      '--sidebar-muted': '#e6e1d8',
      '--sidebar-accent': 'var(--lime-highlight)',
      '--contact-icon-background': 'var(--sidebar-accent)',
      '--contact-icon-color': '#242424',
      '--sidebar-avatar-background': 'var(--lime-highlight)',
      '--avatar-radius': '50%',
      '--panel-radius': '4px',
      '--shadow-1': 'none',
      '--shadow-2': 'none',
      '--shadow-3': 'none',
      '--shadow-4': 'none',
      '--shadow-5': '0 8px 24px rgb(0 0 0 / 12%)',
    },
  },
};
