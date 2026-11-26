import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import * as Icon from '../components/Icons.jsx';
import { money, useStore } from '../context/StoreContext.jsx';
import { getProduct } from '../data/products.js';
import { Summary } from './Cart.jsx';

const STEPS = ['Information', 'Delivery', 'Payment'];
const DELIVERY = [
  { id: 'standard', label: 'Standard', eta: '3–5 business days', price: 9 },
  { id: 'express', label: 'Express', eta: '1–2 business days', price: 15 },
  { id: 'pickup', label: 'Boutique pickup', eta: 'Ready tomorrow', price: 0 },
];

function Field({ label, error, ...props }) {
  return (
    <label className={`field ${error ? 'field--err' : ''}`}>
      <span>{label}</span>
      <input {...props} />
      {error && <small>{error}</small>}
    </label>
  );
}

export default function Checkout() {
  const { cart, user, totals, placeOrder, toast } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [f, setF] = useState({
    email: user?.email || '', first: user?.name?.split(' ')[0] || '', last: user?.name?.split(' ').slice(1).join(' ') || '',
    address: '', city: '', zip: '', country: 'United States', phone: '', delivery: 'standard', gift: false, giftNote: '',
    pay: 'card', cardName: '', cardNumber: '', exp: '', cvc: '',
  });
  if (cart.length === 0) return <Navigate to="/cart" replace />;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const d = DELIVERY.find((x) => x.id === f.delivery);
  const ship = d.id === 'standard' && totals.freeShip ? 0 : totals.freeShip && d.id === 'express' ? 6 : d.price;

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email';
      ['first', 'last', 'address', 'city'].forEach((k) => { if (!f[k].trim()) e[k] = 'Required'; });
      if (!/^[A-Za-z0-9 -]{3,10}$/.test(f.zip)) e.zip = 'Enter a valid postal code';
    }
    if (step === 2 && f.pay === 'card') {
      if (!f.cardName.trim()) e.cardName = 'Required';
      if (f.cardNumber.replace(/\s/g, '').length < 15) e.cardNumber = 'Enter a valid card number';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) e.exp = 'MM/YY';
      if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = '3–4 digits';
    }
    setErrors(e);
    return !Object.keys(e).length;
  };
  const next = (total) => {
    if (!validate()) return toast('Please check the highlighted fields', 'err');
    if (step < 2) return setStep(step + 1);
    const order = placeOrder({ total, shipping: d.label, address: `${f.address}, ${f.city} ${f.zip}, ${f.country}`, name: `${f.first} ${f.last}`, email: f.email, payment: f.pay });
    nav(`/order/${order.id}`);
  };
  const cardFmt = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  return (
    <div className="page">
      <div className="crumbs"><Link to="/cart">Bag</Link> / <span>Checkout</span></div>
      <div className="stepper">
        {STEPS.map((s, k) => (
          <button key={s} className={`step ${k === step ? 'is-on' : ''} ${k < step ? 'is-done' : ''}`} onClick={() => k < step && setStep(k)}>
            <span>{k < step ? <Icon.Check size={13} /> : k + 1}</span>{s}
          </button>
        ))}
      </div>
      <div className="checkout">
        <div className="cform">
          {step === 0 && (
            <>
              <h3>Contact</h3>
              <Field label="Email" type="email" value={f.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <h3>Shipping address</h3>
              <div className="two"><Field label="First name" value={f.first} onChange={set('first')} error={errors.first} /><Field label="Last name" value={f.last} onChange={set('last')} error={errors.last} /></div>
              <Field label="Address" value={f.address} onChange={set('address')} error={errors.address} autoComplete="street-address" />
              <div className="three">
                <Field label="City" value={f.city} onChange={set('city')} error={errors.city} />
                <Field label="Postal code" value={f.zip} onChange={set('zip')} error={errors.zip} />
                <label className="field"><span>Country</span><select value={f.country} onChange={set('country')}>{['United States', 'United Kingdom', 'Canada', 'India', 'Australia', 'Germany', 'UAE'].map((c) => <option key={c}>{c}</option>)}</select></label>
              </div>
              <Field label="Phone (optional)" value={f.phone} onChange={set('phone')} />
            </>
          )}
          {step === 1 && (
            <>
              <h3>Delivery method</h3>
              {DELIVERY.map((o) => (
                <label key={o.id} className={`radio-card ${f.delivery === o.id ? 'is-on' : ''}`}>
                  <input type="radio" name="delivery" checked={f.delivery === o.id} onChange={() => setF({ ...f, delivery: o.id })} />
                  <div><b>{o.label}</b><small>{o.eta}</small></div>
                  <b>{o.id === 'standard' && totals.freeShip ? 'Free' : o.price ? money(o.id === 'express' && totals.freeShip ? 6 : o.price) : 'Free'}</b>
                </label>
              ))}
              <label className="check"><input type="checkbox" checked={f.gift} onChange={set('gift')} /> <Icon.Gift size={16} /> Add complimentary gift wrapping</label>
              {f.gift && <textarea rows="3" placeholder="Gift message (optional)" value={f.giftNote} onChange={set('giftNote')} aria-label="Gift message" />}
            </>
          )}
          {step === 2 && (
            <>
              <h3>Payment</h3>
              <p className="demo-note"><Icon.Shield size={15} /> Demo storefront — no real payment is processed. Use any test values.</p>
              {[['card', 'Credit / Debit Card'], ['paypal', 'PayPal'], ['cod', 'Cash on Delivery']].map(([k, l]) => (
                <label key={k} className={`radio-card ${f.pay === k ? 'is-on' : ''}`}><input type="radio" name="pay" checked={f.pay === k} onChange={() => setF({ ...f, pay: k })} /><div><b>{l}</b></div></label>
              ))}
              {f.pay === 'card' && (
                <div className="cardbox">
                  <Field label="Name on card" value={f.cardName} onChange={set('cardName')} error={errors.cardName} />
                  <Field label="Card number" inputMode="numeric" placeholder="4242 4242 4242 4242" value={f.cardNumber} onChange={(e) => setF({ ...f, cardNumber: cardFmt(e.target.value) })} error={errors.cardNumber} />
                  <div className="two">
                    <Field label="Expiry" placeholder="MM/YY" value={f.exp} onChange={(e) => setF({ ...f, exp: e.target.value.replace(/[^\d/]/g, '').slice(0, 5) })} error={errors.exp} />
                    <Field label="CVC" inputMode="numeric" value={f.cvc} onChange={(e) => setF({ ...f, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} error={errors.cvc} />
                  </div>
                </div>
              )}
              <div className="review-box">
                <b>Ship to</b><p>{f.first} {f.last}, {f.address}, {f.city} {f.zip}, {f.country}</p>
                <b>Delivery</b><p>{d.label} · {d.eta}</p>
              </div>
            </>
          )}
          <div className="cform__nav">
            {step > 0 ? <button className="link-arrow linklike" onClick={() => setStep(step - 1)}><Icon.ArrowLeft size={15} /> Back</button> : <Link to="/cart" className="link-arrow"><Icon.ArrowLeft size={15} /> Back to bag</Link>}
          </div>
        </div>
        <Summary shipping={ship}>
          {(total) => (
            <>
              <div className="sumitems">
                {cart.map((i) => { const p = getProduct(i.id); return (
                  <div key={i.key} className="sumitem"><span className="sumitem__img"><img src={p.image} alt="" /><i>{i.qty}</i></span><small>{p.series}<br />{i.size}mm</small><b>{money(i.qty * i.price)}</b></div>
                ); })}
              </div>
              <button className="btn btn--block" onClick={() => next(total)}>{step < 2 ? `Continue to ${STEPS[step + 1]}` : `Place Order · ${money(total)}`}</button>
            </>
          )}
        </Summary>
      </div>
    </div>
  );
}

export function OrderSuccess() {
  const { id } = useParams();
  const { orders } = useStore();
  const o = orders.find((x) => x.id === id);
  if (!o) return <Navigate to="/account" replace />;
  return (
    <div className="page">
      <div className="success">
        <span className="success__icon"><Icon.Check size={30} /></span>
        <h1 className="serif display-sm">Thank you, {o.name.split(' ')[0]}!</h1>
        <p className="muted">Your order <b>{o.id}</b> has been placed. A confirmation has been sent to {o.email}.</p>
        <div className="timeline">
          {['Order placed', 'Processing', 'Shipped', 'Delivered'].map((s, k) => <div key={s} className={`timeline__step ${k <= 0 ? 'is-done' : ''}`}><i />{s}</div>)}
        </div>
        <div className="success__items">
          {o.items.map((i) => { const p = getProduct(i.id); return <div key={i.key} className="sumitem"><span className="sumitem__img"><img src={p.image} alt="" /><i>{i.qty}</i></span><small>{p.series} · {i.size}mm</small><b>{money(i.qty * i.price)}</b></div>; })}
          <div className="row row--total"><span>Total paid</span><b>{money(o.total)}</b></div>
        </div>
        <div className="row-gap"><Link to="/account" className="btn">View my orders</Link><Link to="/shop" className="btn btn--outline">Continue shopping</Link></div>
      </div>
    </div>
  );
}
