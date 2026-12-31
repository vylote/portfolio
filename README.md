# vCard - Personal portfolio

![GitHub repo size](https://img.shields.io/github/repo-size/codewithsadee/vcard-personal-portfolio)
![GitHub stars](https://img.shields.io/github/stars/codewithsadee/vcard-personal-portfolio?style=social)
![GitHub forks](https://img.shields.io/github/forks/codewithsadee/vcard-personal-portfolio?style=social)
[![Twitter Follow](https://img.shields.io/twitter/follow/codewithsadee_?style=social)](https://twitter.com/intent/follow?screen_name=codewithsadee_)
[![YouTube Video Views](https://img.shields.io/youtube/views/SoxmIlgf2zM?style=social)](https://youtu.be/SoxmIlgf2zM)

vCard is a fully responsive personal portfolio website, responsive for all devices, built using HTML, CSS, and JavaScript.

## Demo

![vCard Desktop Demo](./website-demo-image/desktop.png "Desktop Demo")
![vCard Mobile Demo](./website-demo-image/mobile.png "Mobile Demo")

## Prerequisites

Before you begin, ensure you have met the following requirements:

* [Git](https://git-scm.com/downloads "Download Git") must be installed on your operating system.

## Installing vCard

To install **vCard**, follow these steps:

Linux and macOS:

```bash
sudo git clone https://github.com/codewithsadee/vcard-personal-portfolio.git
```

Windows:

```bash
git clone https://github.com/codewithsadee/vcard-personal-portfolio.git
```

## Customize this portfolio

Edit `portfolio.config.js` and reload the local site.

- `profile` controls the sidebar, Profile banner, and Resume PDF link. Use
  `YYYY-MM-DD` for birthdays and an international number for the phone.
- `theme.defaultMode` sets the initial appearance (`system`, `light`, or
  `dark`). `theme.cssVariables` defines the base palette and
  `theme.darkOverrides` defines the dark palette. The switch remembers
  the visitor's choice.
- `theme.fontFamily` controls the site's font. Set `theme.googleFont` to the
  Google Fonts family and weights, or leave it empty for a system font.
- `theme.cssVariables` controls colors, gradients, and panel rounding using
  the CSS variables in `assets/css/style.css`. Edit the stylesheet for layout
  and responsive rules.
- `site.sections` controls the tab labels and order. Each section ID maps to
  `partials/<id>.html` and must match the root element's `data-page` value.
- `site.defaultLanguage` selects English (`en`) or Vietnamese (`vi`) for
  first-time visits. The language switch remembers each visitor's choice.
- Vietnamese translations live in `assets/i18n/vi.js`. When updating text in
  a partial, update its matching English source and Vietnamese translation
  in that catalog. English is the fallback for a missing translation.
- Edit a tab in its own file under `partials/`. For Resume, use
  `partials/resume.html` when `resume.tex` changes.
- `index.html` holds the shared page shell. `assets/js/main.js` loads the
  fragments and initializes the feature modules.

Run `./run` from the project directory and open `http://127.0.0.1:8000/`.
Press Ctrl+C to stop. To use another port, run `./run 8080`.

## Contact

If you want to contact me you can reach me at [Twitter](https://www.x.com/codewithsadee_).

## License

MIT
