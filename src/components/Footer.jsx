import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { CATEGORIES, products } from '../data/products.js';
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

const openAI = () => document.dispatchEvent(new CustomEvent('sereno:assistant'));
const GALLERY = ['w-midnight', 'life-water', 'w-rose', 'life-suit', 'w-ocean', 'life-sunset', 'w-regent', 'life-trio'];

export default function Footer() {
  const { toast } = useStore();
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('United States (USD $)');
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Please enter a valid email', 'err');
    toast('Welcome to the club! Use WELCOME20 for 20% off.');
    setEmail('');
  };
  const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);

  return (
    <footer className="footer">
      <div className="footer__cta">
        <div>
          <span className="tag tag--glow"><Icon.Mail size={13} /> The Sereno Circle</span>
          <h3 className="serif">Get 20% off your first watch.</h3>
          <p>Early access to limited editions, care guides and members-only offers. No spam, ever.</p>
        </div>
        <form onSubmit={submit} className="newsletter">
          <Icon.Mail size={18} />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" aria-label="Email" />
          <button className="pill pill--light" type="submit">Subscribe</button>
        </form>
      </div>

      <div className="footer__main">
        <div className="footer__brand">
          <Link to="/" className="nav__brand"><Icon.Logo size={22} /> Sereno</Link>
          <p>Luxury watches crafted with precision, premium materials and designs that last a lifetime — matched to you by AI.</p>
          <ul className="footer__contact">
            <li><Icon.Pin size={16} /> 128 Madison Avenue, New York, NY 10016</li>
            <li><Icon.Phone size={16} /> +1 (555) 014-2026</li>
            <li><Icon.Mail size={16} /> care@sereno.example</li>
          </ul>
          <div className="footer__hours"><b>Boutique hours</b><span>Mon–Sat · 10:00 – 19:00</span><span>Sunday · 11:00 – 17:00</span></div>
          <div className="socials">
            {Object.entries(Icon.Social).map(([k, Ic]) => <a key={k} href="#" aria-label={k} onClick={(e) => e.preventDefault()}><Ic size={18} /></a>)}
          </div>
        </div>

        <div className="footer__cols">
          <div><h6>Shop</h6>{CATEGORIES.map((c) => <Link key={c} to={`/shop?category=${c}`}>{c}</Link>)}<Link to="/shop">All Watches</Link></div>
          <div><h6>Collections</h6><Link to="/shop?sort=new">New Arrivals</Link><Link to="/shop?sort=popular">Bestsellers</Link><Link to="/shop?sale=1">On Sale</Link><Link to="/shop?gender=Men">For Him</Link><Link to="/shop?gender=Women">For Her</Link><Link to="/shop?movement=Automatic">Automatics</Link></div>
          <div><h6>Company</h6><Link to="/about">About Us</Link><Link to="/features">Craftsmanship</Link><Link to="/blog">Journal</Link><Link to="/contact">Contact</Link><Link to="/contact">Careers</Link><Link to="/contact">Corporate Gifting</Link></div>
          <div><h6>Help</h6><Link to="/faq">FAQ</Link><Link to="/faq">Shipping</Link><Link to="/faq">Returns</Link><Link to="/faq">Warranty</Link><Link to="/account">Track Order</Link><Link to="/blog/caring-for-your-watch">Watch Care</Link></div>
          <div><h6>AI Tools</h6><Link to="/finder">Watch Finder</Link><Link to="/compare">Smart Compare</Link><Link to="/product/md-s39">Size Advisor</Link><button className="linklike" onClick={openAI}>AI Concierge</button><button className="linklike" onClick={() => document.dispatchEvent(new CustomEvent('sereno:search'))}>AI Search</button></div>
        </div>

        <div className="footer__best">
          <h6>Bestsellers</h6>
          {best.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="footer__bestitem">
              <img src={p.image} alt={p.name} loading="lazy" />
              <div><small>{p.series}</small><b>${p.price}</b></div>
            </Link>
          ))}
        </div>
      </div>

      <div className="footer__gallery">
        <div className="footer__galleryhead"><b>@sereno.watches</b><span>Tag us to be featured</span></div>
        <div className="footer__strip">
          {GALLERY.map((g) => <a key={g} href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram post"><img src={`/images/${g}.jpg`} alt="" loading="lazy" /><Icon.Social.Instagram size={20} /></a>)}
        </div>
      </div>

      <div className="footer__wordmark serif" aria-hidden="true">Sereno</div>

      <div className="footer__bottom">
        <p>© 2026 Sereno Watches. All rights reserved.</p>
        <nav className="footer__legal"><Link to="/faq">Privacy Policy</Link><Link to="/faq">Terms of Service</Link><Link to="/faq">Cookies</Link><Link to="/faq">Accessibility</Link></nav>
        <div className="footer__end">
          <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region and currency">
            {['United States (USD $)', 'United Kingdom (GBP £)', 'Europe (EUR €)', 'India (INR ₹)', 'UAE (AED)'].map((r) => <option key={r}>{r}</option>)}
          </select>
          <div className="paylogos paylogos--dark"><span>VISA</span><span>MC</span><span>AMEX</span><span>PayPal</span><span>Pay</span></div>
        </div>
      </div>
    </footer>
  );
}
