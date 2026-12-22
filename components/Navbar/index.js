import { useRouter } from "next/router";
import styled from "styled-components";

import { sections } from "../../helpers/constants";
import BurgerMenu from "./Burger";
import Menu from "./Menu";

function Navbar() {
  // query instead of asPath: Apache serves 404.html under the requested URL, so
  // asPath would differ between the static HTML and the browser.
  const { pathname, query } = useRouter();

  // The homepage lists the areas itself.
  if (pathname === "/") return null;

  // Both variants are always rendered and CSS shows the right one. That way
  // the static HTML fits every screen width, and nothing jumps on hydration.
  return (
    <StyledNav>
      <DesktopOnly>
        <Menu
          sections={sections}
          activeCategory={query.category}
        />
      </DesktopOnly>
      <MobileOnly>
        <BurgerMenu
          sections={sections}
          activeCategory={query.category}
        />
      </MobileOnly>
    </StyledNav>
  );
}

export default Navbar;

const StyledNav = styled.nav`
  background-color: var(--white);
  position: sticky;
  top: 0;
  padding: 1rem 0;
  z-index: 50;

  @media (max-width: 767.98px) {
    padding: 0.5rem 0;
  }
`;

const DesktopOnly = styled.div`
  @media (max-width: 767.98px) {
    display: none;
  }
`;

const MobileOnly = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (min-width: 768px) {
    display: none;
  }
`;
