# Retro Bella — React (Vite + React Router)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/

1. Copy your existing `Images` folder into `public/` → `public/Images/...` (also `bgvideo.mp4`).
   All paths are now `/Images/...` — the folder name is case-sensitive on Vercel.
2. Deploy on Vercel as a Vite project. `vercel.json` sends every route to index.html so refreshes work.

## Structure
- `src/context/Store.jsx` — cart, wishlist, login (replaces cart.js, wishlist.js, auth.js). Same localStorage keys.
- `src/data/products.js` — product list (swap for an API later).
- `src/components/` — Header, Footer, WishlistDrawer, CursorDot, Newsletter, ContactForm, SpotlightOptions.
- `src/pages/` — one component per old .html page. Routes: / /shop /lookbook /about /contact /cart /checkout /wishlist /login
- `src/styles/` — your original CSS. Page-only `<style>` blocks moved to `styles/pages/*.css`,
  scoped with `.pg-<route>` (added by Layout) so they don't leak into other pages.
- Old links like `/shop.html?category=party-wear` redirect to the new routes.
