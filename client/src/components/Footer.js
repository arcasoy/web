//Import packages
import React from "react";
import { IconContext } from "react-icons";

//Import components
import HomePanel from "./HomePanel";

//Import assets
import theme from "../assets/theme";
import logo from "../assets/images/AA-light.svg";
import { RiLinkedinFill } from "react-icons/ri";
import { RiGithubFill } from "react-icons/ri";
import { RiInstagramLine } from "react-icons/ri";

export default function Footer() {
  return (
    <HomePanel>
      <img
        src={logo}
        alt="Alex Arcasoy AA monogram"
        style={{
          height: "3em",
          margin: "0 auto 1em",
          display: "block",
        }}
      ></img>
      <IconContext.Provider
        value={{
          color: theme.colors.heading,
          size: "1.8em",
          className: "footer-icon",
        }}
      >
        <div
          id="footer-icons"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "1em",
          }}
        >
          <a
            href="https://x.com/arcasoy_a"
            aria-label="X profile link"
          >
            {/* X logo from Simple Icons (CC0): https://simpleicons.org/?q=x */}
            <svg
              className="footer-icon"
              viewBox="0 0 24 24"
              width="1.5em"
              height="1.5em"
              fill={theme.colors.heading}
              aria-hidden="true"
              focusable="false"
            >
              <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
            </svg>
          </a>
          <a href="https://github.com/arcasoy" aria-label="GitHub profile link">
            <RiGithubFill className="footer-icon" />
          </a>
          <a
            href="https://www.instagram.com/arcasoi/"
            aria-label="Instagram profile link"
          >
            <RiInstagramLine className="footer-icon" />
          </a>
          <a
            href="https://www.linkedin.com/in/alexander-arcasoy/"
            aria-label="LinkedIn profile link"
          >
            <RiLinkedinFill className="footer-icon" />
          </a>
        </div>
      </IconContext.Provider>
      <p>
        © 2019-{new Date().getFullYear()} by Alexander Arcasoy
        <br />
        All rights reserved
      </p>
    </HomePanel>
  );
}
