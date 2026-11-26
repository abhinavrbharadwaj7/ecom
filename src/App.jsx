import { useEffect, useState } from 'react';
import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer, { Perks } from './components/Footer.jsx';
import Assistant from './components/Assistant.jsx';
import { CartDrawer, CompareBar, QuickView, SearchOverlay, Toasts } from './components/Overlays.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import CartPage from './pages/Cart.jsx';
import Checkout, { OrderSuccess } from './pages/Checkout.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Account from './pages/Account.jsx';
import Blog, { BlogPost } from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import Finder from './pages/Finder.jsx';
import ComparePage from './pages/Compare.jsx';
import { About, Faq, Features, NotFound } from './pages/Info.jsx';

function Layout() {
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const h = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true); } };
    const open = () => setSearch(true);
    document.addEventListener('keydown', h);
    document.addEventListener('sereno:search', open);
    return () => { document.removeEventListener('keydown', h); document.removeEventListener('sereno:search', open); };
  }, []);

  return (
    <div className="shell">
      <a href="#main" className="skip">Skip to content</a>
      {!isHome && <div className="shell__nav"><Header onSearch={() => setSearch(true)} /></div>}
      <main id="main">
        <Outlet context={{ openSearch: () => setSearch(true) }} />
      </main>
      <Perks />
      <Footer />
      <CartDrawer />
      <QuickView />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <CompareBar />
      <Assistant />
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:id" element={<Product />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order/:id" element={<OrderSuccess />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="account" element={<Account />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="contact" element={<Contact />} />
        <Route path="finder" element={<Finder />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="features" element={<Features />} />
        <Route path="about" element={<About />} />
        <Route path="faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
