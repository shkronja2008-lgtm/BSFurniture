# BS Furniture — demo proposal

One-page demo website for **BS Furniture**, a carpentry and furniture workshop in Prishtina, Kosovo.
The site is written in Albanian and built with Next.js (App Router), React and plain CSS.

> **Demo note.** This is a proposal prepared for demonstration purposes — it is not the official
> website of BS Furniture. The footer of the page carries the same note. All photographs are
> illustrative stand-ins ("Shembull"), not completed projects of the workshop.

## Run it

Requires Node.js 20.9+ (built and tested on Node 26, npm 11).

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start          # http://localhost:3000
```

No environment variables, database or external services are needed. The page is statically
prerendered, fonts are self-hosted at build time, and the production build makes no third-party
requests.

## Page sections

| # | Section            | Anchor          | Notes |
|---|--------------------|-----------------|-------|
| 1 | Header             | —               | Brand, navigation, "Na kontaktoni" button; sticky, scroll-spy, hamburger menu below 1000px |
| 2 | Hero               | `#kreu`         | Headline "Mobilje sipas masës suaj", call button (`tel:`), gallery link, experience badge |
| 3 | About              | `#rreth-nesh`   | 15 years of experience; comfort, design and functionality pillars |
| 4 | Services           | `#sherbimet`     | Custom furniture construction; wardrobe construction and assembly |
| 5 | Gallery            | `#galeria`      | 6 illustrative images, each labelled "Shembull", with a lightbox (keyboard: ←/→, Esc) |
| 6 | How it works       | `#si-funksionon` | Four steps: Kontakt → Matje → Dizajn → Montim |
| 7 | Contact            | `#kontakti`      | Phone, address, hours and a Google Maps link |
| — | Footer             | —               | Demo disclaimer note and navigation |

## Real vs. placeholder content

- **From the brief (real):** business name, phone `+383 45 321 061`, address
  "Rruga Xhelal Mitrovica, Prishtinë 10000", hours Monday–Saturday 09:00–18:00, 15 years of
  experience, the two services, the "Na kontaktoni" button and the four process steps.
- **Placeholder (illustrative):** all 8 photos in `public/images/` are AI-generated stand-ins
  for the layout. Every gallery card and lightbox slide carries a "Shembull" badge, and the
  gallery intro states the images are not completed projects.
- **Deliberately absent:** prices, reviews, client counts, completed-project counts or any other
  invented claims.

## Project structure

```
app/
  layout.js            Fonts (Fraunces + Manrope), metadata, viewport, <html lang="sq">
  page.js              All page content: sections, copy, contact details, step/pillar lists
  globals.css          Full design system: tokens, components, breakpoints, reduced-motion
  icon.svg             Favicon ("BS" monogram)
  components/
    Header.js          Sticky header, scroll-spy, mobile menu (Esc / resize / inert)
    Gallery.js         Gallery grid + native <dialog> lightbox
    Reveal.js          Scroll-reveal via IntersectionObserver (skipped for reduced motion)
    icons.js           Inline stroke SVG icon set
public/images/         hero, about, 6 gallery images (JPEG, ~1.6 MB total)
next.config.mjs        images.unoptimized = true (no image optimizer / sharp needed)
```

## Editing content

- **Text and links:** everything lives in `app/page.js` — phone and map constants at the top
  (`PHONE_DISPLAY`, `PHONE_HREF`, `MAPS_URL`), and the `PILLARS`, `SVC_CUSTOM`, `SVC_WARDROBE`,
  `STEPS`, `FOOTER_LINKS` arrays. Gallery items are in `app/components/Gallery.js` (`ITEMS`);
  header links in `app/components/Header.js` (`LINKS`).
- **Colours and type:** dark warm palette built from CSS custom properties at the top of
  `app/globals.css`: surfaces `--cream`, `--paper`, `--surface`, `--deep`; text `--ink`,
  `--ink-2`, `--muted`; copper accents `--wood`, `--wood-dark`, `--gold-soft`; borders `--line`,
  `--line-strong`. Breakpoints are mobile-first at 480 / 620 / 640 / 760 / 920 / 1000 / 1120 px.
- **Images:** drop replacements into `public/images/` using the same file names. Gallery images
  are 900×1126 (4:5); hero and about are landscape with `object-fit: cover`. Real project photos
  can replace the stand-ins — remember to remove the "Shembull" badges from `Gallery.js` once
  genuine photos are in place.
- **Image optimizer:** `next.config.mjs` sets `images.unoptimized: true`, so `next/image` serves
  the files as-is (static imports still give intrinsic dimensions and prevent layout shift).
  Remove that flag if you deploy to a host with image optimization available.

## Accessibility and behaviour

- Semantic landmarks, skip link, single `h1`, labelled sections and buttons.
- Lightbox is a native modal `<dialog>`: focus moves into it, Esc and backdrop click close it,
  focus returns to the card that opened it, ←/→ arrows switch slides with wrap-around.
- Mobile menu traps nothing behind it (panel is `inert` when closed), closes on Esc, link click
  or resize to desktop, and locks body scroll while open.
- `prefers-reduced-motion` disables smooth scrolling, reveal animations and hover transforms.
- Works from 360 px up; no horizontal overflow at any tested width.

## Verification

Checked with a headless-Chrome CDP script (94 checks) against the production build at
360, 390, 768, 920, 980, 1024, 1100, 1199, 1280 and 1440 px: content and honesty checks,
dark-theme palette and text contrast (all key elements >= 4.5:1), overflow,
sticky header/scroll-spy, reveal-on-scroll, image loading, lightbox and mobile-menu
interaction, phone-link counts, reduced motion — all passing, with zero console errors, zero
failed requests and zero external hosts contacted.
