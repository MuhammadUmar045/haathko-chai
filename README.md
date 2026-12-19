# Haathko Chai website prototype

Open `index.html` in any modern browser. No build step, no internet needed
(fonts are self-hosted; only the YouTube film and its poster load online).

## Structure

```
index.html            page markup, one <section> per part of the story
css/fonts.css         self-hosted Ultra, Spectral and Yellowtail
css/tokens.css        colours, type scale, spacing (change the brand here)
css/base.css          reset, typography, reveal-on-scroll
css/components.css    buttons, tabs, form fields, chips
css/sections.css      header, hero, ribbon, map, craft, teas, brew, garden, trade, footer
js/data.js            ALL content: teas, process steps, nutrition, gallery, licences, phone
js/core.js            tiny feature registry + shared scroll loop and helpers
js/features/*.js      one file per interactive section
js/main.js            boots everything
assets/img/           images cut from the box artwork (PDFs)
assets/img/gallery/   drop real photos here (see below)
```

## Common edits

- **Licence numbers**: fill `licences` in `js/data.js`. Empty values show "To be added".
- **Add a tea** (e.g. a white tea): add one object to `teas` in `js/data.js`.
  The tabs, product panel and brew timer pick it up automatically.
- **Real photos**: save them as `garden.jpg`, `fresh-leaves.jpg`, `processed-tea.jpg`,
  `brewed-cup.jpg` in `assets/img/gallery/`. Until then the box artwork is shown with a
  "Photo slot" tag.
- **Trade form**: it opens WhatsApp with the enquiry filled in. To send to a server or
  email service instead, replace the `window.open(...)` call in `js/features/trade.js`.
- **Colours / fonts**: `css/tokens.css`.

## Accessibility and motion

Keyboard focus is visible everywhere, tabs support arrow keys, and every animation
switches off when the visitor's system asks for reduced motion.
