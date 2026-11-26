// Sereno AI — an on-device recommendation & conversation engine.
// Runs fully in the browser: parses natural-language shopping intent,
// scores the catalogue and writes a human-sounding reply.
import { products, faqs } from '../data/products.js';

const has = (t, ...words) => words.some((w) => t.includes(w));

const CATEGORY_WORDS = {
  Chronograph: ['chrono', 'chronograph', 'stopwatch', 'racing', 'motorsport', 'tachymeter'],
  Dress: ['dress', 'formal', 'elegant', 'classy', 'wedding', 'suit', 'black tie', 'black-tie', 'office', 'business'],
  Diver: ['diver', 'dive', 'diving', 'swim', 'swimming', 'ocean', 'sea', 'snorkel', 'water'],
  Minimalist: ['minimal', 'minimalist', 'simple', 'clean', 'slim', 'bauhaus', 'understated'],
  Field: ['field', 'military', 'outdoor', 'hiking', 'rugged', 'camping', 'trail'],
  Sport: ['sport', 'sporty', 'gym', 'active', 'athletic', 'running'],
};
const MOVEMENT_WORDS = {
  Automatic: ['automatic', 'self-winding', 'self winding', 'mechanical heart'],
  Quartz: ['quartz', 'battery'],
  Mechanical: ['hand-wound', 'hand wound', 'manual wind', 'mechanical'],
  Solar: ['solar', 'light powered', 'light-powered', 'no battery'],
};
const STRAP_WORDS = {
  Leather: ['leather'], Steel: ['steel bracelet', 'metal', 'bracelet', 'link'], NATO: ['nato', 'fabric', 'nylon', 'canvas'],
  Rubber: ['rubber', 'silicone'], Mesh: ['mesh', 'milanese'],
};
const DIAL_WORDS = {
  Black: ['black', 'dark', 'noir'], White: ['white', 'ivory'], Blue: ['blue', 'navy', 'azure'], Silver: ['silver'],
  Brown: ['brown', 'chocolate', 'bronze'], Grey: ['grey', 'gray', 'slate'], Champagne: ['champagne', 'rose gold', 'rose', 'pink', 'gold'],
};
const OCCASION_WORDS = {
  Formal: ['wedding', 'formal', 'black tie', 'gala', 'ceremony'], Office: ['office', 'work', 'business', 'meeting', 'interview'],
  Sport: ['gym', 'sport', 'workout', 'run'], Adventure: ['adventure', 'hike', 'hiking', 'dive', 'travel', 'outdoor'],
  Evening: ['evening', 'date', 'dinner', 'party', 'night out'], Gift: ['gift', 'present', 'birthday', 'anniversary', 'christmas', 'for him', 'for her'],
  Everyday: ['everyday', 'daily', 'every day', 'all day', 'versatile', 'one watch'],
};

