import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { posts, products } from '../data/products.js';
import { NotFound } from './Info.jsx';

export default function Blog() {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...new Set(posts.map((p) => p.category))];
  const list = posts.filter((p) => cat === 'All' || p.category === cat);
  const [lead, ...rest] = list;
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Journal</span></div>
      <h1 className="serif display-sm">The Sereno Journal</h1>
      <p className="muted">Guides, style notes and stories from the world of watchmaking.</p>
      <div className="tabs">{cats.map((c) => <button key={c} className={c === cat ? 'is-active' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      {lead && (
        <Link to={`/blog/${lead.slug}`} className="leadpost">
          <img src={lead.image} alt="" />
          <div><span className="tag">{lead.category}</span><h2 className="serif">{lead.title}</h2><p className="muted">{lead.excerpt}</p><small className="muted">{lead.date} · {lead.read} read</small></div>
        </Link>
      )}
      <div className="grid grid--3">
        {rest.map((p) => (
          <Link to={`/blog/${p.slug}`} key={p.slug} className="post">
            <div className="post__img"><img src={p.image} alt="" loading="lazy" /></div>
            <span className="muted small">{p.category} · {p.date}</span>
            <h3>{p.title}</h3>
            <p className="muted small">{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const shop = products.filter((p) => (slug.includes('automatic') ? p.movement === 'Automatic' : slug.includes('occasion') ? p.badge : p.rating >= 4.8)).slice(0, 4);
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <Link to="/blog">Journal</Link> / <span>{post.category}</span></div>
      <article className="article">
        <span className="tag">{post.category}</span>
        <h1 className="serif">{post.title}</h1>
        <p className="muted">{post.date} · {post.read} read · By the Sereno Atelier</p>
        <img src={post.image} alt="" className="article__img" />
        <div className="prose">{post.body.map((b, i) => <p key={i}>{b}</p>)}</div>
        <div className="ainote"><Icon.Sparkle size={16} /><p>Have a question about this topic? Ask our AI concierge.</p><button className="pill pill--sm" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}>Ask AI</button></div>
      </article>
      <section className="section">
        <h2 className="serif display-sm">Shop the Story</h2>
        <div className="grid grid--4">{shop.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </div>
  );
}
