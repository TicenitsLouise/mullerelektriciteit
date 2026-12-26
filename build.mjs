// Bouwt de site naar docs/ (GitHub Pages publiceert die map). Gebruik: node build.mjs
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://mullerelektriciteit.com';
const NAAM = 'Muller Elektriciteit';

// Vul adres en mail in zodra ze gekend zijn: ze verschijnen dan in de footer, op de privacypagina en in de gegevens voor Google.
const BEDRIJF = { straat: 'Luchterenkerkweg 117', postcode: '9031', gemeente: 'Drongen', mail: 'info@mullerelektriciteit.com' };

// pagina: [adres, titel, omschrijving]
const PAGINAS = {
  'home': ['/', 'Laadpalen en domotica in Gent', 'Elektricien Anneline Muller plaatst laadpalen en domotica in Gent en omgeving. Eén aanspreekpunt, duidelijke uitleg en netjes werk.'],
  'diensten': ['/diensten/', 'Alle diensten van je elektricien', 'Laadpaal, domotica, verlichting, zekeringkast, renovatie, keuring en herstellingen in Gent en omgeving. Bekijk wat Muller Elektriciteit voor je doet.'],
  'diensten-laadpaal': ['/diensten/laadpaal/', 'Een laadpaal thuis laten plaatsen', 'Laad je wagen veilig en slim aan je eigen oprit. Anneline bekijkt je aansluiting en zekeringkast en plaatst een laadpaal die past, in Gent en omgeving.'],
  'diensten-domotica': ['/diensten/domotica/', 'Domotica die je huis eenvoudiger maakt', 'Licht, rolluiken en verwarming met één knop. Domotica die iedereen in huis begrijpt, ook zonder grote verbouwing. In Gent en omgeving.'],
  'diensten-verlichting': ['/diensten/verlichting/', 'Verlichting voor binnen en buiten', 'Hulp bij het kiezen, plaatsen en dimmen van je verlichting, binnen en buiten. Door elektricien Anneline Muller in Gent en omgeving.'],
  'diensten-zekeringkast': ['/diensten/zekeringkast/', 'Je zekeringkast vernieuwen of uitbreiden', 'Een veilige, overzichtelijke zekeringkast met duidelijke labels en plaats voor later. Vernieuwen of uitbreiden in Gent en omgeving.'],
  'diensten-renovatie': ['/diensten/renovatie/', 'Elektriciteit bij renovatie en nieuwbouw', 'Nieuwe leidingen, stopcontacten en schakelaars, van één kamer tot het hele huis. Elektriciteit bij renovatie en nieuwbouw in Gent en omgeving.'],
  'diensten-keuring': ['/diensten/keuring/', 'Je elektriciteit in orde voor de keuring', 'Opmerkingen in je keuringsverslag of een keuring op komst? Anneline lost de gebreken op en maakt je schema\'s. In Gent en omgeving.'],
  'diensten-herstellingen': ['/diensten/herstellingen/', 'Een panne of herstelling aan je elektriciteit', 'Geen stroom, een zekering die uitvalt of een kapot stopcontact? Doorloop de korte check of bel je elektricien in Gent en omgeving.'],
  'regio': ['/regio/', 'Elektricien in Gent en omgeving', 'Muller Elektriciteit werkt in Gent, Merelbeke-Melle, Destelbergen, Lochristi, Evergem, Nazareth-De Pinte, Sint-Martens-Latem en Wetteren.'],
  'wie-zijn-we': ['/wie-zijn-we/', 'Wie zijn we', 'Maak kennis met Anneline Muller, elektricien en zaakvoerster van Muller Elektriciteit. Je spreekt met wie het werk doet.'],
  'contact': ['/contact/', 'Contact en offerte', 'Vraag een offerte aan Muller Elektriciteit. Stuur een bericht via WhatsApp of bel 0471 49 00 92.'],
  'privacy': ['/privacy/', 'Privacy', 'Hoe Muller Elektriciteit met je gegevens omgaat. Deze site plaatst geen cookies.'],
};
for (const [slug, plaats] of Object.entries({
  'gent': 'Gent', 'merelbeke-melle': 'Merelbeke-Melle', 'destelbergen': 'Destelbergen', 'lochristi': 'Lochristi', 'evergem': 'Evergem',
  'nazareth-de-pinte': 'Nazareth-De Pinte', 'sint-martens-latem': 'Sint-Martens-Latem', 'wetteren': 'Wetteren',
})) PAGINAS[`elektricien-${slug}`] = [`/elektricien-${slug}/`, `Elektricien in ${plaats}: laadpaal en domotica`,
  `Elektricien in ${plaats} nodig? Anneline Muller plaatst laadpalen en domotica, vernieuwt zekeringkasten en maakt je installatie klaar voor de keuring.`];

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const tekst = s => s.replace(/<[^>]+>/g, '').trim();
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const adresregel = BEDRIJF.straat && `${BEDRIJF.straat}, ${BEDRIJF.postcode} ${BEDRIJF.gemeente}`;

