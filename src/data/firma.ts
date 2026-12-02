// Dane grupy. Pola opcjonalne publikujemy po ich potwierdzeniu.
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
  kraz: null as string | null,
  politykaPrywatnosci: null as string | null,
  // Adres usługi przyjmującej formularz (np. Formspree, własny endpoint).
  formularz: null as string | null,
};

export const formularzKontaktowy = firma.politykaPrywatnosci && firma.formularz;

export function mailtoZapytania(temat: string, tresc?: string) {
  const body = tresc ? `&body=${encodeURIComponent(tresc)}` : "";
  return `mailto:${firma.email}?subject=${encodeURIComponent(temat)}${body}`;
}

export type Dzial = {
  id: "lease" | "it" | "homes" | "hr";
  marka: string;
  sufiks: string;
  nazwa: string;
  krotko: string;
  akcja: string;
  href: string;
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
  },
  {
    id: "it",
    marka: "F&F.IT",
    sufiks: ".IT",
    nazwa: "Oprogramowanie dla firm",
    krotko: "Oprogramowanie do biura z użyciem AI: automatyzacje, integracje, systemy zarządzania, kontroling i AI marketing.",
    akcja: "Umów rozmowę",
    href: "/it/",
  },
  {
    id: "homes",
    marka: "F&F HOMES",
    sufiks: " HOMES",
    nazwa: "Houseboaty, domy i inwestycje",
    krotko: "Dealer BYGGA na rynki poza Polską (obsługa po angielsku, niemiecku i francusku) oraz własne inwestycje budowlane.",
    akcja: "Umów oględziny",
    href: "/homes/",
  },
  {
    id: "hr",
    marka: "F&F HR",
    sufiks: " HR",
    nazwa: "Praca tymczasowa i kadry",
    krotko: "Agencja pracy tymczasowej, outsourcing pracowniczy oraz usługi kadrowe i rozliczeniowe.",
    akcja: "Zapytaj o ofertę",
    href: "/hr/",
  },
];
