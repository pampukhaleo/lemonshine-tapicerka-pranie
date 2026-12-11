// Podstrony usług: każdy plik w src/content/podstrony to jedna podstrona (edycja w /adminpage/).
const pliki = import.meta.glob('../content/podstrony/*.json', { eager: true, import: 'default' }) as Record<string, any>;

const landings: Record<string, any> = {};
for (const d of Object.values(pliki)) {
  if (!d?.slug || d.draft) continue;
  landings[d.slug] = { ...d, path: `/${d.slug}/` };
}

export default landings;
