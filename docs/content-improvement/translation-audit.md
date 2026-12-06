# Translation audit — homepage and editorial UI

This audit records localization omissions found during the homepage and article UI review. No translations were added in this refinement batch.

## Accidental UI omissions to address in a later translation batch

- The homepage FAQ in `index.html` is hard-coded in Korean.
- Homepage category descriptions render `category.description` directly rather than using the localized `category*Description` messages already available in `src/_data/editorial.js`.
- The homepage methodology link text is hard-coded in Korean.
- The calculator footer's Columns link is hard-coded in Korean.
- The calculator footer policy and contact labels are hard-coded in Korean/English rather than using the existing editorial locale messages.
- `src/pages/about.njk` body copy is Korean-only.
- `src/pages/methodology.njk` body copy is Korean-only.
- The methodology link in `src/_includes/layouts/base.njk` is Korean-only.

These are implementation omissions, not evidence that the site should automatically publish machine translations. The future batch should reuse the existing `editorial.js` and `editorial-language.js` infrastructure rather than create a second dictionary.

## Intentional translation backlog

The following published Korean articles are intentionally Korean-only until reviewed translations are available:

- `communication-misunderstandings`
- `sixteen-types-without-stereotypes`

`relationship-conversation-start-en-draft.md` is an unpublished English draft and is not an indexable translation.

## Scope decisions

- No article publication statuses, canonical URLs, hreflang behavior, or existing translated article content were changed.
- No new translations were generated.
