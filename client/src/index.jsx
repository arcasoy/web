import React from "react";
import ReactDOM from "react-dom/client";
import "./assets/index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import devOverflowWarning from "./devOverflowWarning";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import { ParallaxProvider } from "react-scroll-parallax";

import theme from "./assets/theme";

const ThemeStyles = createGlobalStyle`
  html, body {
    background-color: ${(props) => props.theme.colors.darkGray};
  }

  #root {
    min-height: 100vh;
  }

  :root {
    --surface-dark: ${(props) => props.theme.colors.darkGray};
    --text-heading: ${(props) => props.theme.colors.heading};
    --text-body: ${(props) => props.theme.colors.bodyText};
    --border-subtle: ${(props) => props.theme.colors.border};
  }
`;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <ThemeStyles />
      <ParallaxProvider>
        <App />
      </ParallaxProvider>
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
devOverflowWarning();
