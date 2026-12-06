# Sayam Damor — A Playbill

Personal portfolio of Sayam Damor (Full-Stack Engineer · AI Builder), designed as a Victorian letterpress playbill / 1860s newspaper.

Built with **Next.js (App Router) + TypeScript**, CSS Modules, and `next/font` (self-hosted Google Fonts). Exported as a fully static site, so no server is needed.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & deploy

```bash
npm run build      # static export → ./out
npm start          # preview ./out locally
```

`./out` can be deployed to any static host. On **Vercel** or **Netlify**, import the repo and keep the defaults (Netlify: build command `npm run build`, publish directory `out`).

## Project structure

```
app/              layout (fonts, metadata), page, global styles
components/       one component + CSS Module per section
  Nav             sticky masthead; "Contents" drawer below 1120px
  Hero/HeroName   framed playbill; torn-newsprint hover on the name
  About           "The Daily Gazette"
  Exhibitions     project posters + ProjectModal
  Skills          specimen sheet
  CallingCard     typewriter contact form (mailto) + calling card
  Footer
lib/data.ts       all content: projects, skills, nav, contact links
public/assets/    engraved border, newsprint texture, portrait
docs/design-handoff/  original design brief and HTML reference
```

To change content (projects, skills, links), edit `lib/data.ts`.

## Credits

Hero border and newsprint texture come from an 1869 _FUN_ magazine page (public domain).
