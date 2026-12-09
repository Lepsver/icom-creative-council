# ICOM Creative Council — icomcreativecouncil.com

One-page site for the ICOM Creative Council. Plain static files, served by GitHub Pages.

- `index.html` — the page (built in Claude Design, polished here)
- `img/`, `fonts/`, `js/` — assets; `js/` is the Claude Design runtime + React, served locally

Publishing: every push to `main` updates the live site within a minute or two.

## Hosting

- GitHub Pages, from `main` (repo root). Test address: https://lepsver.github.io/icom-creative-council/
- Domain: icomcreativecouncil.com, registered at Porkbun.

### Switching the domain over (not done yet: waiting for final content)

1. Porkbun → icomcreativecouncil.com → DNS: delete Porkbun's parking records (the root `ALIAS`/`A` records and `www` → `uixie.porkbun.com`).
2. Add the four GitHub Pages A records for the root (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), the AAAA records (`2606:50c0:8000::153` … `8003::153`), and a `www` CNAME to `lepsver.github.io`.
3. Add a `CNAME` file containing `icomcreativecouncil.com`, and remove the temporary `noindex` tag from `index.html`. Push.
4. Repo Settings → Pages: custom domain `icomcreativecouncil.com`, then tick "Enforce HTTPS" once the certificate is issued.
5. Optional: verify the domain under GitHub profile Settings → Pages (a TXT record), which stops anyone else from claiming it on GitHub.

Keep the MX and SPF records: they handle email forwarding.
