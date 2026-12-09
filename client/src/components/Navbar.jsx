// Import packages
import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import ReactModal from "react-modal";

//Import Components
import StyledButton from "../components/Button";
import HamburgerButton from "./HamburgerButton";

import scrollToSection from "../utils/scrollToSection";

// Import assets
import theme from "../assets/theme";
import logo from "../assets/images/AA-light.svg";
import StayUpdatedLogo from "../assets/images/AA-light.svg";

// Header links. To add one, add an entry here and give the target element
// that id. sectionId null scrolls to the top of the page.
const NAV_SECTIONS = [
  { label: "Home", sectionId: null },
  { label: "Resume", sectionId: "resumePanel" },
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

// React Modal
const ReactModalStyles = {
  overlay: {
    zIndex: 20,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    top: "0",
    bottom: "0",
    left: "0",
    right: "0",
    width: "90%",
    maxWidth: "500px",
    //aspectRatio: "16/9",
    maxHeight: "40%",
    overflow: "auto",
    borderWidth: "10px",
    borderColor: "#FC6238",
    margin: "auto",
    padding: "0px",
    backgroundColor: theme.colors.darkGray,

    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 25,
  },
};

const StayUpdatedEmailStyle = {
  background: "transparent",
  color: theme.colors.bodyText,
  border: "solid",
  borderColor: theme.colors.border,
  padding: "0.5rem",
  margin: "5px 0px",
  borderWidth: "1px",
  maxWidth: "50%",
  fontFamily: "Futura",
  fontSize: "18px",
};

export default function Navbar(props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  const navRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  //Stay Updated form state
  const [stayUpdatedEmail, setStayUpdatedEmail] = useState("");

  // Publish the navbar's live height as --nav-height. global.css uses it for
  // scroll-padding-top, so every scroll lands just below the navbar.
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

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    closeMobileMenu();
    if (pathname !== "/") navigate("/");
    scrollToSection(sectionId);
  };

  useEffect(() => {
    if (windowWidth > 1140) {
      let navItems = document.getElementById("nav-links");
      navItems.classList.add("hamburgerHide");
    }
  }, [windowWidth]);

  const handleModalOpen = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleStayUpdatedSubmit = async (e) => {
    e.preventDefault();
    console.log(e);

    try {
      let res = await fetch(
        "https://xu574u0gvl.execute-api.us-east-1.amazonaws.com/default/portfolioNewSubscriber",
        {
          method: "POST",
          body: JSON.stringify({
            email: stayUpdatedEmail,
          }),
        }
      );
      let resJson = await res.json();
      if (res.status === 200) {
        setStayUpdatedEmail("Email Saved!");
      } else {
        setStayUpdatedEmail("An error occured");
      }
    } catch (err) {
      console.log(err);
    }
    document.forms["modal-form"].reset();
  };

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
          {NAV_SECTIONS.map(({ label, sectionId }) => (
            <a
              key={label}
              href={sectionId ? `/#${sectionId}` : "/"}
              className="nav-item"
              onClick={(e) => handleNavClick(e, sectionId)}
            >
              <p className="nav-item">{label}</p>
            </a>
          ))}
          <button onClick={handleModalOpen} className="nav-item">
            Stay Updated
          </button>
        </div>
        <img
          src={logo}
          id="nav-balance-logo"
          alt="Alex Arcasoy AA monogram"
        ></img>
      </div>
      <ReactModal
        isOpen={modalOpen}
        appElement={document.getElementsByClassName("App")}
        onRequestClose={handleModalClose}
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
        closeTimeoutMS={150}
        style={ReactModalStyles}
      >
        <img
          src={StayUpdatedLogo}
          alt="Alex's logo"
          style={{
            position: "absolute",
            margin: "auto",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            opacity: "0.5",
          }}
        ></img>
        <h4 style={{ color: theme.colors.heading, zIndex: 10, textAlign: "center" }}>
          Stay Updated
        </h4>
        <p style={{ color: theme.colors.bodyText, textAlign: "center", zIndex: 10 }}>
          Add your email to hear about Alex's project and website updates!
        </p>
        <form
          style={{ display: "block", zIndex: 10, textAlign: "center" }}
          onSubmit={handleStayUpdatedSubmit}
          id="modal-form"
          name="modal-form"
        >
          <input
            type="text"
            placeholder="Email"
            style={StayUpdatedEmailStyle}
            value={stayUpdatedEmail}
            onChange={(e) => setStayUpdatedEmail(e.target.value)}
          ></input>
          <StyledButton type="submit">Submit</StyledButton>
        </form>
      </ReactModal>
    </StyledNavbar>
  );
}
