import { buildProductDescription, buildProductTitle } from "./seo";

describe("buildProductTitle", () => {
  test("combines name, article number and field of use", () => {
    expect(
      buildProductTitle({
        name: "Karabinerhaken",
        description1: "",
        articleNumbers: ["6100"],
        isDuplicateName: false,
      }),
    ).toBe("Karabinerhaken | Art.-Nr. 6100 | Caravan & Wohnmobil");
  });

  test("lists three article numbers at most", () => {
    expect(
      buildProductTitle({
        name: "Tankdichtung",
        description1: "",
        articleNumbers: ["1", "2", "3", "4"],
        isDuplicateName: false,
      }),
    ).toContain("Art.-Nr. 1, 2, 3 |");
  });

  test("drops the field of use when the title would get too long", () => {
    expect(
      buildProductTitle({
        name: "Heizungs-Rohrhalter Ø 65 mm im Kanal",
        description1: "",
        articleNumbers: ["6010", "6011", "6012"],
        isDuplicateName: false,
      }),
    ).toBe(
      "Heizungs-Rohrhalter Ø 65 mm im Kanal | Art.-Nr. 6010, 6011, 6012",
    );
  });

  test("tells products with the same name apart", () => {
    const title = (description1) =>
      buildProductTitle({
        name: "Halterung",
        description1,
        articleNumbers: ["1"],
        isDuplicateName: true,
      });
    expect(title("für Gasrohre")).toMatch(/^Halterung für Gasrohre \|/);
    expect(title("20 mm hoch")).toMatch(/^Halterung 20 mm hoch \|/);
    expect(title("Ausschnitt 9 mm")).toMatch(
      /^Halterung, Ausschnitt 9 mm \|/,
    );
    expect(title("x".repeat(51))).toMatch(/^Halterung \|/);
  });
});

describe("buildProductDescription", () => {
  const product = {
    name: "Schließkeile mit Dämpfung",
    description1: "für Push-Lock-Schlösser",
    articleNumbers: ["6010", "6011"],
    material: "PA-6",
  };

  test("reads as sentences", () => {
    expect(buildProductDescription(product)).toBe(
      "Schließkeile mit Dämpfung für Push-Lock-Schlösser. Art.-Nr. 6010, 6011. Material: PA-6. Für Caravan und Wohnmobil, von Tilo Baumann Spritzgussteile.",
    );
  });

  test.each([
    ["Schutzecke zum Verschrauben", "zum Verschrauben", "Schutzecke zum Verschrauben."],
    ["Tülle für Kabel", "für Kabel Ø 6 mm", "Tülle für Kabel Ø 6 mm."],
    ["Halter Ø 11 mm", "2 Ausführungen", "Halter Ø 11 mm, 2 Ausführungen."],
    ["Türvorreiber", "54 mm lang", "Türvorreiber 54 mm lang."],
  ])("joins %s and %s without repetition", (name, description1, start) => {
    expect(
      buildProductDescription({ ...product, name, description1 }),
    ).toMatch(new RegExp(`^${start.replace(/\./g, "\\.")} Art`));
  });

  test("shortens long article lists", () => {
    expect(
      buildProductDescription({
        ...product,
        articleNumbers: ["1", "2", "3", "4", "5"],
      }),
    ).toContain("Art.-Nr. 1, 2, 3 u. a. Material");
  });

  test("leaves out whole parts instead of cutting words", () => {
    const text = buildProductDescription({
      ...product,
      material: "PP (temperaturbeständig bis 100 °C) ".repeat(3).trim(),
    });
    expect(text.length).toBeLessThanOrEqual(160);
    expect(text).not.toContain("Material");
    expect(text).toMatch(/Tilo Baumann Spritzgussteile\.$/);
  });

  test("drops a long description1 and avoids a double full stop", () => {
    expect(
      buildProductDescription({ ...product, description1: "x".repeat(110) }),
    ).toMatch(/^Schließkeile mit Dämpfung\. Art/);
    expect(
      buildProductDescription({ ...product, description1: "mit Clip." }),
    ).toMatch(/^Schließkeile mit Dämpfung mit Clip\. Art/);
  });
});
