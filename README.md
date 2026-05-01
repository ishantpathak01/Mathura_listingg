# Shri Vrindavan Heights — Real Estate Listing Website

Luxury 3BHK real estate listing for Mathura built with React + Vite.

## Project Structure

```
mathura-listing/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component — assembles all sections
    ├── data/
    │   └── db.js             # All property data (mock database)
    ├── styles/
    │   └── global.css        # All styles (dark luxury theme)
    └── components/
        ├── Nav.jsx           # Fixed navigation bar
        ├── Hero.jsx          # Full-screen hero with price & CTA
        ├── StatsBar.jsx      # 4-column quick stats
        ├── About.jsx         # Description + specs card
        ├── Gallery.jsx       # Floor plan SVG + room cards
        ├── Amenities.jsx     # 9-amenity grid
        ├── Location.jsx      # Nearby landmarks + map
        ├── Investment.jsx    # ROI, rental & Smart City cards
        ├── Contact.jsx       # Inquiry form + AI-powered response
        └── Footer.jsx        # RERA info & copyright
```

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## AI-Powered Contact Form

The contact form calls the Anthropic API (`claude-sonnet-4-20250514`) to generate a
personalized reply to each inquiry. The API key is handled by the proxy — no setup needed
when running inside claude.ai. For standalone deployment, add your key:

```js
// In Contact.jsx, add to headers:
"x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
"anthropic-version": "2023-06-01",
"anthropic-dangerous-direct-browser-access": "true",
```

Then create `.env`:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

## Database (src/data/db.js)

All content lives in a single JS object `DB` with four keys:
- `property` — core listing details and specs
- `amenities` — array of 9 amenity objects
- `nearby` — array of 8 location landmarks
- `investment` — array of 3 investment highlights

Edit `db.js` to update any listing data without touching components.

## Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or any static host
```
