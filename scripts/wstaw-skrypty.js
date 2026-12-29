// Po budowie wkleja do gotowych stron kod z panelu /adminpage, zakładka „Skrypty".
// Pole "odrazu" trafia do <head>, pole "pozgodzie" rusza dopiero, gdy ktoś zgodzi się na statystyki i reklamy.
// Panel (/adminpage) nigdy nie dostaje tego kodu, więc zawsze da się go tam wyłączyć.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

// Te same zasady sprawdza panel przed zapisem. Zwraca opis błędu albo ''.
export function bladKodu(kod, pole) {
  const bez = kod.replace(/<!--[\s\S]*?-->/g, '');
  if (bez.includes('<!--')) return 'niezamknięty komentarz';
  for (const z of ['script', 'style']) {
    const o = (bez.match(new RegExp(`<${z}[\\s>]`, 'gi')) || []).length, k = (bez.match(new RegExp(`</${z}\\s*>`, 'gi')) || []).length;
    if (o !== k) return `niezamknięty znacznik ${z}`;
  }
  if (/document\.write(ln)?\s*\(/.test(bez)) return 'document.write';
  if (pole === 'odrazu') {
    const reszta = bez.replace(/<(script|style)[\s>][\s\S]*?<\/\1\s*>/gi, '').replace(/<(meta|link)\s(?:"[^"]*"|'[^']*'|[^'">])*>/gi, '').trim();
    if (reszta) return 'w <head> tylko meta, link, script i style';
  }
  return '';
}

function ladowacz(kod) {
  const dane = JSON.stringify(kod).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return `<script data-panel="po-zgodzie">(function(){var k=${dane},b=0;
function start(){if(b)return;b=1;var t=document.createElement('template');t.innerHTML=k;var s=[].slice.call(t.content.querySelectorAll('script'));
var w=document.createElement('div');w.setAttribute('data-panel','skrypty');w.appendChild(t.content);var nowe=s.map(function(x){var n=document.createElement('script');[].forEach.call(x.attributes,function(a){n.setAttribute(a.name,a.value)});n.text=x.text;n.async=x.hasAttribute('async');var z=document.createComment('');x.parentNode.replaceChild(z,x);return[z,n]});
document.body.appendChild(w);(function dalej(){var p=nowe.shift();if(!p)return;var n=p[1],c=n.src&&!n.async&&!n.defer;if(c)n.onload=n.onerror=dalej;p[0].parentNode.replaceChild(n,p[0]);if(!c)dalej()})()}
function spr(e){var c=e.detail&&e.detail.cookie&&e.detail.cookie.categories||[];if(c.indexOf('analytics')>-1&&c.indexOf('advertisement')>-1){if(document.body&&document.readyState!=='loading')start();else document.addEventListener('DOMContentLoaded',start)}}
window.addEventListener('cc:onConsent',spr);window.addEventListener('cc:onChange',spr)})()</script>`;
}

export function wstaw(html, { odrazu = '', pozgodzie = '' }) {
  const dod = [odrazu.trim(), pozgodzie.trim() && ladowacz(pozgodzie)].filter(Boolean).join('\n');
  return dod ? html.replace('</head>', () => `${dod}\n</head>`) : html;
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const dist = process.argv[2] || path.join(root, 'dist');
  const kod = JSON.parse(fs.readFileSync(process.argv[3] || path.join(root, 'src/content/skrypty.json'), 'utf8'));
  for (const p of ['odrazu', 'pozgodzie']) {
    const b = bladKodu(kod[p] || '', p);
    if (b) { console.log(`[skrypty] pomijam ${p}: ${b}`); kod[p] = ''; }
  }
  let ile = 0;
  if (kod.odrazu?.trim() || kod.pozgodzie?.trim()) for (const f of fs.readdirSync(dist, { recursive: true })) {
    if (!f.endsWith('.html') || f.split(path.sep)[0] === 'adminpage') continue;
    const plik = path.join(dist, f), html = fs.readFileSync(plik, 'utf8');
    if (!html.includes('id="root"')) continue;
    fs.writeFileSync(plik, wstaw(html, kod)); ile++;
  }
  console.log(`[skrypty] wklejone na ${ile} stronach`);
}
