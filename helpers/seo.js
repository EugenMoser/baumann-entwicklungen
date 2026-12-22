import { strings } from "./strings";

const TITLE_LENGTH = 60;
const DESCRIPTION_LENGTH = 160;

/**
 * Appends description1 to the product name: "Halterung für Gasrohre", but
 * "Belüftungsgitter, Ausschnitt 150 x 24 mm" and "Relinghalter, 2 Ausführungen".
 * Words that end the name and start description1 are not repeated.
 */
function qualifyName(name, description1) {
  const words = description1.split(" ");
  while (words.length && !name.endsWith(` ${words.join(" ")}`)) words.pop();

  const addition = description1.slice(words.join(" ").length).trim();
  if (!addition) return name;

  const separator = /^(\d+ )?[A-ZÄÖÜ]/.test(addition) ? ", " : " ";
  return `${name}${separator}${addition}`;
}

/**
 * Builds the title of a product page.
 *
 * Several products share a name and differ only in description1, so that goes
 * into the title for them. The field of use is added where there is room.
 */
export function buildProductTitle({
  name,
  description1,
  articleNumbers,
  isDuplicateName,
}) {
  const fullName =
    isDuplicateName && description1.length <= 50
      ? qualifyName(name, description1)
      : name;
  const title = `${fullName} | Art.-Nr. ${articleNumbers
    .slice(0, 3)
    .join(", ")}`;
  const titleWithUse = `${title} | Caravan & Wohnmobil`;

  return titleWithUse.length <= TITLE_LENGTH ? titleWithUse : title;
}

/**
 * Builds the meta description of a product page. Parts that do not fit are
 * left out completely, so no word or article number is ever cut.
 */
export function buildProductDescription({
  name,
  description1,
  articleNumbers,
  material,
}) {
  const fullName = qualifyName(name, description1);
  const subject = fullName.length <= 100 ? fullName : name;
  const numbers =
    articleNumbers.length <= 4
      ? articleNumbers.join(", ")
      : `${articleNumbers.slice(0, 3).join(", ")} u. a.`;

  return [
    `${subject}.`,
    `Art.-Nr. ${numbers}.`,
    `Material: ${material}.`,
    `Für Caravan und Wohnmobil, von ${strings.brandName}.`,
  ]
    .map((part) => part.replace(/\.\.$/, "."))
    .reduce((text, part) => {
      const extended = `${text} ${part}`;
      return extended.length <= DESCRIPTION_LENGTH ? extended : text;
    });
}
