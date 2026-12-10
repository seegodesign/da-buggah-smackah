# Da Buggah Smackah · Astro

An Astro recreation of https://www.dabuggahsmackah.com/ using the original site's copy, artwork, fonts, colors, product information, and theme song. Built as static pages with small browser scripts for navigation, product images, and the cart. No framework runtime or Squarespace scripts are required.

## Development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev -- --background
```

Use the URL printed by Astro (the default port is 4321; Astro selects another port if it is occupied).

```sh
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
npm run build
```

The production build is generated in `dist/`.

## Pages and components

- `/`: original homepage sections, product details, testimonial, features, music, and newsletter UI.
- `/shop`: product listing.
- `/shop/p/da-buggah-smackah`: product gallery, quantity selector, and add-to-cart.
- `/about` and `/contact`: informational pages and email contact forms.
- `/cart`: local cart with quantity updates, removal, and subtotal.

Shared components are in `src/components/`, the page shell is in `src/layouts/Layout.astro`, and styles are in `src/styles/global.css`. Cart behavior is in `src/scripts/store.ts`. Original images, fonts, and audio are served locally from `public/`.

## Integrations

The cart persists in localStorage, supports up to 99 items, and updates across tabs. It does not create orders or process payments. The cart page links to the original product page for checkout and explains that the local cart does not transfer.

Contact forms open a prefilled email to `Aloha@DaBuggahSmackah.com` in the visitor's email app. The newsletter has client-side email validation and an explicit unconnected-service message; connect a mailing-list provider before collecting subscriptions. Neither form claims a submission was delivered.

The original About and Contact image URLs returned HTTP 404 during recreation, so those pages use existing brand artwork. The original Contact page also contained placeholder contact information; this version uses the brand's published email from its footer.

Browser access was unavailable during development, so visual and interactive browser QA remains to be done. The project was checked with a production build, internal link and asset validation, HTTP route checks, and cart logic checks.
