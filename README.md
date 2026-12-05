# Skitii homepage redesign (assessment)

Homepage hero and "How Skitii Works", built from the Figma frame "Desktop v2". Not the official Skitii website.

## Run
Open `index.html`, or serve the folder: `python3 -m http.server`.

## Structure
- `index.html`: semantic markup
- `css/styles.css`: design tokens, mobile-first layout, desktop canvas (1024px and up)
- `js/main.js`: scaling, mobile menu, form
- `assets/`: WebP images exported from Figma

## Decisions
- Desktop reproduces the 1440px Figma frame and scales with the window; smaller screens use a stacked layout.
- Claims are limited to investigational status; HRV values are labelled sample data.
- The form uses Netlify Forms. On other hosts it reports that nothing was sent.
