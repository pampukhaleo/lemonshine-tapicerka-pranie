import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import OrderForm from "@/components/OrderForm";
import Results from "@/components/Results";
import Blog from "@/components/Blog";
import FAQ, { type Pytanie } from "@/components/FAQ";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import CoCzyscimy from "@/components/klient/CoCzyscimy";
import CennikPrania from "@/components/klient/CennikPrania";
import PranieWroclaw from "@/components/klient/PranieWroclaw";
import PranieDlaFirm from "@/components/klient/PranieDlaFirm";
import NaszeOpinie from "@/components/shared/NaszeOpinie";

const pytania: Pytanie[] = [
  { question: "Ile kosztuje pranie kanapy we Wrocławiu?", answer: "Kanapa 2-osobowa kosztuje 200 zł, 3-osobowa 230 zł, a narożnik od 250 zł. Minimalna wartość zamówienia to 150 zł." },
  { question: "Ile trwa pranie kanapy?", answer: "Zazwyczaj od 1 do 2 godzin. Czas zależy od liczby i wielkości mebli." },
  { question: "Jak długo schnie tapicerka po praniu?", answer: "Zależy od tkaniny i temperatury w pokoju. Ekstraktor odciąga z mebla jak najwięcej wody, a jeśli zależy Ci na czasie, możemy wysuszyć mebel wentylatorem. Ta opcja kosztuje 30% ceny prania." },
  { question: "Czy pierzecie u klienta, czy zabieracie meble?", answer: "Pierzemy na miejscu, w mieszkaniu albo biurze. Przyjeżdżamy z własnym ekstraktorem i środkami." },
  { question: "Czy każda plama zejdzie?", answer: "Większość plam schodzi. Stare plamy albo takie, które były już czyszczone domowymi środkami, czasem zostawiają ślad. Po obejrzeniu tkaniny mówimy, czego się spodziewać." },
  { question: "Czy środki są bezpieczne dla dzieci i zwierząt?", answer: "Tak. Używamy certyfikowanej chemii i wypłukujemy ją z tkaniny. Po wyschnięciu mebel jest bezpieczny dla dzieci i zwierząt." },
  { question: "Jak często prać tapicerkę?", answer: "Co 6 do 12 miesięcy, a przy zwierzętach i małych dzieciach bliżej dolnej granicy." },
  { question: "Jak wygląda płatność?", answer: "Płacisz po wykonaniu usługi gotówką, BLIKIEM albo przelewem. Firmom wystawiamy fakturę VAT." },
];

