# NOX — Modern Women Fashion

NOX is a frontend-only e-commerce UI for a modern women's fashion brand, built with React and TypeScript. The design follows a luxury editorial aesthetic — burgundy and gold palette, Cormorant Garamond typography, and split-panel auth screens.

> **Note:** This is a frontend project only — there is no backend/API. Cart state, filters, and forms are handled client-side (React state/Context), with no persistence or real authentication.

## Tech Stack

- **React** + **TypeScript**
- **Vite** — build tool and dev server
- **React Context** — cart state management
- Custom hooks (`useCart`)

## Pages

- **Home** — hero banner with CTA, "Collections" preview grid, "Customer Favorites" grid
- **Shop** — product grid with sidebar filters (Categories: Shirts, Trousers, Outerwear, Footwear, Accessories; Sizes: XS–XXL)
- **Collection** — full product catalog with item count and "Load More" pagination
- **Cart** — line items with quantity controls, order summary (subtotal, shipping, total), checkout button, empty-cart state
- **Login** — split-panel layout with email/password, "Remember me," "Forgot password," and guest browsing option
- **Register** — split-panel layout with full name, email, password, confirm password, and terms agreement

## Project Structure

```
src/
├── components/     # Reusable UI components
├── Context/        # React Context providers (e.g. cart)
├── hooks/          # Custom hooks (useCart, etc.)
├── Pages/          # Route-level pages (Home, Shop, Collection, Cart, Login, Register)
├── styles/         # Global and scoped CSS
├── data/           # Static/mock product data
├── ts/             # Shared TypeScript types
├── App.tsx
└── main.tsx
```

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Design System

| Element     | Value                          |
|-------------|---------------------------------|
| Primary     | Burgundy (`#4f1724`)           |
| Accent      | Gold (`#D4AF37`)               |
| Typography  | Cormorant Garamond (headings)  |
| Layout      | Split-panel, editorial spacing |
Contact


Contact

Live Site: [add link here]
Portfolio: [add link here]
Get in Touch (WhatsApp): [add link here]

## License

© 2026 NOX. Developed by Eyad Sakr.
