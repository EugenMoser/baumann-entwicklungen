import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";

import { strings } from "../../helpers/strings";
import ContactModal from "../ContactModal";
import Searchbar from "../Searchbar";

function Header({
  openContact,
  setOpenContact,
  setSearchInputText,
  searchInputText,
}) {
  return (
    <StyledHeader>
      <LogoLink
        href="/"
        onClick={() => setSearchInputText("")}
      >
        <StyledLogo
          alt={strings.brandName}
          src="/images/baumann_logo_optimiert.png"
          width={2004}
          height={397}
          sizes="(max-width: 550px) 300px, (max-width: 1200px) 30vw, 500px"
          priority={true}
        />
      </LogoLink>

      <MobileContainer>
        <Searchbar
          setSearchInputText={setSearchInputText}
          searchInputText={searchInputText}
        />
        <ContactModal
          openContact={openContact}
          setOpenContact={setOpenContact}
        />
      </MobileContainer>
    </StyledHeader>
  );
}

export default Header;

const StyledHeader = styled.header`
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  align-items: center;
  margin: 1rem 0;
  animation: fadein 0.5s;

  @media (max-width: 768px) {
    display: flex;
    justify-content: space-around;
    flex-direction: column;
    gap: 1rem;
    margin: 1rem 0 0.5rem;
  }
`;

const LogoLink = styled(Link)`
  display: block;
  width: 30vw;
  max-width: 500px;
  min-width: 300px;
`;
const StyledLogo = styled(Image)`
  width: 100%;
  height: auto;
`;

const MobileContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 1rem;
  justify-content: space-between;

  @media (max-width: 768px) {
    justify-content: space-evenly;
    width: 100%;
  }
`;
