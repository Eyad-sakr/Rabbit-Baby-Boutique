# NOX — Luxury Fashion E-Commerce

A modern, editorial-style e-commerce storefront for a fictional luxury fashion house — built with React and migrated to full TypeScript, with a custom shopping cart context, product catalog, and a refined authentication experience.

**Live Demo: [Live Demo](https://nox-e-commerce-three.vercel.app/)** · Built with React, TypeScript & Context API

---

## ✨ Overview

NOX is a concept e-commerce frontend for a luxury womenswear brand ("We sell art, not just fashion"). The project began as a JavaScript codebase and was fully migrated to TypeScript — including typing global state, refactoring components for correctness, and fixing a critical infinite re-render bug in the cart logic. It was built to demonstrate not just UI implementation, but the ability to work inside an existing codebase, identify real bugs, and leave it more maintainable than it was found.

## 🖼️ Preview

| Home                                                | Shop                                                |
| --------------------------------------------------- | --------------------------------------------------- |
| ![Home](./NOX/dist/assets/ScreenShots/nox-Home.png) | ![Shop](./NOX/dist/assets/ScreenShots/nox-Shop.png) |

| Product Detail                                            | Cart                                                |
| --------------------------------------------------------- | --------------------------------------------------- |
| ![Product](./NOX/dist/assets/ScreenShots/nox-Product.png) | ![Cart](./NOX/dist/assets/ScreenShots/nox-Cart.png) |

| Sign In                                              | Collection                                                  |
| ---------------------------------------------------- | ----------------------------------------------------------- |
| ![Sign In](./NOX/dist/assets/ScreenShots/SignIn.png) | ![Collection](./NOX/dist/assets/ScreenShots/collection.png) |

## 🚀 Features

- **Full Product Catalog** — browsable Shop and Collection pages with category and size filters
- **Persistent Shopping Cart** — quantity controls, live subtotal calculation, and item removal, powered by a custom `useCart` hook and React Context
- **Product Detail Pages** — dual-image display, pricing, and add-to-cart flow
- **Editorial Authentication UI** — a distinct luxury sign-in experience with split-panel layout and Cormorant Garamond typography
- **Fully Typed Codebase** — migrated from JavaScript to TypeScript, including typed `useReducer`, `createContext`, and `forwardRef`
- **Scoped Styling** — CSS scoped via `#nox-app` to prevent style bleed when running alongside other projects

## 🛠️ Tech Stack

- **React** + **TypeScript** — typed components, context, and hooks
- **Context API** + custom `useCart` hook — global cart state management
- **React Router** — client-side routing across Home, Shop, Collection, Cart, and Auth pages
- **CSS** — custom design system with a burgundy/cream luxury palette and Cormorant Garamond typography

## 🧩 Notable Technical Details

- **JavaScript → TypeScript migration** — set up `tsconfig.json`, renamed the codebase to `.tsx`/`.ts`, and typed previously-untyped state and props across the app
- **Fixed a critical infinite re-render bug** in the shopping cart context that was silently degrading performance
- **Performance optimization** — applied `React.memo` to prevent unnecessary re-renders in list-heavy components (product grids)
- **Standardized naming conventions** across components after a full code review of `ShoppingCartContext`, `Header`, `Shop`, `Collections`, `ProductList`, and `Cart`
- **CSS isolation** — scoped all styles under `#nox-app` so the storefront can run alongside unrelated projects (like a personal portfolio) without style conflicts

## 📂 Project Structure

```
src/
├── Component/         # Header, ProductCard, Cart items...
├── Context/            # ShoppingCartContext + useCart hook
├── Pages/             # Home, Shop, Collection, Cart, Login, Register, Product
├── data/               # Typed product data
└── styles/             # Scoped CSS design system
```

## 🏃 Running Locally

```bash
git clone https://github.com/<Eyad-sakr>/nox-e-commerce.git
cd nox-e-commerce
npm install
npm run dev
```

## 📌 Roadmap

- [ ] Unify the Register page UI with the Sign-in page's editorial design
- [ ] Add a functional search bar
- [ ] Build out the full checkout flow (shipping, payment, confirmation)
- [ ] Add a wishlist / favorites feature
- [ ] Connect to a real backend / product API

## 👤 Author

**Eyad**
Frontend Developer — React / TypeScript
Portfolio: Coming Soon(#) · GitHub: [https://github.com/Eyad-sakr](#) · LinkedIn: [https://www.linkedin.com/in/eyad-sakr-b21375318?utm_source=share_via&utm_content=profile&utm_medium=member_ios](#)

---

_This is a concept/demo project built for portfolio purposes. All products and pricing are placeholder data._
