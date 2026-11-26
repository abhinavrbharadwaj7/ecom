import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icon from '../components/Icons.jsx';
import { faqs, features } from '../data/products.js';

export function Features() {
  const steps = [
    ['Design', 'Every Sereno begins as a pencil sketch in our studio, refined over hundreds of iterations until proportions are perfect.', '/images/life-flatlay.jpg'],
    ['Movement', 'We source Swiss and Japanese automatic, mechanical, quartz and solar movements, then regulate each one in five positions.', '/images/w-ocean.jpg'],
    ['Finishing', 'Cases are hand-brushed and polished. Dials are lacquered, sunray-finished or grained, with applied indices.', '/images/w-regent.jpg'],
    ['Testing', 'Every watch is pressure-tested, shock-tested and timed for 7 days before it is approved to leave the atelier.', '/images/life-water.jpg'],
  ];
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Craftsmanship</span></div>
      <div className="pagehero">
        <img src="/images/hero-3.jpg" alt="" />
        <div><span className="hero__eyebrow">Craftsmanship</span><h1 className="serif">Built with intention,<br />down to the second.</h1></div>
      </div>
      <section className="section">
        <div className="grid grid--4">
          {features.map((f) => <div key={f.n} className="feat"><span>{f.n}</span><b>{f.title}</b><p className="muted">{f.text}</p></div>)}
        </div>
      </section>
      {steps.map(([t, d, img], i) => (
        <section key={t} className={`split ${i % 2 ? 'split--rev' : ''}`}>
          <img src={img} alt="" />
          <div><span className="muted">0{i + 1}</span><h2 className="serif">{t}</h2><p className="muted">{d}</p></div>
        </section>
      ))}
      <div className="cta-band"><h2 className="serif">Feel the difference on your wrist.</h2><Link to="/shop" className="pill pill--light">Shop the collection</Link></div>
    </div>
  );
}

export function About() {
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>About</span></div>
      <div className="pagehero">
        <img src="/images/hero-4.jpg" alt="" />
        <div><span className="hero__eyebrow">Our Story</span><h1 className="serif">Timekeeping for<br />modern life.</h1></div>
      </div>
      <section className="split">
        <img src="/images/life-suit.jpg" alt="" />
        <div>
          <h2 className="serif">Founded on a simple belief.</h2>
          <p className="muted">Sereno was founded in 2016 with one idea: exceptional watches should not require exceptional budgets. We work directly with movement makers and case finishers, skipping the middlemen, so you get heirloom quality at an honest price.</p>
          <p className="muted">Today, more than 10,000 collectors in 42 countries wear Sereno — and our AI concierge helps each of them find the watch that fits their life.</p>
        </div>
      </section>
      <section className="stats">
        {[['2016', 'Founded'], ['10K+', 'Customers'], ['42', 'Countries'], ['4.9★', 'Rating']].map(([n, l]) => <div key={l}><b className="serif">{n}</b><span>{l}</span></div>)}
      </section>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>FAQ</span></div>
      <div className="faq">
        <div>
          <h1 className="serif display-sm">Frequently Asked Questions</h1>
          <p className="muted">Can't find your answer? Our AI concierge answers instantly, or <Link to="/contact" className="u">contact our team</Link>.</p>
          <button className="pill" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}><Icon.Sparkle size={14} /> Ask AI</button>
        </div>
        <div className="accordion">
          {faqs.map((f, i) => (
            <div key={f.q} className={`acc ${open === i ? 'is-open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{f.q}<Icon.Plus size={18} /></button>
              {open === i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="page">
      <div className="empty empty--page">
        <h1 className="serif display">404</h1>
        <h3>This page is out of time.</h3>
        <p className="muted">The page you're looking for doesn't exist or has moved.</p>
        <div className="row-gap"><Link to="/" className="btn">Back home</Link><Link to="/shop" className="btn btn--outline">Shop watches</Link></div>
      </div>
    </div>
  );
}
