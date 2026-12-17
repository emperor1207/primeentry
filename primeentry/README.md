# PrimeEntry Consult website

Static site: no build step. Open the folder in VS Code, install "Live Server", right-click index.html > Open with Live Server.

## Run locally with F5
1. Open the repository root (the folder containing `.vscode`) in VS Code.
2. Install the Chrome debugger extension if VS Code reports that `pwa-chrome` is unavailable.
3. Ensure `py` or `python` is available. Press F5 and choose **PrimeEntry: Local website**.

The included configuration starts `http.server` on port 5500 and opens `http://localhost:5500/`.

## Add a sample
1. Get the client's written permission and have an immigration attorney review the proposed sample for confidentiality and legal accuracy.
2. Remove all identifying details, export the document as PDF and put it in `samples/`.
3. Add an entry to `assets/samples.json` (title, category, description, file, date).
4. Save and push. The Work page updates automatically. When there are no downloadable samples, the page displays an explanatory message instead of a broken link.

## Before going live
- Contact form: create a form at formspree.io, then set `formId` in `assets/config.js`. Until configured, the form submit button is disabled and visitors are directed to email or WhatsApp.
- Add only real, anonymized sample documents to `assets/samples.json`.
- Have an attorney review privacy.html.

## Deploy to Cloudflare Workers
This repository includes `wrangler.toml` for an assets-only Worker. Install Wrangler and authenticate:

```text
npm install -g wrangler
wrangler login
wrangler deploy
```

Deploy from the repository root. Cloudflare will upload the `primeentry/` directory. Existing dashboard assets may be older than the repository; check the deployment/build source and redeploy after changes.

## Custom domain
In Cloudflare, open the Worker, choose **Settings > Domains & Routes**, add the intended custom hostname, and add/confirm the DNS record in the site's DNS settings. Do not create a canonical or DNS claim for a domain you do not control. After the custom hostname is active and HTTPS is working, replace the workers.dev base in canonical tags, Open Graph tags, sitemap.xml and robots.txt with the custom domain.

## Booking, form, testimonials
- `assets/config.js`: paste your Cal.com link and Formspree form ID here. Every Book button and the form update from this one file.
- `assets/testimonials.json`: add genuine, client-approved testimonials as {"quote":"...","name":"First name + initial","role":"Physician","category":"EB-2 NIW"}. Never publish invented reviews or identifying details without permission. The section stays hidden while the list is empty.
- The site includes H-1B document-preparation support. Keep the scope clear: PrimeEntry Consult is not a law firm and does not provide legal advice or representation.
- The current public-site base is https://primeentry.hamzatakorede9.workers.dev/. If that address changes, replace it in every .html file, sitemap.xml and robots.txt (VS Code: Ctrl+Shift+H, Replace All).
