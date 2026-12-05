# Repository Guidelines

## Project Structure & Module Organization

`server.js` configures the Express app and mounts API routes from `routes/`. Keep endpoint handlers grouped by resource (`products.js`, `orders.js`, `customers.js`, `reports.js`); place reusable business rules and data operations in `lib/`. The browser UI is under `public/` (`index.html`, `js/`, and `css/`). `data/db.json` is the local JSON-backed store, `config.js` holds runtime configuration, and `docs/architecture.svg` documents the design. There is no dedicated test directory currently.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm start` runs the server with Node.js. Open the local URL printed at startup (the port is configured in `config.js`).
- `npm test` is currently a placeholder that exits with an error; do not treat it as a passing test suite. No build or lint command is configured.
- For a quick syntax check of a changed JavaScript file, run `node --check path/to/file.js`.

## Coding Style & Naming Conventions

Use the existing CommonJS style (`require`/`module.exports`) and two-space indentation. Match nearby code: this project primarily uses `var` and traditional function expressions. Use camelCase for variables and functions, descriptive lowercase filenames, and resource-oriented route modules. Keep HTTP concerns in `routes/` and reusable calculations or persistence logic in `lib/`. Avoid adding dependencies for small utilities.

## Testing Guidelines

There is no test framework or coverage requirement configured. When adding tests, first establish a repeatable test command in `package.json`, and cover the affected behavior, especially pricing, inventory, ledger, and report calculations. Until then, manually exercise the relevant API or UI flow and confirm the JSON store remains valid; do not describe `npm test` as successful.

## Commits & Pull Requests

Git history is not present in this workspace, so no repository-specific commit format can be confirmed. Use short imperative commit subjects (for example, `Handle empty order items`). Pull requests should explain the user-visible change, summarize implementation choices, list verification performed, and include screenshots for UI changes. Link related issues when available.

## Security & Configuration

Keep credentials and machine-specific settings out of source control. Review `config.js` before changing server defaults. Treat `data/db.json` as application data: avoid committing local customer or order records, and preserve its JSON structure when modifying persistence behavior.
