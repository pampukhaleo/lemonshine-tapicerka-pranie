// Teksty i zdjęcia stałych podstron (strona główna, pranie tapicerki, cennik itd.) zmienione w panelu /adminpage.
// Kod strony trzyma wersję pierwotną, a panel zapisuje pary "było -> jest". Podmiana dzieje się przy tworzeniu
// elementów (src/lib/jsx), więc działa też w gotowym HTML dla Google.
const pliki = import.meta.glob('../content/strony/*.json', { eager: true, import: 'default' }) as Record<string, any>;

export type Strona = {
  slug: string; seoTitle?: string; seoDescription?: string; noindex?: boolean; ogImage?: string;
  sekcje?: any[]; teksty?: Record<string, string>; obrazy?: Record<string, string>;
};

export const zRepo: Record<string, Strona> = {};
for (const d of Object.values(pliki)) if (d?.slug) zRepo[d.slug] = d;

let strony = zRepo;
let slug = '';
let teksty: Map<string, string> | null = null;
let obrazy: Map<string, string> | null = null;

export const slugZAdresu = (p: string) => {
  const s = p.replace(/^\/+|\/+$/g, '');
  return s === '' ? 'glowna' : s === 'klient' ? 'pranie-tapicerki' : s;
};

const zloz = (pole: 'teksty' | 'obrazy') => {
  const m = new Map<string, string>([
    ...Object.entries(strony.wspolne?.[pole] || {}),
    ...Object.entries(strony[slug]?.[pole] || {}),
  ]);
  return m.size ? m : null;
};

export function ustawTeksty(noweStrony: Record<string, Strona>, sciezka: string) {
  strony = noweStrony;
  slug = slugZAdresu(sciezka);
  teksty = zloz('teksty');
  obrazy = zloz('obrazy');
}

export const saZmiany = () => teksty !== null || obrazy !== null;

export function tekst(s: string): string {
  if (!teksty) return s;
  const k = s.trim();
  const n = k && teksty.get(k);
  return n === undefined || n === '' || n === null ? s : s.replace(k, () => n as string);
}
export const obraz = (s: string): string => obrazy?.get(s) ?? s;

// Te same zmiany w danych strukturalnych (FAQ dla Google musi być takie jak na stronie).
export function tekstWDanych(d: any): any {
  if (!teksty) return d;
  if (typeof d === 'string') return tekst(d);
  if (Array.isArray(d)) return d.map(tekstWDanych);
  if (d && typeof d === 'object') return Object.fromEntries(Object.entries(d).map(([k, v]) => [k, tekstWDanych(v)]));
  return d;
}