export function parseQuery(raw) {
  const t = ` ${raw.toLowerCase()} `;
  const f = { categories: [], movements: [], straps: [], dials: [], occasions: [] };
  const num = (s) => Number(s.replace(/[,k]/g, (m) => (m === 'k' ? '000' : '')));

  let m;
  if ((m = t.match(/between\s*\$?(\d[\d,]*k?)\s*(?:and|-|to)\s*\$?(\d[\d,]*k?)/))) { f.min = num(m[1]); f.max = num(m[2]); }
  else if ((m = t.match(/\$?(\d[\d,]*k?)\s*(?:-|to)\s*\$?(\d[\d,]*k?)\s*(?:dollars|usd|\$)?/)) && has(t, '$', 'dollar', 'budget', 'usd', 'price')) { f.min = num(m[1]); f.max = num(m[2]); }
  else if ((m = t.match(/(?:under|below|less than|max|maximum|up to|upto|within|cheaper than|budget(?: of| is)?)\s*\$?\s*(\d[\d,]*k?)/))) f.max = num(m[1]);
  else if ((m = t.match(/(?:over|above|more than|at least|min(?:imum)?)\s*\$?\s*(\d[\d,]*k?)/))) f.min = num(m[1]);
  else if ((m = t.match(/(?:around|about|roughly|~)\s*\$?\s*(\d[\d,]*k?)/))) { const v = num(m[1]); f.min = v * 0.75; f.max = v * 1.25; }
  else if ((m = t.match(/\$\s*(\d[\d,]*)/))) f.max = num(m[1]);
  if (has(t, 'cheap', 'affordable', 'budget', 'inexpensive') && f.max == null) f.max = 220;
  if (has(t, 'luxury', 'premium', 'high end', 'high-end', 'splurge') && f.min == null) f.min = 300;

  for (const [k, ws] of Object.entries(CATEGORY_WORDS)) if (has(t, ...ws)) f.categories.push(k);
  for (const [k, ws] of Object.entries(MOVEMENT_WORDS)) if (has(t, ...ws)) f.movements.push(k);
  for (const [k, ws] of Object.entries(STRAP_WORDS)) if (has(t, ...ws)) f.straps.push(k);
  for (const [k, ws] of Object.entries(DIAL_WORDS)) if (has(t, ...ws)) f.dials.push(k);
  for (const [k, ws] of Object.entries(OCCASION_WORDS)) if (has(t, ...ws)) f.occasions.push(k);
  if (f.movements.includes('Mechanical') && f.movements.includes('Automatic')) f.movements = ['Automatic', 'Mechanical'];

  if (has(t, ' women', ' woman', ' her ', 'wife', 'girlfriend', 'mom', 'mother', 'sister', 'ladies', 'lady', 'female')) f.gender = 'Women';
  else if (has(t, ' men ', ' man ', ' him ', 'husband', 'boyfriend', 'dad', 'father', 'brother', 'male', 'guy')) f.gender = 'Men';

  if (has(t, 'small wrist', 'thin wrist', 'petite', 'small watch', 'smaller')) f.maxSize = 39;
  if (has(t, 'big wrist', 'large wrist', 'big watch', 'large watch', 'bold', 'oversized', 'chunky')) f.minSize = 42;
  if ((m = t.match(/(\d{2})\s*mm/))) f.size = Number(m[1]);
  if (has(t, 'swim', 'dive', 'diving', 'snorkel', 'waterproof', 'water resistant', 'water-resistant')) f.minWater = 100;
  if (has(t, 'on sale', 'discount', 'deal', 'offer', 'sale')) f.sale = true;
  if (has(t, 'new', 'latest', 'newest', 'new arrival')) f.newest = true;
  return f;
}

export function scoreProduct(p, f) {
  let s = p.rating * 2 + Math.log10(p.reviews + 1);
  let hardMiss = false;
  if (f.max != null) { if (p.price <= f.max) s += 8; else { s -= (p.price - f.max) / 10; hardMiss = p.price > f.max * 1.15; } }
  if (f.min != null) { if (p.price >= f.min) s += 4; else s -= (f.min - p.price) / 20; }
  if (f.categories.length) s += f.categories.includes(p.category) ? 10 : -3;
  if (f.movements.length) s += f.movements.includes(p.movement) ? 7 : -2;
  if (f.straps.length) s += f.straps.includes(p.strap) ? 6 : -2;
  if (f.dials.length) s += f.dials.includes(p.dial) || f.dials.some((d) => p.caseMaterial.toLowerCase().includes(d.toLowerCase())) ? 6 : -1;
  if (f.occasions.length) s += f.occasions.filter((o) => p.occasions.includes(o)).length * 4;
  if (f.gender) s += p.gender === f.gender ? 5 : p.gender === 'Unisex' ? 2 : -6;
  if (f.maxSize) s += p.size <= f.maxSize ? 5 : -4;
  if (f.minSize) s += p.size >= f.minSize ? 5 : -4;
  if (f.size) s -= Math.abs(p.size - f.size);
  if (f.minWater) s += p.water >= f.minWater ? 6 : -6;
  if (f.sale) s += p.oldPrice ? 8 : -3;
  if (f.newest) s += p.badge === 'New Arrival' ? 6 : 0;
  return { score: s, hardMiss };
}

