import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { COUPONS, money, useStore } from '../context/StoreContext.jsx';
import { getProduct } from '../data/products.js';
import { personalPicks } from '../ai/engine.js';

export function Summary({ shipping = null, children }) {
  const { totals, coupon, setCoupon, applyCoupon } = useStore();
  const [code, setCode] = useState('');
  const ship = shipping ?? (totals.freeShip ? 0 : 9);
  const tax = Math.round((totals.subtotal - totals.discount) * 0.08 * 100) / 100;
  const total = totals.subtotal - totals.discount + ship + tax;
  return (
    <aside className="summary">
      <h3>Order Summary</h3>
      <div className="row"><span>Subtotal ({totals.count} items)</span><b>{money(totals.subtotal)}</b></div>
      {totals.discount > 0 && <div className="row ok"><span>Discount ({coupon})</span><b>−{money(totals.discount)}</b></div>}
      <div className="row"><span>Shipping</span><b>{ship === 0 ? 'Free' : money(ship)}</b></div>
      <div className="row"><span>Estimated tax</span><b>{money(tax)}</b></div>
      <div className="row row--total"><span>Total</span><b>{money(total)}</b></div>
      {coupon ? (
        <div className="coupon coupon--on"><Icon.Check size={15} /> <b>{coupon}</b> · {COUPONS[coupon].label}<button className="linklike" onClick={() => setCoupon(null)}>Remove</button></div>
      ) : (
        <form className="coupon" onSubmit={(e) => { e.preventDefault(); if (applyCoupon(code)) setCode(''); }}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
          <button className="pill pill--sm">Apply</button>
        </form>
      )}
      <small className="muted">Try <b>SERENO10</b>, <b>WELCOME20</b> or <b>FREESHIP</b></small>
      {children?.(total)}
      <div className="paylogos"><span>VISA</span><span>Mastercard</span><span>AMEX</span><span>PayPal</span><span>Apple Pay</span></div>
    </aside>
  );
}

export default function CartPage() {
  const { cart, updateQty, removeFromCart, toggleWishlist, viewed, clearCart } = useStore();
  const nav = useNavigate();
  const picks = personalPicks([...cart.map((c) => c.id), ...viewed], cart.map((c) => c.id), 4);

  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Shopping Bag</span></div>
      <h1 className="serif display-sm">Shopping Bag</h1>
      {cart.length === 0 ? (
        <div className="empty empty--page">
          <Icon.Cart size={40} />
          <h3>Your bag is empty</h3>
          <p className="muted">Explore the collection or let our AI concierge find your match.</p>
          <div className="row-gap"><Link to="/shop" className="btn">Shop Watches</Link><Link to="/finder" className="btn btn--outline">Take the AI Quiz</Link></div>
        </div>
      ) : (
        <div className="checkout">
          <div className="bag">
            {cart.map((i) => {
              const p = getProduct(i.id);
              return (
                <div className="bagline" key={i.key}>
                  <Link to={`/product/${p.id}`}><img src={p.image} alt={p.name} /></Link>
                  <div className="bagline__info">
                    <span className="card__series">{p.series}</span>
                    <Link to={`/product/${p.id}`}><b>{p.model} - {i.size} MM</b></Link>
                    <small className="muted">{p.movement} · {p.strap} · {p.dial} dial</small>
                    {i.engraving && <small>Engraving: “{i.engraving}”</small>}
                    <div className="bagline__actions">
                      <button className="linklike" onClick={() => { toggleWishlist(p.id); removeFromCart(i.key); }}><Icon.Heart size={14} /> Move to wishlist</button>
                      <button className="linklike" onClick={() => removeFromCart(i.key)}><Icon.Trash size={14} /> Remove</button>
                    </div>
                  </div>
                  <div className="qty">
                    <button onClick={() => updateQty(i.key, i.qty - 1)} aria-label="Decrease"><Icon.Minus size={14} /></button>
                    <span>{i.qty}</span>
                    <button onClick={() => updateQty(i.key, Math.min(p.stock, i.qty + 1))} aria-label="Increase"><Icon.Plus size={14} /></button>
                  </div>
                  <b className="bagline__price">{money(i.price * i.qty)}</b>
                </div>
              );
            })}
            <div className="bag__foot"><Link to="/shop" className="link-arrow"><Icon.ArrowLeft size={15} /> Continue shopping</Link><button className="linklike" onClick={clearCart}>Clear bag</button></div>
          </div>
          <Summary>{() => <button className="btn btn--block" onClick={() => nav('/checkout')}>Proceed to Checkout</button>}</Summary>
        </div>
      )}
      <section className="section">
        <div className="section__head"><div><span className="tag"><Icon.Sparkle size={13} /> AI picks</span><h2 className="serif display-sm">Complete Your Collection</h2></div></div>
        <div className="grid grid--4">{picks.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </div>
  );
}
