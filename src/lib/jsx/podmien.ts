import { saZmiany, tekst, obraz } from '../teksty';

const ATRYBUTY = ['alt', 'title', 'placeholder', 'aria-label'];

export function podmien(typ: any, p: any): any {
  if (!p || !saZmiany()) return p;
  let n: any = null;
  const ust = (k: string, v: any) => { n = n || { ...p }; n[k] = v; };
  const c = p.children;
  if (typeof c === 'string' || typeof c === 'number') {
    const v = tekst(String(c));
    if (v !== String(c)) ust('children', v);
  } else if (Array.isArray(c) && c.some((x) => typeof x === 'string' && tekst(x) !== x)) {
    ust('children', c.map((x) => (typeof x === 'string' ? tekst(x) : x)));
  }
  if (typeof typ === 'string') {
    for (const a of ATRYBUTY) if (typeof p[a] === 'string') { const v = tekst(p[a]); if (v !== p[a]) ust(a, v); }
    if (typ === 'img' && typeof p.src === 'string') { const v = obraz(p.src); if (v !== p.src) ust('src', v); }
  }
  // Suwak przed i po (react-before-after-slider-component)
  for (const a of ['firstImage', 'secondImage']) {
    const u = p[a]?.imageUrl;
    if (typeof u === 'string' && obraz(u) !== u) ust(a, { ...p[a], imageUrl: obraz(u) });
  }
  return n || p;
}
