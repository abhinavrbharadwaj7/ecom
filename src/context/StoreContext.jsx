import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/products.js';

const StoreContext = createContext(null);

const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(`sereno:${key}`);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const usePersisted = (key, fallback) => {
  const [v, setV] = useState(() => load(key, fallback));
  useEffect(() => {
    try { localStorage.setItem(`sereno:${key}`, JSON.stringify(v)); } catch { /* storage unavailable */ }
  }, [key, v]);
  return [v, setV];
};

export const COUPONS = { SERENO10: { type: 'pct', value: 10, label: '10% off' }, WELCOME20: { type: 'pct', value: 20, label: '20% off first order' }, FREESHIP: { type: 'ship', value: 0, label: 'Free express shipping' } };

export function StoreProvider({ children }) {
  const [cart, setCart] = usePersisted('cart', []);
  const [wishlist, setWishlist] = usePersisted('wishlist', []);
  const [compare, setCompare] = usePersisted('compare', []);
  const [viewed, setViewed] = usePersisted('viewed', []);
  const [orders, setOrders] = usePersisted('orders', []);
  const [user, setUser] = usePersisted('user', null);
  const [coupon, setCoupon] = usePersisted('coupon', null);
  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const toast = useCallback((text, kind = 'ok') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const addToCart = useCallback((id, opts = {}) => {
    const p = getProduct(id);
    if (!p) return;
    const size = opts.size || p.size;
    const engraving = opts.engraving || '';
    const key = `${id}|${size}|${engraving}`;
    const qty = opts.qty || 1;
    setCart((c) => {
      const ex = c.find((i) => i.key === key);
      if (ex) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, p.stock) } : i));
      return [...c, { key, id, size, engraving, qty, price: p.price }];
    });
    toast(`${p.series} added to your bag`);
    if (!opts.silent) setCartOpen(true);
  }, [setCart, toast]);

  const updateQty = (key, qty) => setCart((c) => (qty <= 0 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty } : i))));
  const removeFromCart = (key) => setCart((c) => c.filter((i) => i.key !== key));
  const clearCart = () => setCart([]);

  const toggleWishlist = (id) => {
    const p = getProduct(id);
    setWishlist((w) => {
      const on = w.includes(id);
      toast(on ? `Removed ${p.series} from wishlist` : `Saved ${p.series} to wishlist`, on ? 'info' : 'ok');
      return on ? w.filter((x) => x !== id) : [...w, id];
    });
  };
  const toggleCompare = (id) => {
    setCompare((c) => {
      if (c.includes(id)) return c.filter((x) => x !== id);
      if (c.length >= 4) { toast('You can compare up to 4 watches', 'info'); return c; }
      toast('Added to compare');
      return [...c, id];
    });
  };
  const trackView = useCallback((id) => setViewed((v) => [id, ...v.filter((x) => x !== id)].slice(0, 12)), [setViewed]);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
    const c = coupon ? COUPONS[coupon] : null;
    const discount = c?.type === 'pct' ? Math.round(subtotal * c.value) / 100 : 0;
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const freeShip = subtotal - discount >= 150 || c?.type === 'ship';
    return { subtotal, discount, count, freeShip };
  }, [cart, coupon]);

  const applyCoupon = (code) => {
    const k = code.trim().toUpperCase();
    if (COUPONS[k]) { setCoupon(k); toast(`Code ${k} applied — ${COUPONS[k].label}`); return true; }
    toast('That code is not valid', 'err');
    return false;
  };

  const placeOrder = (details) => {
    const order = { id: `SR-${Math.floor(100000 + Math.random() * 900000)}`, date: new Date().toISOString(), items: cart, status: 'Processing', ...details };
    setOrders((o) => [order, ...o]);
    setCart([]);
    setCoupon(null);
    return order;
  };

  const value = {
    cart, wishlist, compare, viewed, orders, user, coupon, toasts, totals, cartOpen, quickView, assistantOpen,
    setCartOpen, setQuickView, setAssistantOpen, setUser, setCoupon,
    addToCart, updateQty, removeFromCart, clearCart, toggleWishlist, toggleCompare, trackView, applyCoupon, placeOrder, toast,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
export const money = (n) => `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
