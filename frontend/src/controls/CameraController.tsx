import { useThree } from "@react-three/fiber";
import CameraState from "../state/CameraState";
import { useEffect } from "react";
// import { useSearchParams } from "react-router-dom";


const CameraController = () => {
  // let [searchParams, setSearchParams] = useSearchParams();
  const { controls,  camera } = useThree();
  const cameraAttributes = CameraState((state) => state.cameraAttributes)

  
  useEffect(() => {
    console.log(cameraAttributes)
  },[cameraAttributes])
  console.log(controls, camera)
  return <></>;
};

export default CameraController;
