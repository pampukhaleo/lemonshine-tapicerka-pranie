import React from "react";
import { Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import OrderForm from "@/components/OrderForm";
import NaszeOpinie from "@/components/shared/NaszeOpinie";
import { Button } from "@/components/ui/button";
import { RichText } from "@/lib/richText";
import TrescHtml from "@/components/shared/TrescHtml";
import { trackPhoneClick } from "@/lib/analytics";
import { useLandings, useCmsGotowe } from "@/lib/cms";
import NotFound from "./NotFound";
import remontImg from "@/assets/sprzatanie-po-remoncie.webp.asset.json";
import biurImg from "@/assets/sprzatanie-biur.webp.asset.json";

type Section = { h2?: string; paragraphs?: string[]; list?: string[]; ordered?: boolean };
type Landing = {
  path: string;
  source: string;
  seoTitle: string;
  description: string;
  breadcrumb: string;
  serviceType: string;
  h1: string;
  lead: string;
  image: string;
  imageAlt: string;
  formTitle: string;
  sections: Section[];
  html?: string;
  faq: { q: string; a: string }[];
};

const images: Record<string, string> = {
  "sprzatanie-po-remoncie": remontImg.url,
  "sprzatanie-biur": biurImg.url,
};

const UslugaLanding = ({ id }: { id: string }) => {
  const landings = useLandings();
  const gotowe = useCmsGotowe();
  const l = (landings as Record<string, Landing>)[id];
  if (!l) return gotowe ? <NotFound /> : null;
  const url = `https://lemonshine.pl${l.path}`;
  const img = images[l.image] ?? l.image;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${l.serviceType} Wrocław`,
      serviceType: l.serviceType,
      description: l.description,
      url,
      provider: { "@id": "https://lemonshine.pl/#business", "@type": "LocalBusiness", name: "Lemonshine", telephone: "+48 776 888 428", url: "https://lemonshine.pl/" },
      areaServed: { "@type": "City", name: "Wrocław" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (l.faq || []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://lemonshine.pl/" },
        { "@type": "ListItem", position: 2, name: l.breadcrumb, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEOHead title={l.seoTitle} description={l.description} canonical={url} ogImage={img} ogImageAlt={l.imageAlt} jsonLd={jsonLd} />
      <Header variant="home" />
      <main className="flex-1 pt-16">
        <section className="bg-gradient-to-br from-lemon-100 via-mint-50 to-mint-100">
          <div className="container mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4 leading-tight">{l.h1}</h1>
              <p className="text-base md:text-lg text-foreground/70 mb-8">{l.lead}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-lemon-400 hover:bg-lemon-500 text-foreground font-bold border border-lemon-400 shadow-none" asChild>
                  <a href="#zamow">Zapytaj o wycenę</a>
                </Button>
                <Button size="lg" variant="outline" className="bg-card/80 border-2 border-mint-600 text-foreground hover:bg-card font-bold" asChild>
                  <a href="tel:+48776888428" onClick={() => trackPhoneClick(`${l.source}_hero`)}>
                    <Phone className="w-5 h-5 mr-2" />
                    Zadzwoń teraz
                  </a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
              <img src={img} alt={l.imageAlt} className="w-full h-full object-cover" width={800} height={600} />
            </div>
          </div>
        </section>

        <article className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto space-y-10">
            {l.html ? <TrescHtml html={l.html} /> : (l.sections || []).map((s, i) => (
              <section key={i} className="space-y-4">
                {s.h2 && <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{s.h2}</h2>}
                {s.paragraphs?.map((p, j) => (
                  <p key={j} className="text-base md:text-lg leading-relaxed text-foreground/80">
                    <RichText text={p} />
                  </p>
                ))}
                {s.list &&
                  (s.ordered ? (
                    <ol className="list-decimal pl-6 space-y-2 text-base md:text-lg text-foreground/80">
                      {s.list.map((li, j) => <li key={j}><RichText text={li} /></li>)}
                    </ol>
                  ) : (
                    <ul className="list-disc pl-6 space-y-2 text-base md:text-lg text-foreground/80">
                      {s.list.map((li, j) => <li key={j}><RichText text={li} /></li>)}
                    </ul>
                  ))}
              </section>
            ))}
          </div>
        </article>

        <NaszeOpinie />

        <OrderForm source={l.source} title={l.formTitle} />

        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-6">Najczęstsze pytania</h2>
            <div className="space-y-4">
              {(l.faq || []).map((f, i) => (
                <details key={i} className="group bg-card border border-border rounded-xl p-5">
                  <summary className="cursor-pointer list-none font-semibold text-foreground flex justify-between gap-4">
                    <h3 className="text-base md:text-lg">{f.q}</h3>
                    <span className="text-mint-600 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export const SprzataniePoRemoncie = () => <UslugaLanding id="sprzatanie-po-remoncie-wroclaw" />;
export const SprzatanieBiurWroclaw = () => <UslugaLanding id="sprzatanie-biur-wroclaw" />;
export default UslugaLanding;
