# ShopVault – Product Listing App

A clean, responsive product listing interface built with React + Vite, powered by the FreeAPI Products API.

## Features

- 🛍️ Product grid with live data from `https://api.freeapi.app/api/v1/public/randomproducts`
- 🔍 Search products by title or category
- 🏷️ Filter by category tags
- ↕️ Sort by price, rating, or name
- ❤️ Wishlist (persisted in localStorage)
- 🛒 Cart with slide-out drawer
- 📄 Pagination
- 💀 Skeleton loading states
- ⚠️ Error handling with retry
- 📱 Responsive layout

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / .module.css
│   ├── Filters.jsx / .module.css
│   ├── ProductGrid.jsx / .module.css
│   ├── ProductCard.jsx / .module.css
│   └── Pagination.jsx / .module.css
├── App.jsx / App.module.css
├── main.jsx
└── index.css
```
