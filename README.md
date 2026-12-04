# Fairway Home Mortgage · Columbus, GA branch site

Static one-page site for the Fairway Columbus branch, led by Harriett and Justin Elkins. There's no build step: open `index.html` or deploy the folder to any static host (Netlify, Vercel, GitHub Pages).

- `index.html` holds all content, including the guide articles (in `<template>` tags) and the team.
- `assets/css/site.css` holds the styles. The layout draws on the Hedgerow Webflow template: a dark frame, rounded cream sections and large light serif type. Branding comes from the branch flyer: Source Serif 4 + Inter Tight and Fairway green `#0c9849`.
- `assets/js/site.js` runs the menu, the scroll-filled mission text, the horizontal steps, the guide pop-ups, the payment calculator, the mobile call bar and the "Apply now" loan officer picker.

## Calls to action
Every CTA is either **Apply now** or **Call me**.
- **Apply now:** any element with `data-apply` opens the picker. Each loan officer links to their own application: Harriett, John and Victoria on `mobile.fairwaynow.com`, Justin on `fairway.tidalwave.ai`. Without JavaScript, the buttons fall back to the team section, which has the same links.
- **Call me:** every one dials Justin's cell, 303-990-7439. The team cards' own "Call" links and the footer's branch office line use 706-320-4512.
- `assets/img/`: `team/` has headshots (Harriett's and Justin's from the Elkins family shoot, John's from Fairway's branch page, Victoria's supplied by the client), `real/` has photos from the branch's Google Drive folder (team crosswalk, front-porch portrait, generation portraits, closing-day photos), `stock/` has Pexels photos (free to use under the Pexels license, no attribution required), and the flyer portraits and logo sit at the top level.

## Before launch
- Confirm the phone numbers. The site uses 706-320-4512 (from Fairway's branch page) as the branch office line. All "Call me" buttons use Justin's cell, 303-990-7439.
- Confirm the clients in the closing-day photos (`real/closing-day.jpg`, `real/closing-sign.jpg`) are happy to appear on the site.
- The "4 local loan officers" stat and the "4.9★ / 90,600+ reviews" figure (Fairway company-wide, Experience.com) should be kept current.
- Get Fairway marketing and compliance sign-off on the copy, calculator and disclosures.
