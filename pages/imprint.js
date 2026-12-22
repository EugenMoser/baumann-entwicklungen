import Link from "next/link";
import styled from "styled-components";

import PageHead from "../components/PageHead";
import { strings } from "../helpers/strings";

function Imprint() {
  return (
    <>
      <PageHead
        title={`Impressum | ${strings.brandName}`}
        description="Impressum der Tilo Baumann Spritzgussteile e.K., Brugg 39, 88167 Gestratz: Inhaber, Kontakt, Handelsregister und Umsatzsteuer-ID."
        path="/imprint"
      />
      <StyledH1>{strings.imprint}</StyledH1>
      <StyledAddress>
        <h2>{strings.imprintAdress}</h2>
        <div>
          {strings.company}
          <br />
          {strings.street}
          <br />
          {strings.postalCode} {strings.city}
          <br />
          {strings.country}
        </div>

        <br />
        <h2>{strings.imprintOwner}</h2>
        <p>{strings.imprintOwnerName}</p>

        <br />
        <h2>{strings.imprintCommunication}</h2>
        <StyledLink href={`tel:${strings.phoneNumber}`}>
          Telefon:<span>{strings.displayPhoneNumber}</span>
        </StyledLink>
        <StyledDiv>
          Telefax: <span>{strings.displayFaxNumber}</span>
        </StyledDiv>
        <StyledLink href={`mailto:${strings.mailAddress}`}>
          Mail: <span>{strings.mailAddress}</span>
        </StyledLink>
      </StyledAddress>

      <br />
      <h2>{strings.imprintRegister}</h2>
      <p>
        {strings.imprintRegisterCourt} <br />
        {strings.imprintRegisterNumber}
      </p>

      <br />
      <h2>Steuernummer</h2>
      <p>
        {strings.imprintUST}
        <br />
        {strings.imprintSteuer}
      </p>
    </>
  );
}

export default Imprint;

const StyledH1 = styled.h1`
  text-align: center;
  font-size: 2rem;
  margin: 1rem 0;
`;

const StyledAddress = styled.address`
  font-style: normal;
`;

const StyledLink = styled(Link)`
  display: flex;
  text-decoration: none;
  color: var(--font-color);
  span {
    margin-left: 20px;
  }
  &:hover,
  &:active {
    color: var(--font-color-hover);
    text-decoration: underline;
  }
`;

const StyledDiv = styled.div`
  span {
    margin-left: 20px;
  }
`;
