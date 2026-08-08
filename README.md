# Good Pizza Storefront

A responsive pizza ordering experience built as a portfolio-ready React application. Users can browse a remote catalogue, filter and sort products, search by name, open product details and keep a persistent cart between sessions.

## Highlights

- Typed Redux Toolkit slices for catalogue, filters and cart state.
- URL-synchronised filters, sorting, pagination and debounced search.
- Lazy-loaded routes and reusable loading/error states.
- Persistent cart with defensive local-storage recovery.
- Configurable API endpoint through Vite environment variables.
- Unit tests plus automated lint, test, typecheck and build checks in GitHub Actions.

## Stack

React 19, TypeScript, Vite, Redux Toolkit, React Router, Axios, Sass, Vitest and ESLint.

## Local setup

Requirements: Node.js 20.19+ and npm 10+.

```bash
npm install
copy .env.example .env.local
npm run dev
```

`VITE_PIZZA_API_URL` is optional; the included default points to the public demo catalogue.

## Quality commands

```bash
npm run lint
npm run test
npm run typecheck
npm run build
npm run check
```
