# Good Pizza Storefront

A responsive pizza ordering experience built as a portfolio-ready React application. Users can browse the catalogue, filter and sort products, search by name, open product details and keep a persistent cart between sessions.

**[Open the live demo](https://pizza-storefront-danilyoh.vercel.app)**

![Pizza storefront catalogue](docs/pizza-storefront.png)

## Highlights

- Typed Redux Toolkit slices for catalogue, filters and cart state.
- URL-synchronised filters, sorting, pagination and debounced search.
- Lazy-loaded routes and reusable loading/error states.
- Persistent cart with defensive local-storage recovery.
- Self-contained demo catalogue with an optional API endpoint through Vite environment variables.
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

`VITE_PIZZA_API_URL` is optional. Without it, the application uses the built-in demo catalogue, so local and hosted previews do not depend on a third-party training API.

## Quality commands

```bash
npm run lint
npm run test
npm run typecheck
npm run build
npm run check
```
