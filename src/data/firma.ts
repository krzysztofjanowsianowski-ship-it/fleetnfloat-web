// Dane grupy. Pola ustawione na null nie zostały jeszcze przekazane:
// strona pokazuje je jako pola do uzupełnienia, nigdy jako wymyślone wartości.
export const firma = {
  grupa: "F&F GROUP",
  nazwa: "FLEET&FLOAT",
  nazwaPrawna: "FLEET&FLOAT PROSTA SPÓŁKA AKCYJNA",
  haslo: "Usługi dla Twojego biznesu",
  adres: "ul. Mogileńska 12, 85-183 Bydgoszcz",
  nip: "9532808411",
  krs: "0001146167",
  regon: "540457282",
  sadRejestrowy: "Sąd Rejonowy w Bydgoszczy, XIII Wydział Gospodarczy Krajowego Rejestru Sądowego",
  kapitalAkcyjny: "50 000,00 zł",
  telefon: null as string | null,
  email: "biuro@fnfgroup.pl",
  politykaPrywatnosci: null as string | null,
  // Adres usługi przyjmującej formularz (np. Formspree, własny endpoint).
  formularz: null as string | null,
};

export type Dzial = {
  id: "lease" | "it" | "homes" | "hr";
  marka: string;
  sufiks: string;
  nazwa: string;
  krotko: string;
  akcja: string;
  href: string;
  // Kafel na stronie głównej: dla kogo i co konkretnie dostajesz (tylko potwierdzone fakty).
  dlaKogo: string;
  punkty: string[];
};

// Kolejność jak w briefie: F&F LEASE, F&F.IT, F&F HOMES, F&F HR.
export const dzialy: Dzial[] = [
  {
    id: "lease",
    marka: "F&F LEASE",
    sufiks: " LEASE",
    nazwa: "Wynajem samochodów",
    krotko: "Najem okazjonalny od 1 dnia, krótko- i długoterminowy oraz leasing na 2 do 5 lat.",
    akcja: "Zapytaj o termin",
    href: "/lease/",
    dlaKogo: "Dla firm, które potrzebują auta na dzień, na sezon albo na lata.",
    punkty: [
      "Najem okazjonalny od 1 doby, z kalendarzem wolnych terminów",
      "Najem krótkoterminowy do 12 miesięcy i długoterminowy",
      "Leasing samochodu dla firmy na 2 do 5 lat",
    ],
  },
  {
    id: "it",
    marka: "F&F.IT",
    sufiks: ".IT",
    nazwa: "Oprogramowanie dla firm",
    krotko: "Oprogramowanie do biura z użyciem AI: automatyzacje, integracje, systemy zarządzania, kontroling i AI marketing.",
    akcja: "Umów rozmowę",
    href: "/it/",
    dlaKogo: "Dla biur, w których za dużo pracy wciąż robi się ręcznie.",
    punkty: [
      "Automatyzacje i integracje programów, z których już korzystasz",
      "Systemy zarządzania i CRM, kontroling, AI marketing",
      "Zrobione u nas: rozliczanie czasu pracy kierowców, e-learning z symulatorem tachografu",
    ],
  },
  {
    id: "homes",
    marka: "F&F HOMES",
    sufiks: " HOMES",
    nazwa: "Houseboaty, domy i inwestycje",
    krotko: "Dealer BYGGA na rynki poza Polską (obsługa po angielsku, niemiecku i francusku) oraz własne inwestycje budowlane.",
    akcja: "Umów oględziny",
    href: "/homes/",
    dlaKogo: "Dla inwestorów i firm, które kupują poza Polską.",
    punkty: [
      "Dealer BYGGA: houseboaty i domy modułowe",
      "Obsługa po angielsku, niemiecku i francusku",
      "Własne inwestycje, m.in. biurowiec przy ul. Gdańskiej w Bydgoszczy",
    ],
  },
  {
    id: "hr",
    marka: "F&F HR",
    sufiks: " HR",
    nazwa: "Praca tymczasowa i kadry",
    krotko: "Agencja pracy tymczasowej, outsourcing pracowniczy oraz usługi kadrowe i rozliczeniowe.",
    akcja: "Zapytaj o ofertę",
    href: "/hr/",
    dlaKogo: "Dla firm, którym brakuje rąk do pracy albo czasu na kadry.",
    punkty: [
      "Pracownicy tymczasowi na sezon, zastępstwa i okresy wzmożonej pracy",
      "Outsourcing: zadanie wykonują nasi pracownicy, my odpowiadamy za wynik",
      "Kadry i płace: umowy, czas pracy, listy płac, ZUS i PIT",
    ],
  },
];
