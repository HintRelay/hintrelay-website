# HintRelay Website

Static Astro site with React, shadcn/ui, Tailwind CSS and Starlight. This independent build needs no private repositories, cloud credentials or hosted API.

## Development

Use Node.js 24 or newer and pnpm 10.15.1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `/` for the landing page and `/docs/` for the developer guide. Set `PUBLIC_DASHBOARD_URL` to your HTTPS dashboard URL at build time to show a sign-in link. Without it, the site provides a contact link. Run `pnpm check` for diagnostics and a static build. Preview `dist/` with `pnpm preview`.

## Editing

Keep public pages in `src/pages`, developer guides in `src/content/docs` and approved static files in `public`. The blog, changelog and integration directories are reserved for later work. Use semantic tokens in `src/styles/global.css` and review any generated shadcn/ui changes. This neutral starter does not set the final brand identity.
