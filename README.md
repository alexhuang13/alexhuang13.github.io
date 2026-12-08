# alexhuang13.github.io
Official personal homepage of Zixun Huang.

## Homepage theme

Keep the sun/moon switch at the right edge of the homepage navigation, with the navigation links scrolling independently on narrow screens. The homepage follows the system color scheme until the reader chooses a theme. It shares the existing `digest-theme` preference with the research digest, restores that choice before first paint. Preserve the dark palette, keyboard-accessible switch, and light print palette when updating the homepage.

## Research Digest navigation

Keep the Research Digest link in the homepage navigation. Do not add a digest section or issue preview to the homepage; readers browse issues in the dedicated archive.

## Interaction style

Do not add mouse-following or touch-following glow effects. The shared reading-light CSS and JavaScript are retired compatibility files so previously published pages no longer display the effect. `node tools/site/reading-light.cjs` removes legacy asset includes from HTML pages, and the digest builder runs this cleanup automatically.
