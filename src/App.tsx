import {HashRouter, Route, Routes} from 'react-router-dom';
import {CartDrawer} from './components/CartDrawer';
import {CompareBar} from './components/CompareBar';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {Toast} from './components/Toast';
import {StoreProvider} from './context/StoreContext';
import {CartPage} from './pages/CartPage';
import {CatalogPage} from './pages/CatalogPage';
import {CheckoutPage} from './pages/CheckoutPage';
import {HomePage} from './pages/HomePage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {WishlistPage} from './pages/WishlistPage';

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-canvas text-ink">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<CatalogPage />} />
              <Route path="/bike/:slug" element={<ProductDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <CompareBar />
          <Toast />
        </div>
      </StoreProvider>
    </HashRouter>
  );
}
