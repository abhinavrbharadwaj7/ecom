import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { CATEGORIES } from '../data/products.js';
import * as Icon from './Icons.jsx';

export function Perks() {
  const perks = [
    [Icon.Truck, 'Free Shipping', 'On all orders over $150'],
    [Icon.Refresh, '30-Day Returns', 'Hassle-free, no questions'],
    [Icon.Shield, '2-Year Warranty', 'International coverage'],
    [Icon.Gift, 'Free Engraving', 'Make it personal'],
  ];
  return (
    <section className="perks">
      {perks.map(([Ic, t, s]) => (
        <div key={t} className="perk"><span className="perk__icon"><Ic /></span><div><b>{t}</b><small>{s}</small></div></div>
      ))}
    </section>
  );
}

export default function Footer() {
  const { toast } = useStore();
  const [email, setEmail] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Please enter a valid email', 'err');
    toast('Welcome to the club! Use WELCOME20 for 20% off.');
    setEmail('');
  };
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__news">
          <h3 className="serif">Join the Sereno Circle</h3>
          <p>Early access to limited editions, care guides and 20% off your first order.</p>
          <form onSubmit={submit} className="newsletter">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email" />
            <button className="pill pill--light" type="submit">Subscribe</button>
          </form>
        </div>
        <div className="footer__cols">
          <div><h6>Shop</h6>{CATEGORIES.slice(0, 5).map((c) => <Link key={c} to={`/shop?category=${c}`}>{c}</Link>)}</div>
          <div><h6>Company</h6><Link to="/about">About Us</Link><Link to="/features">Craftsmanship</Link><Link to="/blog">Journal</Link><Link to="/contact">Contact</Link></div>
          <div><h6>Help</h6><Link to="/faq">FAQ</Link><Link to="/faq">Shipping</Link><Link to="/faq">Returns</Link><Link to="/account">Track Order</Link></div>
          <div><h6>AI Tools</h6><Link to="/finder">Watch Finder</Link><Link to="/compare">Compare</Link><button className="linklike" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}>AI Concierge</button></div>
        </div>
      </div>
      <div className="footer__bottom">
        <Link to="/" className="nav__brand"><Icon.Logo /> Sereno</Link>
        <p>© 2026 Sereno Watches. All rights reserved.</p>
        <div className="socials">
          {Object.entries(Icon.Social).map(([k, Ic]) => <a key={k} href="#" aria-label={k} onClick={(e) => e.preventDefault()}><Ic size={18} /></a>)}
        </div>
      </div>
    </footer>
  );
}
