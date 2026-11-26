# Contributing to the OSLANG website

Contributions to the OSLANG website and documentation are welcome.

## Source of truth

The OSLANG 0.8 specification is the normative source for language behavior. Do not invent features, APIs, or signatures. When sources disagree, document the discrepancy rather than silently choosing an interpretation.

## Before you contribute

1. Read `README.md` — build process, source-of-truth rules, maintenance procedures.
2. Inspect `content/nav.json` for the information architecture.
3. Build locally with `node build.js` and verify pages render.
4. Keep changes targeted; do not break backward compatibility with existing documentation structure.

## Adding a documentation page

1. Create `content/pages/<section>/<id>.md`.
2. Register it in `content/nav.json` with `id`, `title`, `file`, `url`, `spec`, `summary`, `source`, `sourceUrl`, `sourceLabel`.
3. Run `node build.js`.
4. Commit and open a pull request.

## Code examples

- Use actual OSLANG 0.8 syntax.
- Only documented APIs.
- Label as illustrative unless executed and validated.
- Link to the corresponding reference page.

## Pull requests

- Run `node build.js` before committing.
- Review the complete diff.
- Do not commit unrelated changes.

## Code of conduct

Follow the OSB Foundation's community standards.
