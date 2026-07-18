# legal-site

Static legal-doc site for Frank Chen apps.

## Structure

- `shared/`: shared CSS and JavaScript used by all legal pages
- `libriair/`: LibriAir legal documents and localized content
- `sudokuair/`: Sudoku Air legal documents and localized content
- `index.html`: simple landing page for local preview and GitHub Pages

## URL design

- `https://legal.frank-s-chen.link/libriair/privacy-policy.html?lang=en`
- `https://legal.frank-s-chen.link/libriair/privacy-policy.html?lang=zh-Hans`
- `https://legal.frank-s-chen.link/libriair/terms-and-conditions.html?lang=en`
- `https://legal.frank-s-chen.link/libriair/terms-and-conditions.html?lang=zh-Hans`
- `https://legal.frank-s-chen.link/sudokuair/privacy-policy.html?lang=en`
- `https://legal.frank-s-chen.link/sudokuair/privacy-policy.html?lang=zh-Hans`
- `https://legal.frank-s-chen.link/sudokuair/terms-and-conditions.html?lang=en`
- `https://legal.frank-s-chen.link/sudokuair/terms-and-conditions.html?lang=zh-Hans`
- `https://legal.frank-s-chen.link/sudokuair/support.html?lang=en`
- `https://legal.frank-s-chen.link/sudokuair/support.html?lang=zh-Hans`

The pages also provide an in-page language switcher. The switch updates the
`lang` query parameter so app links and browser shares stay stable.

## Adding another app

1. Create a new folder such as `another-app/`
2. Add:
   - `privacy-policy.html`
   - `terms-and-conditions.html`
   - `support.html`
   - `locales/en.json`
   - `locales/zh-Hans.json`
3. Reuse `../shared/styles.css` and `../shared/legal-page.js`
4. Add the app to `index.html`

## Notes

- Current Chinese text is intended as a product-ready draft. For stronger legal
  confidence, review it before publishing it as authoritative.
- If you want English to remain the controlling version, keep a note to that
  effect in the Chinese locale data.
