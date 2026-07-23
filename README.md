# LUXE Store

A premium, Apple/Tesla-inspired luxury e-commerce storefront built with React 19, TypeScript, Vite, and Tailwind CSS. Frontend-only — cart, wishlist, and checkout are simulated with local state and `localStorage`.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Testing

\`\`\`bash
npm test              # run once
npm run test:watch    # watch mode
npm run test:coverage # with coverage report
\`\`\`

## Linting & Formatting

\`\`\`bash
npm run lint
npm run format
\`\`\`

## Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Docker

\`\`\`bash
docker compose up -d --build
\`\`\`

The app will be available at `http://localhost:8080`.

## Notes

- All product data is mock data in `src/data/products.ts`; images are placeholder URLs.
- Cart, wishlist, and theme state persist to `localStorage` per-browser.
- Checkout is a simulated flow — no real payment is processed.
- The test suite covers core utilities (`formatCurrency`, `filterProducts`), hooks, and key components. Expand coverage further by adding tests for remaining pages as the app grows.