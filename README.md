# VoltForge — PC Web Store

A demo online store for PC components, prebuilt PCs and accessories, built with **Next.js 16**, **React 19** and **Tailwind CSS 4**.

## Features

- 105 products across 16 categories (CPUs, GPUs, motherboards, RAM, storage, PSUs, cases, cooling, gaming PCs, workstations, office PCs, monitors, keyboards, mice, headsets, webcams)
- Faceted filtering: search, department, category, brand, price range, rating, in-stock, on-sale, plus spec filters per category (socket, VRAM, capacity, refresh rate, …) with live match counts
- 8 sort options, grid/list view, filters stored in the URL (shareable)
- Product pages with photo gallery and full spec table
- Slide-out cart drawer, cart page and checkout (demo only — no payment is taken)
- Cart saved in the browser (localStorage)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

> On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd run dev`.

## Project structure

- `src/lib/catalog.ts` — product data and categories
- `src/lib/images.ts` — product photos (Pexels photo IDs)
- `src/lib/filters.ts` — filtering and sorting logic
- `src/components/` — UI components (header, cart drawer, product card, shop filters…)
- `src/app/` — pages (home, shop, product, cart, checkout)

## Credits

Product photography from [Pexels](https://www.pexels.com) (free to use). Photos are illustrative and may not show the exact model.