export function recommend(query, limit = 4) {
  const f = parseQuery(query);
  const ranked = products
    .map((p) => ({ p, ...scoreProduct(p, f) }))
    .filter((r) => !r.hardMiss)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
  return { filters: f, products: ranked.slice(0, limit), all: ranked };
}

const fmt = (n) => `$${Math.round(n)}`;

function describeFilters(f) {
  const bits = [];
  if (f.dials.length) bits.push(f.dials.join('/').toLowerCase() + '-dial');
  if (f.categories.length) bits.push(f.categories.join(' or ').toLowerCase());
  else bits.push('');
  let s = bits.filter(Boolean).join(' ');
  s = s ? `${s} watches` : 'watches';
  if (f.straps.length) s += ` on ${f.straps.join(' or ').toLowerCase()}`;
  if (f.movements.length) s += ` with ${f.movements.join(' or ').toLowerCase()} movements`;
  if (f.gender) s += ` for ${f.gender === 'Men' ? 'him' : 'her'}`;
  if (f.occasions.length) s += ` suited to ${f.occasions.join(' & ').toLowerCase()}`;
  if (f.min != null && f.max != null) s += ` between ${fmt(f.min)} and ${fmt(f.max)}`;
  else if (f.max != null) s += ` under ${fmt(f.max)}`;
  else if (f.min != null) s += ` from ${fmt(f.min)}`;
  return s;
}

function whyLine(p, f) {
  const r = [];
  if (f.max != null && p.price <= f.max) r.push(`within budget at ${fmt(p.price)}`);
  if (f.categories.includes(p.category)) r.push(`a true ${p.category.toLowerCase()}`);
  if (f.dials.includes(p.dial)) r.push(`${p.dial.toLowerCase()} dial`);
  if (f.minWater && p.water >= f.minWater) r.push(`${p.water}m water resistance`);
  if (f.movements.includes(p.movement)) r.push(`${p.movement.toLowerCase()} movement`);
  if (f.straps.includes(p.strap)) r.push(`${p.strap.toLowerCase()} strap`);
  if (p.oldPrice) r.push(`${Math.round((1 - p.price / p.oldPrice) * 100)}% off today`);
  if (!r.length) r.push(`rated ${p.rating}★ by ${p.reviews.toLocaleString()} owners`);
  return r.slice(0, 3).join(', ');
}

const GREETINGS = ['hi', 'hello', 'hey', 'yo', 'good morning', 'good evening', 'hola'];

