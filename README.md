# Omkar Bandarkar Portfolio

Next.js 16, React 19, TypeScript and CSS Modules. Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and then `npm start`.

## What to change where

| To change | Edit |
| --- | --- |
| Projects, captions, views, links, jobs, software | `data/portfolio.ts` |
| Hero, About and Skills text | `components/Hero.tsx`, `About.tsx`, `Skills.tsx` |
| Colours, spacing, base font size | `app/globals.css` |
| Card entrances and loops | `app/motion.css` |
| Montage scenes and their length | `components/reel-scenes.tsx` (`seconds`) |
| Letter movement | `poses` in `Hero.tsx` and `Contact.tsx` |
| Pictures | `public/img` |

Letters in `KineticWord` and the montage need a width entry in `lib/letters.ts`.
