import React from "react";
import { ParallaxBanner } from "react-scroll-parallax";
import styled from "styled-components";

// Import Parallax images
// Each image that will be used for a parallax is to be imported here
// and added to the image object below.
// Reference the image by the file name in the tag attribute
import volcano from "../assets/images/parallax/volcano-nosky.webp";
import mit from "../assets/images/parallax/wenhao-ryan-zGx9P250WaE-unsplash.jpg";
import wavy from "../assets/images/parallax/maarten-deckers-T5nXYXCf50I-unsplash.jpg";
import edge from "../assets/images/parallax/edge-hudson-yards.webp";
import defaultImg from "../assets/images/parallax/thisisengineering-raeng-nyAzMQ6Ejgs-unsplash.jpg";

const StyledBanner = styled(ParallaxBanner)`
  ${(props) => props.$volcano && `
    background: #B8BAB7;
  `}
`;

const StyledNameDiv = styled.div`
  background-color: ${(props) => props.theme.colors.darkGray};
  color: ${(props) => props.theme.colors.pureWhite};
  margin: auto;
  display: flex;
  justify-content: center;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  ${(props) => props.$volcano && `
    top: 50%;
    background: transparent;
    color: ${props.theme.colors.heading};

    h2 {
      font-size: clamp(24px, 4.4vw, 72px);
      line-height: 1.3;
    }
  `}
`;

export default function Parallax(props) {
  const image =
    {
      "volcano-nosky.webp": volcano,
      "wenhao-ryan-zGx9P250WaE-unsplash.jpg": mit,
      "maarten-deckers-T5nXYXCf50I-unsplash.jpg": wavy,
      "edge-hudson-yards.webp": edge,
    }[props.imgPath] || props.imgPath;

  return (
    <>
      <StyledBanner
        $volcano={props.volcano}
        layers={[{
          image,
          ...(props.volcano
            ? {
                // Start flush with the banner; reveal the parallax offset on scroll.
                translateY: ["0px", "80px"],
                startScroll: 0,
                endScroll: 800,
                expanded: false,
                style: { backgroundPosition: "center top", bottom: "-80px" },
              }
            : {
                speed: 15,
                ...(props.bgPosition && {
                  style: { backgroundPosition: props.bgPosition },
                }),
              }),
        }]}
        style={
          props.aspectRatio
            ? { aspectRatio: `${props.aspectRatio} / 1` }
            : // Grows with the viewport, but never a sliver on phones or a wall on wide monitors.
              { height: "clamp(200px, 24vw, 460px)" }
        }
      >
        {props.name && (
          <StyledNameDiv $volcano={props.volcano}>
            <h2>
              Alexander <br />
              Arcasoy
            </h2>
          </StyledNameDiv>
        )}
      </StyledBanner>
    </>
  );
}

Parallax.defaultProps = {
  imgPath: defaultImg,
};
