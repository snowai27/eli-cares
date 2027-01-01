# Eli-Cares — Virtual Assistant (`eli-cares.com`)

Multilingual (`NL` / `EN` / `ES`) static website for **Eli-Cares — Virtual Assistant**.

## Features
- **Exact brand palette & organic wave layout** with vector-traced logo mark (`assets/logo-brand.svg`), helping hands illustration (`assets/helping-hands.svg`), and custom duotone service icons.
- **Full `NL` / `EN` / `ES` translation** (all visible copy, navigation, form placeholders/labels/messages, accessibility attributes, metadata, and AVG/GDPR/RGPD privacy dialog).
- **100% self-hosted fonts** (`Barlow Semi Condensed`, `Lora`) in `fonts/` — zero external CDN requests or visitor IP leaks.
- **Zero-dependency static architecture** (`index.html`, `styles.css`, `script.js`) deployed on GitHub Pages at `https://eli-cares.com`.

## Local Preview
```bash
python3 -m http.server 8000
```
Then open `http://127.0.0.1:8000`.

## Quick Configuration (`script.js`)
- **`CONTACT_EMAIL`**: `info@eli-cares.com`
- **`CONTACT_ENDPOINT`**: Optional serverless JSON endpoint (e.g., Cloudflare Worker or Coolify/Resend API) for direct form delivery. When empty, submissions transparently open a pre-filled `mailto:` draft.
- **LinkedIn**: The footer links to https://www.linkedin.com/company/eli-cares/ (set directly in `index.html`).
