# Website Muller Elektriciteit

https://mullerelektriciteit.com, gepubliceerd met GitHub Pages vanuit `docs/`.

- Teksten aanpassen: `pages/`, menu en footer: `layout.html`, stijl en foto's: `assets/`
- Bouwen: `node build.mjs` (schrijft naar `docs/`), daarna committen en pushen

## Hosting

- Domein en DNS: Vimexx. Het hoofddomein heeft de A- en AAAA-adressen van GitHub Pages, `www` is een CNAME naar `ticenitslouise.github.io`.
- `mullerelektriciteit.be` stuurt via Vimexx door naar de .com.
- De MX-, SPF-, DKIM- en DMARC-records horen bij de mail en blijven staan.
