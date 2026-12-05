# Repository guide

## Commands and verification

- Use Node 22 (`server/.nvmrc` and both Dockerfiles). `client/` and `server/` are independent npm packages with separate lockfiles; there is no root package/workspace. Run `npm ci` inside each package you need; the root lockfile is empty.
- Run commands from the relevant package directory:

  | Directory | Develop | Build | Production |
  | --- | --- | --- | --- |
  | `client/` | `npm run dev` (port **4080**) | `npm run build` | `npm run start` (default port 3000) |
  | `server/` | `npm run dev` (Strapi, default port **1337**) | `npm run build` (includes admin panel) | `npm run start` |

- For a TypeScript-only check after installing dependencies, run `npx tsc --noEmit --incremental false` inside the affected package. Neither package defines a test or typecheck script; no test suite is checked in.
- `client` exposes `npm run lint` (`next lint`), but has no checked-in ESLint configuration or ESLint dependency. Do not assume lint is configured for unattended verification.
- Both READMEs are scaffold docs; the client README's port 3000 and `app/page.tsx` entrypoint do not describe development here.

## Frontend wiring

- Next.js 15 / React 19 uses `client/src/app/[locale]/layout.tsx` and `page.tsx`. `@/*` resolves to `client/src/*`.
- Locale routing lives in `client/src/i18n/`: `kk` (default), `ru`, `en`; automatic locale detection is disabled. Use the locale-aware navigation exports from `@/i18n/navigation`. UI messages are in `client/messages/{kk,ru,en}.json`; CMS content is requested separately with a `locale` parameter.
- Data helpers in `client/src/shared/rest/get/` use endpoint names from `src/config/endpoints.ts` and two Axios clients from `src/config/instance.ts`: `ADM_URL` targets `https://admission-api.shokan.edu.kz/api/`, while `Program` targets `https://shokan.edu.kz/api/v2/`. These URLs are hard-coded; starting local Strapi does not redirect frontend requests to it.
- Separately, `client/next.config.ts` rewrites both `/api/*` and `/:locale/api/*` to `https://shokan.edu.kz/api/*`. Check both rewrites and Axios base URLs when changing API routing.
- Preserve API spellings such as `reseptions` and `questions-statics`; they are existing endpoint identifiers.
- Tailwind 4 uses `@tailwindcss/postcss`; theme tokens are defined in `client/src/app/[locale]/globals.css` via `@theme inline`, not a Tailwind JS config.
- SVG imports are React components via SVGR; use `*.svg?url` for a URL import (`client/next.config.ts`). The production Docker image depends on Next's `output: "standalone"`.

## Strapi and local infrastructure

- Strapi 5 content models live in `server/src/api/*/content-types/*/schema.json`; reusable components live in `server/src/components/`. Edit these sources rather than `server/types/generated/*.d.ts`. Client response types in `client/src/shared/types/` are maintained separately.
- `server/config/database.ts` defaults to **PostgreSQL**, despite the SQLite dependency. Configure through `DATABASE_CLIENT` and the `DATABASE_*` environment variables; SQLite is an explicitly selectable alternative.
- Root `docker-compose.yml` runs production builds, exposes client 3000 / server 1337, loads `server/.env`, and persists `server/public/uploads`. Its database service is commented out, so Compose does not provision PostgreSQL.
- `server/scripts/seed.js` (`npm run seed:example`) is leftover blog-template seeding: it imports author/article/about models absent from the current API tree. It is not admission-data setup.
