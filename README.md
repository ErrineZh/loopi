# Loopi

<div align="center">

Soft, responsive storefront concept for handmade crochet accessories, built with React, TypeScript, Tailwind CSS, React Router, and Vite.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-loopi--mocha.vercel.app-9f7a6b?style=for-the-badge)](https://loopi-mocha.vercel.app)
[![React](https://img.shields.io/badge/React-61dafb?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

</div>

![Loopi storefront preview](docs/preview.png)

## Overview

Loopi is a handmade crochet ecommerce storefront prototype designed around a warm editorial shopping experience. The app includes a marketing homepage, collection browsing, product detail pages, search, category filters, a cart drawer, and a dedicated cart page.

## Highlights

- Editorial landing page for new arrivals, bestsellers, story content, and customer testimonials
- Shop page with category filters, search query support, and seasonal/new-arrival filtering
- Product detail pages with image gallery, color selection, rating display, care/material/shipping tabs, and related products
- Cart context for add, remove, quantity update, subtotal, drawer state, and cart page rendering
- Responsive header with navigation, search overlay, account icon, and cart badge
- Tailwind-powered visual system with soft cream, sage, blush, and brown tones

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18, TypeScript |
| Routing | React Router DOM |
| Styling | Tailwind CSS, PostCSS |
| State | React Context, hooks |
| Product Data | Local TypeScript data model |
| Build / Deploy | Vite, Vercel |

## Demo

- Live site: [loopi-mocha.vercel.app](https://loopi-mocha.vercel.app)
- Repository: [github.com/ErrineZh/loopi](https://github.com/ErrineZh/loopi)

## Core Pages

| Route | Purpose |
| --- | --- |
| `/` | Brand landing page with hero, arrivals, story, and testimonials |
| `/shop` | Product collection with filtering and search |
| `/product/:id` | Product gallery, options, details, materials, care, and shipping |
| `/cart` | Cart summary and checkout-style order review |

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/        Header, footer, product cards, cart drawer, UI pieces
  context/           Cart state and cart actions
  data/              Product, media, and testimonial content
  pages/             Home, shop, product detail, cart
  types/             Shared TypeScript product/cart models
docs/
  preview.png        README preview image
```

## Image Note

Some demo product photographs are sourced from live handmade listings for visual prototyping. Before using this as a production storefront, confirm licensing or replace the images with owned product photography.
