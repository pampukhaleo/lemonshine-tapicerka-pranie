import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const readJson = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/', f), 'utf8'));
const czytajKatalog = (k) => fs.readdirSync(path.join(__dirname, '../src/content/', k)).filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(__dirname, '../src/content/', k, f), 'utf8'))).filter((d) => d.slug && !d.draft);
const blogPosts = czytajKatalog('blog').map((p) => ({ slug: p.slug, date: p.date }));
const landings = Object.fromEntries(czytajKatalog('podstrony').map((d) => [d.slug, d]));

// Get current date in YYYY-MM-DD format
const getCurrentDate = () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return today.toISOString().split('T')[0];
};

// Define static pages
const staticPages = [
  { url: '/', lastmod: getCurrentDate(), changefreq: 'weekly', priority: '1.0' },
  { url: '/pranie-tapicerki/', lastmod: getCurrentDate(), changefreq: 'weekly', priority: '0.9' },
  { url: '/biznes/', lastmod: getCurrentDate(), changefreq: 'monthly', priority: '0.8' },
  ...Object.keys(landings).map((id) => ({ url: `/${id}/`, lastmod: getCurrentDate(), changefreq: 'monthly', priority: '0.9' })),
  { url: '/mycie-okien/', lastmod: getCurrentDate(), changefreq: 'monthly', priority: '0.8' },
  { url: '/outsourcing/', lastmod: getCurrentDate(), changefreq: 'monthly', priority: '0.7' },
  { url: '/cennik/', lastmod: getCurrentDate(), changefreq: 'monthly', priority: '0.6' },
  { url: '/blog/', lastmod: getCurrentDate(), changefreq: 'weekly', priority: '0.9' },
  { url: '/polityka-prywatnosci/', lastmod: getCurrentDate(), changefreq: 'yearly', priority: '0.3' }
];

// Strony ukryte w panelu przed Google nie wchodzą do mapy ani do llms.txt
const strony = czytajKatalog('strony').filter((d) => d.adres);
const ukryte = new Set(strony.filter((d) => d.noindex).map((d) => d.adres));
for (let i = staticPages.length - 1; i >= 0; i--) if (ukryte.has(staticPages[i].url)) staticPages.splice(i, 1);

// Generate sitemap XML
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

// Add static pages
staticPages.forEach(page => {
  sitemap += `  <url>
    <loc>https://lemonshine.pl${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
});

// Add blog posts
blogPosts.forEach(post => {
  const postDate = new Date(post.date);
  const today = new Date();
  const lastmod = postDate > today ? today.toISOString().split('T')[0] : post.date;
  
  sitemap += `  <url>
    <loc>https://lemonshine.pl/blog/${post.slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
`;
});

sitemap += `</urlset>`;

// Write sitemap to public directory
const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, sitemap);

// Also write into the finished build, so the deployed sitemap matches this build
const distDir = path.join(__dirname, '../dist');
if (fs.existsSync(distDir)) fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

console.log(`✅ Sitemap generated with ${staticPages.length + blogPosts.length} URLs`);

// llms.txt: opis firmy i spis wszystkich stron z panelu, zawsze zgodny z tym, co jest na stronie
const jedna = (t) => (t || '').replace(/\s+/g, ' ').trim();
const poz = (nazwa, url, opis) => `- [${jedna(nazwa)}](https://lemonshine.pl${url})${opis ? ': ' + jedna(opis) : ''}`;
const bez = new Set(['/', '/blog/', '/cennik/', '/polityka-prywatnosci/']);
const st = (u) => strony.find((d) => d.adres === u) || {};
const llms = `# Lemonshine

> Firma sprzątająca z Wrocławia i Opola. Sprzątanie mieszkań, domów i biur, sprzątanie po remoncie, pranie tapicerki meblowej (kanapy, narożniki, fotele, materace, krzesła), pranie wykładzin, mycie okien oraz outsourcing prania tapicerki dla firm.

## Kontakt

- Telefon: +48 776 888 428
- Strona: https://lemonshine.pl/
- Obszar działania: Wrocław, Opole i okolice
- Minimalna wartość zamówienia: 150 zł

## Usługi

${[poz('Sprzątanie Wrocław', '/', st('/').seoDescription), ...strony.filter((d) => !bez.has(d.adres) && !d.noindex).map((d) => poz(d.nazwa, d.adres, d.seoDescription)), ...Object.values(landings).map((d) => poz(d.h1, `/${d.slug}/`, d.description))].join('\n')}

## Cennik

${poz('Cennik usług', '/cennik/', st('/cennik/').seoDescription)}

## Blog i wiedza

${[poz('Blog', '/blog/', st('/blog/').seoDescription), ...czytajKatalog('blog').sort((a, b) => (b.date || '').localeCompare(a.date || '')).map((p) => poz(p.title, `/blog/${p.slug}/`, p.seoDescription || p.excerpt))].join('\n')}

## Płatności

Gotówka, BLIK, przelew bankowy. Płatność po wykonaniu usługi.

## Dodatkowe informacje

${poz('Polityka prywatności', '/polityka-prywatnosci/')}
- Elastyczne terminy, również weekendy i wieczory.
- Własny profesjonalny sprzęt i chemia.
`;
fs.writeFileSync(path.join(__dirname, '../public/llms.txt'), llms);
if (fs.existsSync(distDir)) fs.writeFileSync(path.join(distDir, 'llms.txt'), llms);
console.log('✅ llms.txt');
