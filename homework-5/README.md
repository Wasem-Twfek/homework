# Homework 5 — Product catalog in React

**Completion:** Basic and advanced sections.

A responsive product catalog built with Vite, React, TypeScript, React Router, and Tailwind CSS. The application loads products from DummyJSON, supports client-side name search, displays individual product pages, and keeps a session-only favorites list.

## Data source

- **API:** DummyJSON
- **Request:** `GET https://dummyjson.com/products?limit=30`
- **Response:** an object containing a `products: Product[]` array.
- **Product fields used:** `id`, `title`, `category`, and `price`.
- Only the required list endpoint is requested. Search and product pages use the already-loaded array. No product images, currency labels, or price conversions are added.
- `public/data/products-fallback.json` is provided by the starter for manual local debugging only. The submitted application does not automatically fall back to it.

## Routes

| Path | Page |
|---|---|
| `/` | Product catalog and search |
| `/favorites` | Favorites list and live counter |
| `/products/:id` | Product details from the loaded array |
| `*` | Route not found page |

Favorites are held in React state, avoid duplicates, and update the navigation counter immediately. They are intentionally **not saved after a page refresh**, as required by the assignment.

## Run locally

```bash
npm ci
npm run build
npm run dev
```

## Assignment requirements

- Loading, HTTP/network error handling, and the required empty / short / no-match search messages.
- Case-insensitive client-side search by product title, with `trim()` applied on submit.
- Responsive layout: one column on narrow screens and multiple columns on wider screens.
- Typed product and component props; no `any`, Context, custom hooks, `useReducer`, memoization, or `localStorage`.
- Shared product and favorites state across routes.

## Testing status

The implementation follows all six scenarios in the assignment's **How to check the work** section (scenarios 1–4 for the basic part and 5–6 for the advanced part). Browser-only checks such as offline mode and viewport resizing should be repeated in the instructor's browser environment.
