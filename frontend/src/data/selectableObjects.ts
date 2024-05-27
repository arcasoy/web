// Selectable objects name in the scene and the camera position to reach them
import { Euler, Vector3 } from "three";
import { ICameraAttributes } from "../state/CameraState";

export const selectableObjects: Record<string, ICameraAttributes> = {
  shader_sphere: {position: new Vector3(0,0,0), target: new Vector3(0, 0.776, 0), rotation: new Euler()},
  office_workplace_34_open_journal: {position: new Vector3(-0.36, 0.14, -0.2), target: new Vector3(-0.36, 0.04, -0.2), rotation: new Euler(-1.57, 0, 0)},
  office_workplace_34_27_inch_screen: {position: new Vector3(0,0.35,-0.20), target: new Vector3(0,0,0), rotation: new Euler(-Math.PI/20,0,0)},
};
