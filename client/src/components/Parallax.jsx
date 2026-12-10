import React, { useEffect, useState } from "react";
import { ParallaxBanner } from "react-scroll-parallax";
import styled from "styled-components";

// Import Parallax images
// Each image that will be used for a parallax is to be imported here
// and added to the image object below.
// Reference the image by the file name in the tag attribute
import volcano from "../assets/images/parallax/volcano-nosky.webp";
import mit from "../assets/images/parallax/wenhao-ryan-zGx9P250WaE-unsplash.jpg";
import edge from "../assets/images/parallax/edge-hudson-yards.webp";
import tree from "../assets/images/parallax/umbrella-tree-wide.webp";
import volcanoMobile from "../assets/images/parallax/volcano-nosky-mobile.webp";
import edgeMobile from "../assets/images/parallax/edge-hudson-yards-mobile.webp";
import treeMobile from "../assets/images/parallax/umbrella-tree-wide-mobile.webp";

// Touch devices scroll on the compositor thread, while react-scroll-parallax
// moves layers from JS scroll events on the main thread. The layer always
// lands a frame or more behind the page, which reads as stutter. On touch
// devices (and for reduced motion) the banners are static instead.
const STATIC_QUERY =
  "(hover: none) and (pointer: coarse), (prefers-reduced-motion: reduce)";
// Phones get 1600px-wide copies instead of the 4500-6000px desktop originals.
const SMALL_QUERY = "(max-width: 768px)";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

const StaticBanner = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  background-repeat: no-repeat;
  background-size: cover;
  ${(props) => props.$volcano && "background-color: #B8BAB7;"}
`;

const StyledBanner = styled(ParallaxBanner)`
  ${(props) =>
    props.$volcano &&
    `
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

  ${(props) =>
    props.$volcano &&
    `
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
  const isStatic = useMediaQuery(STATIC_QUERY);
  const isSmall = useMediaQuery(SMALL_QUERY);

  const images = {
    "volcano-nosky.webp": [volcano, volcanoMobile],
    "wenhao-ryan-zGx9P250WaE-unsplash.jpg": [mit, mit],
    "edge-hudson-yards.webp": [edge, edgeMobile],
    "umbrella-tree-wide.webp": [tree, treeMobile],
  }[props.imgPath];
  const image = images ? images[isSmall ? 1 : 0] : props.imgPath;

  const sizeStyle = props.aspectRatio
    ? { aspectRatio: `${props.aspectRatio} / 1` }
    : // Grows with the viewport, but never a sliver on phones or a wall on wide monitors.
      { height: "clamp(200px, 24vw, 460px)" };

  const name = props.name && (
    <StyledNameDiv $volcano={props.volcano}>
      <h2>
        Alexander <br />
        Arcasoy
      </h2>
    </StyledNameDiv>
  );

  if (isStatic) {
    return (
      <StaticBanner
        $volcano={props.volcano}
        style={{
          ...sizeStyle,
          backgroundImage: `url(${image})`,
          backgroundPosition: props.volcano
            ? "center top"
            : props.bgPosition || "center",
        }}
      >
        {name}
      </StaticBanner>
    );
  }

  return (
    <>
      <StyledBanner
        $volcano={props.volcano}
        layers={[
          {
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
          },
        ]}
        style={sizeStyle}
      >
        {name}
      </StyledBanner>
    </>
  );
}
