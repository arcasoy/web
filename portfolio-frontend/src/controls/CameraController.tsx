import {
  OrbitControls,
  useBounds,
  useProgress,
  ScrollControls,
  useScroll,
} from "@react-three/drei";
import { useControls } from "leva";
import { useEffect, useState } from "react";

const CameraController = () => {
  const { attachCamera, motionPathDebug } = useControls({
    attachCamera: true,
    motionPathDebug: false,
  });

  // const scroll = useScroll();

  // useEffect(() => {
  //   scroller();
  // }, []);

  // const scroller = () => {
  //   setTimeout(() => {
  //     console.log(scroll);
  //     scroller();
  //   }, 1000);
  // };

  const [boundsInitialized, setBoundsInitialized] = useState<boolean>(false);

  const bounds = useBounds();

  const progress = useProgress();

  useEffect(() => {
    if (bounds && !boundsInitialized) {
      bounds.refresh().clip().fit();
      setBoundsInitialized(true);
    }
  }, [progress.loaded, bounds, boundsInitialized]);

  return <>{!attachCamera && <OrbitControls />}</>;
};

export default CameraController;
