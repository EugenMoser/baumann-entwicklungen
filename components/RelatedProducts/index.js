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
  font-size: 1.25rem;
  margin: 0 0 0.75rem;
`;

const StyledList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;

  /* Same card as in the category listing, but smaller at every width. */
  --product-image-size: 56px;
  --large-product-headline: 1rem;
  --medium-product-headline: 1rem;
  --small-product-headline: 1rem;
  --large-product-description: 0.875rem;
  --medium-product-description: 0.875rem;
  --small-product-description: 0.8rem;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`;

const StyledListItem = styled.li`
  /* min-height with grid: long texts make the card grow, not overflow. */
  display: grid;
  min-height: 76px;
  background-color: var(--background-category-color);
  border-radius: 5px;
  cursor: pointer;

  h3 {
    padding-top: 0.375rem;
  }
  p {
    padding-bottom: 0.375rem;
  }

  &:hover,
  &:focus {
    background-color: var(--background-category-hover-color);
  }
`;
