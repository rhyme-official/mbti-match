# Legacy language backup (2026-12-09)

Snapshot of the 18-language site taken from commit `eaccb40` (the latest 18-language state, tag `backup/pre-trilingual-18lang-audit-branch`; `main` is tag `backup/pre-trilingual-18lang` @ `c17008e`)
before the site was reduced to ko / en / ja. Excluded from the Eleventy build via `.eleventyignore`
and from test discovery (test files are stored as `*.js.txt`).

- `content/` — 180 article translations (12 articles x 15 removed languages)
- `source-snapshot/` — pre-change `script.js`, `index.html`, `style.css`, templates, pages, `src/_data/editorial.js`, CI,
  `src/assets/editorial-language.js`, tests, the previous sitemap and URL list
- `MANIFEST.sha256` — checksums (`sha256sum -c MANIFEST.sha256`)

Restore one language: copy `content/*.<lang>.md` back to `src/content/articles/`, and restore that
language's blocks from `source-snapshot/script.js` and `source-snapshot/src/_data/editorial.js`.
