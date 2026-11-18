# Rise — marketing website

Single-page marketing site for [Rise](https://github.com/vinnytribianni/riseapp), the iOS alarm app. Built as a static HTML page — no build step, no dependencies.

## Structure

- `index.html` — the whole site (styles and script are inline)
- `mascot/` — brand mascot art used on the page
- `phones/` — real app screenshots, framed for the site

## Running it locally

Just open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8080
```

## Deploying

Static hosting only (Vercel, Netlify, GitHub Pages, S3 — anything that serves plain files). No build command needed; the publish directory is the repo root.

Rise is available on the [App Store](https://apps.apple.com/us/app/rise-wake-up-alarm/id6825177430).

The privacy/terms/support pages reflect the matching release-hardening implementation in the app repository. Publish them together with the corresponding app/backend rollout: the privacy policy's private-avatar and consent descriptions assume those reviewed changes are active. Review the actual provider and account configuration before publishing. This local preparation does not deploy the website or change DNS.
