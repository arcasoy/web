// Import packages
import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";

//Import Components
import HamburgerButton from "./HamburgerButton";

import scrollToSection from "../utils/scrollToSection";

// Import assets
import logo from "../assets/images/AA-light.svg";

// Header links. To add one, add an entry here and give the target element
// that id. sectionId null scrolls to the top of the page. align "center"
// centers the target on screen instead of putting it under the navbar.
const NAV_SECTIONS = [
  { label: "Home", sectionId: null },
  { label: "Resume", sectionId: "resumeButton", align: "center" },
  { label: "Portfolio", sectionId: "portfolioPanel" },
  { label: "Contact", sectionId: "contactPanel" },
];

// Styled Components
const StyledNavbar = styled.div`
  z-index: 10;
  position: sticky;
  top: 0;
  background-color: ${(props) => props.theme.colors.darkGray};
  width: 100%;
  min-height: 82px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);

  #nav-flex-elements {
    display: inline-flex;
    flex-wrap: nowrap;
    flex-direction: row;
    flex: 0 0;
    margin: 0 auto;
    min-height: 50px;
    justify-content: center;
    align-items: center;
    padding: 0.25em;
  }

  #nav-logo, #nav-balance-logo {
    width: 60px;
    height: 60px;
    padding-inline: 23px;
    box-sizing: content-box;
    flex-shrink: 0;
    object-fit: contain;
  }

  #nav-balance-logo {
    visibility: hidden;
  }

  // #nav-links {
  //   display: flex;
  // }
  .nav-links-class {
    display: flex;
  }

  .nav-item {
    font-family: "Lulo-Clean";
    white-space: nowrap;
    width: 180px;
    height: 100%;
    text-align: center;
    border: none;
    background: transparent;
    font-size: 16px;
    line-height: 1.4;
    text-decoration: none;
    margin: auto;
  }

  button.nav-item {
    padding: 8px;
  }

  .nav-item:hover {
    color: #FC6238;
    transition: color 500ms;
  }

  .nav-item:not(:hover) {
    color: ${(props) => props.theme.colors.heading};
    transition: color 500ms;
  }

  #nav-hamburger {
    display: none;
  }

  @media all and (max-width: 1140px) {
    #nav-flex-elements {
      flex-direction: column;
      width: 100%;
      box-sizing: border-box; /* keep padding inside the 100% width */
    }
    /* Dropdown overlays the page below the bar instead of growing the
       navbar, so opening it never pushes the content down. */
    #nav-links {
      flex-direction: column;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      padding-bottom: 0.5em;
      background-color: ${(props) => props.theme.colors.darkGray};
      box-shadow: 0 12px 16px rgba(0, 0, 0, 0.3);
    }
    #nav-links > a {
      padding: 0.5em;
    }
    #nav-balance-logo {
      display: none;
    }
    #nav-hamburger {
      display: inline;
    }
    .hamburgerHide {
      display: none;
    }
    #nav-mobile-top {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-around;
      width: 100%;
    }
  }
`;

export default function Navbar(props) {
  const [windowWidth, setWindowWidth] = useState(0);

  const navRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Publish the navbar's live height as --nav-height. scrollToSection reads it
  // so header links land just below the navbar.
  useEffect(() => {
    const nav = navRef.current;
    const publish = () =>
      document.documentElement.style.setProperty(
        "--nav-height",
        `${nav.offsetHeight}px`
      );
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  // Track window width (for collapsing the mobile menu on desktop).
  useEffect(() => {
    const update = () => setWindowWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const closeMobileMenu = () => {
    document.getElementById("nav-links")?.classList.add("hamburgerHide");
    const toggle = document.getElementById("checkbox1");
    if (toggle) toggle.checked = false;
  };

  const handleNavClick = (e, sectionId, align) => {
    e.preventDefault();
    closeMobileMenu();
    if (pathname !== "/") navigate("/");
    scrollToSection(sectionId, { align });
  };

  useEffect(() => {
    if (windowWidth > 1140) {
      let navItems = document.getElementById("nav-links");
      navItems.classList.add("hamburgerHide");
    }
  }, [windowWidth]);

  return (
    <StyledNavbar id="main-nav" ref={navRef}>
      <div id="nav-flex-elements">
        <div id="nav-mobile-top">
          <a href="/" id="nav-logo-link">
            <img
              src={logo}
              id="nav-logo"
              alt="Alex Arcasoy AA monogram"
            ></img>
          </a>
          <HamburgerButton />
        </div>
        <div id="nav-links" className="nav-links-class hamburgerHide">
          {NAV_SECTIONS.map(({ label, sectionId, align }) => (
            <a
              key={label}
              href={sectionId ? `/#${sectionId}` : "/"}
              className="nav-item"
              onClick={(e) => handleNavClick(e, sectionId, align)}
            >
              <p className="nav-item">{label}</p>
            </a>
          ))}
        </div>
        <img
          src={logo}
          id="nav-balance-logo"
          alt="Alex Arcasoy AA monogram"
        ></img>
      </div>
    </StyledNavbar>
  );
}
