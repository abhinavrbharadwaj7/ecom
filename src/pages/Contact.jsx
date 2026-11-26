import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icon from '../components/Icons.jsx';
import { useStore } from '../context/StoreContext.jsx';

export default function Contact() {
  const { toast } = useStore();
  const [f, setF] = useState({ name: '', email: '', topic: 'Product question', message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 10) return toast('Please complete all fields (message min. 10 characters)', 'err');
    setSent(true);
    toast('Message sent — we reply within 24 hours');
  };
  return (
    <div className="page">
      <div className="crumbs"><Link to="/">Home</Link> / <span>Contact</span></div>
      <div className="contact">
        <div className="contact__info">
          <h1 className="serif display-sm">Get in Touch</h1>
          <p className="muted">Our watch specialists are here to help with sizing, gifting, servicing and anything else.</p>
          <ul>
            <li><Icon.Mail /><div><b>Email</b><span>care@sereno.example</span></div></li>
            <li><Icon.Phone /><div><b>Phone</b><span>+1 (555) 014-2026 · Mon–Sat, 9am–7pm</span></div></li>
            <li><Icon.Pin /><div><b>Flagship Boutique</b><span>128 Madison Avenue, New York, NY</span></div></li>
          </ul>
          <div className="ainote"><Icon.Sparkle size={16} /><p>Need an instant answer? Our AI concierge is available 24/7.</p><button className="pill pill--sm" onClick={() => document.dispatchEvent(new CustomEvent('sereno:assistant'))}>Chat now</button></div>
          <img src="/images/life-flatlay.jpg" alt="" className="contact__img" />
        </div>
        <form className="cform contact__form" onSubmit={submit}>
          {sent ? (
            <div className="success">
              <span className="success__icon"><Icon.Check size={28} /></span>
              <h2 className="serif">Thank you, {f.name.split(' ')[0]}.</h2>
              <p className="muted">We've received your message and will reply to {f.email} within 24 hours.</p>
              <button type="button" className="btn btn--outline" onClick={() => { setSent(false); setF({ ...f, message: '' }); }}>Send another</button>
            </div>
          ) : (
            <>
              <h3>Send us a message</h3>
              <div className="two">
                <label className="field"><span>Name</span><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
                <label className="field"><span>Email</span><input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
              </div>
              <label className="field"><span>Topic</span><select value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>{['Product question', 'Order & delivery', 'Returns', 'Servicing & repairs', 'Corporate gifting'].map((t) => <option key={t}>{t}</option>)}</select></label>
              <label className="field"><span>Message</span><textarea rows="6" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
              <button className="btn">Send message</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
