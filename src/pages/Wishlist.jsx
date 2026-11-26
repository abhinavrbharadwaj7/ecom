import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct } from '../data/products.js';

export default function Wishlist() {
  const { wishlist, addToCart, toggleWishlist } = useStore();
  const items = wishlist.map(getProduct).filter(Boolean);
  const total = items.reduce((a, p) => a + p.price, 0);
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Wishlist</span></div>
      <div className="section__head">
        <div><h1 className="serif display-sm">Your Wishlist</h1><p className="muted">{items.length} saved {items.length === 1 ? 'watch' : 'watches'}{items.length ? ` · ${money(total)} total` : ''}</p></div>
        {items.length > 0 && <button className="pill" onClick={() => items.forEach((p) => addToCart(p.id, { silent: true }))}><Icon.Cart size={15} /> Add all to bag</button>}
      </div>
      {items.length === 0 ? (
        <div className="empty empty--page">
          <Icon.Heart size={40} />
          <h3>No saved watches yet</h3>
          <p className="muted">Tap the heart on any watch to save it here.</p>
          <Link to="/shop" className="btn">Discover watches</Link>
        </div>
      ) : (
        <div className="grid grid--4">
          {items.map((p) => (
            <div key={p.id} className="wish">
              <ProductCard p={p} />
              <button className="linklike muted" onClick={() => toggleWishlist(p.id)}><Icon.Trash size={14} /> Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
