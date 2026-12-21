# VoltForge — PC Web Store

A demo online store for PC components, prebuilt PCs and accessories, built with **Next.js 16**, **React 19**, **Tailwind CSS 4** and **MongoDB**.

## Features

- 105 products across 16 categories (CPUs, GPUs, motherboards, RAM, storage, PSUs, cases, cooling, gaming PCs, workstations, office PCs, monitors, keyboards, mice, headsets, webcams)
- Faceted filtering: search, department, category, brand, price range, in-stock, on-sale, plus spec filters per category (socket, VRAM, capacity, refresh rate, …) with live match counts
- 6 sort options, grid/list view, filters stored in the URL (shareable)
- Product pages with photo gallery and full spec table
- Slide-out cart drawer, cart page and checkout (demo only — no payment is taken)
- Cart saved in the browser (localStorage)
- Products stored in MongoDB
- Accounts: sign up, sign in and sign out with email and password

## Run locally

1. Copy `.env.example` to `.env.local` and fill in your MongoDB connection string.
2. Install, load the products into the database (once), and start:

```bash
npm install
npm run db:seed
npm run dev
```

`npm run db:seed` adds missing products and creates the indexes. It never overwrites products that are already in the database, so your edits there are kept. Product changes made in the database show up on the site within an hour (the server caches the catalog).

Then open http://localhost:3000.

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd run dev`.

## Project structure

- `scripts/seed.mts` — the product catalog loaded into MongoDB
- `src/lib/catalog.ts` — categories
- `src/lib/products.ts` — reads products from MongoDB
- `src/lib/auth.ts`, `src/app/actions.ts` — accounts and sessions
- `src/lib/images.ts` — product photos (Pexels photo IDs)
- `src/lib/filters.ts` — filtering and sorting logic
- `src/components/` — UI components (header, cart drawer, product card, shop filters…)
- `src/app/` — pages (home, shop, product, cart, checkout)

## Credits

Product photography from [Pexels](https://www.pexels.com) (free to use). Photos are illustrative and may not show the exact model.
