import Link from "next/link";
import styled, { css } from "styled-components";

import { mdiMenu } from "@mdi/js";
import Icon from "@mdi/react";
import { Dropdown, Menu, MenuButton, MenuItem } from "@mui/joy";

function BurgerMenu({ sections, activeCategory }) {
  const isActive = (section) => section.category === activeCategory;

  return (
    <>
      {/* Not a heading: it would come before the H1 on every page. */}
      <StyledCategoryName>{sections.find(isActive)?.name}</StyledCategoryName>
      <StyledDropdown>
        <StyledMenuButton aria-label="Navigation öffnen">
          <Icon
            path={mdiMenu}
            size={2}
          />
        </StyledMenuButton>
        <StyledMenu>
          {sections.map((section, index) => {
            return (
              <StyledMenuItem
                key={index}
                component={Link}
                href={`/products/${section.category}`}
                variant={isActive(section) ? "active" : "inactive"}
              >
                <Icon
                  path={section.icon}
                  size={1}
                />
                {section.name}
              </StyledMenuItem>
            );
          })}
        </StyledMenu>
      </StyledDropdown>
    </>
  );
}
export default BurgerMenu;

const StyledCategoryName = styled.p`
  font-size: 1.5em;
  font-weight: bold;
`;

const StyledDropdown = styled(Dropdown)`
  display: flex;
  justify-content: right;
`;

/* && outranks the MUI defaults, whose styles come later in the document. */
const StyledMenuButton = styled(MenuButton)`
  && {
    border: none;
  }
  &&:hover,
  &&:focus {
    background-color: var(--background-category-hover-color);
  }
`;

/* The open menu sits outside the navigation, so it needs its own media query. */
const StyledMenu = styled(Menu)`
  @media (min-width: 768px) {
    && {
      display: none;
    }
  }
`;

const StyledMenuItem = styled(MenuItem)`
  && {
    color: inherit;
    font-size: 1.5rem;
    ${({ variant }) =>
      variant === "active" &&
      css`
        color: var(--font-color-hover);
      `}
  }
  &&:hover,
  &&:focus {
    background-color: var(--background-category-hover-color);
  }
`;
