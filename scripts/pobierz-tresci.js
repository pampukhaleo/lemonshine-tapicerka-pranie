// Przed budową strony pobiera aktualne treści z panelu /adminpage (baza Supabase),
// żeby nowe i zmienione podstrony, wpisy i cennik trafiły do gotowego HTML (dla Google).
// Brak sieci albo błąd bazy: zostają treści z repo, budowa idzie dalej.
import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://sgnzgxcsbpctpzhwirxc.supabase.co';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnbnpneGNzYnBjdHB6aHdpcnhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjAxODUsImV4cCI6MjExMjgzNjE4NX0.4xVqXpB5sJxYKZ5JvWn5MCML5jWlPa6hJKgSfdTk0cA';
const root = path.resolve(import.meta.dirname, '..');

const start = new Date().toISOString();

// Spis zdjęć, które są już na stronie, dla zakładki Media w panelu.
const zdjecia = [];
const szukaj = (k) => { for (const e of fs.readdirSync(path.join(root, 'public', k), { withFileTypes: true })) {
  const p = k ? `${k}/${e.name}` : e.name;
  if (e.isDirectory()) { if (p !== 'adminpage') szukaj(p); }
  else if (/\.(jpe?g|png|webp|avif)$/i.test(e.name)) zdjecia.push({ url: `/${p}`, nazwa: e.name, rozmiar: fs.statSync(path.join(root, 'public', p)).size });
} };
szukaj('');
fs.writeFileSync(path.join(root, 'public/adminpage/media.json'), JSON.stringify(zdjecia));

try {
  const r = await fetch(`${URL}/rest/v1/tresci?select=typ,slug,dane&opublikowane=eq.true`, {
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const wiersze = await r.json();
  if (!Array.isArray(wiersze) || !wiersze.length) throw new Error('pusta odpowiedz');
  const zapisz = (plik, dane) => fs.writeFileSync(path.join(root, plik), JSON.stringify(dane, null, 2) + '\n');
  for (const [typ, folder] of [['podstrona', 'src/content/podstrony'], ['wpis', 'src/content/blog'], ['strona', 'src/content/strony']]) {
    const lista = wiersze.filter((w) => w.typ === typ);
    if (!lista.length) continue;
    const dir = path.join(root, folder);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(dir, f));
    for (const w of lista) zapisz(`${folder}/${w.slug}.json`, { ...w.dane, slug: w.slug });
  }
  const cen = wiersze.find((w) => w.typ === 'cennik' && w.slug === 'cennik');
  if (cen) zapisz('src/data/pricing.json', cen.dane);
  const kal = wiersze.find((w) => w.typ === 'cennik' && w.slug === 'kalkulator');
  if (kal) zapisz('src/data/cleaning-pricing.json', kal.dane);
  zapisz('src/content/css.json', { css: wiersze.find((w) => w.typ === 'ustawienia' && w.slug === 'css')?.dane?.css || '' });
  const skrypty = wiersze.find((w) => w.typ === 'ustawienia' && w.slug === 'skrypty')?.dane || {};
  zapisz('src/content/skrypty.json', { odrazu: skrypty.odrazu || '', pozgodzie: skrypty.pozgodzie || '' });
  // Panel czyta ten plik, żeby wiedzieć, które zmiany są już w HTML dla Google.
  zapisz('public/adminpage/publikacja.json', {
    czas: start,
    skrypty: { odrazu: skrypty.odrazu || '', pozgodzie: skrypty.pozgodzie || '' },
    strony: Object.fromEntries(wiersze.filter((w) => w.typ === 'strona').map((w) => [w.slug, { teksty: w.dane.teksty || {}, obrazy: w.dane.obrazy || {} }])),
  });
  console.log(`[tresci] z panelu: ${wiersze.length}`);
} catch (e) {
  console.log('[tresci] zostaja tresci z repo:', e.message);
}
