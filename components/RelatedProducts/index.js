import styled from "styled-components";

import { strings } from "../../helpers/strings";
import Product from "../Product";

/**
 * Links to sibling products of the same category.
 *
 * Reuses the Product card so the markup, alt texts and link titles stay
 * identical to the category listing.
 */
export default function RelatedProducts({ products }) {
  if (!products?.length) return null;

  return (
    <StyledSection>
      <StyledHeadline>{strings.relatedProductsHeadline}</StyledHeadline>
      <StyledList>
        {products.map((product) => (
          <StyledListItem key={product.product_id}>
            <Product product={product} />
          </StyledListItem>
        ))}
      </StyledList>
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

const StyledList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`;

const StyledListItem = styled.li`
  height: 125px;
  background-color: var(--background-category-color);
  border-radius: 5px;
  cursor: pointer;

  &:hover,
  &:focus {
    background-color: var(--background-category-hover-color);
  }

  @media (max-width: 1400px) {
    height: 100px;
  }
`;
