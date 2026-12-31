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
- [partials/](partials/) — Sidebar and page content. Edit [partials/resume.html](partials/resume.html) to sync the web résumé with [resume.tex](resume.tex).
- [partials/blog.html](partials/blog.html) — Add a `<template data-blog-article>`
  after a blog card button, inside the same list item, to provide its full article.
- [assets/i18n/vi.js](assets/i18n/vi.js) — Vietnamese translations keyed by their English source text. Update both when changing copy.
- [assets/css/style.css](assets/css/style.css) — Layout and responsive styles.
- [assets/js/main.js](assets/js/main.js) — Loads page fragments and initializes the feature modules.

The language and light/dark switches remember the visitor's preferences.

## Credits and license

Based on the MIT-licensed [vCard template by codewithsadee](https://github.com/codewithsadee/vcard-personal-portfolio). See [LICENSE](LICENSE) for the template license and [Lucide license](assets/icons/lucide-LICENSE.txt) for Lucide icons.
