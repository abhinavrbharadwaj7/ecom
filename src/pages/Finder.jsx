import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard, { Stars } from '../components/ProductCard.jsx';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { products } from '../data/products.js';
import { scoreProduct, sizeRange } from '../ai/engine.js';

const Q = [
  { k: 'who', q: 'Who is this watch for?', opts: [['me-m', 'Me — menswear'], ['me-w', 'Me — womenswear'], ['gift-m', 'A gift for him'], ['gift-w', 'A gift for her']] },
  { k: 'occasion', q: 'Where will it be worn most?', opts: [['Everyday', 'Every day'], ['Office', 'At the office'], ['Formal', 'Formal events'], ['Adventure', 'Outdoors & travel'], ['Sport', 'Sport & the gym'], ['Evening', 'Evenings out']] },
  { k: 'style', q: 'Which style speaks to you?', opts: [['Dress', 'Classic & elegant'], ['Diver', 'Sporty diver'], ['Minimalist', 'Clean & minimal'], ['Chronograph', 'Chronograph'], ['Field', 'Rugged field']] },
  { k: 'strap', q: 'Preferred strap?', opts: [['Leather', 'Leather'], ['Steel', 'Steel bracelet'], ['Rubber', 'Rubber / sport'], ['NATO', 'Fabric NATO'], ['any', 'No preference']] },
  { k: 'budget', q: 'What is your budget?', opts: [['200', 'Under $200'], ['350', '$200 – $350'], ['500', '$350 – $500'], ['9999', '$500 +']] },
  { k: 'wrist', q: 'How big is the wrist?', slider: true },
];

export default function Finder() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ wrist: 17 });
  const [thinking, setThinking] = useState(false);
  const [result, setResult] = useState(null);
  const { addToCart } = useStore();

  const pick = (k, v) => { setA({ ...a, [k]: v }); if (step < Q.length - 1) setTimeout(() => setStep(step + 1), 180); };

  const run = () => {
    setThinking(true);
    const [lo, hi] = sizeRange(a.wrist);
    const max = Number(a.budget);
    const f = {
      categories: [a.style], movements: [], straps: a.strap && a.strap !== 'any' ? [a.strap] : [], dials: [], occasions: [a.occasion],
      gender: a.who?.endsWith('w') ? 'Women' : 'Men', max: max === 9999 ? undefined : max, min: max === 9999 ? 500 : max === 500 ? 350 : max === 350 ? 200 : undefined,
    };
    if (a.who?.startsWith('gift')) f.occasions.push('Gift');
    const ranked = products.map((p) => {
      let { score } = scoreProduct(p, f);
      if (p.size >= lo && p.size <= hi) score += 5; else score -= 3;
      return { p, score };
    }).sort((x, y) => y.score - x.score);
    const top = ranked[0].score;
    const res = ranked.slice(0, 4).map((r, i) => ({ ...r, pct: Math.max(71, Math.min(98, Math.round(97 - (top - r.score) * 1.6 - i))) }));
    const why = [];
    const best = res[0].p;
    if (best.category === a.style) why.push(`it's a true ${best.category.toLowerCase()} watch`);
    if (best.occasions.includes(a.occasion)) why.push(`it's designed for ${a.occasion.toLowerCase()} wear`);
    if (f.max && best.price <= f.max) why.push(`at ${money(best.price)} it fits your budget`);
    if (best.size >= lo && best.size <= hi) why.push(`its ${best.size}mm case suits a ${a.wrist}cm wrist`);
    if (a.strap && a.strap !== 'any' && best.strap === a.strap) why.push(`it comes on a ${best.strap.toLowerCase()} strap`);
    setTimeout(() => { setThinking(false); setResult({ res, why: why.length ? why : ['it best balances your style, budget and fit'] }); }, 1600);
  };

  const reset = () => { setStep(0); setA({ wrist: 17 }); setResult(null); };
  const cur = Q[step];

  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>AI Watch Finder</span></div>
      <div className="finder">
        <div className="finder__intro">
          <span className="tag tag--glow"><Icon.Sparkle size={13} /> AI Watch Finder</span>
          <h1 className="serif">Find your perfect watch in six questions.</h1>
          <p>Our AI weighs style, occasion, budget and wrist size against every watch in the collection to find your ideal match.</p>
          <img src="/images/life-sunset.jpg" alt="" />
        </div>
        <div className="finder__panel">
          {thinking ? (
            <div className="thinking">
              <div className="orb"><Icon.Sparkle size={28} /></div>
              <h3>Analysing 21 timepieces…</h3>
              <ul><li>Matching your style</li><li>Checking budget & fit</li><li>Ranking by owner reviews</li></ul>
            </div>
          ) : result ? (
            <Results result={result} onReset={reset} addToCart={addToCart} />
          ) : (
            <>
              <div className="progress"><span style={{ width: `${((step + 1) / Q.length) * 100}%` }} /></div>
              <small className="muted">Question {step + 1} of {Q.length}</small>
              <h2 className="serif">{cur.q}</h2>
              {cur.slider ? (
                <div className="wristq">
                  <input type="range" min="14" max="22" step="0.5" value={a.wrist} onChange={(e) => setA({ ...a, wrist: Number(e.target.value) })} aria-label="Wrist size in cm" />
                  <b className="serif">{a.wrist} cm</b>
                  <p className="muted">Ideal case size: {sizeRange(a.wrist).join('–')}mm. Not sure? 17cm is the most common.</p>
                  <button className="btn btn--block" onClick={run}><Icon.Sparkle size={16} /> Find my match</button>
                </div>
              ) : (
                <div className="opts">
                  {cur.opts.map(([v, l]) => <button key={v} className={`optbtn ${a[cur.k] === v ? 'is-on' : ''}`} onClick={() => pick(cur.k, v)}>{l}<Icon.ArrowRight size={15} /></button>)}
                </div>
              )}
              <div className="cform__nav">
                {step > 0 && <button className="linklike link-arrow" onClick={() => setStep(step - 1)}><Icon.ArrowLeft size={15} /> Back</button>}
                {a[cur.k] && !cur.slider && <button className="linklike link-arrow" onClick={() => setStep(step + 1)}>Next <Icon.ArrowRight size={15} /></button>}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Results({ result, onReset, addToCart }) {
  const [best, ...rest] = result.res;
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 50); return () => clearTimeout(t); }, []);
  return (
    <div className={`results ${show ? 'is-in' : ''}`}>
      <span className="tag"><Icon.Sparkle size={13} /> Your top match · {best.pct}%</span>
      <div className="bestmatch">
        <img src={best.p.image} alt={best.p.name} />
        <div>
          <small className="card__series">{best.p.series}</small>
          <h2 className="serif">{best.p.model} - {best.p.size} MM</h2>
          <div className="rating"><Stars value={best.p.rating} /> <span>{best.p.rating} ({best.p.reviews})</span></div>
          <p>We picked this because {result.why.join(', ')}.</p>
          <b className="price">{money(best.p.price)}</b>
          <div className="row-gap">
            <button className="btn" onClick={() => addToCart(best.p.id)}>Add to Bag</button>
            <Link to={`/product/${best.p.id}`} className="btn btn--outline">View details</Link>
          </div>
        </div>
      </div>
      <h4>Also a great fit</h4>
      <div className="grid grid--3">{rest.map((r) => <ProductCard key={r.p.id} p={r.p} aiNote={`${r.pct}% match`} />)}</div>
      <button className="linklike link-arrow" onClick={onReset}><Icon.Refresh size={15} /> Start over</button>
    </div>
  );
}