export function respond(message, ctx = {}) {
  const t = message.toLowerCase().trim();
  if (!t) return { text: 'Tell me what you are looking for — a style, a budget, an occasion — and I will find it.' };

  if (GREETINGS.some((g) => t === g || t.startsWith(g + ' ') || t.startsWith(g + '!'))) {
    return {
      text: "Hello! I'm Sereno's AI Watch Concierge. Describe your ideal watch in plain words — for example \"a blue dress watch under $300 for a wedding\" — and I'll match it from our collection.",
      chips: ['Diver watch for swimming', 'Gift for her under $350', 'Minimal black watch', 'Best automatic watch'],
    };
  }
  if (has(t, 'thank')) return { text: 'My pleasure! Anything else I can help you find?', chips: ['Show me bestsellers', 'Any deals today?'] };

  if (has(t, 'track', 'where is my order', 'order status')) {
    const last = ctx.orders?.[0];
    return last
      ? { text: `Your latest order ${last.id} (${last.items.length} item${last.items.length > 1 ? 's' : ''}, ${fmt(last.total)}) is being prepared and will ship within 24 hours. You can follow it under Account → Orders.`, link: { to: '/account', label: 'View my orders' } }
      : { text: "I can't find any orders on this device yet. Once you check out, you can track every order from your account page.", link: { to: '/account', label: 'Go to account' } };
  }
  if (has(t, 'my cart', "what's in my cart", 'whats in my cart')) {
    const c = ctx.cart || [];
    return c.length
      ? { text: `You have ${c.reduce((a, i) => a + i.qty, 0)} item(s) in your bag totalling ${fmt(c.reduce((a, i) => a + i.qty * i.price, 0))}. Ready to check out?`, link: { to: '/cart', label: 'Open my bag' } }
      : { text: 'Your bag is empty right now. Want some suggestions?', chips: ['Show me bestsellers', 'New arrivals'] };
  }
  if (has(t, 'wrist', 'what size', 'which size', 'case size', 'sizing')) {
    const m = t.match(/(\d{2}(?:\.\d)?)\s*(cm|mm|in|inch)?/);
    if (m) {
      let cm = Number(m[1]); if (m[2] === 'in' || m[2] === 'inch') cm *= 2.54; if (cm > 30) cm /= 10;
      const range = sizeRange(cm);
      const picks = products.filter((p) => p.size >= range[0] && p.size <= range[1]).sort((a, b) => b.rating - a.rating).slice(0, 3);
      return { text: `For a ${cm.toFixed(1)}cm wrist, cases between ${range[0]}–${range[1]}mm will look the most balanced. Here are top-rated picks in that range:`, products: picks };
    }
    return { text: 'Measure just below your wrist bone and tell me the size (e.g. "my wrist is 17cm") — I\'ll recommend the ideal case size.' };
  }
  if (has(t, 'compare')) {
    return { text: 'You can compare up to 4 watches side by side. Tap the compare icon on any product card, then open the comparison page.', link: { to: '/compare', label: 'Open compare' } };
  }
  const faq = matchFaq(t);
  if (faq) return { text: faq.a, chips: ['Find me a watch', 'Track my order'] };

  const { filters, products: picks } = recommend(message, 3);
  const understood =
    filters.categories.length || filters.dials.length || filters.max != null || filters.min != null || filters.movements.length ||
    filters.straps.length || filters.occasions.length || filters.gender || filters.minWater || filters.sale || filters.newest ||
    has(t, 'watch', 'best', 'recommend', 'suggest', 'popular', 'bestseller', 'top');

  if (!understood) {
    return {
      text: "I'm best at finding watches. Try describing a style, colour, budget or occasion — or ask me about shipping, returns, sizing or warranty.",
      chips: ['Watch for the office', 'Under $200', 'Automatic diver', 'Return policy'],
    };
  }
  const lead = picks[0];
  const text =
    `Here are my top matches for ${describeFilters(filters).trim()}. ` +
    `My #1 pick is the ${lead.series} ${lead.model} — ${whyLine(lead, filters)}.`;
  return { text, products: picks, link: { to: `/shop?ai=${encodeURIComponent(message)}`, label: 'See all matches' } };
}

function matchFaq(t) {
  const map = [
    [['ship', 'delivery', 'deliver', 'arrive'], 0],
    [['return', 'refund', 'exchange'], 1],
    [['warranty', 'guarantee', 'repair'], 2],
    [['engrav', 'personali'], 3],
    [['bracelet size', 'resize', 'remove link', 'adjust bracelet'], 4],
    [['how does the ai', 'how do you work', 'who are you', 'what are you'], 5],
  ];
  for (const [words, i] of map) if (has(t, ...words)) return faqs[i];
  return null;
}

export function sizeRange(cm) {
  if (cm < 15) return [34, 37];
  if (cm < 16.5) return [36, 39];
  if (cm < 18) return [38, 41];
  if (cm < 19.5) return [40, 43];
  return [42, 46];
}

