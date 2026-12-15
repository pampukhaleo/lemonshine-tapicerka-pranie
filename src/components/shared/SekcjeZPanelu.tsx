import React from 'react';
import { useLocation } from 'react-router-dom';
import { RichText } from '@/lib/richText';
import { useStrony } from '@/lib/cms';
import { slugZAdresu } from '@/lib/teksty';

type Sekcja = { h2?: string; paragraphs?: string[]; list?: string[]; ordered?: boolean; image?: string; imageAlt?: string };

// Dodatkowe sekcje tekstowe dopisane w panelu /adminpage do stałych podstron, nad stopką.
const SekcjeZPanelu = () => {
  const { pathname } = useLocation();
  const strona = useStrony()[slugZAdresu(pathname)];
  const sekcje: Sekcja[] = (strona?.sekcje || []).filter((s: Sekcja) => s.h2 || s.paragraphs?.length || s.list?.length || s.image);
  if (!sekcje.length) return null;
  return (
    <section className="container mx-auto px-4 py-12 md:py-16" data-sekcje-panel="">
      <div className="max-w-3xl mx-auto space-y-10">
        {sekcje.map((s, i) => (
          <div key={i} className="space-y-4">
            {s.h2 && <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{s.h2}</h2>}
            {s.paragraphs?.map((p, j) => (
              <p key={j} className="text-base md:text-lg leading-relaxed text-foreground/80"><RichText text={p} /></p>
            ))}
            {s.list && React.createElement(
              s.ordered ? 'ol' : 'ul',
              { className: `${s.ordered ? 'list-decimal' : 'list-disc'} pl-6 space-y-2 text-base md:text-lg text-foreground/80` },
              s.list.map((li, j) => <li key={j}><RichText text={li} /></li>),
            )}
            {s.image && <img src={s.image} alt={s.imageAlt || ''} className="w-full rounded-2xl" loading="lazy" />}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SekcjeZPanelu;
