# OSLANG Official Website and Documentation

This repository hosts the official OSLANG website and comprehensive documentation for **OSLANG language specification 0.8**.

- **Repository:** https://github.com/osb-foundation/osb.oslangsite
- **Documented language version:** OSLANG 0.8
- **Normative spec:** OSLANG 0.8 specification (https://github.com/osb-foundation/osb.oslang/blob/main/OSLANG-0.8-SPEC.md)

## What this site contains

- A polished, responsive landing page introducing OSLANG.
- A complete MDN-inspired technical documentation hierarchy (navigation, search, breadcrumbs, previous/next, syntax highlighting, copy-to-clipboard).
- Documentation covering the complete OSLANG 0.8 specification, traceable to authoritative sources.
- Downloads for the OSLANG runtime (not yet published) and the VS Code/VSCodium extension (v0.1.4, verified).
- Version history / changelog.
- OSB ecosystem relationship.

## Source-of-truth rules

- The OSLANG 0.8 specification is the normative source for language behavior.
- The interpreter/runtime is implementation evidence, not permission to invent semantics.
- No features from future language versions are introduced into the 0.8 reference.
- Discrepancies between sources are documented, not silently resolved.

## Local development

Prerequisites: Node.js (v20 recommended).

```bash
git clone https://github.com/osb-foundation/osb.oslangsite
cd osb.oslangsite
node build.js          # generates static HTML + search index
# Open index.html in a browser, or serve the folder:
npx serve .            # optional, for local HTTP serving
```

The build is dependency-free (plain Node.js, no npm packages required).

## Build process

`build.js` is a small static site generator:

1. Reads `content/nav.json` (information architecture + spec traceability) and `content/pages/*.md` (markdown content).
2. Converts markdown to HTML (headings, code fences, tables, blockquote callouts, lists, inline markup).
3. Applies lightweight OSLANG syntax highlighting to `osl` code fences.
4. Wraps each page in a shared layout: header, persistent hierarchical sidebar, breadcrumbs, table of contents, previous/next navigation.
5. Generates `assets/search/index.json` (client-side search index over all documentation articles).
6. Outputs static HTML to the repository root (GitHub Pages source).

## GitHub Pages configuration

- Publishing branch: `gh-pages` (deployed by the workflow).
- Workflow: `.github/workflows/gh-pages.yml` (builds with Node, uploads artifact, deploys to GitHub Pages).
- The site is deployable as a static site; no server-side backend is required.
- Search runs entirely in the browser against `assets/search/index.json`.

> The workflow is ready but no deployment is assumed to have occurred.

## How documentation pages are added

1. Add a markdown file to `content/pages/<section>/<id>.md`.
2. Register it in `content/nav.json` under the appropriate section, with `id`, `title`, `file`, `url`, `spec`, `summary`, `source`, `sourceUrl`, `sourceLabel`.
3. Run `node build.js` to regenerate all pages, the documentation index, and the search index.
4. Commit the changes.

Every doc page carries a `spec` tag and source citation so each feature is traceable to an authoritative specification.

## How navigation is maintained

Navigation is defined entirely in `content/nav.json` (hierarchical sections and pages). The sidebar is generated from it automatically. Active-article indication and expandable/collapsible sections are handled client-side in `assets/js/site.js`.

## How the search index is generated

`build.js` collects title, URL, section, summary, and stripped text content for every documentation page into `assets/search/index.json`. `assets/js/site.js` loads it and runs client-side search (no server backend). Rebuild after adding or changing pages.

## How code examples are validated

- Examples use actual OSLANG 0.8 syntax consistent with the official grammar and only documented APIs.
- Examples are labeled illustrative unless explicitly executed and validated.
- No official OSLANG 0.8 interpreter release is available, so examples have not been executed against a compliant runtime.
- The conformance corpus in `osb.oslang/tests/conformance/` is the authoritative behavioral reference for implementations.

## How language versions are managed

- This site documents OSLANG 0.8 exclusively.
- Version lineage is documented on the Version History page.
- Future versions, if documented, are explicitly versioned and not mixed into the 0.8 reference.
- `version.json` in `osb.oslang` tracks the implementation version (0.8.0), not the docs version.

## How runtime and VSIX downloads are updated

- The Downloads page lists the OSLANG interpreter/runtime status and the VS Code/VSCodium extension.
- VSIX asset: verify the actual downloadable asset on the GitHub release page (`osb-foundation/oslang.vscode/releases/tag/0.1.4`) before publishing a link — record name, size, and SHA-256 digest from the GitHub Release API. Do not guess URLs or checksums.
- Only verified official release artifacts are linked. Development binaries are never linked as stable releases.
- If no official runtime artifact exists, display the "Not yet available" state clearly.

## Repository contents

| Path | Purpose |
|---|---|
| `build.js` | Static site generator |
| `content/nav.json` | Information architecture + source traceability |
| `content/pages/*.md` | Markdown documentation content |
| `assets/css/site.css` | Styles |
| `assets/js/site.js` | Client behavior (nav, search, copy, TOC) |
| `assets/search/index.json` | Generated static search index |
| `*.html` | Generated static pages (root + docs/) |
| `.github/workflows/gh-pages.yml` | GitHub Pages deploy workflow |
| `404.html` | Custom 404 page |

## License

MIT License. See LICENSE.