export function sizeAdvice(cm, p) {
  const [lo, hi] = sizeRange(cm);
  if (p.size < lo) return { verdict: 'Wears small', tone: 'warn', text: `At ${p.size}mm this will wear on the subtle, vintage side for a ${cm}cm wrist — great if you like a discreet look.` };
  if (p.size > hi) return { verdict: 'Wears large', tone: 'warn', text: `At ${p.size}mm this will make a bold statement on a ${cm}cm wrist. Consider the ${lo}–${hi}mm range for a balanced fit.` };
  return { verdict: 'Perfect fit', tone: 'good', text: `At ${p.size}mm this sits right in the ideal ${lo}–${hi}mm range for a ${cm}cm wrist.` };
}

export function reviewSummary(p) {
  const pros = [];
  if (p.rating >= 4.8) pros.push('exceptional build quality');
  pros.push(`comfortable ${p.strap.toLowerCase()} strap`);
  if (p.water >= 200) pros.push('genuine water-sport capability');
  if (p.movement === 'Automatic') pros.push('smooth automatic sweep');
  if (p.movement === 'Solar') pros.push('no battery changes');
  if (p.oldPrice) pros.push('outstanding value at the current price');
  pros.push(`a ${p.dial.toLowerCase()} dial that "looks even better in person"`);
  const cons = p.size >= 44 ? 'a few owners with slimmer wrists find it large' : p.strap === 'Leather' ? 'some owners would like a spare strap included' : 'a handful wished for a display caseback';
  const pct = Math.round(80 + (p.rating - 4) * 18);
  return { pct, text: `Owners love its ${pros.slice(0, 3).join(', ')}. The main critique: ${cons}.` };
}

export function similarTo(p, limit = 4) {
  return products
    .filter((x) => x.id !== p.id)
    .map((x) => {
      let s = 0;
      if (x.category === p.category) s += 5;
      if (x.dial === p.dial) s += 2;
      if (x.strap === p.strap) s += 2;
      if (x.movement === p.movement) s += 1;
      s -= Math.abs(x.price - p.price) / 80;
      s -= Math.abs(x.size - p.size) / 3;
      return { x, s };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.x);
}

// Taste profile built from viewed / wishlisted / carted items.
export function personalPicks(history = [], exclude = [], limit = 4) {
  const seen = history.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  if (!seen.length) return products.filter((p) => !exclude.includes(p.id)).sort((a, b) => b.reviews - a.reviews).slice(0, limit);
  const tally = (key) => seen.reduce((m, p) => ((m[p[key]] = (m[p[key]] || 0) + 1), m), {});
  const cat = tally('category'), dial = tally('dial'), strap = tally('strap');
  const avg = seen.reduce((a, p) => a + p.price, 0) / seen.length;
  return products
    .filter((p) => !exclude.includes(p.id) && !history.includes(p.id))
    .map((p) => ({ p, s: (cat[p.category] || 0) * 3 + (dial[p.dial] || 0) * 2 + (strap[p.strap] || 0) - Math.abs(p.price - avg) / 100 + p.rating }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.p);
}

export function matchScore(p, history = []) {
  const seen = history.map((id) => products.find((x) => x.id === id)).filter((x) => x && x.id !== p.id);
  if (!seen.length) return Math.round(78 + (p.rating - 4.4) * 30);
  let s = 60;
  for (const h of seen) {
    if (h.category === p.category) s += 8;
    if (h.dial === p.dial) s += 5;
    if (h.strap === p.strap) s += 4;
  }
  return Math.max(62, Math.min(98, Math.round(s / Math.max(1, seen.length * 0.6))));
}

export function searchProducts(q) {
  const t = q.toLowerCase().trim();
  if (!t) return [];
  const direct = products.filter((p) =>
    [p.name, p.category, p.movement, p.strap, p.dial, p.caseMaterial, ...p.tags].join(' ').toLowerCase().includes(t)
  );
  if (direct.length) return direct;
  return recommend(q, 6).products; // semantic fallback
}
