import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { money, useStore } from '../context/StoreContext.jsx';
import { respond } from '../ai/engine.js';
import * as Icon from './Icons.jsx';

const intro = {
  from: 'ai',
  text: "Hi, I'm your Sereno AI Concierge. Tell me what you're after — a style, budget, occasion or wrist size — and I'll handpick watches for you.",
  chips: ['Diver watch for swimming', 'Gift for her under $350', 'Minimal black watch', 'My wrist is 17cm'],
};

export default function Assistant() {
  const { assistantOpen: open, setAssistantOpen: setOpen, addToCart, cart, orders } = useStore();
  const [msgs, setMsgs] = useState([intro]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const body = useRef(null);

  useEffect(() => {
    const h = (e) => { setOpen(true); if (e.detail) send(e.detail); };
    document.addEventListener('sereno:assistant', h);
    return () => document.removeEventListener('sereno:assistant', h);
  });
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: 'smooth' }); }, [msgs, typing, open]);

  const send = (value) => {
    const v = (value ?? text).trim();
    if (!v) return;
    setText('');
    setMsgs((m) => [...m, { from: 'me', text: v }]);
    setTyping(true);
    const reply = respond(v, { cart, orders });
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: 'ai', ...reply }]); }, 550 + Math.min(900, reply.text.length * 4));
  };

  return (
    <>
      <button className={`fab ${open ? 'is-hidden' : ''}`} onClick={() => setOpen(true)} aria-label="Open AI Concierge">
        <Icon.Sparkle size={20} /><span>Ask AI</span>
      </button>
      <section className={`chat ${open ? 'is-open' : ''}`} aria-label="AI Concierge" aria-hidden={!open}>
        <header className="chat__head">
          <div className="chat__id">
            <span className="chat__orb"><Icon.Sparkle size={16} /></span>
            <div><b>Sereno Concierge</b><small><i className="live" /> AI · replies instantly</small></div>
          </div>
          <button className="iconbtn" onClick={() => setOpen(false)} aria-label="Close"><Icon.Close size={18} /></button>
        </header>
        <div className="chat__body" ref={body}>
          {msgs.map((m, i) => (
            <div key={i} className={`msg msg--${m.from}`}>
              <p>{m.text}</p>
              {m.products && (
                <div className="msg__products">
                  {m.products.map((p) => (
                    <div className="mini" key={p.id}>
                      <Link to={`/product/${p.id}`} onClick={() => setOpen(false)}><img src={p.image} alt={p.name} /></Link>
                      <div className="mini__info">
                        <small>{p.series}</small>
                        <b>{money(p.price)}</b>
                      </div>
                      <button className="mini__add" onClick={() => addToCart(p.id, { silent: true })} aria-label={`Add ${p.name}`}><Icon.Plus size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
              {m.link && <Link className="msg__link" to={m.link.to} onClick={() => setOpen(false)}>{m.link.label} <Icon.ArrowRight size={13} /></Link>}
              {m.chips && i === msgs.length - 1 && (
                <div className="chips chips--sm">{m.chips.map((c) => <button key={c} className="chip" onClick={() => send(c)}>{c}</button>)}</div>
              )}
            </div>
          ))}
          {typing && <div className="msg msg--ai"><p className="typing"><span /><span /><span /></p></div>}
        </div>
        <form className="chat__input" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your perfect watch…" aria-label="Message" />
          <button className="iconbtn" type="submit" aria-label="Send"><Icon.Send size={18} /></button>
        </form>
      </section>
    </>
  );
}
