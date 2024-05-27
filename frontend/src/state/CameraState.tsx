import { Euler, Vector3 } from "three";
import create from "zustand";

export interface ICameraAttributes {
  position: Vector3;
  target: Vector3;
  rotation: Euler;
}

export const defaultCameraAttributes: ICameraAttributes = {
  position: new Vector3(-1, 0.75, 0.75),
  target: new Vector3(0, 0, 0),
  rotation: new Euler(
    -0.7856842818657459, -0.7558366700060312, -0.6014654821359466)
}

export interface ICameraState {
  cameraAttributes: ICameraAttributes | null;
  setCameraAttributes: (newCameraAttributes: ICameraAttributes | null) => void;
}

const CameraState = create<ICameraState>((set) => ({
  cameraAttributes: null,
  setCameraAttributes: (newCameraAttributes) =>
    set(() => {
      return { cameraAttributes: newCameraAttributes }
    }),
}));

export default CameraState;
