# Orbit SoftLab website

Next.js 14 (App Router), TypeScript and Tailwind CSS 3.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

- `data/site.ts` holds the text: services, work, process, FAQ, team, contact details, open roles.
- `data/posts.ts` holds the articles, `data/legal.ts` the legal pages.
- `components/Logo.tsx` is the real logo, exported from the company Figma file. Do not redraw it.
- `public/media/` holds the films. Each has a still (`.webp`), two desktop videos (`.mp4`, `.av1.mp4`) and a smaller one for phones (`-m.mp4`).

## Before going live

- Team, phone, email, offices and roles are empty in `data/site.ts`. Previews show marked placeholders; the live site hides them until they are filled in.
- The contact form needs `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` in Vercel. Until then it tells visitors that the message was not sent.
- `WORK_LABEL` in `data/site.ts` switches the projects between "Built by PERI Studios" and "Concept project".

Pushing to `main` deploys to orbitsoftlab.com. Other branches get a preview.
