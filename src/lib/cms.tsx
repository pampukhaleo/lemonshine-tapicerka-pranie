// Treści z panelu /adminpage (baza Supabase LemonShine). Strona startuje z treścią z repo,
// a po wczytaniu podmienia ją na aktualną z bazy, więc zmiany z panelu są widoczne od razu, bez publikacji.
import React, { createContext, useContext, useEffect, useState } from 'react';
import bundledLandings from '@/data/landings';
import { blogPosts as bundledPosts, type BlogPost } from '@/data/blog';
import bundledPricing from '@/data/pricing.json';
import bundledCleaning from '@/data/cleaning-pricing.json';
import { useLocation } from 'react-router-dom';
import cssZRepo from '@/content/css.json';
import { slugZAdresu, ustawTeksty, zRepo, type Strona } from '@/lib/teksty';

export const CMS_URL = 'https://sgnzgxcsbpctpzhwirxc.supabase.co';
export const CMS_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnbnpneGNzYnBjdHB6aHdpcnhjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjAxODUsImV4cCI6MjExMjgzNjE4NX0.4xVqXpB5sJxYKZ5JvWn5MCML5jWlPa6hJKgSfdTk0cA';

type Wiersz = { typ: string; slug: string; dane: any };
type Stan = { wiersze: Wiersz[] | null };
const Ctx = createContext<Stan>({ wiersze: null });
let pamiec: Wiersz[] | null = null;

// Podgląd szkicu z panelu (?podglad=1): tylko w przeglądarce, w której ktoś jest zalogowany w /adminpage.
function sesjaPanelu(): string | null {
  if (!new URLSearchParams(window.location.search).has('podglad')) return null;
  try {
    return JSON.parse(localStorage.getItem('sb-sgnzgxcsbpctpzhwirxc-auth-token') || '{}').access_token || null;
  } catch {
    return null;
  }
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [wiersze, setWiersze] = useState<Wiersz[] | null>(pamiec);
  useEffect(() => {
    if (pamiec) return;
    const sesja = sesjaPanelu();
    fetch(`${CMS_URL}/rest/v1/tresci?select=typ,slug,dane${sesja ? '' : '&opublikowane=eq.true'}`, {
      headers: { apikey: CMS_KEY, Authorization: `Bearer ${sesja || CMS_KEY}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (Array.isArray(d)) { pamiec = d; setWiersze(d); } })
      .catch(() => {});
  }, []);
  return <Ctx.Provider value={{ wiersze }}>{children}</Ctx.Provider>;
}

// Licznik odsłon do panelu: sama liczba na dzień i podstronę, bez danych o osobie i bez ciasteczek.
export function liczOdslone(sciezka: string) {
  if (!/^(www\.)?lemonshine\.pl$/.test(window.location.hostname) || navigator.webdriver || window.self !== window.top) return;
  const p = sciezka.endsWith('/') ? sciezka : `${sciezka}/`;
  fetch(`${CMS_URL}/rest/v1/rpc/odslona`, {
    method: 'POST', keepalive: true,
    headers: { apikey: CMS_KEY, Authorization: `Bearer ${CMS_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p }),
  }).catch(() => {});
}

// Własny CSS z panelu (zakładka Wygląd). Adres z ?bezcss=1 pokazuje stronę bez niego, gdyby coś się rozjechało.
export function CssZPanelu() {
  const { wiersze } = useContext(Ctx);
  const { pathname } = useLocation();
  const [bez, setBez] = useState(false);
  useEffect(() => { setBez(new URLSearchParams(window.location.search).has('bezcss')); }, []);
  useEffect(() => { document.documentElement.dataset.strona = slugZAdresu(pathname); }, [pathname]);
  const css: string = wiersze ? wiersze.find((w) => w.typ === 'ustawienia' && w.slug === 'css')?.dane?.css || '' : cssZRepo.css;
  if (bez || !css) return null;
  return <style data-css-panel="" dangerouslySetInnerHTML={{ __html: css.replace(/<\/style/gi, '') }} />;
}

export const useCmsGotowe = () => useContext(Ctx).wiersze !== null;

export function useStrony(): Record<string, Strona> {
  const { wiersze } = useContext(Ctx);
  if (!wiersze) return zRepo;
  const out: Record<string, Strona> = {};
  for (const w of wiersze) if (w.typ === 'strona') out[w.slug] = { ...w.dane, slug: w.slug };
  return Object.keys(out).length ? out : zRepo;
}

// Ustawia teksty bieżącej podstrony przed jej wyrenderowaniem. Nowy klucz (pełne odświeżenie) tylko wtedy,
// gdy w bazie jest coś innego niż w opublikowanym HTML.
const podpis = (s: Record<string, Strona>, slug: string) =>
  JSON.stringify([s.wspolne, s[slug]].map((x) => [x?.teksty, x?.obrazy].map((o) => Object.entries(o || {}).sort())));
export function TekstyStrony({ children }: { children: () => React.ReactNode }) {
  const { pathname } = useLocation();
  const strony = useStrony();
  const slug = slugZAdresu(pathname);
  ustawTeksty(strony, pathname);
  const p = podpis(strony, slug);
  return <React.Fragment key={p === podpis(zRepo, slug) ? 'repo' : p}>{children()}</React.Fragment>;
}

export function useLandings(): Record<string, any> {
  const { wiersze } = useContext(Ctx);
  if (!wiersze) return bundledLandings;
  const out: Record<string, any> = {};
  for (const w of wiersze) if (w.typ === 'podstrona') out[w.slug] = { ...w.dane, slug: w.slug, path: `/${w.slug}/` };
  return out;
}

export function useBlogPosts(): BlogPost[] {
  const { wiersze } = useContext(Ctx);
  if (!wiersze) return bundledPosts;
  return wiersze
    .filter((w) => w.typ === 'wpis')
    .map((w) => ({ ...w.dane, slug: w.slug }) as BlogPost)
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.id || 0) - (a.id || 0));
}

export function usePricing(): typeof bundledPricing {
  const { wiersze } = useContext(Ctx);
  return (wiersze?.find((w) => w.typ === 'cennik' && w.slug === 'cennik')?.dane as typeof bundledPricing) || bundledPricing;
}

export function useCleaningPricing(): typeof bundledCleaning {
  const { wiersze } = useContext(Ctx);
  return (wiersze?.find((w) => w.typ === 'cennik' && w.slug === 'kalkulator')?.dane as typeof bundledCleaning) || bundledCleaning;
}
