import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductCard, { Stars } from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct, reviewsFor } from '../data/products.js';
import { matchScore, reviewSummary, similarTo, sizeAdvice } from '../ai/engine.js';
import { NotFound } from './Info.jsx';

function Gallery({ p }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(null);
  useEffect(() => setI(0), [p.id]);
  return (
    <div className="gallery">
      <div className="gallery__thumbs">
        {p.gallery.map((g, k) => <button key={g} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Image ${k + 1}`}><img src={g} alt="" /></button>)}
      </div>
      <div
        className="gallery__main"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}
        onMouseLeave={() => setZoom(null)}
      >
        {p.badge && <span className="badge">{p.badge}</span>}
        <img src={p.gallery[i]} alt={p.name} style={zoom ? { transformOrigin: zoom, transform: 'scale(1.8)' } : undefined} />
        <span className="gallery__hint">Hover to zoom</span>
      </div>
    </div>
  );
}

function SizeAdvisor({ p }) {
  const [cm, setCm] = useState(17);
  const a = sizeAdvice(cm, p);
  return (
    <div className="advisor">
      <div className="advisor__head"><Icon.Sparkle size={15} /><b>AI Size Advisor</b></div>
      <label className="advisor__row">
        <span>Your wrist</span>
        <input type="range" min="14" max="22" step="0.5" value={cm} onChange={(e) => setCm(Number(e.target.value))} aria-label="Wrist size in cm" />
        <b>{cm} cm</b>
      </label>
      <div className="advisor__viz">
        <div className="wrist" style={{ width: `${cm * 9}px` }}><div className="wrist__watch" style={{ width: `${p.size * 1.6}px`, height: `${p.size * 1.6}px` }} /></div>
      </div>
      <p><span className={`verdict verdict--${a.tone}`}>{a.verdict}</span> {a.text}</p>
    </div>
  );
}

function Reviews({ p }) {
  const { toast } = useStore();
  const [extra, setExtra] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, text: '' });
  const list = [...extra, ...reviewsFor(p)];
  const sum = reviewSummary(p);
  const dist = [5, 4, 3, 2, 1].map((s) => [s, s === 5 ? 72 : s === 4 ? 20 : s === 3 ? 5 : s === 2 ? 2 : 1]);
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.text.trim().length < 10) return toast('Please add your name and at least 10 characters', 'err');
    setExtra((x) => [{ name: form.name, rating: form.rating, title: 'Verified buyer', text: form.text }, ...x]);
    setForm({ name: '', rating: 5, text: '' });
    toast('Thanks! Your review has been posted.');
  };
  return (
    <div className="reviews">
      <div className="reviews__side">
        <div className="reviews__score"><b className="serif">{p.rating}</b><div><Stars value={p.rating} size={16} /><small>{p.reviews.toLocaleString()} reviews</small></div></div>
        {dist.map(([s, pct]) => <div key={s} className="bar"><span>{s}★</span><div><i style={{ width: `${pct}%` }} /></div><span>{pct}%</span></div>)}
        <div className="aisum">
          <div className="advisor__head"><Icon.Sparkle size={15} /><b>AI Review Summary</b></div>
          <p>{sum.text}</p>
          <small className="muted">{sum.pct}% of reviewers would recommend this watch.</small>
        </div>
      </div>
      <div className="reviews__list">
        {list.map((r, k) => (
          <div key={k} className="review">
            <div className="review__top"><b>{r.name}</b><Stars value={r.rating} /></div>
            <b className="review__title">{r.title}</b>
            <p>{r.text}</p>
          </div>
        ))}
        <form className="reviewform" onSubmit={submit}>
          <h4>Write a review</h4>
          <div className="stars-input">{[1, 2, 3, 4, 5].map((s) => <button type="button" key={s} onClick={() => setForm({ ...form, rating: s })} aria-label={`${s} stars`}><Icon.Star size={20} filled={form.rating >= s} /></button>)}</div>
          <input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-label="Your name" />
          <textarea placeholder="Share your experience…" rows="3" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} aria-label="Review" />
          <button className="btn">Post review</button>
        </form>
      </div>
    </div>
  );
}

export default function Product() {
  const { id } = useParams();
  const p = getProduct(id);
  const nav = useNavigate();
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare, trackView, viewed } = useStore();
  const [size, setSize] = useState(p?.size);
  const [qty, setQty] = useState(1);
  const [engrave, setEngrave] = useState(false);
  const [engraving, setEngraving] = useState('');
  const [tab, setTab] = useState('details');

  useEffect(() => { if (p) { trackView(p.id); setSize(p.size); setQty(1); setEngraving(''); setEngrave(false); setTab('details'); } }, [id]);
  const score = useMemo(() => (p ? matchScore(p, viewed) : 0), [p, viewed]);
  if (!p) return <NotFound />;

  const similar = similarTo(p, 4);
  const recent = viewed.filter((v) => v !== p.id).slice(0, 4).map(getProduct).filter(Boolean);
  const eta = new Date(Date.now() + 3 * 86400000).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const opts = { size, qty, engraving: engrave ? engraving.trim() : '' };

  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${p.category}`}>{p.category}</Link> / <span>{p.series}</span></div>
      <div className="pdp">
        <Gallery p={p} />
        <div className="pdp__info">
          <span className="eyebrow">{p.series} · {p.category}</span>
          <h1 className="serif">{p.model} - {size} MM</h1>
          <div className="rating"><Stars value={p.rating} /> <a href="#reviews" onClick={() => setTab('reviews')}>{p.rating} · {p.reviews.toLocaleString()} reviews</a></div>
          <div className="pdp__price">
            <b>{money(p.price)}</b>
            {p.oldPrice && <><s>{money(p.oldPrice)}</s><span className="save">Save {money(p.oldPrice - p.price)}</span></>}
          </div>
          <p className="muted small">or 4 interest-free payments of {money(+(p.price / 4).toFixed(2))}</p>
          <div className="match"><Icon.Sparkle size={14} /> <b>{score}% style match</b> <span className="muted">based on your browsing</span></div>
          <p className="pdp__desc">{p.description}</p>

          <div className="opt">
            <span className="opt__label">Case size</span>
            <div className="sizes">{p.sizes.map((s) => <button key={s} className={s === size ? 'is-on' : ''} onClick={() => setSize(s)}>{s} mm</button>)}</div>
          </div>
          <div className="opt">
            <label className="check"><input type="checkbox" checked={engrave} onChange={() => setEngrave(!engrave)} /> Add free caseback engraving</label>
            {engrave && <input className="engrave" maxLength={20} value={engraving} onChange={(e) => setEngraving(e.target.value)} placeholder="Up to 20 characters" aria-label="Engraving text" />}
          </div>

          <div className={`stock ${p.stock <= 8 ? 'stock--low' : ''}`}><i /> {p.stock <= 8 ? `Only ${p.stock} left — order soon` : 'In stock, ready to ship'}</div>

          <div className="buy">
            <div className="qty qty--lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><Icon.Minus size={16} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(p.stock, qty + 1))} aria-label="Increase"><Icon.Plus size={16} /></button>
            </div>
            <button className="btn btn--grow" onClick={() => addToCart(p.id, opts)}>Add to Bag</button>
            <button className={`iconbtn iconbtn--outline ${wishlist.includes(p.id) ? 'is-on' : ''}`} onClick={() => toggleWishlist(p.id)} aria-label="Wishlist"><Icon.Heart filled={wishlist.includes(p.id)} /></button>
            <button className={`iconbtn iconbtn--outline ${compare.includes(p.id) ? 'is-on' : ''}`} onClick={() => toggleCompare(p.id)} aria-label="Compare"><Icon.Compare /></button>
          </div>
          <button className="btn btn--outline btn--block" onClick={() => { addToCart(p.id, { ...opts, silent: true }); nav('/checkout'); }}>Buy it now</button>

          <ul className="assure">
            <li><Icon.Truck size={18} /> Free delivery by <b>{eta}</b></li>
            <li><Icon.Refresh size={18} /> Free 30-day returns</li>
            <li><Icon.Shield size={18} /> 2-year international warranty</li>
          </ul>
          <SizeAdvisor p={p} />
        </div>
      </div>

      <div className="ptabs" id="reviews">
        <div className="tabs">
          {[['details', 'Details'], ['specs', 'Specifications'], ['reviews', `Reviews (${p.reviews})`], ['shipping', 'Shipping & Care']].map(([k, l]) => <button key={k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{l}</button>)}
        </div>
        {tab === 'details' && (
          <div className="ptabs__body prose">
            <p>{p.description}</p>
            <p>Every {p.series} is assembled by hand, regulated in five positions and pressure-tested before it leaves our atelier. The case is finished in {p.caseMaterial.toLowerCase()} with alternating brushed and polished surfaces, while the {p.dial.toLowerCase()} dial is protected by scratch-resistant sapphire crystal with anti-reflective coating.</p>
            <div className="tags">{p.tags.map((t) => <span key={t}>#{t}</span>)}</div>
            <p><b>Perfect for:</b> {p.occasions.join(', ')}</p>
          </div>
        )}
        {tab === 'specs' && (
          <table className="specs">
            <tbody>
              {[['Reference', p.model], ['Case diameter', `${size} mm`], ['Case material', p.caseMaterial], ['Movement', p.movement], ['Dial', p.dial], ['Strap', p.strap], ['Crystal', 'Sapphire, anti-reflective'], ['Water resistance', p.water ? `${p.water} m / ${p.water / 10} ATM` : 'Not water resistant'], ['Gender', p.gender], ['Warranty', '2 years international']].map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
        )}
        {tab === 'reviews' && <Reviews p={p} />}
        {tab === 'shipping' && (
          <div className="ptabs__body prose">
            <p><b>Shipping.</b> Free standard shipping (3–5 days) on orders over $150. Express shipping (1–2 days) is $15. All orders are insured and require a signature.</p>
            <p><b>Returns.</b> Return unworn watches within 30 days for a full refund. Engraved watches are final sale.</p>
            <p><b>Care.</b> Wipe with a soft cloth, avoid magnets and extreme temperatures, and service automatic movements every 4–6 years. <Link to="/blog/caring-for-your-watch" className="u">Read the full care guide</Link>.</p>
          </div>
        )}
      </div>

      <section className="section">
        <div className="section__head"><div><span className="tag"><Icon.Sparkle size={13} /> AI recommendation</span><h2 className="serif display-sm">You May Also Like</h2></div></div>
        <div className="grid grid--4">{similar.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </section>
      {recent.length > 0 && (
        <section className="section">
          <h2 className="serif display-sm">Recently Viewed</h2>
          <div className="grid grid--4">{recent.map((x) => <ProductCard key={x.id} p={x} variant="dark" />)}</div>
        </section>
      )}

      <div className="stickybuy">
        <img src={p.image} alt="" />
        <div><small>{p.series}</small><b>{money(p.price)}</b></div>
        <button className="btn" onClick={() => addToCart(p.id, opts)}>Add to Bag</button>
      </div>
    </div>
  );
}
