import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard, { Stars } from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { CATEGORIES, DIALS, MOVEMENTS, STRAPS, products } from '../data/products.js';
import { recommend } from '../ai/engine.js';

const SORTS = { featured: 'Featured', popular: 'Most Popular', new: 'Newest', 'price-asc': 'Price: Low to High', 'price-desc': 'Price: High to Low', rating: 'Top Rated' };
const MAXP = 600;

function Facet({ title, children, open = true }) {
  const [o, setO] = useState(open);
  return (
    <div className="facet">
      <button className="facet__head" onClick={() => setO(!o)} aria-expanded={o}>{title}<Icon.Chevron size={15} className={o ? 'rot' : ''} /></button>
      {o && <div className="facet__body">{children}</div>}
    </div>
  );
}

export default function Shop() {
  const [sp, setSp] = useSearchParams();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [limit, setLimit] = useState(12);

  const getList = (k) => (sp.get(k) ? sp.get(k).split(',') : []);
  const sel = {
    category: getList('category'), movement: getList('movement'), strap: getList('strap'), dial: getList('dial'), gender: getList('gender'),
    max: Number(sp.get('max') || MAXP), sale: sp.get('sale') === '1', water: Number(sp.get('water') || 0), sort: sp.get('sort') || 'featured', ai: sp.get('ai') || '',
  };

  const update = (k, v) => {
    const n = new URLSearchParams(sp);
    if (v === '' || v == null || (Array.isArray(v) && !v.length) || v === false) n.delete(k);
    else n.set(k, Array.isArray(v) ? v.join(',') : v === true ? '1' : v);
    setSp(n, { replace: true });
    setLimit(12);
  };
  const toggle = (k, v) => update(k, sel[k].includes(v) ? sel[k].filter((x) => x !== v) : [...sel[k], v]);
  const clearAll = () => setSp(new URLSearchParams(), { replace: true });

  const ai = useMemo(() => (sel.ai ? recommend(sel.ai, 99) : null), [sel.ai]);

  const list = useMemo(() => {
    let l = ai ? ai.all : [...products];
    l = l.filter((p) =>
      (!sel.category.length || sel.category.includes(p.category)) && (!sel.movement.length || sel.movement.includes(p.movement)) &&
      (!sel.strap.length || sel.strap.includes(p.strap)) && (!sel.dial.length || sel.dial.includes(p.dial)) &&
      (!sel.gender.length || sel.gender.includes(p.gender) || p.gender === 'Unisex') && p.price <= sel.max && (!sel.sale || p.oldPrice) && p.water >= sel.water
    );
    const s = {
      popular: (a, b) => b.reviews - a.reviews, new: (a, b) => b.createdAt - a.createdAt, 'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating,
    }[sel.sort];
    if (s) l.sort(s);
    return l;
  }, [sp, ai]);

  const count = (k, v) => products.filter((p) => p[k] === v).length;
  const activeChips = [
    ...['category', 'movement', 'strap', 'dial', 'gender'].flatMap((k) => sel[k].map((v) => [k, v, v])),
    ...(sel.max < MAXP ? [['max', '', `Under ${money(sel.max)}`]] : []),
    ...(sel.sale ? [['sale', '', 'On sale']] : []),
    ...(sel.water ? [['water', '', `${sel.water}m+ water`]] : []),
  ];
  const heading = sel.ai ? 'Your AI Matches' : sel.category.length === 1 ? `${sel.category[0]} Watches` : sel.sale ? 'Watches on Sale' : sel.gender.length === 1 ? `Watches for ${sel.gender[0] === 'Men' ? 'Him' : 'Her'}` : 'All Watches';

  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Shop</span></div>
      <div className="shop__hero">
        <div>
          <h1 className="serif display-sm">{heading}</h1>
          <p className="muted">{list.length} timepieces · Free shipping over $150 · 30-day returns</p>
        </div>
        <form className="shop__ai" onSubmit={(e) => { e.preventDefault(); update('ai', e.target.q.value.trim()); }}>
          <Icon.Sparkle size={18} />
          <input name="q" defaultValue={sel.ai} key={sel.ai} placeholder="Describe what you want — AI will rank the results" aria-label="AI search" />
          <button className="pill pill--sm">Search</button>
        </form>
      </div>

      {ai && (
        <div className="ainote">
          <Icon.Sparkle size={16} />
          <p>AI ranked the collection for <b>“{sel.ai}”</b>. Best matches appear first{ai.filters.max ? `, prioritising watches under ${money(ai.filters.max)}` : ''}.</p>
          <button className="linklike" onClick={() => update('ai', '')}>Clear</button>
        </div>
      )}

      <div className="shop">
        <aside className={`filters ${showFilters ? 'is-open' : ''}`}>
          <div className="filters__head"><b>Filters</b><button className="linklike" onClick={clearAll}>Reset all</button><button className="iconbtn iconbtn--light show-md" onClick={() => setShowFilters(false)} aria-label="Close filters"><Icon.Close /></button></div>
          <Facet title="Category">
            {CATEGORIES.map((c) => <label key={c} className="check"><input type="checkbox" checked={sel.category.includes(c)} onChange={() => toggle('category', c)} /> {c} <span className="muted">{count('category', c)}</span></label>)}
          </Facet>
          <Facet title="Price">
            <input type="range" min="100" max={MAXP} step="10" value={sel.max} onChange={(e) => update('max', Number(e.target.value) >= MAXP ? '' : e.target.value)} aria-label="Maximum price" />
            <div className="range__labels"><span>$100</span><b>Up to {money(sel.max)}{sel.max >= MAXP ? '+' : ''}</b></div>
            <label className="check"><input type="checkbox" checked={sel.sale} onChange={() => update('sale', !sel.sale)} /> On sale only</label>
          </Facet>
          <Facet title="Gender">
            {['Men', 'Women'].map((g) => <label key={g} className="check"><input type="checkbox" checked={sel.gender.includes(g)} onChange={() => toggle('gender', g)} /> {g}</label>)}
          </Facet>
          <Facet title="Movement">
            {MOVEMENTS.map((c) => <label key={c} className="check"><input type="checkbox" checked={sel.movement.includes(c)} onChange={() => toggle('movement', c)} /> {c} <span className="muted">{count('movement', c)}</span></label>)}
          </Facet>
          <Facet title="Strap" open={false}>
            {STRAPS.map((c) => <label key={c} className="check"><input type="checkbox" checked={sel.strap.includes(c)} onChange={() => toggle('strap', c)} /> {c} <span className="muted">{count('strap', c)}</span></label>)}
          </Facet>
          <Facet title="Dial Colour" open={false}>
            <div className="swatches">
              {DIALS.map((d) => <button key={d} className={`swatch swatch--${d.toLowerCase()} ${sel.dial.includes(d) ? 'is-on' : ''}`} onClick={() => toggle('dial', d)} title={d} aria-label={d} />)}
            </div>
          </Facet>
          <Facet title="Water Resistance" open={false}>
            {[0, 50, 100, 200, 300].map((w) => <label key={w} className="check"><input type="radio" name="water" checked={sel.water === w} onChange={() => update('water', w || '')} /> {w ? `${w}m and above` : 'Any'}</label>)}
          </Facet>
        </aside>

        <div className="shop__main">
          <div className="toolbar">
            <button className="pill pill--sm pill--outline show-md" onClick={() => setShowFilters(true)}><Icon.Filter size={14} /> Filters</button>
            <div className="chips">
              {activeChips.map(([k, v, label]) => (
                <button key={k + v} className="chip chip--on" onClick={() => (v ? toggle(k, v) : update(k, ''))}>{label} <Icon.Close size={12} /></button>
              ))}
            </div>
            <div className="toolbar__end">
              <select value={sel.sort} onChange={(e) => update('sort', e.target.value === 'featured' ? '' : e.target.value)} aria-label="Sort">
                {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <div className="viewtoggle">
                <button className={view === 'grid' ? 'is-on' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Icon.Grid size={16} /></button>
                <button className={view === 'list' ? 'is-on' : ''} onClick={() => setView('list')} aria-label="List view"><Icon.List size={16} /></button>
              </div>
            </div>
          </div>

          {list.length === 0 ? (
            <div className="empty empty--page">
              <Icon.Search size={36} />
              <h3>No watches match these filters</h3>
              <p className="muted">Try removing a filter or ask the AI concierge for alternatives.</p>
              <button className="btn" onClick={clearAll}>Reset filters</button>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid--3">
              {list.slice(0, limit).map((p, k) => <ProductCard key={p.id} p={p} aiNote={ai && k < 3 ? (k === 0 ? 'Best AI match' : 'Strong match') : null} />)}
            </div>
          ) : (
            <div className="rows">
              {list.slice(0, limit).map((p) => (
                <div key={p.id} className="rowcard">
                  <Link to={`/product/${p.id}`}><img src={p.image} alt={p.name} /></Link>
                  <div className="rowcard__info">
                    <span className="card__series">{p.series} · {p.category}</span>
                    <Link to={`/product/${p.id}`}><h3 className="card__model">{p.model} - {p.size} MM</h3></Link>
                    <div className="rating"><Stars value={p.rating} /> <span>{p.rating} ({p.reviews})</span></div>
                    <p className="muted">{p.description}</p>
                    <div className="tags"><span>{p.movement}</span><span>{p.strap}</span><span>{p.water ? `${p.water}m` : 'Not water resistant'}</span></div>
                  </div>
                  <div className="rowcard__end">
                    <b className="price">{money(p.price)}</b>{p.oldPrice && <s className="muted">{money(p.oldPrice)}</s>}
                    <button className="btn" onClick={() => addToCart(p.id)}>Add to Bag</button>
                    <button className="linklike" onClick={() => toggleWishlist(p.id)}><Icon.Heart size={15} filled={wishlist.includes(p.id)} /> {wishlist.includes(p.id) ? 'Saved' : 'Save'}</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {list.length > limit && (
            <div className="loadmore">
              <p className="muted">Showing {limit} of {list.length}</p>
              <button className="pill pill--outline" onClick={() => setLimit((l) => l + 9)}>Load more</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
