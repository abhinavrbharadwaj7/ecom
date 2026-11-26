import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import Header from '../components/Header.jsx';
import ProductCard, { Stars } from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { bento, features, getProduct, heroSlides, posts, products, testimonials } from '../data/products.js';
import { personalPicks } from '../ai/engine.js';

function Hero() {
  const { openSearch } = useOutletContext();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const nav = useNavigate();
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const s = heroSlides[i];
  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {heroSlides.map((h, k) => <img key={h.image} src={h.image} alt="" className={`hero__bg ${k === i ? 'is-active' : ''}`} />)}
      <div className="hero__shade" />
      <Header overlay onSearch={openSearch} />
      <div className="hero__content" key={i}>
        <span className="hero__eyebrow">{s.eyebrow}</span>
        <h1 className="serif">{s.title.split('\n').map((l) => <span key={l}>{l}<br /></span>)}</h1>
        <p>{s.text}</p>
        <div className="hero__ctas">
          <button className="pill pill--light pill--lg" onClick={() => nav(s.to)}>{s.cta}</button>
          <button className="pill pill--glass pill--lg" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}><Icon.Sparkle size={15} /> Ask AI Concierge</button>
        </div>
      </div>
      <div className="hero__foot">
        <div className="proof">
          <div className="proof__faces">{[1, 2, 3, 4].map((n) => <img key={n} src={`/images/avatar-${n}.jpg`} alt="" />)}</div>
          <div><b>4.9/5 <Icon.Star size={13} filled={false} /></b><Link to="/shop?sort=popular" className="u">(1234 Reviews)</Link></div>
        </div>
        <div className="dots" role="tablist" aria-label="Hero slides">
          {heroSlides.map((_, k) => <button key={k} className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />)}
        </div>
      </div>
    </section>
  );
}

function NewArrival() {
  const items = ['ax-c120', 'nv-a98', 'sp-x55'].map(getProduct);
  return (
    <section className="section">
      <h2 className="title-center serif">New Arrival</h2>
      <div className="grid grid--3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </section>
  );
}

function Keys() {
  return (
    <section className="section">
      <div className="section__head">
        <h2 className="serif display">The Keys to Stress-Free<br />Timepiece Ownership.</h2>
        <Link to="/shop" className="pill">Our Shop</Link>
      </div>
      <div className="keys">
        {features.slice(0, 2).map((f, k) => <div key={f.n} className={`keys__cell keys__cell--${k === 0 ? 'tl' : 'bl'}`}><span>{f.n}</span><b>{f.title}</b><p>{f.text}</p></div>)}
        <div className="keys__img"><img src="/images/w-aurix.jpg" alt="AURIX Chrono on a light background" /></div>
        {features.slice(2).map((f, k) => <div key={f.n} className={`keys__cell keys__cell--${k === 0 ? 'tr' : 'br'}`}><span>{f.n}</span><b>{f.title}</b><p>{f.text}</p></div>)}
      </div>
    </section>
  );
}

