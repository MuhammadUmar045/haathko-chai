# Haathko Chai — website

Next.js 16 (App Router, TypeScript). Handcrafted single-estate tea from Farabari Tea Garden, Dooars.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy on Vercel

Push this folder to GitHub, then in Vercel choose **Add New → Project → Import** the repo.
Vercel detects Next.js automatically; no settings or environment variables are needed.

## Structure

```
app/layout.tsx        fonts (self-hosted via next/font), metadata, global CSS
app/page.tsx          the page: one component per section
app/icon.png          favicon (Farabari seal)
components/           Header, Hero, Ribbon, Origin (map), Craft, Teas, Brew, Garden, Trade, Footer
components/TeaContext keeps "Our teas" and the brew timer on the same tea
lib/data.ts           ALL content: teas, steps, nutrition, gallery, licences, phone, address
lib/motion.ts         shared scroll loop, in-view and reduced-motion hooks
styles/tokens.css     colours, type scale, spacing (change the brand here)
styles/*.css          base, components, sections
public/images/        images cut from the box artwork
public/images/gallery drop real photos here (see below)
```

## Common edits

- **Licence numbers**: fill `licences` in `lib/data.ts`. Empty values show "To be added".
- **Add a tea**: add one object to `teas` in `lib/data.ts`. Tabs, product panel and brew timer pick it up.
- **Real photos**: save `garden.jpg`, `fresh-leaves.jpg`, `processed-tea.jpg`, `brewed-cup.jpg`
  in `public/images/gallery/`. Until then the box artwork shows with a "Photo slot" tag.
- **Trade form**: opens WhatsApp with the enquiry filled in. To send email or save enquiries instead,
  add a route handler (e.g. `app/api/enquiry/route.ts`) and call it from `submit()` in `components/Trade.tsx`.

Keyboard focus is visible everywhere, tabs support arrow keys, and all motion turns off when the
visitor's system asks for reduced motion.
