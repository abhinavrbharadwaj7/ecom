import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { CATEGORIES, products } from '../data/products.js';
import * as Icon from './Icons.jsx';

export default function Header({ overlay = false, onSearch }) {
  const { totals, wishlist, user, setCartOpen } = useStore();
  const [menu, setMenu] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();
  useEffect(() => { setMenu(false); setShopOpen(false); }, [loc.pathname, loc.search]);

  const featured = products.find((p) => p.id === 'om-600');

  return (
    <header className={`nav ${overlay ? 'nav--overlay' : 'nav--solid'}`}>
      <Link to="/" className="nav__brand" aria-label="Sereno home"><Icon.Logo /> Sereno</Link>

      <nav className={`nav__links ${menu ? 'is-open' : ''}`} aria-label="Primary">
        <NavLink to="/" end>Home</NavLink>
        <div className={`nav__drop ${shopOpen ? 'is-open' : ''}`} onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
          <button className="nav__dropbtn" onClick={() => setShopOpen((s) => !s)} aria-expanded={shopOpen}>
            Shop <Icon.Chevron size={14} />
          </button>
          <div className="mega" role="menu">
            <div className="mega__col">
              <h6>Categories</h6>
              {CATEGORIES.map((c) => <Link key={c} to={`/shop?category=${c}`}>{c}</Link>)}
            </div>
            <div className="mega__col">
              <h6>Collections</h6>
              <Link to="/shop?sort=new">New Arrivals</Link>
              <Link to="/shop?sale=1">On Sale</Link>
              <Link to="/shop?sort=popular">Bestsellers</Link>
              <Link to="/shop?gender=Women">For Her</Link>
              <Link to="/shop?gender=Men">For Him</Link>
              <Link to="/shop">All Watches</Link>
            </div>
            <div className="mega__col">
              <h6>AI Tools</h6>
              <Link to="/finder"><Icon.Sparkle size={14} /> Watch Finder Quiz</Link>
              <Link to="/compare"><Icon.Compare size={14} /> Compare Watches</Link>
              <button className="linklike" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}><Icon.Sparkle size={14} /> Ask the Concierge</button>
            </div>
            <Link to={`/product/${featured.id}`} className="mega__feature">
              <img src={featured.image} alt={featured.name} />
              <span>New · {featured.series}</span>
            </Link>
          </div>
        </div>
        <NavLink to="/features">Feature</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/finder" className="nav__ai"><Icon.Sparkle size={14} /> AI Finder</NavLink>
      </nav>

      <div className="nav__actions">
        <button className="iconbtn" onClick={onSearch} aria-label="Search"><Icon.Search /></button>
        <Link to="/wishlist" className="iconbtn hide-sm" aria-label="Wishlist">
          <Icon.Heart />{wishlist.length > 0 && <span className="dot">{wishlist.length}</span>}
        </Link>
        <button className="iconbtn" onClick={() => setCartOpen(true)} aria-label="Cart">
          <Icon.Cart />{totals.count > 0 && <span className="dot">{totals.count}</span>}
        </button>
        {user ? (
          <button className="pill pill--ghost hide-sm" onClick={() => nav('/account')}>
            <span className="avatar-initial">{user.name[0]}</span>{user.name.split(' ')[0]}
          </button>
        ) : (
          <Link to="/account?mode=signup" className="pill pill--ghost hide-sm">Sign Up</Link>
        )}
        <button className="iconbtn show-sm" onClick={() => setMenu((m) => !m)} aria-label="Menu">{menu ? <Icon.Close /> : <Icon.Menu />}</button>
      </div>
    </header>
  );
}
