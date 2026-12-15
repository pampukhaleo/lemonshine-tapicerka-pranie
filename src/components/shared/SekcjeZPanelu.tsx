import { useLocation } from 'react-router-dom';
import { useStrony } from '@/lib/cms';
import { slugZAdresu } from '@/lib/teksty';
import TrescHtml from './TrescHtml';

// Dodatkowa treść dopisana w panelu /adminpage do stałych podstron, nad stopką.
const SekcjeZPanelu = () => {
  const { pathname } = useLocation();
  const html = useStrony()[slugZAdresu(pathname)]?.html;
  if (!html) return null;
  return (
    <section className="container mx-auto px-4 py-12 md:py-16" data-sekcje-panel="">
      <div className="max-w-3xl mx-auto"><TrescHtml html={html} /></div>
    </section>
  );
};

export default SekcjeZPanelu;
