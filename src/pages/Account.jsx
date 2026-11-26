import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct } from '../data/products.js';

function Auth() {
  const [sp, setSp] = useSearchParams();
  const mode = sp.get('mode') === 'signup' ? 'signup' : 'login';
  const { setUser, toast } = useStore();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (mode === 'signup' && !f.name.trim()) return setErr('Please enter your name');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Please enter a valid email');
    if (f.password.length < 6) return setErr('Password must be at least 6 characters');
    const name = mode === 'signup' ? f.name.trim() : f.email.split('@')[0].replace(/^\w/, (c) => c.toUpperCase());
    setUser({ name, email: f.email, since: new Date().getFullYear() });
    toast(mode === 'signup' ? `Welcome to Sereno, ${name.split(' ')[0]}!` : `Welcome back, ${name.split(' ')[0]}!`);
  };
  return (
    <div className="auth">
      <div className="auth__art">
        <img src="/images/life-suit.jpg" alt="" />
        <div><h2 className="serif">Time, well kept.</h2><p>Track orders, save favourites and get AI picks tuned to your taste.</p></div>
      </div>
      <form className="auth__form" onSubmit={submit}>
        <div className="seg">
          <button type="button" className={mode === 'login' ? 'is-on' : ''} onClick={() => { setSp({}); setErr(''); }}>Sign In</button>
          <button type="button" className={mode === 'signup' ? 'is-on' : ''} onClick={() => { setSp({ mode: 'signup' }); setErr(''); }}>Sign Up</button>
        </div>
        <h1 className="serif">{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h1>
        {mode === 'signup' && <label className="field"><span>Full name</span><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>}
        <label className="field"><span>Email</span><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
        <label className="field"><span>Password</span><input type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} /></label>
        {err && <p className="err">{err}</p>}
        <button className="btn btn--block">{mode === 'signup' ? 'Create account' : 'Sign in'}</button>
        {mode === 'signup' && <small className="muted">New members get 20% off with code WELCOME20.</small>}
        <p className="muted small">Demo only — accounts are stored in this browser.</p>
      </form>
    </div>
  );
}

export default function Account() {
  const { user, setUser, orders, wishlist, viewed, toast } = useStore();
  const [tab, setTab] = useState('orders');
  if (!user) return <div className="page"><Auth /></div>;
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>My Account</span></div>
      <div className="acct">
        <aside className="acct__side">
          <div className="acct__me"><span className="avatar-initial avatar-initial--lg">{user.name[0]}</span><div><b>{user.name}</b><small className="muted">{user.email}</small></div></div>
          {[['orders', 'Orders'], ['profile', 'Profile'], ['addresses', 'Addresses'], ['prefs', 'AI Preferences']].map(([k, l]) => <button key={k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>{l}</button>)}
          <Link to="/wishlist">Wishlist ({wishlist.length})</Link>
          <button onClick={() => { setUser(null); toast('Signed out', 'info'); }}>Sign out</button>
        </aside>
        <div className="acct__main">
          <div className="acct__stats">
            <div><b>{orders.length}</b><small>Orders</small></div>
            <div><b>{wishlist.length}</b><small>Saved</small></div>
            <div><b>{viewed.length}</b><small>Viewed</small></div>
            <div><b>Gold</b><small>Member tier</small></div>
          </div>
          {tab === 'orders' && (
            <>
              <h2 className="serif">Order history</h2>
              {orders.length === 0 ? <div className="empty"><p className="muted">No orders yet.</p><Link to="/shop" className="btn">Start shopping</Link></div> : orders.map((o) => (
                <div key={o.id} className="order">
                  <div className="order__head">
                    <div><b>{o.id}</b><small className="muted">{new Date(o.date).toLocaleDateString(undefined, { dateStyle: 'medium' })} · {o.shipping}</small></div>
                    <span className="status">{o.status}</span>
                    <b>{money(o.total)}</b>
                  </div>
                  <div className="order__items">{o.items.map((i) => { const p = getProduct(i.id); return <Link key={i.key} to={`/product/${p.id}`} title={p.name}><img src={p.image} alt={p.name} /></Link>; })}</div>
                  <div className="timeline timeline--sm">{['Placed', 'Processing', 'Shipped', 'Delivered'].map((s, k) => <div key={s} className={`timeline__step ${k <= 1 ? 'is-done' : ''}`}><i />{s}</div>)}</div>
                </div>
              ))}
            </>
          )}
          {tab === 'profile' && (
            <form className="cform" onSubmit={(e) => { e.preventDefault(); setUser({ ...user, name: e.target.name.value || user.name }); toast('Profile updated'); }}>
              <h2 className="serif">Profile</h2>
              <label className="field"><span>Full name</span><input name="name" defaultValue={user.name} /></label>
              <label className="field"><span>Email</span><input defaultValue={user.email} disabled /></label>
              <button className="btn">Save changes</button>
            </form>
          )}
          {tab === 'addresses' && (
            <div><h2 className="serif">Saved addresses</h2>
              {orders.length ? [...new Set(orders.map((o) => o.address))].map((a) => <div key={a} className="review-box"><Icon.Pin size={16} /> {a}</div>) : <p className="muted">Addresses from your orders will appear here.</p>}
            </div>
          )}
          {tab === 'prefs' && (
            <div><h2 className="serif">AI Preferences</h2>
              <p className="muted">Our AI personalises recommendations from what you view, save and buy — all stored only in this browser.</p>
              <label className="check"><input type="checkbox" defaultChecked /> Personalised recommendations</label>
              <label className="check"><input type="checkbox" defaultChecked /> AI size advice on product pages</label>
              <button className="btn btn--outline" onClick={() => { localStorage.removeItem('sereno:viewed'); toast('Browsing history cleared — refresh to reset', 'info'); }}>Clear browsing history</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
