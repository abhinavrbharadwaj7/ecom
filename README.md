# Sereno — AI-powered luxury watch storefront

A full front-end e-commerce site (React 18 + Vite + React Router) based on the Sereno watch design. Everything runs in the browser. There is no backend: cart, wishlist, orders and account data are saved in `localStorage`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages
- **Home**: hero slider, New Arrival, the 4-feature "Keys" grid, AI concierge banner, *Find Your Perfect Watch* tabs, *Crafted for Style and Performance* bento grid, stats, AI "Picked for You", the *Modern Watches For Every Occasion* banner, testimonials, journal
- **Shop**: filters (category, price, gender, movement, strap, dial colour, water resistance), sorting, grid/list view, AI natural-language ranking
- **Product**: zoomable gallery, case sizes, free engraving, stock level, AI size advisor, AI review summary, style-match score, specs, reviews with a write-a-review form, similar and recently viewed watches
- **Cart drawer and cart page**: quantities, free-shipping progress bar, promo codes (`SERENO10`, `WELCOME20`, `FREESHIP`), AI upsell
- **Checkout**: 3 steps (information, delivery, payment) with validation, then an order confirmation page. This is a demo, so no real payment is taken.
- **Account**: sign in / sign up, order history with a tracking timeline, profile, AI preferences
- **Wishlist, Compare** (up to 4 watches, with an AI verdict), **AI Watch Finder** quiz, **Journal**, **Contact**, **Craftsmanship**, **About**, **FAQ**, 404

## AI features (`src/ai/engine.js`)
These run on the device with no API key:
- **Concierge chat**: understands budget, style, colour, strap, movement, gender, occasion and wrist size, and answers FAQ, order-tracking and cart questions
- **Semantic search** with voice input (⌘/Ctrl + K)
- Personalised recommendations built from what you browse, size advice, review summaries, and similar-watch matching

Product photos are from [Unsplash](https://unsplash.com) and stored in `public/images`.
