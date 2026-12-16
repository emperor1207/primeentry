# PrimeEntry Consult website

Static site: no build step. Open the folder in VS Code, install "Live Server", right-click index.html > Open with Live Server.

## Add a sample
1. Anonymize the document, export as PDF, put it in `samples/`.
2. Add an entry to `assets/samples.json` (title, category, description, file, date).
3. Save and push. The Samples page updates by itself.

## Before going live
- Contact form: create a free form at formspree.io, replace YOUR_FORM_ID in contact.html.
- Delete the example entry in assets/samples.json.
- Have an attorney review privacy.html.

## Publish free
Push the folder to a GitHub repo, then connect it to Cloudflare Pages or enable GitHub Pages.

## Booking, form, testimonials
- `assets/config.js`: paste your Cal.com link and Formspree form ID here. Every Book button and the form update from this one file.
- `assets/testimonials.json`: add real, permitted testimonials as {"quote":"...","name":"First name + initial","role":"Physician","category":"EB-2 NIW"}. The section stays hidden while the list is empty.
- If your Cloudflare URL is not https://primeentry.pages.dev, replace that address in every .html file, sitemap.xml and robots.txt (VS Code: Ctrl+Shift+H, Replace All).
