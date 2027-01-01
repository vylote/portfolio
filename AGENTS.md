# Repository Guidelines

## Project Structure

This portfolio is a static site built with HTML, CSS, and browser JavaScript modules. `index.html` provides the shell, and `assets/js/main.js` loads the sidebar and pages from `partials/` over HTTP. Each partial must have one root element. Page roots use a `data-page` value that matches a section ID in `portfolio.config.js`.

Keep shared settings in `portfolio.config.js`, Vietnamese translations in `assets/i18n/vi.js`, and feature styles in `assets/css/`. Put reusable control styles in `assets/css/components/`. Store public images under `assets/images/` by feature or seasonal preset, public PDFs in `assets/documents/`, and editable originals in `docs/sources/`.

## Development and Checks

- Run `./run` with Python 3 and open `http://127.0.0.1:8000/`. Use `./run 8080` to change the port. On Windows, run `py -3 -m http.server 8000 --bind 127.0.0.1` from the repository root.
- Run `git diff --check` before submitting changes. The site is served directly on Vercel with the **Other** preset and an empty build command.

## Coding Conventions

Use two-space indentation, single quotes and semicolons in JavaScript, and double quotes for HTML attributes. Use camelCase for JavaScript names and kebab-case for file names, CSS classes, and `data-*` hooks. Keep feature JavaScript and CSS in their own files. Update the Vietnamese translation key when changing English UI text.

Keep fetched markup behind the sanitizer in `assets/js/partial-sanitizer.js`. Keep credentials out of browser configuration and retain license files for vendored dependencies and artwork.

## Portfolio Rules

- Default to English and Dark Mode for first-time visits. Respect saved preferences and provide Vietnamese UI copy. Display the profile name without accents in English and with Vietnamese accents in Vietnamese.
- Keep profile data, CV path, Formspree endpoint, banner crop, audio defaults, and seasonal settings in `portfolio.config.js`. Preserve inactive seasonal assets so presets can be restored without rebuilding them.
- Keep CV viewing and downloading together in Resume and point both at the same PDF. Keep the About footer action for Contact. Reuse the same form from the floating Contact button. Validate required fields and email inline, preserve input on failure, and open a separate confirmation on success.
- Open external links and CV previews in a new tab with `rel="noopener"`. Open project and blog cards in their existing in-page dialogs. Keep project cards to one thumbnail and a centered title, with galleries and feature descriptions inside.
- Open blog articles full-screen on white with black text in either theme. Keep symmetric gutters, sentence-case titles, location and date, and English ASCII hashtags. Keep title search, hashtag filtering, and date sorting reusable across posts.
- Keep private projects free of source links unless the owner explicitly supplies one. Keep About's Tech Stack selective and use Resume for the full skills list.

## Testing

The repository ships without a test runner, lint configuration, or coverage threshold. Smoke-test the changed flow over HTTP on desktop and mobile. For shared UI changes, check English and Vietnamese, light and dark modes, and keyboard interaction. Mock Formspree responses when testing contact submissions locally.

## Commits and Pull Requests

Recent commits use short, direct subjects such as `fix XSS` and `add background`. Keep each change focused. In pull requests, summarize the change, record the checks performed, link any related issue, and include screenshots for visible changes.
