import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';

const ProductsPage = lazy(() => import('./pages/productPage/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/productDetailsPage/ProductDetailsPage'));
const CartPage = lazy(() => import('./pages/cartPage/CartPage'));

function AppContent() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }} role="status" aria-live="polite">Loading...</div>}>
          <Routes>
            <Route path="/product/:productSlug/:productId" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/:categorySlug?/:categoryId?" element={<ProductsPage />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
