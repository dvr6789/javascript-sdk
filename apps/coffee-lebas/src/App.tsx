import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { Favorites } from './pages/Favorites';
import { Account } from './pages/Account';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Terms } from './pages/Terms';
import { SizeGuidePage } from './pages/SizeGuidePage';
import { Shipping } from './pages/Shipping';
import { TrackOrder } from './pages/TrackOrder';
import { WooExport } from './pages/WooExport';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="account" element={<Account />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="terms" element={<Terms />} />
        <Route path="size-guide" element={<SizeGuidePage />} />
        <Route path="shipping" element={<Shipping />} />
        <Route path="track-order" element={<TrackOrder />} />
        <Route path="woocommerce-export" element={<WooExport />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
