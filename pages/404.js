import Head from "next/head";
import Link from "next/link";
import styled from "styled-components";

import { sections } from "../helpers/constants";
import { strings } from "../helpers/strings";

export default function NotFound() {
  return (
    <>
      <Head>
        <title>{`Seite nicht gefunden | ${strings.brandName}`}</title>
        <meta
          name="robots"
          content="noindex"
        />
      </Head>
      <StyledH1>Seite nicht gefunden</StyledH1>
      <StyledParagraph>
        Diese Seite gibt es nicht oder nicht mehr. Hier geht es weiter:
      </StyledParagraph>
      <StyledList>
        <li>
          <StyledLink href="/">Startseite</StyledLink>
        </li>
        {sections.map((section) => (
          <li key={section.category}>
            <StyledLink href={`/products/${section.category}`}>
              {section.headline}
            </StyledLink>
          </li>
        ))}
      </StyledList>
    </>
  );
}

const StyledH1 = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin: 1rem 0;
`;

const StyledParagraph = styled.p`
  text-align: center;
  margin-bottom: 1.5rem;
`;

const StyledList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
`;

const StyledLink = styled(Link)`
  color: var(--font-color);

  &:hover,
  &:focus {
    color: var(--font-color-hover);
  }
`;
