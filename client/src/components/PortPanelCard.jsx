// Import packages
import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import useImage from "../hooks/useImage";

const StyledDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1 / 1;
  position: relative;
  overflow: hidden;
  /* Keep any painting (including the overlay's) clipped to this card. */
  isolation: isolate;
  clip-path: inset(0);

  /* Cards land on fractional pixels (1fr grid columns), and Chrome can leave
     a 1px strip of a hidden layer's background visible just past the card
     edge until a repaint. So the overlay has no background at all until
     hover: when idle there is nothing dark to leak on any edge. */
  :hover > div {
    opacity: 1;
    background-color: rgba(0, 0, 0, 0.5);
  }
`;

const HoverTextStyledDiv = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;
  opacity: 0;
  background-color: transparent;
  transition: opacity 0.2s ease, background-color 0.2s ease;

  display: flex;
  justify-content: center;
`;

export default function PortPanelCard(props) {
  const defaultImage = "portfolioItems/marvin-meyer-SYTO3xs06fU-unsplash.webp";

  // Image source
  const { loading, error, image } = useImage(
    typeof props.content.image != "undefined" &&
      typeof props.content.image.src != "undefined"
      ? props.content.image.src
      : defaultImage
  );

  //Image alt
  const imageAlt = props.content.image?.alt ?? "Default project image";

  // Optional per-project image size (0-1) for small logos that would look
  // oversized or blurry if stretched to fill the card.
  const imageSize = `${(props.content.image?.scale ?? 1) * 100}%`;

  //Card Skills
  let skillsContent = "";
  if (typeof props.content.skills != "undefined")
    skillsContent = props.content.skills.join(" | ");

  return (
    <Link
      to={props.content.path ? props.content.path : "/"}
      style={{ color: "white", display: "block", width: "100%" }}
    >
      <StyledDiv className="port-panel-card">
        <img
          loading="lazy"
          decoding="async"
          src={image}
          alt={imageAlt}
          style={{
            objectFit: "contain",
            width: imageSize,
            height: imageSize,
            display: "block",
            zIndex: "0",
          }}
        ></img>
        <HoverTextStyledDiv>
          <div style={{ margin: "auto" }}>
            <p style={{ fontWeight: "bold", fontSize: "25px" }}>
              {props.content.title}
            </p>
            <p>{skillsContent}</p>
          </div>
        </HoverTextStyledDiv>
      </StyledDiv>
    </Link>
  );
}
