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

  :not(:hover) > div {
    visibility: hidden;
    opacity: 0;
  }

  :hover > div {
    visibility: visible;
    opacity: 1;
  }
`;

const HoverTextStyledDiv = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;
  background: rgba(0, 0, 0, 0.5);

  display: flex;
  justify-content: center;
`;

export default function PortPanelCard(props) {
  const defaultImage = "portfolioItems/marvin-meyer-SYTO3xs06fU-unsplash.jpg";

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
