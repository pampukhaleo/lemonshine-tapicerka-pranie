import { Link } from 'react-router-dom';

const uslugi = [
  {
    title: 'Pranie kanapy i narożnika',
    text: 'Kanapa zbiera pot, kurz, sierść i resztki jedzenia, nawet jeśli z wierzchu wygląda dobrze. Najpierw oglądamy tkaninę i plamy, potem nanosimy prespray, a na końcu ekstraktor wypłukuje brud razem z wodą. Jedna kanapa zajmuje zwykle od 1 do 2 godzin.',
  },
  {
    title: 'Pranie materaca',
    text: 'Materac pierzemy na miejscu, w sypialni. Przy materacach polecamy od razu suszenie wentylatorem, bo gruba warstwa pianki długo trzyma wilgoć. Szybkie wysuszenie pomaga uniknąć zacieków i nieprzyjemnego zapachu.',
  },
  {
    title: 'Pranie foteli i krzeseł',
    text: 'Czyścimy fotele, krzesła do jadalni i krzesła biurowe. Kilka krzeseł najlepiej zamówić razem z kanapą, wtedy wszystko schnie w tym samym czasie, a my przyjeżdżamy raz.',
  },
  {
    title: 'Pranie dywanów i wykładzin',
    text: 'Dywany i wykładziny pierzemy u klienta, bez wywożenia. Robimy małe dywany w mieszkaniach i duże wykładziny w biurach i hotelach, także poza godzinami pracy.',
  },
];

const PranieWroclaw = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-4">
          Pranie kanap, materacy i dywanów Wrocław
        </h2>
        <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
          Przyjeżdżamy z własnym sprzętem i chemią. Nie musisz wynosić mebli z domu.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {uslugi.map((u, i) => (
            <div key={i} className="bg-lemon-50 rounded-2xl border border-border p-6">
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">{u.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{u.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Gdzie dojeżdżamy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Pierzemy tapicerkę w całym Wrocławiu: Krzyki, Fabryczna, Psie Pole, Śródmieście i Stare Miasto. Dojeżdżamy też do miejscowości do 20 km od miasta, między innymi do Bielan Wrocławskich, Siechnic, Długołęki i Kobierzyc.
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Zanim zamówisz pranie
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Zrób zdjęcie mebla i plamy, zmierz długość kanapy i napisz, czym była już czyszczona. To przyspieszy wycenę. Jeśli plama wróciła po domowym praniu, przeczytaj{' '}
              <Link to="/blog/plama-wraca-po-praniu-kanapy/" className="font-semibold text-mint-700 underline underline-offset-2">
                dlaczego plama wraca po praniu kanapy
              </Link>
              . Przy okazji możemy też zrobić{' '}
              <Link to="/mycie-okien/" className="font-semibold text-mint-700 underline underline-offset-2">
                mycie okien
              </Link>{' '}
              albo{' '}
              <Link to="/sprzatanie-po-remoncie-wroclaw/" className="font-semibold text-mint-700 underline underline-offset-2">
                sprzątanie po remoncie
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default PranieWroclaw;
