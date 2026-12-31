# BikeSale

A modern, responsive e-commerce storefront for browsing, comparing, and purchasing bicycles (Mountain, Road, Electric, Hybrid, Kids) and cycling accessories. Built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **React Router (`HashRouter`)**, preconfigured for automated **GitHub Pages** deployment.

## Features

- **Home Page**: High-impact hero banner, 4-column trust strip, 6-category browse grid, Best Sellers, New Arrivals, and validated newsletter signup.
- **Catalog / Shop Page**: Real-time search, sidebar (desktop) / drawer (mobile) filters for Category, Max Price, Brand, Frame Size, Rating, and Stock status, plus sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`).
- **Product Detail Page**: Multi-view gallery, color & frame size variant selectors, stock status, quantity stepper, technical specifications table, and related models.
- **Side-by-Side Bike Comparison**: Queue up to 3 bikes from any card or detail page to compare price, frame material, gears, brakes, wheel size, weight, motor/range, and warranty.
- **Cart Drawer, Cart Page & Mock Checkout**: Live cart badge, quantity controls, promo codes (`BIKE10` for 10% off, `TRAIL50` for $50 off $500+), calculated subtotal/discount/shipping/tax/total, validated checkout form, and order confirmation receipt.
- **Client-Side Persistence**: Cart, wishlist, comparison queue, applied promo code, and active filters persist automatically in `localStorage`.
- **GitHub Pages Ready**: Uses `HashRouter` (no 404 errors on refresh), environment-aware `base` path in `vite.config.ts`, automated GitHub Actions deployment workflow, and optional `gh-pages` manual deploy scripts.

## Folder Structure

```text
BikeSale/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automatic GitHub Pages CI/CD workflow
├── src/
│   ├── assets/images/          # Generated local studio product photography
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── CompareBar.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductVisual.tsx
│   │   └── Toast.tsx
│   ├── context/
│   │   └── StoreContext.tsx    # Cart, wishlist, compare, filters, promo state
│   ├── data/
│   │   └── bikes.ts            # 16 bikes & accessories with full specs
│   ├── pages/
│   │   ├── CartPage.tsx
│   │   ├── CatalogPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   └── WishlistPage.tsx
│   ├── types/
│   │   └── bike.ts
│   ├── utils/
│   │   └── format.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.ts
```

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

3. **Type-check and build for production**

   ```bash
   npm run lint
   npm run build
   ```

## Deploying to GitHub Pages (Recommended: GitHub Actions)

1. **Create a new GitHub repository** (for example, `BikeSale`) on GitHub without initializing a README or license.

2. **Push this project to the `main` branch**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: BikeSale storefront"
   git branch -M main
   git remote add origin https://github.com/<your-username>/BikeSale.git
   git push -u origin main
   ```

3. **Enable GitHub Pages via GitHub Actions**

   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.

4. **Verify the deployment**

   - Go to the **Actions** tab and confirm the **Deploy BikeSale to GitHub Pages** workflow finishes green.
   - Visit your live site at:

     ```text
     https://<your-username>.github.io/BikeSale/
     ```

   The workflow automatically sets `VITE_BASE_PATH=/${{ github.event.repository.name }}/`, so if you name your repository something other than `BikeSale`, assets will still resolve automatically.

## Alternative: Manual Deploy with `gh-pages`

1. Update `"homepage"` in `package.json` with your GitHub username and repository name:

   ```json
   "homepage": "https://<your-username>.github.io/BikeSale"
   ```

2. If your repository name differs from `BikeSale`, update the `build:gh-pages` script in `package.json` to match (`/YourRepoName/`).

3. Run:

   ```bash
   npm run deploy
   ```

4. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch** → `gh-pages` → `/ (root)`.

## Demo Promo Codes

- `BIKE10` — 10% off your order
- `TRAIL50` — $50 off orders with a subtotal of $500 or more
