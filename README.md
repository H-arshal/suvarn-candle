# Suvarn Candles Candle Catalogue UI

A responsive, luxury-minimal candle catalogue built with React + Vite. It is a static front-end starter: there is no backend, cart, payment flow or database.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## First things to customize

1. **Brand name and contact details:** edit `BRAND_NAME`, `BRAND_EMAIL` and `WHATSAPP_NUMBER` near the top of `src/App.jsx`.
   - Set `WHATSAPP_NUMBER` to your full international number with country code, without `+`, spaces or dashes. Example format for India: `919876543210`.
   - The current number (`919999999999`) is only a placeholder. Replace it before publishing.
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
