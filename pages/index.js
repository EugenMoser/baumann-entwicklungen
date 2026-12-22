import { useEffect, useState } from "react";

import Head from "next/head";
import Link from "next/link";
import styled from "styled-components";

import Icon from "@mdi/react";

import ProductList from "../components/ProductList";
import { baseUrl, fieldsOfUse, sections } from "../helpers/constants";
import { getAllProducts } from "../helpers/products";
import { findProducts, toListProduct } from "../helpers/services";
import { strings } from "../helpers/strings";

export async function getStaticProps() {
  return { props: { staticProducts: getAllProducts().map(toListProduct) } };
}

function Home({ staticProducts, searchInputText, setSearchInputText }) {
  const allProducts = staticProducts;
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    setFilteredProducts(findProducts(searchInputText, allProducts));
  }, [searchInputText, allProducts]);

  function deleteSessionStorage() {
    if (typeof window !== "undefined") {
      sessionStorage?.removeItem("TILO_scrollPosition");
    }
  }

  function renderContent() {
    if (!allProducts?.length) {
      return <StyledMessage>{strings.errorMsgSiteLoading}</StyledMessage>;
    }

    if (searchInputText?.length) {
      if (filteredProducts.length) {
        return (
          <ProductList
            products={filteredProducts}
            hrefProduct="/products"
            setSearchInputText={setSearchInputText}
          />
        );
      }
      return <StyledMessage>Kein Produkt gefunden.</StyledMessage>;
    }

    return (
      <>
        <StyledH1>{strings.companyHeadline}</StyledH1>
        <StyledParagraph>{strings.companyDescription}</StyledParagraph>
        <StyledH2>{strings.companyOurAreas}</StyledH2>
        <StyledSectionList>
          {sections.map((section) => (
            <li key={section.category}>
              <StyledLink href={`/products/${section.category}`}>
                <StyledButton onClick={deleteSessionStorage}>
                  <Icon
                    path={section.icon}
                    size={1.5}
                  />
                  {section.name}
                </StyledButton>
              </StyledLink>
            </li>
          ))}
        </StyledSectionList>
      </>
    );
  }

  return (
    <>
      <HomeHead />
      {renderContent()}
    </>
  );
}

function HomeHead() {
  const title = `${strings.brandName} | Kunststoffteile für Caravan & Möbel`;
  const logoUrl = `${baseUrl}/images/baumann_logo_optimiert.png`;
  const organizationId = `${baseUrl}/#organization`;
  const alternateName = ["Baumann Spritzgussteile", "Baumann Entwicklungen"];

  // One graph with stable @ids, so search engines and AI systems can tell that
  // all names, addresses and pages belong to the same company.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: strings.brandName,
        legalName: strings.company,
        alternateName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
          width: 2004,
          height: 397,
        },
        description: strings.companyDescription,
        foundingDate: "1984",
        address: {
          "@type": "PostalAddress",
          streetAddress: strings.street,
          postalCode: strings.postalCode,
          addressLocality: strings.city,
          addressRegion: "Bayern",
          addressCountry: "DE",
        },
        telephone: strings.displayPhoneNumber,
        faxNumber: strings.displayFaxNumber,
        email: strings.mailAddress,
        vatID: "DE247636303",
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Handelsregister",
          value: `${strings.imprintRegisterCourt} ${strings.imprintRegisterNumber}`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: strings.displayPhoneNumber,
          email: strings.mailAddress,
          availableLanguage: "German",
        },
        // Verified Google Business Profile
        sameAs: ["https://maps.google.com/?cid=15708627138843628156"],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: strings.brandName,
        alternateName,
        inLanguage: "de-DE",
        publisher: { "@id": organizationId },
      },
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content={strings.seoDescription}
      />
      <meta
        name="keywords"
        content={`${strings.companyKeywords}, ${fieldsOfUse}`}
      />
      <link
        rel="canonical"
        href={baseUrl}
      />
      <meta
        name="robots"
        content="index, follow"
      />

      {/* Open Graph */}
      <meta
        property="og:type"
        content="website"
      />
      <meta
        property="og:url"
        content={baseUrl}
      />
      <meta
        property="og:title"
        content={title}
      />
      <meta
        property="og:description"
        content={strings.seoDescription}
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
        content={title}
      />
      <meta
        name="twitter:description"
        content={strings.seoDescription}
      />
      <meta
        name="twitter:image"
        content={logoUrl}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
    </Head>
  );
}

export default Home;

const StyledH1 = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin: 1rem 0;
`;
const StyledH2 = styled.h2`
  display: flex;
  justify-content: center;
  font-size: 1.75rem;
  margin: 2rem 0 1.25rem;
`;

/* <ul> statt <section>: die Kinder sind <li>-Elemente, und die sind
   ausserhalb einer Liste ungueltiges HTML. */
const StyledSectionList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  a {
    width: 100%;
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100px;
      background-color: var(--background-category-color);
      border: none;
      border-radius: 5px;
      font-size: 1.5rem;
      cursor: pointer;
      &:hover,
      &:focus {
        background-color: var(--background-category-hover-color);
      }
    }
  }

  li {
    display: flex;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;

const StyledParagraph = styled.p`
  line-height: 1.5;
`;

const StyledMessage = styled.p`
  font-size: 1.5rem;
  color: var(--red);
  margin: 3rem 0;
  text-align: center;
`;

const StyledButton = styled.button`
  font-size: 2rem !important;
  gap: 1rem;
`;
