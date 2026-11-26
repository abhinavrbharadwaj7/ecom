import { Link } from 'react-router-dom';
import { Stars } from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct, products } from '../data/products.js';

export default function ComparePage() {
  const { compare, toggleCompare, addToCart } = useStore();
  const items = compare.map(getProduct).filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="page">
        <div className="crumbs"><Link to="/">Home</Link> / <span>Compare</span></div>
        <div className="empty empty--page">
          <Icon.Compare size={40} />
          <h3>Nothing to compare yet</h3>
          <p className="muted">Tap the compare icon on up to four watches, or start with a popular pair:</p>
          <div className="row-gap">
            <button className="btn" onClick={() => ['sp-x55', 'om-600', 'md-s39'].forEach((id) => toggleCompare(id))}>Compare top sports watches</button>
            <Link to="/shop" className="btn btn--outline">Browse watches</Link>
          </div>
        </div>
      </div>
    );
  }

  const value = [...items].sort((a, b) => b.rating / b.price - a.rating / a.price)[0];
  const water = [...items].sort((a, b) => b.water - a.water)[0];
  const rated = [...items].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)[0];
  const rows = [
    ['Price', (p) => <b>{money(p.price)}</b>], ['Rating', (p) => <><Stars value={p.rating} /> {p.rating}</>], ['Category', (p) => p.category],
    ['Movement', (p) => p.movement], ['Case size', (p) => `${p.size} mm`], ['Case material', (p) => p.caseMaterial], ['Dial', (p) => p.dial],
    ['Strap', (p) => p.strap], ['Water resistance', (p) => (p.water ? `${p.water} m` : '—')], ['Best for', (p) => p.occasions.join(', ')],
  ];

  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Compare</span></div>
      <h1 className="serif display-sm">Compare Watches</h1>
      {items.length > 1 && (
        <div className="verdict-box">
          <div className="advisor__head"><Icon.Sparkle size={15} /><b>AI Verdict</b></div>
          <p><b>Best value:</b> {value.series} offers the highest rating per dollar. <b>Most capable in water:</b> {water.series} ({water.water}m). <b>Owners' favourite:</b> {rated.series} at {rated.rating}★ from {rated.reviews.toLocaleString()} reviews.</p>
        </div>
      )}
      <div className="cmp-wrap">
        <table className="cmp">
          <thead>
            <tr>
              <th />
              {items.map((p) => (
                <th key={p.id}>
                  <button className="cmp__x" onClick={() => toggleCompare(p.id)} aria-label="Remove"><Icon.Close size={14} /></button>
                  <Link to={`/product/${p.id}`}><img src={p.image} alt={p.name} /></Link>
                  <small className="card__series">{p.series}</small>
                  <b>{p.model}</b>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([l, fn]) => <tr key={l}><th>{l}</th>{items.map((p) => <td key={p.id}>{fn(p)}</td>)}</tr>)}
            <tr><th /> {items.map((p) => <td key={p.id}><button className="btn btn--block" onClick={() => addToCart(p.id)}>Add to Bag</button></td>)}</tr>
          </tbody>
        </table>
      </div>
      {items.length < 4 && (
        <div className="section">
          <h4>Add another watch</h4>
          <div className="chips">{products.filter((p) => !compare.includes(p.id)).slice(0, 8).map((p) => <button key={p.id} className="chip" onClick={() => toggleCompare(p.id)}><Icon.Plus size={12} /> {p.series}</button>)}</div>
        </div>
      )}
    </div>
  );
}
