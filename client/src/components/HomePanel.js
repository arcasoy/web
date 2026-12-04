import React from "react";
import styled from "styled-components";

const HomePanel = styled.div`
  width: 100%;
  background: ${(props) => props.theme.colors.darkGray};
  color: ${(props) => props.theme.colors.bodyText};

  h1, h2, h3, h4, h5, h6 {
    color: ${(props) => props.theme.colors.heading};
  }
`;

export default HomePanel;
