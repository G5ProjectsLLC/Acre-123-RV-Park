# Acre 123 RV Park website

The website for Acre 123 RV Park, 711 Helena Rd, Karnes City, TX. Built with [Astro](https://astro.build) as a static site.

## Edit content

Most facts (phone, email, address, rates, site amperage, reviews) live in one file: `src/data/site.ts`.
Photos are in `src/assets/photos`; Astro resizes and converts them when the site builds.

| Section | File |
| --- | --- |
| Header and phone menu | `src/components/Header.astro` |
| First screen | `src/components/Hero.astro` |
| Rates | `src/components/Rates.astro` |
| About | `src/components/Stay.astro` |
| Amenities | `src/components/Amenities.astro` |
| Laundromat | `src/components/Laundromat.astro` |
| Park map | `src/components/ParkMap.astro` |
| Reviews | `src/components/Reviews.astro` |
| Request form | `src/components/RequestForm.astro` |
| Location and footer | `src/components/Footer.astro` |
| Colours, fonts, buttons | `src/styles/global.css` |

## Run it on your computer

Needs Node.js 22.23 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Build

```bash
npm run build
```

The finished site is written to `dist/`.

## Hosting on Render

Create a **Static Site** on Render from this repository:

- Build command: `npm install && npm run build`
- Publish directory: `dist`

The request form posts to FormSubmit, which emails `acre123rvpark@outlook.com` and then sends visitors to `/thanks/`.