function AIBanner() {
  const [q, setQ] = useState('');
  const ask = (v) => document.dispatchEvent(new CustomEvent('sereno:assistant', { detail: v }));
  return (
    <section className="aiband">
      <div className="aiband__copy">
        <span className="tag tag--glow"><Icon.Sparkle size={13} /> Sereno Intelligence</span>
        <h2 className="serif">Meet your personal<br />AI watch concierge.</h2>
        <p>Describe the moment, your style or your budget in your own words. Our AI reads the whole collection and hand-picks the watches made for you — with sizing advice and honest review summaries.</p>
        <form className="aiband__ask" onSubmit={(e) => { e.preventDefault(); if (q.trim()) { ask(q); setQ(''); } }}>
          <Icon.Sparkle />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="“A blue dress watch for a wedding under $300”" aria-label="Ask the AI concierge" />
          <button className="pill pill--light" type="submit">Ask</button>
        </form>
        <div className="chips">
          {['Gift for my husband', 'Watch for swimming', 'Small wrist, minimal', 'Best value automatic'].map((c) => <button key={c} className="chip chip--dark" onClick={() => ask(c)}>{c}</button>)}
        </div>
      </div>
      <div className="aiband__cards">
        <Link to="/finder" className="aicard">
          <Icon.Grid /><b>Watch Finder Quiz</b><small>5 questions → your perfect match</small><Icon.ArrowRight size={16} />
        </Link>
        <Link to="/product/md-s39" className="aicard">
          <Icon.Sparkle /><b>AI Size Advisor</b><small>See how any watch fits your wrist</small><Icon.ArrowRight size={16} />
        </Link>
        <Link to="/compare" className="aicard">
          <Icon.Compare /><b>Smart Compare</b><small>Side-by-side specs with AI verdict</small><Icon.ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

const TABS = ['All', 'Chronograph', 'Diver', 'Dress', 'Minimalist', 'Sport'];
function FindPerfect() {
  const [tab, setTab] = useState('All');
  const list = useMemo(() => (tab === 'All' ? products.filter((p) => ['sp-x55', 'ob-l42', 'md-s39', 'bz-c44'].includes(p.id)) : products.filter((p) => p.category === tab)).slice(0, 4), [tab]);
  return (
    <section className="section">
      <div className="section__head">
        <h2 className="serif display-sm">Find Your Perfect Watch</h2>
        <Link to="/shop" className="pill pill--sm">View All Products</Link>
      </div>
      <div className="tabs">{TABS.map((t) => <button key={t} className={t === tab ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      <div className="grid grid--4">{list.map((p) => <ProductCard key={p.id} p={p} variant="dark" />)}</div>
    </section>
  );
}

function Bento() {
  return (
    <section className="section">
      <h2 className="title-center serif display-sm">Crafted for Style and Performance</h2>
      <div className="bento">
        {bento.map((b, k) => (
          <Link key={b.title} to={b.to} className={`bento__tile bento__tile--${k}`}>
            <img src={b.image} alt="" loading="lazy" />
            <div className="bento__copy"><b>{b.title}</b><small>{b.sub}</small></div>
            {b.cta && <span className="pill pill--sm bento__cta">{b.cta}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}

function ForYou() {
  const { viewed, wishlist, cart } = useStore();
  const history = [...viewed, ...wishlist, ...cart.map((c) => c.id)];
  const picks = personalPicks(history, [], 4);
  return (
    <section className="section">
      <div className="section__head">
        <div>
          <span className="tag"><Icon.Sparkle size={13} /> {history.length ? 'Personalised by AI' : 'Trending now'}</span>
          <h2 className="serif display-sm">{history.length ? 'Picked for You' : 'Most Loved This Week'}</h2>
          <p className="muted">{history.length ? 'Based on the watches you have viewed, saved and added to your bag.' : 'Browse a few watches and our AI will learn your taste.'}</p>
        </div>
        <Link to="/finder" className="pill pill--sm pill--outline">Take the quiz</Link>
      </div>
      <div className="grid grid--4">{picks.map((p) => <ProductCard key={p.id} p={p} aiNote={history.length ? 'Matches your taste' : `${p.reviews.toLocaleString()} owners love it`} />)}</div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section">
      <h2 className="title-center serif display-sm">Loved by 10,000+ Collectors</h2>
      <div className="grid grid--4">
        {testimonials.map((t) => (
          <figure key={t.name} className="quote">
            <Stars value={t.rating} />
            <blockquote>“{t.text}”</blockquote>
            <figcaption><img src={t.avatar} alt="" /><div><b>{t.name}</b><small>{t.role}</small></div></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Occasion() {
  return (
    <section className="section">
      <div className="occasion">
        <div className="occasion__copy">
          <h2 className="serif">Modern Watches For<br />Every Occasion</h2>
          <p>A perfect balance of style and performance for every moment.</p>
          <Link to="/shop" className="pill">Explore Our Collection</Link>
          <div className="occasion__rating"><span className="gold"><Icon.Star size={13} /><Icon.Star size={13} /><Icon.Star size={13} /><Icon.Star size={13} /><Icon.Star size={13} /></span> (2743 Reviews)</div>
        </div>
        <img src="/images/w-obsidian.jpg" alt="OBSIDIAN Leather watch" className="occasion__img" />
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section className="section">
      <div className="section__head">
        <h2 className="serif display-sm">From the Journal</h2>
        <Link to="/blog" className="pill pill--sm pill--outline">All Articles</Link>
      </div>
      <div className="grid grid--3">
        {posts.slice(0, 3).map((p) => (
          <Link to={`/blog/${p.slug}`} key={p.slug} className="post">
            <div className="post__img"><img src={p.image} alt="" loading="lazy" /></div>
            <span className="muted small">{p.category} · {p.read} read</span>
            <h3>{p.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats">
      {[['10K+', 'Happy customers'], ['21', 'Signature models'], ['4.9★', 'Average rating'], ['42', 'Countries shipped']].map(([n, l]) => (
        <div key={l}><b className="serif">{n}</b><span>{l}</span></div>
      ))}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="page"><Hero /></div>
      <div className="page">
        <NewArrival />
        <Keys />
      </div>
      <div className="page"><AIBanner /></div>
      <div className="page">
        <FindPerfect />
        <Bento />
        <Stats />
        <ForYou />
        <Occasion />
        <Testimonials />
        <Journal />
      </div>
    </>
  );
}