const zaak = {
  '@context': 'https://schema.org', '@type': 'Electrician', '@id': `${SITE}/#zaak`, name: NAAM, url: `${SITE}/`,
  telephone: '+32471490092', vatID: 'BE1031431385', image: `${SITE}/assets/deelbeeld.jpg`, founder: { '@type': 'Person', name: 'Anneline Muller' },
  areaServed: ['Gent', 'Merelbeke-Melle', 'Destelbergen', 'Lochristi', 'Evergem', 'Nazareth-De Pinte', 'Sint-Martens-Latem', 'Wetteren'],
  ...(BEDRIJF.mail && { email: BEDRIJF.mail }),
  ...(adresregel && { address: { '@type': 'PostalAddress', streetAddress: BEDRIJF.straat, postalCode: BEDRIJF.postcode, addressLocality: BEDRIJF.gemeente, addressCountry: 'BE' } }),
};

const links = html => html.replace(/href="#([a-z-]+)"/g, (_, n) => {
  if (!PAGINAS[n]) throw new Error(`Onbekende pagina: ${n}`);
  return `href="${PAGINAS[n][0]}"`;
});

const layout = fs.readFileSync('layout.html', 'utf8')
  .replace('Ondernemingsnummer 1031.431.385</p>', `${adresregel ? adresregel + '<br>' : ''}Ondernemingsnummer 1031.431.385</p>${BEDRIJF.mail ? `<a href="mailto:${BEDRIJF.mail}">${BEDRIJF.mail}</a>` : ''}`);

function pagina(inhoud, adres, titel, omschrijving, { index = true } = {}) {
  const vol = titel.includes(NAAM) ? titel : `${titel} | ${NAAM}`;
  const vragen = [...inhoud.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/gs)];
  const kruimels = inhoud.match(/<p class="kr">(.*?)<\/p>/s);
  const head = [
    `<title>${esc(vol)}</title>`,
    `<meta name="description" content="${esc(omschrijving)}">`,
    index ? `<link rel="canonical" href="${SITE}${adres}">` : '<meta name="robots" content="noindex">',
    `<meta property="og:type" content="website"><meta property="og:locale" content="nl_BE"><meta property="og:site_name" content="${NAAM}">`,
    `<meta property="og:title" content="${esc(titel)}"><meta property="og:description" content="${esc(omschrijving)}"><meta property="og:url" content="${SITE}${adres}"><meta property="og:image" content="${SITE}/assets/deelbeeld.jpg"><meta name="twitter:card" content="summary_large_image">`,
    '<meta name="theme-color" content="#fff5e2">',
    '<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/icoon-180.png">',
    '<link rel="preload" href="/assets/garnet-capitals-700.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/josefin-sans.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/figtree.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="stylesheet" href="/assets/stijl.css">',
    adres === '/' && ld(zaak),
    vragen.length && ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: vragen.map(v => ({ '@type': 'Question', name: tekst(v[1]), acceptedAnswer: { '@type': 'Answer', text: tekst(v[2]) } })) }),
    kruimels && ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: kruimels[1].split(' / ').map((k, i) => {
      const doel = k.match(/href="#([a-z-]+)"/);
      return { '@type': 'ListItem', position: i + 1, name: tekst(k), item: SITE + (doel ? PAGINAS[doel[1]][0] : adres) };
    }) }),
  ].filter(Boolean).join('\n');
  let html = links(layout.replace('{{head}}', () => head).replace('{{main}}', () => inhoud));
  return html.replace(/<header>.*?<\/header>/s, h => h.replace(/<a href="([^"]+)">/g, (a, u) => u === adres ? `<a href="${u}" aria-current="page">` : a));
}

const schrijf = (p, s) => { const f = path.join('docs', p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync('assets', 'docs/assets', { recursive: true });

for (const [naam, [adres, titel, omschrijving]] of Object.entries(PAGINAS)) {
  let inhoud = fs.readFileSync(`pages/${naam}.html`, 'utf8');
  if (naam === 'privacy') inhoud = inhoud.replace('Muller Elektriciteit, ondernemingsnummer', `Muller Elektriciteit, ${adresregel ? adresregel + ', ' : ''}ondernemingsnummer`)
    .replace('0471 49 00 92.', `0471 49 00 92${BEDRIJF.mail ? `, <a href="mailto:${BEDRIJF.mail}">${BEDRIJF.mail}</a>` : ''}.`);
  schrijf(`${adres}index.html`, pagina(inhoud, adres, titel, omschrijving));
}
schrijf('404.html', pagina('<section class="ph"><div class="in"><div><h1>Deze pagina bestaat niet</h1><p class="int">Misschien is het adres veranderd. Ga terug naar de startpagina of stuur me gerust een bericht.</p><div class="cta"><a class="btn lt" href="#home">Naar de startpagina</a><a class="btn gl" href="#contact">Contact</a></div></div></div></section>', '/404.html', 'Pagina niet gevonden', 'Deze pagina bestaat niet.', { index: false }));
schrijf('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(PAGINAS).map(p => `<url><loc>${SITE}${p[0]}</loc></url>`).join('\n')}\n</urlset>\n`);
schrijf('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${Object.keys(PAGINAS).length} pagina's gebouwd`);

// Nodig voor GitHub Pages: eigen domein en geen Jekyll
fs.writeFileSync('docs/CNAME', 'mullerelektriciteit.com\n');
fs.writeFileSync('docs/.nojekyll', '');
