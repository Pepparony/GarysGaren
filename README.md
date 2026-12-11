# GraysGardens

Design prototype for the Gray's Garden plant shop, built from the Paper file "Grays Gardens".
Plain HTML, CSS and JavaScript: no build step and nothing to install.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173.

## Pages

| File | Screen |
| --- | --- |
| `index.html` | Landing |
| `catalog.html` | The collection |
| `process.html` | The Process |
| `about.html` | About Us |
| `checkout.html` | Checkout |
| `success.html` | Order confirmation |

Each page covers both designs: the mobile layout applies at 767px wide and below.

## How the prototype behaves

- **Checkout opens on the artwork.** The pieces are shown whole and named at the top; scroll down
  for the form.
- **Checkout is three steps:** I Details, II Delivery, III Payment. Continue always moves on and the
  step names at the top jump between them.
- **No validation, on purpose.** Pay and the Apple Pay / Shop Pay / PayPal buttons always go to the
  success screen, even with every field empty. Nothing is sent anywhere and card fields are never
  read or stored.
- **Bag.** Hover a plant (tap its photo on a phone) and press Add to cart. The button then reads
  View cart and opens checkout, as does the bag icon. The bag is kept in the browser's `localStorage` and empties after Pay.
- **Empty bag.** Checkout falls back to the order shown in the design (Fiddle Leaf Fig + Snake Plant),
  so the page always looks like the mockup.
- **Totals.** Tax is 8.5% of the subtotal, faster delivery is $14, in-home placement is $49.
- **Collection page.** A quiet two-column gallery of all nine plants: no filters, sorting or banner.

## Still placeholders

- The Contact and Instagram footer links go nowhere yet.
- The About Us and The Process copy is placeholder written for the prototype: the business should confirm every claim.
- Order number `GG-1042`, delivery dates and review numbers are fixed copy
  from the design.
- Plants, prices and care tips live in `js/data.js`.
# GarysGaren
