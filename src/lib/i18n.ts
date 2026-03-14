const dictionaries = {
  nl: {
    site: {
      name: "SupScanner",
      tagline: "Fuel your performance",
      description:
        "Wat is jouw doel? Wij scannen de markt en vinden de supplementen die erbij passen.",
    },
    search: {
      placeholder: "Bijv. spierherstel, meer energie, beter slapen...",
      button: "Scannen",
      searching: "Bezig met scannen...",
      noResults: "Geen resultaten gevonden. Probeer een andere zoekopdracht.",
      examples: "Populair",
    },
    results: {
      title: "Top 3 supplementen",
      subtitle: "Gematcht op jouw doel",
      backToSearch: "Nieuwe zoekopdracht",
      viewProduct: "Zoek op bol.com",
      benefits: "Voordelen",
      price: "Prijs",
      source: "Verkrijgbaar bij",
    },
    nav: {
      home: "Home",
      about: "Over ons",
      contact: "Contact",
    },
    contact: {
      title: "Contact",
      subtitle:
        "Heb je een vraag, suggestie of wil je samenwerken? Stuur ons een bericht.",
      name: "Naam",
      email: "E-mailadres",
      message: "Bericht",
      send: "Verstuur bericht",
      sent: "Bericht verstuurd!",
      sentDescription:
        "Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op.",
    },
    disclaimer: {
      short:
        "De informatie op deze website is uitsluitend bedoeld ter informatie en vormt geen medisch advies. Raadpleeg altijd een arts of specialist voordat je supplementen gebruikt.",
      legal:
        "SupScanner geeft geen medisch advies. De getoonde producten en informatie zijn uitsluitend ter informatie. Resultaten kunnen per persoon verschillen. Raadpleeg een arts bij gezondheidsklachten. Deze site bevat affiliate links.",
    },
    footer: {
      rights: "Alle rechten voorbehouden",
      privacy: "Privacybeleid",
      terms: "Algemene voorwaarden",
      contact: "Contact",
    },
  },
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)["nl"];

const defaultLocale: Locale = "nl";

export function getDictionary(locale?: string): Dictionary {
  const key = (locale || defaultLocale) as Locale;
  return dictionaries[key] || dictionaries[defaultLocale];
}
