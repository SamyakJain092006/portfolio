# portfolio

Personal site of Samyak Jain: payments & trading systems, low-latency C++/Rust, RL evaluation infrastructure.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · zero runtime dependencies beyond React/Next. Every route is statically prerendered.

## Editing content

All copy lives in [`src/content.ts`](src/content.ts): name, tagline, about, projects (incl. metrics strip and status badge), achievements, journey, skills and contact. Components only read from it, and the `/terminal` page uses the same data.

- **Add a project:** append to `projects`. `slug` is what `cat <slug>` uses in the terminal. `date`, `links` (e.g. live demo, docs), `metrics`, `findings`, `status` and `featured` are optional.
- **Resume:** drop the PDF at `public/Samyak_Jain_Resume.pdf`. The resume links (header, contact, `resume` command) appear automatically on the next build.
- **Domain:** set `NEXT_PUBLIC_SITE_URL` (or edit `site.url`) so canonical URLs, sitemap and Open Graph tags point at the right host.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy

```bash
vercel --prod
```
