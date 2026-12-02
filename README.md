# Car Park Shading

Premium shade and shelter solutions website for Car Park Shading, based in Mabopane / Rosslyn, Pretoria and serving customers nationwide.

## Development

```bash
npm install
npm run dev
```

The site uses locally hosted CPS imagery and footage from `public/images/` and `public/videos/`. Run `npm run lint` and `npm run build` before deployment.

## Quote delivery

The static quote form opens WhatsApp with the completed customer and project details. No server endpoint or delivery secret is required.

## Deployment

This repository builds once as a platform-neutral static site.

```bash
npm ci
npm run build
```

The build output is `dist/`. It contains plain HTML, CSS, JavaScript, images, and videos and requires no application server.

### Cloudflare Pages

- Framework preset: None
- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Node version: use `.nvmrc` / Node `20.19.5`
- Branch: `main`
- Build watch paths: include `app/**`, `components/**`, `lib/**`, `public/**`, `next.config.ts`, `package.json`, `package-lock.json`, and `.nvmrc`
- Environment variable: set `NEXT_PUBLIC_SITE_URL` in the Pages dashboard
- Do not configure Workers, Wrangler bindings, KV, R2, D1, or an OpenNext adapter

Alternatively, `wrangler.toml` may point Pages at `dist/`, but no Worker source or runtime binding is required.

### Coolify

- Base Directory: repository root
- Build Pack: Dockerfile
- Dockerfile: `Dockerfile`
- Exposed port: `8080`
- Health check: `http://localhost:8080/healthz`
- Branch: `staging`
- Environment variable: set `NEXT_PUBLIC_SITE_URL` in the Coolify environment UI
- Docker build arguments: expose `NEXT_PUBLIC_SITE_URL` as a build argument in Coolify

Docker builds with the pinned Node version, exports the site, then serves only `dist/` through nginx on port 8080.

## Environment variables

Copy `.env.example` to `.env.local` for local development. Variables prefixed with `NEXT_PUBLIC_` are embedded into the static build, so set them before building on both platforms. Never put secrets in `NEXT_PUBLIC_*` variables.

## Branch strategy

- `main` deploys production to Cloudflare Pages.
- `staging` deploys staging or preview to Coolify.
- Run one build per commit on only one platform. Configure the other platform's branch or trigger filter so it does not build `main`/`staging` unexpectedly.

Do not serve both platforms on the same domain at the same time. Safe patterns are:

1. Proxied edge: Cloudflare as the public proxy in front of the Coolify origin.
2. Separate subdomains: for example `www.example.com` on Cloudflare and `staging.example.com` on Coolify.
