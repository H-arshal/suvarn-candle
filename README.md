# Suvarn Candles Candle Catalogue UI

A responsive, luxury-minimal candle catalogue built with React + Vite. It is a static front-end starter: there is no backend, cart, payment flow or database.

## Run locally

```bash
npm install
npm run dev
```

The local development and preview servers bind to localhost by default; do not use them as public production servers.

Create a production build:

```bash
npm run build
npm run preview
```

## First things to customize

1. **Brand name and contact details:** edit `BRAND_NAME` and `BRAND_EMAIL` near the top of `src/App.jsx`. Set `VITE_WHATSAPP_NUMBER` in a local `.env` file to your verified WhatsApp number in international format (country code and number, digits only).
   - Start from `.env.example`; `.env` is ignored by Git.
   - The production build fails if the number is missing, malformed or still the old placeholder. WhatsApp links remain hidden until a valid number is configured.
   - This is a public contact detail, not a secret. Verify that the number belongs to your business before setting it.
2. **Products:** edit `src/data/products.js`. Each product has a name, category, indicative price, size, fragrance/details, description and image URL.
3. **Images:** replace sample image URLs with your own product photography. For best results use portrait images around 4:5, ideally 1200px wide or larger. The current images are visual placeholders from external image hosts and require an internet connection.
4. **Brand styling:** edit CSS variables at the top of `src/styles/global.css` to change the palette and typography.

## Included interactions

- Category filtering and live search
- Price/name sorting
- Product quick-view modal with Escape and backdrop-to-close behaviour
- Per-product WhatsApp enquiry links with pre-filled messages
- WhatsApp contact links in the header, mobile menu, footer and floating mobile CTA
- Saved favourites stored in local storage
- Responsive mobile navigation
- Scroll reveal, hover transitions and reduced-motion support

## Notes before launch

- Product names, prices, descriptions and availability are demo content. Confirm them before publishing.
- Replace the sample photography with images you own or have permission to use.
- Add your real email, social links, shipping/returns information and privacy details if needed.
- The WhatsApp action opens a chat; it does not submit or store orders on the website.
