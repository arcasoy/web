import React from "react";
import styled from "styled-components";

const HomePanel = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flow-root;
  padding-block: 40px;

  /* The section owns its outer spacing, not its first/last child. */
  > :first-child,
  #about-panel-wrapper > :first-child {
    margin-top: 0;
  }

  > :last-child,
  #about-content > :last-child,
  #contact-form > :last-child {
    margin-bottom: 0;
  }

  /* Remove font leading at section edges, rather than measuring line boxes. */
  > :is(h1, h2, h3, h4, h5, h6, p):first-child,
  #about-panel-wrapper > h4:first-child {
    text-box: trim-start cap alphabetic;
  }

  > p:last-child,
  #about-content > p:last-child,
  #about-content > p:has(+ #resumeButton:last-child) {
    text-box: trim-end cap alphabetic;
  }

  #resumeButton {
    display: block;
    margin: 32px auto 0;
  }

  .port-panel-cards-wrapper {
    padding-bottom: 0;
  }
  background: ${(props) => props.theme.colors.darkGray};
  color: ${(props) => props.theme.colors.bodyText};

  h1, h2, h3, h4, h5, h6 {
    color: ${(props) => props.theme.colors.heading};
  }
`;

export default HomePanel;
