import "react-image-gallery/styles/css/image-gallery.css";

import { useEffect, useState } from "react";

import Head from "next/head";
import { useRouter } from "next/router";
import ImageGallery from "react-image-gallery";
import styled from "styled-components";

import { mdiChevronLeft } from "@mdi/js";
import Icon from "@mdi/react";

import Articles from "../../../../components/Articles";
import ColorButtons from "../../../../components/ColorButtons";
import RelatedProducts from "../../../../components/RelatedProducts";
import ShowSelection from "../../../../components/ShowSelection";
import { baseUrl, sections } from "../../../../helpers/constants";
import { getAllProducts } from "../../../../helpers/products";
import {
  buildProductDescription,
  buildProductTitle,
} from "../../../../helpers/seo";
import {
  formatEnumeration,
  getRelatedProducts,
  toProductTeaser,
} from "../../../../helpers/services";
import { strings } from "../../../../helpers/strings";

export async function getStaticPaths() {
  const products = getAllProducts();
  const paths = products.map((product) => ({
    params: {
      category: product.category,
      id: product.product_id.toString(),
    },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps(context) {
  const { id, category } = context.params;
  const products = getAllProducts();
  const storedProduct = products.find(
    (product) => product.product_id.toString() === id,
  );

  // Computed here rather than in the component: only the teaser fields of
  // the related products ship to the browser, not all 126 records.
  const relatedProducts = getRelatedProducts(products, storedProduct).map(
    toProductTeaser,
  );

  const seoInput = {
    name: storedProduct.product_name,
    description1: storedProduct.product_description1,
    articleNumbers: getArticleNumbers(storedProduct),
    material: storedProduct.product_material,
    isDuplicateName: products.some(
      (product) =>
        product !== storedProduct &&
        product.product_name === storedProduct.product_name,
    ),
  };

  // Internal search terms, not needed in the browser.
  const { keywords, metadata, ...product } = storedProduct;

  return {
    props: {
      product,
      category,
      relatedProducts,
      seoTitle: buildProductTitle(seoInput),
      seoDescription: buildProductDescription(seoInput),
    },
  };
}

function getArticleNumbers(product) {
  return [...product.articles]
    .sort((a, b) => a.article_prio - b.article_prio)
    .map((article) => article.article_number);
}

/**
 * Next.js keeps the component mounted when a related product is opened. The
 * key resets the selection, otherwise the colour of the previous product would
 * end up in the article number and in the enquiry mail.
 */
export default function ProductPage(props) {
  return (
    <ProductDetails
      key={props.product.product_id}
      {...props}
    />
  );
}

function ProductDetails({
  product,
  category,
  relatedProducts,
  seoTitle,
  seoDescription,
  searchInputText,
}) {
  const router = useRouter();

  // With a single article there is nothing to choose. Selecting it right away
  // puts packaging units and the enquiry link into the static HTML.
  const [selectedArticle, setSelectedArticle] = useState(
    product.articles.length === 1 ? product.articles[0] : undefined,
  );
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const {
    product_name: name,
    product_description1: description1,
    product_description2: description2,
    product_description3: description3,
    product_description4: description4,
    product_material: material,
    product_imagepath_big1: image1,
    product_imagepath_big2: image2,
    product_imagepath_big3: image3,
  } = product;

  const section = sections.find((entry) => entry.category === category);
  const articleNumbers = getArticleNumbers(product);
  const articleNumbersShort = articleNumbers.slice(0, 3).join(", ");

  const images = [];

  useEffect(() => {
    if (searchInputText?.length > 0) {
      router.push(`/products/${category}`);
    }
  }, [searchInputText, category, router]);

  // Beschreibt das abgebildete Teil statt der Kategorie. Die Artikelnummer
  // ist der Begriff, unter dem in der Bildersuche danach gesucht wird.
  //
  // description1 nur bei kurzen Werten: Screenreader lesen den alt-Text
  // vollständig vor, und 9 Produkte haben Beschreibungen von über 60
  // Zeichen, die den Text auf bis zu 179 Zeichen aufblähen würden.
  const shortDescription =
    description1 && description1.length <= 60 ? description1 : "";

  const baseAltText = [
    name,
    shortDescription,
    articleNumbersShort ? `Art.-Nr. ${articleNumbersShort}` : "",
  ]
    .filter(Boolean)
    .join(", ");

  const galleryImages = [
    { path: image1, view: "" },
    { path: image2, view: "Detailansicht" },
    { path: image3, view: "weitere Ansicht" },
  ].filter((entry) => entry.path);

  galleryImages.forEach(({ path, view }) => {
    const alt = view ? `${baseAltText} – ${view}` : baseAltText;
    images.push({
      original: path,
      thumbnail: path,
      originalAlt: alt,
      // Ohne thumbnailAlt liefert die Galerie <img> ganz ohne alt aus.
      thumbnailAlt: alt,
    });
  });

  function selectedArticleSetter(articleId) {
    const articleObject = product.articles.find(
      (article) => article.article_id === articleId,
    );
    setSelectedArticle(articleObject);
  }

  function selectedColorSetter(color) {
    setSelectedColor(color);
  }
  function goBack() {
    router.push(`/products/${category}`);
  }

  const ogImage = image1 ? `${baseUrl}${encodeURI(image1)}` : "";
  const currentUrl = `${baseUrl}/products/${category}/${product.product_id}`;

  // Breadcrumb-Daten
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
        item: `${baseUrl}/products/${category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: name,
        item: currentUrl,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta
          name="description"
          content={seoDescription}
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
          content="product"
        />
        <meta
          property="og:url"
          content={currentUrl}
        />
        <meta
          property="og:title"
          content={seoTitle}
        />
        <meta
          property="og:description"
          content={seoDescription}
        />
        <meta
          property="og:site_name"
          content={strings.brandName}
        />
        {ogImage && (
          <meta
            property="og:image"
            content={ogImage}
          />
        )}
        {ogImage && (
          <meta
            property="og:image:alt"
            content={baseAltText}
          />
        )}

        {/* Twitter */}
        <meta
          name="twitter:card"
          content="summary_large_image"
        />
        <meta
          name="twitter:title"
          content={seoTitle}
        />
        <meta
          name="twitter:description"
          content={seoDescription}
        />
        {ogImage && (
          <meta
            name="twitter:image"
            content={ogImage}
          />
        )}

        {/* Breadcrumb Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbData),
          }}
        />
      </Head>

      <StyledHeadlineWrapper>
        <StyledH1>{name}</StyledH1>
        <StyledBackButton onClick={goBack}>
          <Icon
            path={mdiChevronLeft}
            size={1}
          />
          {strings.backButton}
        </StyledBackButton>
      </StyledHeadlineWrapper>
      <Description1>{description1}</Description1>
      {articleNumbers.length > 0 && (
        <StyledArticleNumbers>
          {articleNumbers.length === 1
            ? strings.articleNumbersOne
            : strings.articleNumbersMany}{" "}
          {formatEnumeration(articleNumbers)}.
        </StyledArticleNumbers>
      )}
      <Wrapper>
        <ProductWrapper>
          {description2 && <p>{description2}</p>}
          {description3 && <p>{description3}</p>}
          {description4 && <p>{description4}</p>}

          <p>
            {strings.materialLabel}: {material}
          </p>
          <StyledImageGalleryWrapper>
            <ImageGallery
              items={images}
              showBullets={false}
              showThumbnails={!!(image2 || image3)}
              showPlayButton={false}
              slideDuration={300}
              showFullscreenButton={false}
              showNav={!!(image2 || image3)}
            />
          </StyledImageGalleryWrapper>
        </ProductWrapper>

        <ArticleWrapper>
          <Articles
            articles={product.articles}
            selectedArticleSetter={selectedArticleSetter}
          />
          <ColorButtons
            colors={product.colors}
            selectedColor={selectedColor}
            selectedColorSetter={selectedColorSetter}
          />
          <ShowSelection
            selectedArticle={selectedArticle}
            selectedColor={selectedColor}
          />
        </ArticleWrapper>
      </Wrapper>

      <RelatedProducts
        products={relatedProducts}
        headline={`Weitere ${section.headline}`}
      />
    </>
  );
}

const Wrapper = styled.div`
  display: flex;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: 780px) {
    flex-direction: column;
  }
`;

const StyledHeadlineWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`;

const StyledH1 = styled.h1`
  text-align: start;
  font-size: 2rem;
  margin: 1rem 0;

  @media (max-width: 780px) {
    font-size: 1.5rem;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2; /* number of lines to show */
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`;

const StyledBackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  background-color: transparent;
  /* border: 1px solid var(--background-showSelection-border); */
  border-radius: 4px;

  cursor: pointer;
  font-size: 1rem;

  &:hover,
  &:focus {
    font-weight: bold;
  }
`;

const ProductWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 0;
  gap: 1.75rem;
`;

const StyledImageGalleryWrapper = styled.div`
  display: flex;
  justify-content: center;
  .image-gallery-image {
    width: 500px;
  }
  @media (max-width: 1400px) {
    .image-gallery-image {
      width: 100%;
    }
  }
  .image-gallery-svg {
    opacity: 0.1;
    &:hover,
    &:focus {
      opacity: 1;
    }
  }
`;

const Description1 = styled.p`
  font-weight: bold;
  margin-bottom: 1rem;
`;

const StyledArticleNumbers = styled.p`
  margin-bottom: 1rem;
  color: var(--font-color-varant);
`;

const ArticleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1 0;
  gap: 1.75rem;
`;
