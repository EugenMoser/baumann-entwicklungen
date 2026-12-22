import { useEffect, useState } from "react";

import Head from "next/head";
import styled from "styled-components";

import ProductList from "../../../components/ProductList";
import {
  baseUrl,
  fieldsOfUse,
  sections,
} from "../../../helpers/constants";
import { getAllProducts } from "../../../helpers/products";
import {
  findProducts,
  getProductsByCategory,
  toListProduct,
} from "../../../helpers/services";
import { strings } from "../../../helpers/strings";

export async function getStaticPaths() {
  const products = getAllProducts();
  const paths = products.map((product) => ({
    params: { category: product.category },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { category } = context.params;
  const staticProducts = getProductsByCategory(
    getAllProducts(),
    category,
  ).map(toListProduct);
  return { props: { staticProducts } };
}

function ProductCategory({
  staticProducts,
  searchInputText,
  setSearchInputText,
}) {
  const allProducts = staticProducts;
  const category = allProducts?.[0]?.category;
  const currentSection = sections.find((s) => s.category === category);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    setFilteredProducts(findProducts(searchInputText, staticProducts));
  }, [searchInputText, staticProducts]);

  const productsToShow =
    searchInputText.length && filteredProducts.length
      ? getProductsByCategory(filteredProducts, category)
      : getProductsByCategory(allProducts, category);

  return (
    <>
      <CategoryHead section={currentSection} />

      {!searchInputText?.length && (
        <>
          <StyledH1>{currentSection.headline}</StyledH1>
          <StyledIntro>{currentSection.intro}</StyledIntro>
        </>
      )}

      {productsToShow?.length ? (
        <ProductList
          products={productsToShow}
          category={category}
          setSearchInputText={setSearchInputText}
          headingLevel="h2"
        />
      ) : (
        <StyledParagraph>kein Produkt gefunden</StyledParagraph>
      )}
    </>
  );
}

function CategoryHead({ section }) {
  const currentUrl = `${baseUrl}/products/${section.category}`;
  const logoUrl = `${baseUrl}/images/baumann_logo_optimiert.png`;

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: section.name,
        item: currentUrl,
      },
    ],
  };

  return (
    <Head>
      <title>{section.headline}</title>
      <meta
        name="description"
        content={section.description}
      />
      <meta
        name="keywords"
        content={`${section.keywords}, ${fieldsOfUse}`}
      />
      <link
        rel="canonical"
        href={currentUrl}
      />
      <meta
        name="robots"
        content="index, follow"
      />

      {/* Open Graph / Facebook */}
      <meta
        property="og:type"
        content="website"
      />
      <meta
        property="og:url"
        content={currentUrl}
      />
      <meta
        property="og:title"
        content={section.headline}
      />
      <meta
        property="og:description"
        content={section.description}
      />
      <meta
        property="og:site_name"
        content={strings.brandName}
      />
      <meta
        property="og:image"
        content={logoUrl}
      />

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />
      <meta
        name="twitter:title"
        content={section.headline}
      />
      <meta
        name="twitter:description"
        content={section.description}
      />
      <meta
        name="twitter:image"
        content={logoUrl}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />
    </Head>
  );
}

export default ProductCategory;

const StyledParagraph = styled.p`
  font-size: 1.5rem;
  color: var(--red);
  margin: 3rem 0;
  text-align: center;
`;

const StyledH1 = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin: 1rem 0;

  @media (max-width: 780px) {
    font-size: 1.5rem;
  }
`;

const StyledIntro = styled.p`
  margin-bottom: 1.5rem;
  line-height: 1.5;
`;
