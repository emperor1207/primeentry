# PrimeEntry Consult website

Static site: no build step. Open the folder in VS Code, install "Live Server", right-click index.html > Open with Live Server.

## Add a sample
1. Get the client's written permission and have an immigration attorney review the proposed sample for confidentiality and legal accuracy.
2. Remove all identifying details, export the document as PDF and put it in `samples/`.
3. Add an entry to `assets/samples.json` (title, category, description, file, date).
4. Save and push. The Work page updates automatically. When there are no downloadable samples, the page displays an explanatory message instead of a broken link.

## Before going live
- Contact form: create a form at formspree.io, then set `formId` in `assets/config.js`. Until configured, the form submit button is disabled and visitors are directed to email or WhatsApp.
- Add only real, anonymized sample documents to `assets/samples.json`.
- Have an attorney review privacy.html.

## Publish free
Push the folder to a GitHub repo, then connect it to Cloudflare Pages or enable GitHub Pages.

## Booking, form, testimonials
- `assets/config.js`: paste your Cal.com link and Formspree form ID here. Every Book button and the form update from this one file.
- `assets/testimonials.json`: add genuine, client-approved testimonials as {"quote":"...","name":"First name + initial","role":"Physician","category":"EB-2 NIW"}. Never publish invented reviews or identifying details without permission. The section stays hidden while the list is empty.
- The site includes H-1B document-preparation support. Keep the scope clear: PrimeEntry Consult is not a law firm and does not provide legal advice or representation.
- If your Cloudflare URL is not https://primeentry.pages.dev, replace that address in every .html file, sitemap.xml and robots.txt (VS Code: Ctrl+Shift+H, Replace All).
