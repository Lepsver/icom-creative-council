# ICOM Creative Council — icomcreativecouncil.com

One-page site for the ICOM Creative Council. Plain static files, served by GitHub Pages.

- `index.html` — the page (built in Claude Design, polished here)
- `img/`, `fonts/`, `js/` — assets; `js/` is the Claude Design runtime + React, served locally

Publishing: every push to `main` updates the live site within a minute or two.

## Hosting

- GitHub Pages, from `main` (repo root), custom domain set by the `CNAME` file: https://icomcreativecouncil.com
- Domain registered at Porkbun. DNS (Porkbun): root `ALIAS` → `lepsver.github.io`, `www` `CNAME` → `lepsver.github.io`.
  MX/SPF records are Porkbun email forwarding; leave them. The `_acme-challenge` TXT records are left over from Porkbun's parking page and are harmless.
- Went live 2026-12-09. The old test address (lepsver.github.io/icom-creative-council) now redirects to the domain.
