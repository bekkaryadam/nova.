# NOVA FASHION - Store

Open `index.html` in VS Code with the **Live Server** extension (or just double-click it). No build step needed.

## Structure
```
nova store/
├── index.html          Home (hero, categories, 8 featured products, about, newsletter)
├── products.html       Full Products page (all 32 products, filters, search, sort, details popup)
├── style.css           All styles (original + products page additions at the bottom)
├── products-data.js    ★ THE catalogue: names, categories, prices, descriptions, image paths
├── script.js           Shared logic: filters, search, sort, cart, details popup, checkout
└── images/
    ├── products/{male,female,accessories,unisex}/   web-sized photos (+ /thumbs for the grid)
    └── collections/                                 campaign photos (not used yet)
```

## Adding prices (they were not in your files, so none were invented)
Open `products-data.js` and set `price` on any product, e.g. `"price": 450`.
Cards, details popup, cart, subtotal and price sorting all switch on automatically.
Products without a price show "PRICE ON REQUEST".

## Other optional fields per product
`"description": "..."` shows in the details popup. `"tag": "NEW"` shows a badge on the card.

## Adding a product
Put its photo in `images/products/<folder>/`, a smaller copy in `.../thumbs/`, and add one line to `products-data.js`.

## Checkout
"Checkout" opens an order summary with a button that emails the order to contact@novafashion.com
(change `ORDER_EMAIL` at the top of `script.js`). No payment is taken - there is no backend.

## Admin dashboard
Open `dashboard.html` or click DASHBOARD in the navigation. Add, edit, delete, search and filter products, set prices, view catalogue counts and export JSON. Changes use localStorage and appear in the storefront after reloading on the same browser and Live Server origin. No authentication, backend, real orders or sales analytics are provided. Use existing local image paths for products.
