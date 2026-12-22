import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import styled from "styled-components";

export default function Product({
  product,
  hrefProduct,
  setSearchInputText,
  isFirst,
  // Auf der Kategorieseite steht keine Überschrift über der Liste, dort
  // ist die Karte selbst die zweite Ebene. Unter "Ähnliche Produkte"
  // (h2) auf der Detailseite gehört sie eine Ebene tiefer.
  headingLevel: Heading = "h3",
}) {
  const seoAltText = [
    product.product_name,
    product.product_description1 || "",
    "Baumann Spritzgussteile",
  ]
    .filter(Boolean)
    .join(" - ");

  const linkTitle = [
    product.product_name,
    product.product_description1 || "",
  ]
    .filter(Boolean)
    .join(" - ");

  return (
    // StyledWrapper ist ein <div> statt <button> – ein <a> innerhalb eines <button>
    // ist ungültiges HTML und kann Google daran hindern, Produktlinks zu folgen.
    <StyledWrapper
      onClick={() => setSearchInputText && setSearchInputText("")}
    >
      <StyledLink
        href={
          hrefProduct
            ? `${hrefProduct}/${product.category}/${product.product_id}`
            : `/products/${product.category}/${product.product_id}`
        }
        title={linkTitle}
      >
        <ImageWrapper>
          <StyledImage
            src={
              product.product_imagepath_small
                ? product.product_imagepath_small
                : "/images/placeholder.jpg"
            }
            alt={seoAltText}
            title={product.product_name}
            width={80}
            height={80}
            // Erstes Bild in der Liste hat höchste Ladepriorität (LCP)
            priority={!!isFirst}
          />
        </ImageWrapper>

        <TextWrapper>
          <Heading>{product.product_name}</Heading>
          <p>{product.product_description1}</p>
        </TextWrapper>
      </StyledLink>
    </StyledWrapper>
  );
}
const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;
  border: none;
  cursor: pointer;
  &:hover,
  &:focus {
    background-color: var(--background-category-hover-color);
  }
`;
const StyledLink = styled(Link)`
  min-width: 90%;
  height: 100%;
  display: grid;
  grid-template-columns: 20% 1fr;
  gap: 1rem;
  align-items: center;
  color: var(--font-color);
  text-decoration: none;
`;

const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-right: 1rem;
  /* h2 und h3: die Überschriftenebene der Karte hängt vom Kontext ab,
     die Darstellung bleibt in beiden Fällen dieselbe. */
  h2,
  h3 {
    font-size: var(--large-product-headline);
  }
  p {
    font-size: var(--large-product-description);
    padding-right: 1rem;
  }

  @media (max-width: 1400px) {
    h2,
    h3 {
      font-size: var(--medium-product-headline);
    }
    p {
      font-size: var(--medium-product-description);
    }
  }
  @media (max-width: 650px) {
    h2,
    h3 {
      font-size: var(--small-product-headline);
    }
    p {
      font-size: var(--small-product-description);
    }
  }
`;

const ImageWrapper = styled.div`
  display: flex;
  justify-content: center;
  justify-self: center;
  align-items: center;
  background-color: white;
  border-radius: 50%;
  margin-left: 1rem;
  width: 100px;
  height: 100px;
  /* A list can set --product-image-size to show smaller cards. */
  max-width: var(--product-image-size, 100px);
  max-height: var(--product-image-size, 100px);
  @media (max-width: 1400px) {
    max-width: var(--product-image-size, 80px);
    max-height: var(--product-image-size, 80px);
  }
  @media (max-width: 650px) {
    max-width: var(--product-image-size, 60px);
    max-height: var(--product-image-size, 60px);
  }
`;

const StyledImage = styled(Image)`
  width: 100%;
  height: 100%;
  align-self: center;
  font-size: 0.5rem;
  border-radius: 50%;
  overflow: hidden;
`;
