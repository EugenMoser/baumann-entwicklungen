import styled from "styled-components";

import {
  getArticleDetails,
  getArticlePackagingUnits,
} from "../../helpers/services";
import { strings } from "../../helpers/strings";

/**
 * Renders article numbers, variants and packaging units as visible page
 * content.
 *
 * These values previously existed only inside the MUI Joy <Select>, which
 * renders its options into a portal on open - so they never appeared in the
 * exported HTML. Search engines therefore could not match a query like
 * "Schliesskeil 6395" against the page, and the SKUs in the Product JSON-LD
 * had no counterpart in the visible content.
 */
export default function ArticleTable({ articles, colors, productName }) {
  if (!articles?.length) return null;

  const sortedArticles = [...articles].sort(
    (a, b) => a.article_prio - b.article_prio,
  );

  const baseColor = colors?.find((color) => color.suffix === 0);
  const suffixColors =
    colors?.filter((color) => color.suffix !== 0) ?? [];
  const referenceNumber = sortedArticles[0]?.article_number;

  const detailsByArticle = new Map(
    sortedArticles.map((article) => [
      article.article_id,
      getArticleDetails(article, productName),
    ]),
  );

  // 69 of 126 products carry a single article whose name just repeats the
  // product name. Dropping the column beats printing a row of placeholders.
  const hasDetailsColumn = [...detailsByArticle.values()].some(
    (details) => details.length > 0,
  );

  return (
    <StyledSection>
      <StyledHeadline>{strings.articleTableHeadline}</StyledHeadline>

      <StyledTableWrapper>
        <StyledTable>
          <thead>
            <tr>
              <th scope="col">{strings.articleTableNumberColumn}</th>
              {hasDetailsColumn && (
                <th scope="col">{strings.articleTableDetailsColumn}</th>
              )}
              <th scope="col">{strings.articleTableVpeColumn}</th>
            </tr>
          </thead>
          <tbody>
            {sortedArticles.map((article) => {
              const details = detailsByArticle.get(article.article_id);
              const packagingUnits = getArticlePackagingUnits(article);

              return (
                <tr key={article.article_id}>
                  <StyledNumberCell scope="row">
                    {article.article_number}
                  </StyledNumberCell>
                  {hasDetailsColumn && (
                    <td>
                      {details.length > 0
                        ? details.join(", ")
                        : strings.articleTableNoDetails}
                    </td>
                  )}
                  <td>
                    {packagingUnits.length > 0
                      ? `${packagingUnits.join(" / ")} ${
                          strings.articleTableUnit
                        }`
                      : strings.articleTableNoDetails}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </StyledTable>
      </StyledTableWrapper>

      {suffixColors.length > 0 && referenceNumber && (
        <StyledColorSection>
          <StyledColorHeadline>
            {strings.colorVariantsHeadline}
          </StyledColorHeadline>
          {baseColor && (
            <p>
              {strings.colorVariantsBaseNote} {baseColor.color_name}.
            </p>
          )}
          <p>{strings.colorVariantsSuffixNote}</p>
          <StyledColorList>
            {suffixColors.map((color) => (
              <li key={color.color_id}>
                {color.color_name}:{" "}
                <StyledColorNumber>
                  {referenceNumber} - {color.suffix}
                </StyledColorNumber>
              </li>
            ))}
          </StyledColorList>
        </StyledColorSection>
      )}
    </StyledSection>
  );
}

const StyledSection = styled.section`
  margin-bottom: 2rem;
`;

const StyledHeadline = styled.h2`
  font-size: 1.5rem;
  margin: 0 0 1rem;

  @media (max-width: 780px) {
    font-size: 1.25rem;
  }
`;

/* Keeps wide tables scrollable on narrow screens instead of forcing the
   whole page to scroll horizontally. */
const StyledTableWrapper = styled.div`
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th,
  td {
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--background-showSelection-border);
    vertical-align: top;
  }

  thead th {
    font-weight: bold;
    white-space: nowrap;
  }
`;

const StyledNumberCell = styled.th`
  font-weight: bold;
  white-space: nowrap;
`;

const StyledColorSection = styled.div`
  margin-top: 1.5rem;

  p {
    margin-bottom: 0.5rem;
  }
`;

const StyledColorHeadline = styled.h3`
  font-size: 1.25rem;
  margin: 0 0 0.5rem;
`;

const StyledColorList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const StyledColorNumber = styled.span`
  font-weight: bold;
  white-space: nowrap;
`;
