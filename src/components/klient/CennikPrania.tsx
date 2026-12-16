import { Link } from 'react-router-dom';
import { usePricing } from '@/lib/cms';

// Ceny prania biorą się z cennika w panelu /adminpage, więc tu i na /cennik/ są zawsze takie same.
const CennikPrania = () => {
  const { pricingItems } = usePricing();
  return (
    <section id="ceny" className="py-16 bg-background scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-4">
            Ile kosztuje pranie tapicerki we Wrocławiu?
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Na cenę wpływa wielkość mebla, rodzaj tkaniny i stopień zabrudzenia. Minimalna wartość zamówienia to 150 zł.
          </p>
          <div className="bg-lemon-50 rounded-2xl border border-border shadow-md overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-4 font-heading text-foreground">Co pierzemy</th>
                  <th scope="col" className="p-4 font-heading text-foreground text-right">Cena</th>
                </tr>
              </thead>
              <tbody>
                {pricingItems.map((p, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 text-foreground">
                      <span>{p.name}</span>
                      {p.subtitle && <span className="block text-sm text-muted-foreground">{p.subtitle}</span>}
                    </td>
                    <td className="px-4 py-3 text-foreground font-semibold text-right whitespace-nowrap">{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center mt-6">
            <Link to="/cennik/" className="font-semibold text-mint-700 underline underline-offset-2">
              Pełny cennik sprzątania, prania i mycia okien
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CennikPrania;
