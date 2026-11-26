import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct, products } from '../data/products.js';
import { personalPicks, searchProducts } from '../ai/engine.js';
import { Stars } from './ProductCard.jsx';
import * as Icon from './Icons.jsx';

function useEsc(open, close) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [open, close]);
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, totals, addToCart, viewed } = useStore();
  const close = () => setCartOpen(false);
  useEsc(cartOpen, close);
  const nav = useNavigate();
  const toFree = Math.max(0, 150 - (totals.subtotal - totals.discount));
  const upsell = useMemo(() => personalPicks([...cart.map((i) => i.id), ...viewed], cart.map((i) => i.id), 2), [cart, viewed]);

  return (
    <div className={`drawer ${cartOpen ? 'is-open' : ''}`} aria-hidden={!cartOpen}>
      <div className="drawer__scrim" onClick={close} />
      <aside className="drawer__panel" role="dialog" aria-label="Shopping bag">
        <div className="drawer__head">
          <h3>Your Bag <span className="muted">({totals.count})</span></h3>
          <button className="iconbtn iconbtn--light" onClick={close} aria-label="Close"><Icon.Close /></button>
        </div>
        {cart.length > 0 && (
          <div className="shipbar">
            <p>{toFree > 0 ? <>You're <b>{money(toFree)}</b> away from free shipping</> : <><Icon.Check size={14} /> You've unlocked <b>free shipping</b></>}</p>
            <div className="shipbar__track"><span style={{ width: `${Math.min(100, ((totals.subtotal - totals.discount) / 150) * 100)}%` }} /></div>
          </div>
        )}
        <div className="drawer__body">
          {cart.length === 0 ? (
            <div className="empty">
              <Icon.Cart size={36} />
              <p>Your bag is empty.</p>
              <button className="btn" onClick={() => { close(); nav('/shop'); }}>Start Shopping</button>
            </div>
          ) : cart.map((i) => {
            const p = getProduct(i.id);
            return (
              <div className="line" key={i.key}>
                <Link to={`/product/${p.id}`} onClick={close}><img src={p.image} alt={p.name} /></Link>
                <div className="line__info">
                  <span className="card__series">{p.series}</span>
                  <b>{p.model} · {i.size} MM</b>
                  {i.engraving && <small className="muted">Engraving: “{i.engraving}”</small>}
                  <div className="qty">
                    <button onClick={() => updateQty(i.key, i.qty - 1)} aria-label="Decrease"><Icon.Minus size={14} /></button>
                    <span>{i.qty}</span>
                    <button onClick={() => updateQty(i.key, Math.min(p.stock, i.qty + 1))} aria-label="Increase"><Icon.Plus size={14} /></button>
                  </div>
                </div>
                <div className="line__end">
                  <b>{money(i.price * i.qty)}</b>
                  <button className="linklike muted" onClick={() => removeFromCart(i.key)}><Icon.Trash size={15} /></button>
                </div>
              </div>
            );
          })}
          {cart.length > 0 && upsell.length > 0 && (
            <div className="upsell">
              <h6><Icon.Sparkle size={13} /> AI picks to pair with your bag</h6>
              {upsell.map((p) => (
                <div className="upsell__item" key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div><small>{p.series}</small><b>{money(p.price)}</b></div>
                  <button className="pill pill--sm" onClick={() => addToCart(p.id, { silent: true })}>Add</button>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer__foot">
            <div className="row"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
            {totals.discount > 0 && <div className="row ok"><span>Discount</span><b>−{money(totals.discount)}</b></div>}
            <button className="btn btn--block" onClick={() => { close(); nav('/checkout'); }}>Checkout</button>
            <button className="btn btn--outline btn--block" onClick={() => { close(); nav('/cart'); }}>View Bag</button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function QuickView() {
  const { quickView, setQuickView, addToCart, toggleWishlist, wishlist } = useStore();
  const close = () => setQuickView(null);
  useEsc(!!quickView, close);
  const p = quickView ? getProduct(quickView) : null;
  if (!p) return null;
  return (
    <div className="modal is-open" role="dialog" aria-label={`Quick view ${p.name}`}>
      <div className="modal__scrim" onClick={close} />
      <div className="modal__panel qv">
        <button className="iconbtn iconbtn--light modal__x" onClick={close} aria-label="Close"><Icon.Close /></button>
        <img src={p.image} alt={p.name} className="qv__img" />
        <div className="qv__info">
          <span className="eyebrow">{p.series}</span>
          <h2 className="serif">{p.model} - {p.size} MM</h2>
          <div className="rating"><Stars value={p.rating} /> <span>{p.rating} ({p.reviews} reviews)</span></div>
          <p className="price">{money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}</p>
          <p className="muted">{p.description}</p>
          <ul className="specs-mini">
            <li><span>Movement</span>{p.movement}</li><li><span>Strap</span>{p.strap}</li>
            <li><span>Water</span>{p.water ? `${p.water}m` : '—'}</li><li><span>Case</span>{p.caseMaterial}</li>
          </ul>
          <div className="qv__actions">
            <button className="btn" onClick={() => { addToCart(p.id); close(); }}>Add to Bag — {money(p.price)}</button>
            <button className={`iconbtn iconbtn--outline ${wishlist.includes(p.id) ? 'is-on' : ''}`} onClick={() => toggleWishlist(p.id)} aria-label="Wishlist"><Icon.Heart filled={wishlist.includes(p.id)} /></button>
          </div>
          <Link to={`/product/${p.id}`} onClick={close} className="link-arrow">View full details <Icon.ArrowRight size={15} /></Link>
        </div>
      </div>
    </div>
  );
}

const TRENDING = ['Black dial automatic', 'Diver under $300', 'Rose gold gift for her', 'Leather dress watch', 'Chronograph'];

export function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');
  const [listening, setListening] = useState(false);
  const input = useRef(null);
  const nav = useNavigate();
  useEsc(open, onClose);
  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 50); else setQ(''); }, [open]);
  const results = useMemo(() => searchProducts(q).slice(0, 6), [q]);
  const semantic = q && results.length && !products.some((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  const voice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setQ('Voice search is not supported in this browser'); return; }
    const r = new SR(); r.lang = 'en-US';
    r.onresult = (e) => setQ(e.results[0][0].transcript);
    r.onend = () => setListening(false);
    setListening(true); r.start();
  };
  const submit = (e) => { e.preventDefault(); if (!q.trim()) return; onClose(); nav(`/shop?ai=${encodeURIComponent(q)}`); };

  if (!open) return null;
  return (
    <div className="search" role="dialog" aria-label="Search">
      <div className="search__scrim" onClick={onClose} />
      <div className="search__panel">
        <form onSubmit={submit} className="search__bar">
          <Icon.Sparkle />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder='Search or describe it — "blue watch for a wedding under $300"' aria-label="Search watches" />
          <button type="button" className={`iconbtn iconbtn--light ${listening ? 'is-live' : ''}`} onClick={voice} aria-label="Voice search"><Icon.Mic /></button>
          <button type="button" className="iconbtn iconbtn--light" onClick={onClose} aria-label="Close"><Icon.Close /></button>
        </form>
        {!q && (
          <div className="search__trending">
            <h6>Trending searches</h6>
            <div className="chips">{TRENDING.map((t) => <button key={t} className="chip" onClick={() => setQ(t)}>{t}</button>)}</div>
          </div>
        )}
        {q && (
          <>
            {semantic ? <p className="search__note"><Icon.Sparkle size={14} /> No exact name match — here's what our AI understood from your description:</p> : null}
            <div className="search__results">
              {results.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} onClick={onClose} className="sresult">
                  <img src={p.image} alt={p.name} />
                  <div><small>{p.series}</small><b>{p.model} · {p.size}mm</b><span>{p.category} · {p.strap} · {money(p.price)}</span></div>
                </Link>
              ))}
              {results.length === 0 && <p className="muted">No watches found. Try “automatic”, “leather” or “under $200”.</p>}
            </div>
            {results.length > 0 && <button className="btn btn--outline" onClick={submit}>See all results for “{q}”</button>}
          </>
        )}
      </div>
    </div>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className={`toast toast--${t.kind}`}>{t.kind === 'err' ? <Icon.Close size={15} /> : <Icon.Check size={15} />} {t.text}</div>)}
    </div>
  );
}

export function CompareBar() {
  const { compare, toggleCompare } = useStore();
  if (compare.length === 0) return null;
  return (
    <div className="comparebar">
      <div className="comparebar__items">
        {compare.map((id) => { const p = getProduct(id); return (
          <div key={id} className="comparebar__item"><img src={p.image} alt={p.name} /><button onClick={() => toggleCompare(id)} aria-label="Remove"><Icon.Close size={12} /></button></div>
        ); })}
      </div>
      <span>{compare.length}/4 selected</span>
      <Link to="/compare" className="pill pill--light">Compare now</Link>
    </div>
  );
}
