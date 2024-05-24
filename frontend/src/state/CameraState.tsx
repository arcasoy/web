import { Vector3 } from "three";
import create from "zustand";

interface cameraAttributes {
  position: Vector3;
  target: Vector3;
  rotation: Vector3;
}

export interface ICameraState {
  cameraAttributes: cameraAttributes | null;
  setCameraAttributes: (newCameraAttributes: cameraAttributes | null) => void;
}

const CameraState = create<ICameraState>((set) => ({
  cameraAttributes: null,
  setCameraAttributes: (newCameraAttributes) =>
    set(() => ({ cameraAttributes: newCameraAttributes })),
}));

export default CameraState;
