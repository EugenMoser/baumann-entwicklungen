const strings = {
  articleVariant: "In welcher Variante benötigen Sie das Produkt?",
  articleVariantLabel: "Produkt-Variante",
  // Trägt das Hauptkeyword der Domain. Vorher: "Willkommen auf unserer
  // Webseite" – auf der stärksten Seite der Domain ohne jede Wirkung.
  companyHeadline:
    "Kunststoffspritzgussteile für Caravan- und Möbelindustrie",
  // "seit 1984" instead of a computed number of years: the static HTML keeps
  // the build year, so the browser would render another number after New Year.
  companyDescription:
    "Wir entwickeln und produzieren in Gestratz im Allgäu seit 1984 Spritzgussteile für die Caravan-Industrie. Für diesen Markt ist ein großes Sortiment an Möbelteilen, Halterungen, Wasser- und Sanitärteilen, Lüftungsteilen und Gehäusen für die Bordelektrik entstanden. Mit dem 1984 gegründeten Unternehmen Wilfried Baumann Spritzgussteile wurde der Grundstein für das heute in zweiter Generation inhabergeführte Familienunternehmen Tilo Baumann Spritzgussteile e.K. gelegt. Wir fertigen präzise Spritzgussteile aus Thermoplasten und Elastomeren auf modernen Arburg Spritzgussmaschinen mit 15 bis 220 Tonnen Schließkraft und bis 650 Gramm Schussgewicht. Konstruktion, Fertigung und Wartung der Formen erfolgen im hauseigenen Werkzeugbau. Dadurch gewährleisten wir kurze Reaktionszeiten, hohe Flexibilität und eine gleichbleibend hohe Qualität. Unser Qualitäts- und Umweltmanagement ist nach ISO 9001 und ISO 14001 zertifiziert.",

  // Meta description, 160 characters at most
  seoDescription:
    "Kunststoff-Spritzgussteile für Caravan- und Möbelindustrie aus dem Allgäu: Möbelteile, Halterungen, Wasser-, Lüftungs- und Elektroteile. ISO 9001 und 14001.",

  companyKeywords:
    "Kunststoffspritzguss, Spritzgussteile, Kunststoffteile, Kunststoffspritzerei, Baumann Spritzgussteile, Tilo Baumann, Wilfried Baumann, Gestratz, Allgäu",

  companyOurAreas: "Unsere Bereiche",

  kontaktButtonLabel: "Kontakt",

  contactModalHeadline: "Kontaktdaten",

  // Name used across the site; the full legal name only in the welcome text,
  // the contact details and the imprint (as the customer asked).
  brandName: "Tilo Baumann Spritzgussteile",

  //Contact
  company: "Tilo Baumann Spritzgussteile e.K.",
  street: "Brugg 39",
  postalCode: "88167",
  city: "Gestratz",
  country: "Deutschland",

  phoneNumber: "+4983837754",

  displayPhoneNumber: "+49 8383 7754",
  displayFaxNumber: "+49 8383 7891",
  mailAddress: "info@baumann-entwicklungen.de",
  subject: "Unverbindliche Anfrage",

  //Imprint
  imprint: "Impressum",
  imprintAdress: "Postadresse",
  imprintOwner: "Inhaber",
  imprintOwnerName: "Tilo Baumann",
  imprintCommunication: "Kommunikation",
  imprintRegister: "Registereintrag",
  imprintRegisterCourt: "Amtsgericht Kempten",
  imprintRegisterNumber: "HRA 9734",
  imprintTaxLabel: "Steuernummer",
  imprintUST: "USt-IdNr.: DE 247 636 303",
  imprintSteuer: "Steuer-Nr.: 134/203/10387",

  //Product
  colorLabel: "Farbe",
  chooseColor: "In welcher Farbe benötigen Sie das Produkt?",
  materialLabel: "Material",
  request: "unverbindlich anfragen",

  errorMsgSiteLoading:
    "Seite konnte nicht geladen werden. Bitte versuchen Sie es später nochmal.",

  backButton: "Zurück",

  articleNumberLabel: "Artikelnummer:",
  specialsLabel: "Besonderheiten:",
  vpeLabel: "Mögliche Verpackungseinheiten (VPE):",

  pieceUnit: "Stück",

  //Article numbers on the product page
  articleNumbersOne: "Erhältlich unter der Artikelnummer",
  articleNumbersMany: "Erhältlich unter den Artikelnummern",

  //Related products
  relatedProductsHeadline: "Ähnliche Produkte",

  chooseProductAndColor: " Bitte Produkt-Variante und Farbe auswählen.",
};

//email body
function getEmailBody(articleName, articleNumber, colorName) {
  return `
Sehr geehrte Damen und Herren,

ich habe folgendes Produkt auf Ihrer Webseite gefunden:

Artikelbezeichnung: ${articleName}
Artikelnummer: ${articleNumber}
Farbe: ${colorName}

Bitte bieten Sie mir den Artikel mit
VPE ___ bei einem Jahresbedarf von circa ___ an. `;
}

export { getEmailBody, strings };
