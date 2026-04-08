# HomePloter MVP

A minimal **Next.js** web app for validating HomePloter: post–pre-contract communication between **real estate developers** and **apartment buyers** during construction.

## Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS**
- **Mock auth** + **client-side persisted data** (`localStorage`) — no database in this version

## Run locally

```bash
npm install
npm run dev
```

If `npm install` fails with a network error (`ECONNRESET`), retry the command or check your proxy/firewall settings. Node **20.19+** is recommended for ESLint 9; slightly older Node versions may still run the app with warnings.

### “Can’t open localhost” / `next` is not recognized

1. From the project folder run **`npm install`** (dependencies must finish installing).
2. Start the app with **`npm run dev`** and open **http://localhost:3000** in the browser while that terminal stays open.

The dev script uses the default Next.js dev server (not Turbopack). If you ever see Turbopack/WASM errors on Windows, avoid `next dev --turbopack` for this project.

### `Cannot find module 'fast-glob'` (or other missing modules)

Usually the install is incomplete or `node_modules` is corrupted. **Stop the dev server**, then from the project folder:

```bash
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

(PowerShell: `Remove-Item -Recurse -Force node_modules; Remove-Item package-lock.json`.)

`fast-glob` is also listed in `package.json` so it installs reliably for Tailwind’s content scanner.

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/login`.

## Demo login

Password for all demo accounts: **`demo`**

| Role        | Email                         |
|------------|-------------------------------|
| Developer  | `developer@homeploter.local`  |
| Buyer (Ana)| `ana@example.com`             |

Other seeded buyers: `marko@example.com`, `ivana@example.com`.

## Project structure

| Path | Purpose |
|------|---------|
| `src/lib/types.ts` | Domain types (`User`, `Project`, `Apartment`, `DocumentItem`, `ConstructionPhase`, `UpdateEntry`, materials, selections) |
| `src/lib/seed.ts` | Demo data (Green Residence Zagreb, Ana Kovač, B-12, phases, documents, etc.) |
| `src/lib/progress.ts` | Progress % and “current phase” from phase list |
| `src/context/AppStateContext.tsx` | Auth session + global state + `localStorage` persistence |
| `src/app/login` | Mock login |
| `src/app/developer/*` | Developer dashboard, apartments, documents, timeline, materials, updates |
| `src/app/buyer/*` | Buyer dashboard and the same feature areas (read/select) |
| `public/logo.png` | Product logo (copied from your asset) |

## Product flows (MVP)

1. **Developer** manages projects/units, assigns buyers, uploads document metadata, posts updates, edits phase status, defines material options.
2. **Buyer** sees their unit, progress, documents, timeline, updates, and saves one material choice per category.

Data survives refresh via `localStorage` keys `homeploter_v1` and `homeploter_session`. Clear site data in the browser to reset to seed content.

## Build

```bash
npm run build
npm start
```

## Note on documents

Uploads are **metadata only** (title, category, file name) — there is no file binary storage in this MVP. The structure is ready to plug in real storage later.
