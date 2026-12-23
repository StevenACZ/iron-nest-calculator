# Changelog

## [Unreleased]

### Added

- Spanish page at `/es/` with its own title, description, canonical, social image, structured data, sitemap entry and `llms.txt`. Each address opens in its language, the language button keeps the shot cards on the table, and a saved Spanish choice is still respected.
- Branded 404 page in both languages.
- Image in the structured data of the calculator.

### Fixed

- Volleys in the history no longer use a long dash.
- The page title, its social title and the structured data name no longer use a long dash, and the description fits in search results.
- The page keeps its height while the calculator loads, and the header links and language button fit on small phones.
- Standard Tab navigation reaches every control and leaves the calculator. Charge, ammunition and destination choices announce their selected state.

### Changed

- README in English and Spanish with a preview image; development notes moved to `docs/development.md`.
- Use a single Bun lockfile, current Vue/Vite tooling, and repeatable formatting, type, build, SEO and dependency checks. Provide readable content when JavaScript is unavailable.
