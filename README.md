# The Elkins Team · Fairway Home Mortgage, Columbus GA

Static one-page site for Harriett and Justin Elkins. No build step: open `index.html` or deploy the folder to any static host (Netlify, Vercel, GitHub Pages).

- `index.html` holds all the content
- `assets/css/site.css` holds styles. Type and color match the "Three generations of home" flyer: Source Serif 4 + Inter Tight, Fairway green `#0c9849`
- `assets/js/site.js` handles the menu, scroll reveals, the mobile call bar and the contact form
- `assets/img/` holds portraits and the logo, pulled from the flyer

## Before launch
- Confirm the office address and phone. The flyer says 5820 Veterans Pkwy Ste 107 and 303-990-7439. Fairway's branch page lists 5547 Veterans Pkwy, Office 216 & 221 and 706-320-4512.
- Contact form: set `FORM_ENDPOINT` in `assets/js/site.js` to a form service or CRM webhook. Until then, the form opens a pre-filled email.
- Reviews section: it's commented out in `index.html`. Add real, approved client reviews, then uncomment it.
- Get Fairway marketing/compliance sign-off on the copy and disclosures.
