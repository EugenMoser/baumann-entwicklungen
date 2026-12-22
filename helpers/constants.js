import {
  mdiAirFilter,
  mdiFlashOutline,
  mdiTableFurniture,
  mdiTournament,
  mdiWaterOutline,
} from "@mdi/js";

// Fields of use for the keywords meta tag. The customer wants Tiny House,
// Mobile Home and Wohncontainer only here, never in the visible text.
// Google ignores this tag, so expect no effect on rankings.
export const fieldsOfUse =
  "Wohnwagen, Wohnmobil, Caravan, Reisemobil, Boot, Yacht, Tiny House, Mobile Home, Wohncontainer, Sanitärcontainer";

/**
 * Product areas.
 *
 * name:        short label for navigation and breadcrumb
 * headline:    H1 and page title
 * description: meta description, 160 characters at most
 * intro:       visible text below the H1. Only list parts that exist in
 *              data/products.json. Claims about materials, temperatures or
 *              tests need the customer's approval.
 */
export const sections = [
  {
    category: "moebel",
    name: "Möbelbereich",
    headline: "Möbelteile aus Kunststoff für Caravan und Wohnmobil",
    icon: mdiTableFurniture,
    description:
      "Möbelteile aus Kunststoff für Wohnwagen, Wohnmobil, Caravan und Boot: Schließkeile für Push-Lock-Schlösser, Möbelverbinder, Fachbodenträger und Abdeckkappen.",
    intro:
      "Für den Möbelbau in Wohnwagen, Wohnmobil, Caravan und Boot fertigen wir Schließkeile für Push-Lock-Schlösser, Eck- und Möbelverbinder, Fachbodenträger, Trennwandhalter, Auflagewinkel für Dachschränke, Schutzecken, Schiebetürgleiter, Distanzteile und Abdeckkappen. Auf Anfrage entwickeln wir auch neue Teile.",
    keywords:
      "Kunststoffteile, Spritzgussteile, Möbelteile, Möbelbau, Schreinereibedarf, Schließkeil, Push-Lock, Möbelverbinder, Eckverbinder, Fachbodenträger",
  },
  {
    category: "halterung",
    name: "Halterungsbereich",
    headline: "Kunststoff-Halterungen für Caravan und Wohnmobil",
    icon: mdiTournament,
    description:
      "Halterungen aus Kunststoff für Wohnwagen, Wohnmobil und Yacht: Rohrschellen, Gasrohrhalterungen, Schlauchhalter, Türfeststeller und Kleiderstangenhalter.",
    intro:
      "Für Leitungen, Rohre und Einbauten in Wohnwagen, Wohnmobil und Yacht fertigen wir Rohrschellen, Schlauchhalter, Gasrohrhalterungen, Heizungsrohrhalter, Konvektor-Halterungen, Türfeststeller, Türvorreiber, Kleiderstangenhalter, Karabinerhaken, Schraubbüchsen und Befestigungshaken. Auf Anfrage entwickeln wir auch neue Teile.",
    keywords:
      "Kunststoffteile, Spritzgussteile, Halterung, Befestigungsteile, Rohrschelle, Gasrohrhalterung, Schlauchhalter, Heizungsrohrhalter, Türfeststeller",
  },
  {
    category: "wasser",
    name: "Wasserbereich",
    headline: "Wasser- und Sanitärteile für Caravan und Wohnmobil",
    icon: mdiWaterOutline,
    description:
      "Wasser- und Sanitärteile für Caravan und Wohnmobil: Siphons, Tankdichtungen, Tankanschlusswinkel, Bedienschlüssel und Knickschutz für Schläuche.",
    // The KTW-BWGL sentence names exactly the products the customer confirmed.
    // The seal "Tankdichtung" (id 93) is not tested.
    intro:
      "Für Frisch- und Abwasser in Caravan und Wohnmobil fertigen wir Siphons, Tankdichtungen, Tankeinlaufdichtungen, Tankanschlusswinkel, Tankabschlussstopfen, Tankbegrenzungen, Bedienschlüssel, Kabeltüllen und Knickschutz für Schläuche. Nach KTW-BWGL geprüft sind die TPE-Dichtungen von Tankanschlusswinkel, Tankabschlussstopfen und Tankbegrenzung sowie die Tankeinlaufdichtung und die Kabeltülle. Auf Anfrage entwickeln wir auch neue Teile.",
    keywords:
      "Kunststoffteile, Spritzgussteile, Sanitärteile, Siphon, Tankdichtung, Tankanschluss, Frischwassertank, Abwassertank, Trinkwasser, KTW-BWGL, DVGW, W-270, DIN EN 16421",
  },
  {
    category: "lueftung",
    name: "Lüftungsbereich",
    headline: "Lüftungs- und Heizungsteile für Wohnwagen und Wohnmobil",
    icon: mdiAirFilter,
    description:
      "Lüftungs- und Heizungsteile aus Kunststoff für Wohnwagen und Wohnmobil: Belüftungsgitter, Bodenlüfter, Rohrverbinder, Warmluftübergänge und Abdeckrosetten.",
    intro:
      "Für Belüftung und Warmluftführung in Wohnwagen, Wohnmobil und Caravan fertigen wir Belüftungsgitter, Bodenlüfter, Abdeckrosetten, Abdeckkappen, Rohrverbinder, Verbindungsmuffen, Reduzierungen, Durchführungsformstücke, Clipdüsen und Warmluftübergänge. Auf Anfrage entwickeln wir auch neue Teile.",
    keywords:
      "Kunststoffteile, Spritzgussteile, Belüftungsgitter, Bodenlüfter, Warmluft, Heizung, Standheizung, Rohrverbinder, Abdeckrosette",
  },
  {
    category: "elektro",
    name: "Elektrobereich",
    headline: "Gehäuse und Halter für die Bordelektrik im Wohnmobil",
    icon: mdiFlashOutline,
    description:
      "Gehäuse und Halter aus Kunststoff für die Bordelektrik in Caravan und Wohnmobil: Platinengehäuse, Abdeckdosen, Halter für LED- und Seitenmarkierungsleuchten.",
    intro:
      "Für die Bordelektrik in Caravan und Wohnmobil fertigen wir Platinengehäuse, Abdeckdosen, Abdeckungen, Halter für Schrank-LED-Leuchten und Seitenmarkierungsleuchten sowie Schutzabdeckungen für Lautsprecher, Stromverteiler und Y-Kabelverteilungen. Auf Anfrage entwickeln wir auch neue Teile.",
    keywords:
      "Kunststoffteile, Spritzgussteile, Platinengehäuse, Abdeckdose, Abdeckung, LED-Leuchte, Seitenmarkierungsleuchte, Bordelektrik",
  },
];

export const baseUrl = "https://www.baumann-entwicklungen.de";