const Klient = () => {
  // Te same pytania na stronie i w danych dla Google.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pytania.map((p) => ({
      "@type": "Question",
      name: p.question,
      acceptedAnswer: { "@type": "Answer", text: p.answer },
    })),
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Jak wygląda pranie tapicerki meblowej",
    description: "Pełny proces profesjonalnego czyszczenia tapicerki metodą ekstrakcyjną",
    totalTime: "PT2H",
    supply: [
      {
        "@type": "HowToSupply",
        name: "Profesjonalny ekstraktor",
      },
      {
        "@type": "HowToSupply",
        name: "Certyfikowana chemia czyszcząca",
      },
    ],
    step: [
      {
        "@type": "HowToStep",
        name: "Przegląd mebla",
        text: "Na początku dokładnie sprawdzamy rodzaj materiału, oceniamy stan tapicerki i lokalizujemy plamy. To pozwala dobrać najbezpieczniejsze i najskuteczniejsze środki czyszczące.",
      },
      {
        "@type": "HowToStep",
        name: "Usuwanie plam nierozpuszczalnych w wodzie",
        text: "Zanim rozpoczniemy pranie właściwe, usuwamy najtrudniejsze plamy – np. tłuszcz, wosk, gumę czy zaschnięte resztki jedzenia – aby nie pozostawić po nich żadnego śladu.",
      },
      {
        "@type": "HowToStep",
        name: "Nanoszenie presprayu",
        text: "Dobieramy prespray odpowiedni do materiału i rodzaju zabrudzeń. Dzięki temu brud zostaje rozpuszczony i przygotowany do skutecznego wypłukania.",
      },
      {
        "@type": "HowToStep",
        name: "Ekstrakcja",
        text: "Za pomocą profesjonalnego ekstraktora dokładnie płuczemy materiał i usuwamy 90% zanieczyszczeń oraz resztek środków czyszczących.",
      },
      {
        "@type": "HowToStep",
        name: "Neutralizacja chemii",
        text: "Stabilizujemy pH tkaniny i wypłukujemy pozostałości agresywnych środków, dzięki czemu materiał jest miękki, bezpieczny i ma przyjemny, świeży zapach.",
      },
      {
        "@type": "HowToStep",
        name: "Suszenie ekstraktorem",
        text: "Odciągamy jak najwięcej wilgoci z wnętrza mebla, aby skrócić czas schnięcia i zapobiec rozwojowi niepożądanych zapachów.",
      },
      {
        "@type": "HowToStep",
        name: "Suszenie wentylatorem (opcjonalnie)",
        text: "Na życzenie możemy całkowicie wysuszyć mebel, aby był gotowy do użytku od razu po czyszczeniu. Przy praniu materaca szczególnie zalecamy tę usługę - szybkie wysuszenie materiału pomaga uniknąć powstawania plam i nieprzyjemnych zapachów. Koszt tej opcji to 30% ceny prania mebla.",
      },
    ],
  };

  // LocalBusiness JSON-LD
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Lemonshine",
    description: "Profesjonalne pranie tapicerki meblowej we Wrocławiu i Opolu",
    url: "https://lemonshine.pl",
    telephone: "+48 776 888 428",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Wrocław",
      addressRegion: "Dolnośląskie",
      addressCountry: "PL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "51.1079",
      longitude: "17.0385",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=61576970773440",
      "https://www.instagram.com/lemonshine_pl/",
      "https://www.tiktok.com/@lemonshine_pl",
    ],
    serviceArea: {
      "@type": "Place",
      name: ["Opole", "Wrocław", "Brzeg", "Nysa", "Kłodzko", "Kędzierzyn-Koźle"],
    },
    priceRange: "150-500 PLN",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi prania tapicerki",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pranie tapicerki meblowej",
            description: "Profesjonalne czyszczenie kanap, foteli i narożników",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Czyszczenie materacy",
            description: "Dokładne czyszczenie i dezynfekcja materacy",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pranie dywanów",
            description: "Skuteczne usuwanie plam z dywanów i wykładzin",
          },
        },
      ],
    },
    logo: {
      "@type": "ImageObject",
      url: "https://lemonshine.pl/lemonshine.png",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://lemonshine.pl/" },
      { "@type": "ListItem", position: 2, name: "Pranie tapicerki", item: "https://lemonshine.pl/pranie-tapicerki/" },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Pranie tapicerki Wrocław, kanapy i materace | LemonShine"
        description="Pranie tapicerki Wrocław z dojazdem do domu. Kanapa od 200 zł, narożnik od 250 zł, materac od 250 zł. Własny sprzęt, BLIK lub przelew po usłudze."
        canonical="https://lemonshine.pl/pranie-tapicerki/"
        jsonLd={[faqJsonLd, localBusinessJsonLd, howToJsonLd, breadcrumbJsonLd]}
      />
      <Header variant="klient" />
      <main>
        <Hero />
        <About />
        <CoCzyscimy />
        <CennikPrania />
        <PranieWroclaw />
        <PranieDlaFirm />
        <Results />
        <OrderForm source="pranie-tapicerki" />

        <NaszeOpinie />
        <Blog />
        <FAQ pytania={pytania} />
      </main>
      <Footer />
    </div>
  );
};

export default Klient;
