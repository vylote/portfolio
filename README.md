# Vy's Portfolio

Personal portfolio for **Lê Thanh Vy**, a Java backend developer based in Hanoi. The site includes an introduction, a bilingual résumé, project demos and screenshots, and a personal profile.

## Run locally

Requires Python 3. From the project directory on Linux or macOS:

```sh
./run
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Use `./run 8080` for a different port or press Ctrl+C to stop. On Windows, run `py -3 -m http.server 8000 --bind 127.0.0.1` from the project directory.

The site uses HTML, CSS, and JavaScript modules. It loads the page fragments over HTTP and requires no build step.

## Featured projects

- [Ecommerce](https://github.com/vylote/ecommerce_project) — Marketplace with product search, checkout, and seller tools.
- [Anhlingo](https://github.com/vylote/Multi-platform-English-learning-system) — English learning on web and Android, with guided lessons, timed quizzes, and dictionary lookup.
- [TIMS](https://github.com/vylote/agile-scrum_traffic) — Traffic incident reporting, rescue dispatch, and live vehicle tracking.
- **Public Transit Journey Planner** — Private graduation project in development for comparing Hanoi bus journeys.

Each project opens a detail panel showing its features, technologies, screenshots, and available links.

## Update the site

- [portfolio.config.js](portfolio.config.js) — Profile details, banner and crop, playlist, tab order, theme colors, and default language.
  Set `profile.recordPlayer.defaultVolume` from `0` (silent) to `1` (maximum).
- [partials/](partials/) — Sidebar and page content. Edit [partials/resume.html](partials/resume.html) to sync the web résumé with [resume.tex](docs/sources/resume.tex).
- [partials/blog.html](partials/blog.html) — Add a `<template data-blog-article>`
  after a blog card button, inside the same list item, to provide its full article.
- [assets/i18n/vi.js](assets/i18n/vi.js) — Vietnamese translations keyed by their English source text. Update both when changing copy.
- [assets/css/](assets/css/) — Base styles in `base.css`, styles for each section in its own file, shared page layout in `layout.css`, and separate styles for dialogs, the record player, and seasonal effects. Component-specific breakpoints live next to their component.
- [assets/js/main.js](assets/js/main.js) — Loads page fragments and initializes the feature modules.

The language and light/dark switches remember the visitor's preferences.

Site images are grouped under `assets/images/` by feature, and the CV and roadmap PDFs are in `assets/documents/`. Editable originals and unused article image variants are under `docs/sources/`.

## Credits and license

Based on the MIT-licensed [vCard template by codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio). See [LICENSE](LICENSE) for the template license and [Lucide license](assets/icons/lucide-LICENSE.txt) for Lucide icons.

HTML partials are sanitized before mounting with DOMPurify 3.5.3, vendored under `assets/vendor/dompurify/`.

### Seasonal effects

Set `seasonal.activePreset` in `portfolio.config.js` to `'christmas'`, `'tet'` or `null` to disable seasonal visuals. Add another entry under `seasonal.presets` to define a new occasion. Each preset can include any of these components:

- `background` sets the sky colors, optional light/dark sky decorations, ground and ornament. Keep reusable artwork in `assets/images/seasonal/<preset>/`. Select `christmas` again to restore the aurora, sun, snow and Santa.
- `falling` controls the groups of falling particles. Set `glyph` for a character or emoji, `image` for a local asset, or omit both for a dot. Set each group's count, size, opacity range, drift range and crossing time.
- `horizontal` specifies the SVG, PNG, WebP or GIF that crosses the screen. Its settings control the first delay, crossing time and pause between crossings.

Technology icons in `assets/icons/tech/` come from [Devicon](https://github.com/devicons/devicon/tree/v2.16.0). See the bundled [license](assets/icons/tech/LICENSE).

### Contact form

Set `contactForm.endpoint` in `portfolio.config.js` to your public form endpoint. For Formspree, create a form, verify the destination email, and paste its `https://formspree.io/f/…` URL. The endpoint must accept form data from the portfolio origin and allow its response to be read over CORS. Keep private API keys out of the configuration.
