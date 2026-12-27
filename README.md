# Just Lookin — Vijayawada

Open index.html directly in a modern browser, keeping the assets folder beside it. No package installation, account or build step is required. For a local preview, run `python3 -m http.server 8765 --bind 127.0.0.1` inside this folder and open http://127.0.0.1:8765/.

## Project files

- index.html loads the storefront.
- catalog.js holds the store details, sample products, variants and looks. Keep product IDs stable because saved lists use them.
- app.js handles navigation, the carousel, search, filters, bag, wishlist and enquiries.
- style.css holds the desktop and mobile layouts.
- assets contains local photographs, campaign banners and the silent route clip from the supplied promotional video.

The hero switches every four seconds and pauses for reduced motion. The headline and button artwork are part of the approved campaign images. Links and carousel controls are separate interactive elements. To replace the campaign, keep the link positions and image ratios or adjust the .hero rules.

## Before launch

Confirm the catalogue, photos, offers, sizing, map pin and contact details. The call link uses the promotional number. Set store.whatsapp in catalog.js to the confirmed international number using digits only. When blank, WhatsApp offers contact selection. The map opens a place search. The shop illustrations are concepts. Confirm rights for the route clip before publishing.

This local demo remembers favourites and the bag in the current browser. It does not process payments, reserve stock or submit orders. Remove the preview footer text and noindex directive only once the business has approved the content.

## Collection update

The 60 products and their sizes, prices, occasion IDs and weekly looks live in catalog.js. IDs 0–23 retain their previous numbering. Each product has five new demo photos under assets/sku<ID>-<angle>.jpg. Check these illustrative images against real stock before publication, especially footwear and watches. The four weekly outfits can be edited in the weekly array. Keep each hotspot paired with its product ID. The Trending section is a hand-picked demo selection.

studio.js and studio.css provide the long homepage, interactions, gallery, weekly outfits and responsive navigation. The inside.mp4 clip comes from the supplied promotion. The mobile layout uses swiping and buttons for weekly looks, while larger desktops support scrolling between them. Reduced-motion preferences disable automatic hero playback and scroll effects. Stored lists and search history are browser-local to this site's origin. There is no admin dashboard or checkout.

