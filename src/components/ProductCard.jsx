import { Link } from 'react-router-dom';
import { money, useStore } from '../context/StoreContext.jsx';
import * as Icon from './Icons.jsx';

export function Stars({ value, size = 13 }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Icon.Star key={i} size={size} filled={value >= i - 0.25} />)}
    </span>
  );
}

export default function ProductCard({ p, variant = 'light', aiNote }) {
  const { wishlist, compare, toggleWishlist, toggleCompare, addToCart, setQuickView } = useStore();
  const wished = wishlist.includes(p.id);
  return (
    <article className={`card card--${variant}`}>
      <div className="card__media">
        {p.badge && <span className="badge">{p.badge}</span>}
        <div className="card__tools">
          <button className={`tool ${wished ? 'is-on' : ''}`} onClick={() => toggleWishlist(p.id)} aria-label="Wishlist"><Icon.Heart size={16} filled={wished} /></button>
          <button className={`tool ${compare.includes(p.id) ? 'is-on' : ''}`} onClick={() => toggleCompare(p.id)} aria-label="Compare"><Icon.Compare size={16} /></button>
          <button className="tool" onClick={() => setQuickView(p.id)} aria-label="Quick view"><Icon.Eye size={16} /></button>
        </div>
        <Link to={`/product/${p.id}`} className="card__img"><img src={p.image} alt={p.name} loading="lazy" /></Link>
        <button className="card__add" onClick={() => addToCart(p.id)}><Icon.Cart size={15} /> Add to Bag</button>
      </div>
      <Link to={`/product/${p.id}`} className="card__body">
        <span className="card__series">{p.series}</span>
        <h3 className="card__model">{p.model} - {p.size} MM</h3>
        <span className="card__price">
          {money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}
        </span>
        {aiNote && <span className="card__ai"><Icon.Sparkle size={12} /> {aiNote}</span>}
      </Link>
    </article>
  );
}
