import fs from "fs";

import { baseUrl, sections } from "./constants";
import { strings } from "./strings";

test.each([
  ["homepage", strings.seoDescription],
  ...sections.map((section) => [section.category, section.description]),
])("the meta description of %s fits into a search result", (_, text) => {
  expect(text.length).toBeLessThanOrEqual(160);
});

test("llms.txt lists every product area under its current headline", () => {
  const llms = fs.readFileSync("public/llms.txt", "utf8");
  sections.forEach(({ category, headline }) => {
    expect(llms).toContain(
      `[${headline}](${baseUrl}/products/${category})`,
    );
  });
});
