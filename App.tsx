import { useMemo, useState } from "react";

type PropertyType = "apt" | "house" | "villa";
type PropertySize = "small" | "medium" | "large";
type ServiceLevel = "basic" | "general" | "deep" | "premium";
type Step = 1 | 2 | 3 | 4 | 5 | 6;

type PropertyCard = {
  id: PropertyType;
  title: string;
  category: string;
  description: string;
};

type SizeOption = {
  id: PropertySize;
  label: string;
  subtitle: string;
};

type LevelOption = {
  id: ServiceLevel;
  title: string;
  description: string;
};

type Addon = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  priceLabel?: string;
};

export default function CrystalCarePropertiesWebsite() {
  const properties: PropertyCard[] = [
    {
      id: "apt",
      title: "Apartman",
      category: "Turistički objekt",
      description:
        "Idealno za redovne smjene gostiju, pripremu prije dolaska i održavanje više jedinica tijekom sezone.",
    },
    {
      id: "house",
      title: "Kuća za odmor",
      category: "Privatni objekt",
      description:
        "Za objekte s više prostorija, više detalja i većim opsegom posla prije dolaska gostiju ili tijekom sezone.",
    },
    {
      id: "villa",
      title: "Vila",
      category: "Premium objekt",
      description:
        "Za luksuzne objekte višeg standarda gdje su čistoća, prezentacija i završni dojam jednako važni kao i brzina izvedbe.",
    },
  ];

  const sizes: Record<PropertyType, SizeOption[]> = {
    apt: [
      { id: "small", label: "Mali apartman", subtitle: "do 40 m²" },
      { id: "medium", label: "Srednji apartman", subtitle: "40–80 m²" },
      { id: "large", label: "Veliki apartman", subtitle: "80+ m²" },
    ],
    house: [
      { id: "small", label: "Manja kuća za odmor", subtitle: "do 100 m²" },
      { id: "medium", label: "Srednja kuća za odmor", subtitle: "100–200 m²" },
      { id: "large", label: "Velika kuća za odmor", subtitle: "200+ m²" },
    ],
    villa: [
      { id: "small", label: "Manja vila", subtitle: "do 150 m²" },
      { id: "medium", label: "Srednja vila", subtitle: "150–300 m²" },
      { id: "large", label: "Velika vila", subtitle: "300+ m²" },
    ],
  };

  const levels: Record<ServiceLevel, LevelOption> = {
    basic: {
      id: "basic",
      title: "Osnovno čišćenje",
      description:
        "Redovno čišćenje koje uključuje podove, kupaonicu, kuhinjske površine, prašinu, krevete, osnovno uređenje prostora za goste i sve ono što se podrazumijeva za uredan, čist i spreman objekt.",
    },
    general: {
      id: "general",
      title: "Generalno čišćenje",
      description:
        "Temeljitija usluga koja uz osnovno čišćenje uključuje detaljniji rad na svim prostorijama, teže dostupnim dijelovima, frontama, detaljima, dodatni fokus na kupaonice i kuhinju te vidljivo višu razinu urednosti cijelog objekta.",
    },
    deep: {
      id: "deep",
      title: "Dubinsko čišćenje",
      description:
        "Najdetaljnija razina usluge za objekte kojima treba ozbiljnije osvježenje, više vremena i dodatna oprema za osjetljivije i zahtjevnije površine. Pogodno prije početka sezone ili nakon intenzivnog korištenja objekta.",
    },
    premium: {
      id: "premium",
      title: "Premium priprema za goste",
      description:
        "Najviša razina usluge koja uz detaljno čišćenje uključuje završno uređivanje prostora, vizualni dojam, finalni pregled i pripremu objekta na razini premium smještaja kako bi prvi dojam gosta bio maksimalan.",
    },
  };

  const priceMatrix: Record<
    PropertyType,
    Record<PropertySize, Record<ServiceLevel, number>>
  > = {
    apt: {
      small: { basic: 50, general: 80, deep: 120, premium: 160 },
      medium: { basic: 70, general: 110, deep: 160, premium: 210 },
      large: { basic: 90, general: 140, deep: 200, premium: 260 },
    },
    house: {
      small: { basic: 100, general: 150, deep: 220, premium: 300 },
      medium: { basic: 140, general: 210, deep: 300, premium: 390 },
      large: { basic: 180, general: 270, deep: 380, premium: 480 },
    },
    villa: {
      small: { basic: 200, general: 280, deep: 380, premium: 500 },
      medium: { basic: 260, general: 360, deep: 500, premium: 650 },
      large: { basic: 320, general: 460, deep: 650, premium: 850 },
    },
  };

  const addons: Addon[] = [
    {
      id: "inspection",
      title: "Mjesečna kontrola objekta izvan sezone",
      description:
        "Obilazak objekta, provjetravanje, kontrola vlage, provjera osnovnih instalacija, stanja prostora i opći nadzor kada vlasnik nije prisutan. Ova usluga daje sigurnost da je objekt redovno pregledan i spreman za novu sezonu ili dolazak gostiju.",
      price: 150,
      category: "Održavanje",
    },
    {
      id: "steam",
      title: "Parno čišćenje i dezinfekcija",
      description:
        "Dodatna usluga za višu razinu higijene, pogodna za kupaonice, madrace, osjetljive površine i završnu dezinfekciju prostora.",
      price: 50,
      category: "Higijena",
    },
    {
      id: "pool_basic",
      title: "Osnovno održavanje bazena",
      description:
        "Površinsko čišćenje i osnovno održavanje urednog izgleda bazena i okolnog prostora između dolazaka gostiju.",
      price: 70,
      category: "Bazen",
    },
    {
      id: "pool_full",
      title: "Kompletno čišćenje bazena",
      description:
        "Detaljnija usluga za bazene koji traže ozbiljnije čišćenje i pripremu prije dolaska gostiju ili početka sezone.",
      price: 120,
      category: "Bazen",
    },
    {
      id: "pool_month",
      title: "Mjesečno održavanje bazena",
      description:
        "Redovita briga o bazenu kroz mjesec za objekte koji trebaju stalno održavanje tijekom sezone.",
      price: 180,
      category: "Bazen",
    },
    {
      id: "furniture_deep",
      title: "Dubinsko čišćenje namještaja",
      description:
        "Dubinsko čišćenje sofa, kreveta, stolica i drugih tekstilnih komada. Cijena ovisi o količini i vrsti namještaja.",
      price: 80,
      priceLabel: "od 80 €",
      category: "Namještaj",
    },
    {
      id: "glass",
      title: "Staklene stijene i velike staklene površine",
      description:
        "Čišćenje velikih staklenih stijena, kliznih vrata i panoramskih površina koje traže dodatni prolaz i više vremena.",
      price: 60,
      category: "Staklo",
    },
    {
      id: "exterior",
      title: "Vanjsko pranje objekta",
      description:
        "Pranje vanjskih dijelova objekta, terasa, prilaza i površina koje utječu na prvi dojam smještaja.",
      price: 100,
      category: "Eksterijer",
    },
    {
      id: "bbq",
      title: "Roštilj i ljetna kuhinja",
      description:
        "Detaljno čišćenje roštilja i vanjske kuhinje kako bi prostor bio spreman za korištenje i uredan za goste.",
      price: 50,
      category: "Eksterijer",
    },
    {
      id: "urgent",
      title: "Hitna intervencija",
      description:
        "Dolazak i čišćenje u kratkom roku kada je potrebno brzo reagirati, primjerice isti dan ili između hitnih smjena gostiju.",
      price: 50,
      category: "Prioritet",
    },
    {
      id: "night",
      title: "Noćno čišćenje",
      description:
        "Čišćenje u večernjim ili noćnim terminima kada to objekt ili raspored gostiju zahtijeva.",
      price: 40,
      category: "Vrijeme",
    },
    {
      id: "terrace",
      title: "Terase i balkoni",
      description:
        "Detaljno čišćenje vanjskih prostora, sjedećih zona, balkona i terasa koje traže poseban prolaz i uredan završni izgled.",
      price: 45,
      category: "Vanjski prostor",
    },
    {
      id: "garage",
      title: "Garaža i ulazni prostor",
      description:
        "Čišćenje ulaza, garaže i pristupnih zona radi urednijeg ukupnog dojma objekta.",
      price: 35,
      category: "Vanjski prostor",
    },
    {
      id: "season_ready",
      title: "Priprema objekta za sezonu",
      description:
        "Kompletna priprema objekta prije prvih gostiju, završno sređivanje prostora, kontrola urednosti i pregled svega bitnog za dobar početak sezone.",
      price: 120,
      category: "Sezona",
    },
    {
      id: "checkin",
      title: "Check-in priprema objekta",
      description:
        "Završno uređivanje objekta za maksimalan vizualni dojam pri dolasku gostiju, s fokusom na urednost, prezentaciju i završni pregled.",
      price: 30,
      category: "Gosti",
    },
    {
      id: "welcome",
      title: "Welcome paket za gosta",
      description:
        "Priprema osnovnog paketa dobrodošlice za goste prije dolaska.",
      price: 20,
      priceLabel: "20 € + namirnice",
      category: "Gosti",
    },
    {
      id: "fridge_fill",
      title: "Punjenje frižidera",
      description:
        "Punjenje frižidera po dogovoru prije dolaska gostiju.",
      price: 20,
      priceLabel: "20 € + namirnice",
      category: "Gosti",
    },
  ];

  const [step, setStep] = useState<Step>(1);
  const [selectedProperty, setSelectedProperty] = useState<PropertyType | null>(null);
  const [selectedSize, setSelectedSize] = useState<PropertySize | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<ServiceLevel | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [reservationDate, setReservationDate] = useState<string>("");
  const [reservationTime, setReservationTime] = useState<string>("08:00 - 10:00");
  const [units, setUnits] = useState<number>(1);

  const basePrice =
    selectedProperty && selectedSize && selectedLevel
      ? priceMatrix[selectedProperty][selectedSize][selectedLevel]
      : 0;

  const mainServicePrice =
    selectedProperty === "apt" ? basePrice * units : basePrice;

  const selectedPropertyCard =
    properties.find((p) => p.id === selectedProperty) ?? null;

  const selectedSizeCard =
    selectedProperty && selectedSize
      ? sizes[selectedProperty].find((s) => s.id === selectedSize) ?? null
      : null;

  const selectedLevelCard = selectedLevel ? levels[selectedLevel] : null;

  const selectedAddonItems = addons.filter((addon) =>
    selectedAddons.includes(addon.id)
  );

  const addonsTotal = selectedAddonItems.reduce((sum, item) => sum + item.price, 0);
  const total = mainServicePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAfterProperty = () => {
    setSelectedSize(null);
    setSelectedLevel(null);
    setSelectedAddons([]);
    setReservationDate("");
    setReservationTime("08:00 - 10:00");
    setUnits(1);
  };

  const stepButtons: Array<{ step: Step; label: string }> = [
    { step: 1, label: "Objekt" },
    { step: 2, label: "Veličina" },
    { step: 3, label: "Razina usluge" },
    { step: 4, label: "Dodatne usluge" },
    { step: 5, label: "Rezervacija" },
    { step: 6, label: "Moj paket / račun" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_#dbeafe,_#ffffff_45%,_#e0f2fe_85%)]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <nav className="mb-10 flex items-center justify-between rounded-full border border-white/70 bg-white/85 px-5 py-3 shadow-sm backdrop-blur-xl">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Crystal Care Properties logo"
                  className="h-10 w-10 object-contain"
                />
                <div className="text-3xl font-black tracking-tight text-sky-900">
                  Crystal Care Properties
                </div>
              </div>
              <div className="text-xs font-medium text-slate-500">
                Održavanje & čišćenje vila, kuća za odmor i apartmana
              </div>
            </div>

            <div className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
              <a href="#koraci" className="hover:text-sky-700">
                Koraci
              </a>
              <a href="#odabir" className="hover:text-sky-700">
                Odabir
              </a>
              <a href="#racun" className="hover:text-sky-700">
                Račun
              </a>
            </div>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="Crystal Care Properties logo"
                  className="h-16 w-16 object-contain"
                />
                <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                  Crystal Care
                  <span className="block bg-gradient-to-r from-sky-700 via-cyan-600 to-sky-500 bg-clip-text text-transparent">
                    Properties
                  </span>
                </h1>
              </div>

              <p className="mt-5 max-w-2xl text-lg text-slate-600">
                Specijalizirani smo za profesionalno održavanje i čišćenje
                turističkih objekata. Fokus nam je na detaljima, pouzdanosti i
                visokom standardu čistoće — svaki objekt pripremamo kao da
                dolaze naši gosti. Naš cilj nije samo očistiti prostor, nego
                osigurati da objekt ostavi vrhunski dojam i opravda svoju cijenu
                i kategoriju.
              </p>
            </div>

            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl">
              <div className="text-sm text-sky-300">Live pregled</div>
              <div className="mt-2 text-2xl font-black">Ukupno: {total} €</div>
              <div className="mt-4 space-y-2 text-sm text-slate-200">
                <div>Objekt: {selectedPropertyCard ? selectedPropertyCard.title : "—"}</div>
                <div>
                  Veličina:{" "}
                  {selectedSizeCard
                    ? `${selectedSizeCard.label} (${selectedSizeCard.subtitle})`
                    : "—"}
                </div>
                <div>Razina: {selectedLevelCard ? selectedLevelCard.title : "—"}</div>
                <div>Broj objekata: {selectedProperty === "apt" ? units : 1}</div>
                <div>Dodatne usluge: {selectedAddonItems.length}</div>
                <div>Rezervacija: {reservationDate || "—"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="koraci" className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-4 md:grid-cols-6">
          {stepButtons.map((item) => (
            <button
              key={item.step}
              onClick={() => setStep(item.step)}
              className={`rounded-3xl border px-6 py-6 text-left text-base transition ${
                step === item.step
                  ? "border-sky-400 bg-sky-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                Korak {item.step}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900">
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="odabir" className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        {step === 1 && (
          <div>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                1) Odaberi vrstu objekta
              </h2>
              <p className="mt-3 text-slate-600">
                Prvo biraš radi li se o apartmanu, kući za odmor ili vili. Nakon
                toga ideš na veličinu objekta.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {properties.map((property) => {
                const active = selectedProperty === property.id;
                return (
                  <button
                    key={property.id}
                    onClick={() => {
                      setSelectedProperty(property.id);
                      resetAfterProperty();
                      setStep(2);
                    }}
                    className={`rounded-[2rem] border p-6 text-left shadow-sm transition ${
                      active
                        ? "border-sky-400 bg-sky-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-sm font-semibold text-sky-700">
                      {property.category}
                    </div>
                    <h3 className="mt-2 text-2xl font-black text-slate-900">
                      {property.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {property.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && selectedProperty && (
          <div>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                2) Odaberi veličinu objekta
              </h2>
              <p className="mt-3 text-slate-600">
                Za {selectedPropertyCard?.title.toLowerCase()} odaberi
                odgovarajuću veličinu jer cijena nije ista za manji i veći
                objekt.
              </p>
            </div>

            {selectedProperty === "apt" && (
              <div className="mt-6 mb-2 flex items-center gap-4">
                <span className="text-sm font-semibold text-slate-700">
                  Broj apartmana:
                </span>
                <div className="flex items-center gap-3 rounded-xl border px-3 py-2">
                  <button
                    onClick={() => setUnits(Math.max(1, units - 1))}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-slate-900"
                  >
                    -
                  </button>
                  <span className="font-bold">{units}</span>
                  <button
                    onClick={() => setUnits(units + 1)}
                    className="rounded-lg bg-slate-100 px-3 py-1 text-slate-900"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {sizes[selectedProperty].map((size) => {
                const active = selectedSize === size.id;
                return (
                  <button
                    key={size.id}
                    onClick={() => {
                      setSelectedSize(size.id);
                      setStep(3);
                    }}
                    className={`rounded-[2rem] border p-6 text-left shadow-sm transition ${
                      active
                        ? "border-sky-400 bg-sky-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="text-sm font-semibold text-sky-700">
                      Veličina objekta
                    </div>
                    <h3 className="mt-2 text-2xl font-black text-slate-900">
                      {size.label}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {size.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && selectedProperty && selectedSize && (
          <div>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                3) Odaberi razinu usluge
              </h2>
              <p className="mt-3 text-slate-600">
                Sad biraš želiš li osnovno, generalno, dubinsko ili premium
                čišćenje. Svaka razina ima detaljnije objašnjenje i svoju cijenu.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-4">
              {(Object.values(levels) as LevelOption[]).map((level) => {
                const active = selectedLevel === level.id;
                const unitPrice =
                  priceMatrix[selectedProperty][selectedSize][level.id];
                const totalPrice =
                  selectedProperty === "apt" ? unitPrice * units : unitPrice;

                return (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`rounded-[2rem] border p-6 text-left shadow-sm transition ${
                      active
                        ? "border-sky-400 bg-sky-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                        {level.title}
                      </div>
                      <div className="rounded-full bg-sky-700 px-3 py-1 text-sm font-bold text-white">
                        {totalPrice} €
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-600">
                      {level.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-10">
              {addons
                .filter((addon) => addon.id === "inspection")
                .map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full rounded-[2rem] border p-6 text-left shadow-sm transition ${
                        active
                          ? "border-sky-400 bg-sky-50"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold text-sky-700">
                          Dodatna opcija
                        </div>
                        <div className="rounded-full bg-slate-900 px-3 py-1 text-sm font-bold text-white">
                          {addon.price} €
                        </div>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-slate-900">
                        {addon.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {addon.description}
                      </p>
                    </button>
                  );
                })}
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setStep(4)}
                className="rounded-2xl bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
              >
                Nastavi na dodatne usluge
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                4) Dodaj dodatne usluge
              </h2>
              <p className="mt-3 text-slate-600">
                Ovdje su izdvojene dodatne premium opcije koje imaju smisla
                posebno naplatiti. Stavke koje se podrazumijevaju u osnovnom
                čišćenju nisu prikazane kao dodatna usluga.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {addons
                .filter((addon) => addon.id !== "inspection")
                .map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`rounded-[2rem] border p-6 text-left shadow-sm transition ${
                        active
                          ? "border-sky-400 bg-sky-50"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-semibold text-sky-700">
                          {addon.category}
                        </div>
                        <div className="rounded-full bg-slate-900 px-3 py-1 text-sm font-bold text-white">
                          {addon.priceLabel ?? `${addon.price} €`}
                        </div>
                      </div>
                      <h3 className="mt-4 text-xl font-black text-slate-900">
                        {addon.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {addon.description}
                      </p>
                    </button>
                  );
                })}
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setStep(5)}
                className="rounded-2xl bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
              >
                Nastavi na rezervaciju
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-black text-slate-900">
                5) Rezervacija termina
              </h2>
              <p className="mt-3 text-slate-600">
                Radimo isključivo po rezervaciji. Odaberi željeni datum i
                okvirno vrijeme dolaska.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-sky-700">Datum</div>
                <input
                  type="date"
                  value={reservationDate}
                  onChange={(e) => setReservationDate(e.target.value)}
                  className="mt-4 w-full rounded-2xl border border-slate-300 p-5 text-lg font-semibold shadow-md focus:ring-2 focus:ring-sky-400"
                  style={{ height: "70px" }}
                />
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm font-semibold text-sky-700">
                  Vrijeme dolaska
                </div>
                <select
                  value={reservationTime}
                  onChange={(e) => setReservationTime(e.target.value)}
                  className="mt-4 w-full rounded-2xl border border-slate-300 p-5 text-lg font-semibold shadow-md focus:ring-2 focus:ring-sky-400"
                >
                  <option>08:00 - 10:00</option>
                  <option>10:00 - 12:00</option>
                  <option>12:00 - 14:00</option>
                  <option>14:00 - 16:00</option>
                  <option>16:00 - 18:00</option>
                </select>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setStep(6)}
                className="rounded-2xl bg-sky-700 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-800"
              >
                Pregledaj moj paket
              </button>
            </div>
          </div>
        )}

        {step === 6 && (
          <section id="racun">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <h2 className="text-3xl font-black text-slate-900">
                  6) Moj paket / račun
                </h2>
                <div className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between border-b py-3 text-sm">
                    <span>Vrsta objekta</span>
                    <span className="font-bold">
                      {selectedPropertyCard?.title || "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b py-3 text-sm">
                    <span>Broj objekata</span>
                    <span className="font-bold">
                      {selectedProperty === "apt" ? units : 1}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b py-3 text-sm">
                    <span>Veličina</span>
                    <span className="font-bold">
                      {selectedSizeCard
                        ? `${selectedSizeCard.label} (${selectedSizeCard.subtitle})`
                        : "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b py-3 text-sm">
                    <span>Razina usluge</span>
                    <span className="font-bold">
                      {selectedLevelCard
                        ? `${selectedLevelCard.title} – ${mainServicePrice} €`
                        : "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b py-3 text-sm">
                    <span>Rezervacija</span>
                    <span className="font-bold">
                      {reservationDate
                        ? `${reservationDate} • ${reservationTime}`
                        : "Nije odabrano"}
                    </span>
                  </div>

                  {selectedAddonItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between border-b py-3 text-sm"
                    >
                      <span>{item.title}</span>
                      <span className="font-bold">
                        {item.priceLabel ?? `${item.price} €`}
                      </span>
                    </div>
                  ))}

                  <div className="mt-4 flex items-center justify-between text-lg font-black text-slate-900">
                    <span>Ukupno</span>
                    <span>{total} €</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl">
                <div className="text-sm text-sky-300">Slanje upita</div>
                <div className="mt-2 text-2xl font-black">
                  +385 95 540 2643
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Nakon što klijent prođe sve korake, odmah vidi jasan paket i
                  može poslati konkretan upit s odabranim uslugama i terminom
                  rezervacije.
                </p>
                <button
                  disabled={!reservationDate}
                  className={`mt-6 w-full rounded-2xl px-4 py-3 text-sm font-semibold ${
                    reservationDate
                      ? "bg-white text-slate-900"
                      : "cursor-not-allowed bg-gray-300 text-gray-500"
                  }`}
                >
                  Pošalji upit (WhatsApp)
                </button>
              </div>
            </div>
          </section>
        )}
      </section>
    </div>
  );
}