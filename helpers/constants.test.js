import { sections } from "./constants";
import { strings } from "./strings";

test.each([
  ["homepage", strings.seoDescription],
  ...sections.map((section) => [section.category, section.description]),
])("the meta description of %s fits into a search result", (_, text) => {
  expect(text.length).toBeLessThanOrEqual(160);
});
