import {
  OrbitControls,
  useBounds,
  useProgress,
  useScroll,
} from "@react-three/drei";
// import { useControls } from "leva";
import { useEffect, useState, useCallback, useRef } from "react";
// import ScrollState from "../state/ScrollState";

const CameraController = () => {
  // const { attachCamera, motionPathDebug } = useControls({
  //   attachCamera: true,
  //   motionPathDebug: false,
  // });

  const OrbitControlsRef = useRef(null);

  // const scroll = useScroll();
  // const { /*scrollStep,*/ setScrollState } = ScrollState();

  // const pollScrollProvider = useCallback(() => {
  //   const scrollSteps = 4;
  //   const scrollStepWidth = 1 / scrollSteps;
  //   const newScrollStep = Math.floor(scroll.offset / scrollStepWidth);
  //   // Seems like inside the setTimeout loop the scrollStep doesn't get updated.
  //   // Optimize this later if I can get events emitted from scroll.offset
  //   // console.log(scrollStep, newScrollStep)
  //   setScrollState(newScrollStep);

  //   setTimeout(() => {
  //     pollScrollProvider();
  //   }, 250);
  // }, [scroll, setScrollState]);

  // const [boundsInitialized, setBoundsInitialized] = useState<boolean>(false);

  // const progress = useProgress();

  // useEffect(() => {
  //   // console.log(progress);
  //   if (bounds) {
  //     console.log("bounding");
  //     bounds.refresh().clip().fit();
  //     // setBoundsInitialized(true);
  //     // pollScrollProvider();
  //   }
  // }, [bounds]);

  return <>{/* <OrbitControls ref={OrbitControlsRef} /> */}</>;
};

export default CameraController;
